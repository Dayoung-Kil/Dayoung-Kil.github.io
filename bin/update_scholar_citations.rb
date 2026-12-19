#!/usr/bin/env ruby

require "date"
require "net/http"
require "nokogiri"
require "uri"
require "yaml"

%w[HTTP_PROXY HTTPS_PROXY ALL_PROXY http_proxy https_proxy all_proxy].each { |key| ENV.delete(key) }

ROOT = File.expand_path("..", __dir__)
SOCIALS_PATH = File.join(ROOT, "_data", "socials.yml")
CITATIONS_PATH = File.join(ROOT, "_data", "citations.yml")

def fetch_profile(user_id)
  uri = URI("https://scholar.google.com/citations")
  uri.query = URI.encode_www_form(user: user_id, hl: "en", cstart: 0, pagesize: 100)
  request = Net::HTTP::Get.new(uri)
  request["User-Agent"] = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36"
  response = Net::HTTP.start(uri.host, uri.port, use_ssl: true, open_timeout: 20, read_timeout: 30) do |http|
    http.request(request)
  end
  raise "Google Scholar returned HTTP #{response.code}" unless response.is_a?(Net::HTTPSuccess)

  document = Nokogiri::HTML(response.body)
  papers = document.css("tr.gsc_a_tr").filter_map do |row|
    title_link = row.at_css("a.gsc_a_at")
    next unless title_link

    href = URI.join(uri, title_link["href"] || "")
    pub_id = URI.decode_www_form(href.query.to_s).to_h["citation_for_view"]&.split(":")&.last
    next if pub_id.nil? || pub_id.empty?

    citation_text = row.at_css("td.gsc_a_c a.gsc_a_ac")&.text.to_s.strip
    citations = citation_text.empty? ? 0 : Integer(citation_text, 10)
    [pub_id, citations]
  end
  raise "No publication rows found (Google Scholar may have returned a CAPTCHA or changed its page)" if papers.empty?

  papers.to_h
end

socials = YAML.safe_load_file(SOCIALS_PATH)
user_id = socials.fetch("scholar_userid")
existing = YAML.safe_load_file(CITATIONS_PATH, permitted_classes: [Date], aliases: false) || {}
existing_papers = existing["papers"] || {}

puts "Fetching Google Scholar profile #{user_id}"
retrieved = fetch_profile(user_id)
puts "Retrieved #{retrieved.length} publication records"

# Keep records that temporarily disappear from a profile page; only overwrite an
# existing citation count when Scholar returned that exact publication ID.
papers = existing_papers.transform_values(&:dup)
retrieved.each do |pub_id, citations|
  next unless papers.key?(pub_id)

  papers[pub_id]["citations"] = citations
  puts "#{papers[pub_id]['title']}: #{citations}"
end

updated = {
  "metadata" => (existing["metadata"] || {}).merge("last_updated" => Date.today.iso8601),
  "papers" => papers
}
serialized = YAML.dump(updated)
File.write(CITATIONS_PATH, serialized, mode: "w:UTF-8")
puts "Updated #{CITATIONS_PATH}"
