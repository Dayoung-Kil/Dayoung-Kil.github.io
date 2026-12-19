$ErrorActionPreference = 'Stop'
$repo = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
Set-Location $repo
$logDir = Join-Path $env:LOCALAPPDATA 'DayoungCV\logs'
New-Item -ItemType Directory -Force -Path $logDir | Out-Null
$logFile = Join-Path $logDir 'scholar-citations.log'

try {
    & 'C:\Ruby33-x64\bin\ruby.exe' (Join-Path $PSScriptRoot 'update_scholar_citations.rb') *>&1 | Tee-Object -FilePath $logFile -Append
    if ($LASTEXITCODE -ne 0) { throw "Citation updater exited with code $LASTEXITCODE" }

    $changed = git status --porcelain -- _data/citations.yml
    if (-not $changed) {
        Add-Content -Path $logFile -Value "$(Get-Date -Format o) No citation changes to commit."
        exit 0
    }

    git add -- _data/citations.yml
    if ($LASTEXITCODE -ne 0) { throw 'git add failed' }
    git diff --cached --check
    if ($LASTEXITCODE -ne 0) { throw 'Citation data failed git diff --check' }
    git -c user.name='Dayoung Kil' -c user.email='dayoungkil@soongsil.ac.kr' commit --only -m 'Update Google Scholar citations' -- _data/citations.yml
    if ($LASTEXITCODE -ne 0) { throw 'Citation commit failed' }
    git push origin (git branch --show-current)
    if ($LASTEXITCODE -ne 0) { throw 'Push failed; citation commit remains local for the next run' }
    Add-Content -Path $logFile -Value "$(Get-Date -Format o) Citation update committed and pushed."
}
catch {
    Add-Content -Path $logFile -Value "$(Get-Date -Format o) ERROR: $($_.Exception.Message)"
    throw
}
