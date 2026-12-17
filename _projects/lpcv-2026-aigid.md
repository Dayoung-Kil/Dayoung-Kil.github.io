---
layout: project
project_style: aigid
title: AI-Generated Image Detection on Edge
description: Our entry, SSUPER-AIGID, detects AI-generated images and explains its verdict entirely on a phone.
img: assets/img/projects/lpcvc2026/cases/janus-generated-bicycle.png
importance: 1
category: 2026
type: award
github: https://github.com/LPCV-SSUPER-POWER/Track3-AI-Generated-Images-Detection
model: https://huggingface.co/Dayoung-space/SSUPER-AIGID
project_context: 2nd Place | LPCVC 2026 Track 3 | ECV Workshop at CVPR 2026
project_people: Dayoung Kil, Doeon Kim, and Junyoon Lee
project_affiliation: Team SSUPER_POWER, Soongsil University
project_headline: Detecting AI-generated images on a phone
project_results:
  - label: Track 3 placement
    value: 2nd
    highlight: true
  - label: Challenge score
    value: "0.725"
  - label: On-device speed
    value: 31.21 tokens/s
  - label: QNN binary
    value: 2.62 GB
project_challenge_link:
  label: LPCV Challenge
  url: https://lpcv.ai/2026LPCVC/tracks/track3/
  icon: fa-solid fa-flag-checkered
project_leaderboard_link:
  label: Official results
  url: https://lpcv.ai/2026LPCVC/winners/
  icon: fa-solid fa-ranking-star
---

<section class="project-section" markdown="1">

## The challenge

Track 3 asked for a <strong class="project-emphasis">real-or-AI-generated verdict</strong>, a score, and <strong class="project-emphasis">evidence for each forensic criterion</strong> from a model running on a phone. The overall score gives real-image detection its full weight; for AI-generated images, detection and explanation each contribute half.

<h3 class="aigid-subheading">What the model checks</h3>
<ul class="aigid-criteria-grid" aria-label="Eight forensic criteria">
  <li><i class="fa-solid fa-sun" aria-hidden="true"></i><span class="aigid-criterion-label"><span>Lighting &amp; Shadows</span><span>Consistency</span></span></li>
  <li><i class="fa-solid fa-border-all" aria-hidden="true"></i><span class="aigid-criterion-label"><span>Edges</span><span>&amp; Boundaries</span></span></li>
  <li><i class="fa-solid fa-grip" aria-hidden="true"></i><span class="aigid-criterion-label"><span>Texture</span><span>&amp; Resolution</span></span></li>
  <li><i class="fa-solid fa-cube" aria-hidden="true"></i><span class="aigid-criterion-label"><span>Perspective &amp; Spatial</span><span>Relationships</span></span></li>
  <li><i class="fa-solid fa-scale-balanced" aria-hidden="true"></i><span class="aigid-criterion-label"><span>Physical &amp;</span><span>Common Sense Logic</span></span></li>
  <li><i class="fa-solid fa-font" aria-hidden="true"></i><span class="aigid-criterion-label"><span>Text</span><span>&amp; Symbols</span></span></li>
  <li><i class="fa-solid fa-person" aria-hidden="true"></i><span class="aigid-criterion-label"><span>Human &amp; Biological</span><span>Structure Integrity</span></span></li>
  <li><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><span class="aigid-criterion-label"><span>Material &amp; Object</span><span>Details</span></span></li>
</ul>

<details class="project-scoring no_toc_section" markdown="1">
<summary>Scoring details</summary>

The detection score evaluates the overall verdict. The explanation score combines exact per-criterion matches with semantic similarity between the submitted evidence and its reference.

<a class="aigid-rules-link" href="https://lpcv.ai/2026LPCVC/tracks/track3/" target="_blank" rel="noopener noreferrer"><span>Official Track 3 evaluation rules</span><i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>
</details>

</section>

<section class="project-section" markdown="1">

## How SSUPER-AIGID works

<p>The <strong class="project-emphasis">Qwen2.5-VL-7B teacher</strong> created the training annotations; the deployed Qwen2-VL-2B runs on the phone. Each image is analyzed with <strong class="project-emphasis">three visual prompts and one text-only synthesis pass</strong> that returns structured JSON.</p>

<div class="aigid-teacher-example" aria-label="Qwen2.5-VL annotation workflow and a generated sample">
  <figure class="aigid-example-image">
    <p class="aigid-eyebrow">AI-generated image · Infinity</p>
    <img src="{{ '/assets/img/projects/lpcvc2026/cases/infinity-generated-no-fish.png' | relative_url }}" alt="AI-generated image of a steaming cauldron over a fire" data-zoomable loading="lazy">
    <figcaption>ARForensics · Infinity · sample input</figcaption>
  </figure>
  <div class="aigid-teacher-flow">
    <div class="aigid-model-label">
      <img src="{{ '/assets/img/projects/lpcvc2026/cases/qwen-mark.png' | relative_url }}" alt="" aria-hidden="true">
      <span><strong>Qwen2.5-VL-7B-Instruct</strong><small>Teacher model · 4 calls per image</small></span>
    </div>
    <div class="aigid-prompt-groups">
      <article><span>Q1 · image</span><strong>Edges · texture · materials</strong><small>3 visual criteria</small></article>
      <article><span>Q2 · image</span><strong>Physical logic · text · anatomy</strong><small>3 visual criteria</small></article>
      <article><span>Q3 · image</span><strong>Lighting · perspective</strong><small>2 visual criteria</small></article>
    </div>
    <div class="aigid-synthesis"><i class="fa-solid fa-arrow-down" aria-hidden="true"></i><span><strong>a_step2 · text-only synthesis</strong><small>Combines the three analyses into one eight-criterion JSON record</small></span></div>
    <div class="aigid-json-sample">
      <div class="aigid-json-heading"><span>Overall label</span><strong class="aigid-verdict-generated-text">AI-generated</strong><b>5 / 8 flagged</b></div>
      <ul>
        <li><b>1</b><span><strong>Lighting · Edges · Texture</strong><small>Flagged in the supplied annotation</small></span></li>
        <li><b>1</b><span><strong>Physical logic · Materials</strong><small>Flagged in the supplied annotation</small></span></li>
      </ul>
    </div>
  </div>
</div>

<p class="aigid-sample-note">This is a supplied training annotation sample, not a prediction from the final phone model. In training, three image prompts cover the eight criteria; a text-only pass consolidates their analysis.</p>
<p class="aigid-dataset-note"><strong>89,263 annotations:</strong> 44,631 generated · 44,631 real · 1 parse error. Sources include ARForensics, GenImage, SID-Set, BigGAN, ADM, SynthScars, ImageNet, and COCO.</p>

<h3 class="aigid-subheading">Four LoRA phases</h3>
<ol class="aigid-phase-grid" aria-label="Four Qwen2-VL-2B fine-tuning phases">
  <li><span class="aigid-phase-id">P1</span><h4>Overall decision</h4><p>Single-prompt training learns the real/fake verdict and compact criterion JSON; <strong class="project-emphasis">the vision tower is adapted</strong>.</p><small>60k balanced images</small></li>
  <li><span class="aigid-phase-id">P2</span><h4>Multi-prompt scoring</h4><p>Four prompt entries per image train JSON output with token loss and <strong class="project-emphasis">overall and criterion-level supervision</strong>.</p><small>10k images · 36k entries</small></li>
  <li><span class="aigid-phase-id">P3</span><h4>Visual evidence</h4><p>Image-plus-prompt examples train <strong class="project-emphasis">criterion-specific visual evidence</strong> across all eight checks.</p><small>9k image–evidence entries</small></li>
  <li><span class="aigid-phase-id">P4</span><h4>Evidence synthesis</h4><p>Text-only examples combine three analyses into the <strong class="project-emphasis">final structured JSON</strong>; training uses a warm-up, then a final pass.</p><small>8,104 entries · 75% generated</small></li>
</ol>

<div class="aigid-deployment-card">
  <figure class="aigid-qrd-photo">
    <img src="{{ '/assets/img/projects/lpcvc2026/cases/snapdragon-8-elite-qrd.jpg' | relative_url }}" alt="Snapdragon 8 Elite QRD reference phone" data-zoomable loading="lazy">
    <figcaption>Snapdragon 8 Elite QRD</figcaption>
  </figure>
  <div class="aigid-deployment-copy">
    <p class="aigid-eyebrow">On-device deployment</p>
    <h3>Two passes, fully on phone</h3>
    <p>Qwen2-VL-2B runs as QNN graphs on Snapdragon 8 Elite. Pass one writes criterion evidence; pass two returns the scored verdict and structured output.</p>
    <h4 class="aigid-quant-heading">Edge quantization</h4>
    <div class="aigid-quantization" aria-label="AIMET and QNN deployment configuration">
      <div><small>Weight quantization</small><strong>AIMET Pro 1.34 · W4A16</strong><span>4-bit weights · 16-bit activations across the vision encoder and language decoder</span></div>
      <div><small>Edge export</small><strong>Qualcomm QNN · QAIRT 2.31</strong><span>Packaged for Snapdragon 8 Elite QRD evaluation</span></div>
    </div>
    <div class="aigid-platform-brands">
      <figure><img class="aigid-snapdragon-mark" src="{{ '/assets/img/projects/lpcvc2026/cases/snapdragon-8-elite.jpg' | relative_url }}" alt="Snapdragon 8 Elite platform"><figcaption>Target device</figcaption></figure>
      <figure><img class="aigid-aihub-mark" src="{{ '/assets/img/projects/lpcvc2026/cases/qualcomm-ai-hub.png' | relative_url }}" alt="Qualcomm AI Hub"><figcaption>AI Hub evaluation</figcaption></figure>
    </div>
  </div>
</div>

<p class="aigid-doc-links"><a href="https://github.com/LPCV-SSUPER-POWER/Track3-AI-Generated-Images-Detection/blob/main/md/annotations_en.md">Annotation guide</a><a href="https://github.com/LPCV-SSUPER-POWER/Track3-AI-Generated-Images-Detection/blob/main/md/train_en.md">Training guide</a><a href="https://github.com/LPCV-SSUPER-POWER/Track3-AI-Generated-Images-Detection/blob/main/md/quantize_en.md">Deployment guide</a></p>

</section>

<section class="project-section" markdown="1">

## Results

The entry was evaluated on Snapdragon 8 Elite QRD; the table summarizes its official challenge result and on-device package.

<div class="project-table aigid-result-table" role="region" aria-label="Official Track 3 results" tabindex="0" markdown="1">

| Metric | Result | Context |
| ------ | ------ | ------- |
| Track 3 placement | 2nd place | LPCVC 2026 · Track 3 |
| Challenge score | 0.725 | Official evaluation |
| On-device throughput | 31.21 tokens/s | Snapdragon 8 Elite |
| QNN package | 2.62 GB | Quantized submission |

</div>

<h3 class="aigid-subheading">Real and AI-generated examples</h3>
<p>Eight training annotation samples: four real photographs and four AI-generated images. Labels and flagged criteria come from the supplied annotations, not final-model predictions.</p>
<div class="aigid-sample-grid" aria-label="Eight real and AI-generated annotation examples">
  <article class="aigid-sample-card">
    <header class="aigid-sample-heading"><span>01</span><div><h4>Infinity</h4><small>Real · ImageNet</small></div></header>
    <figure><img src="{{ '/assets/img/projects/lpcvc2026/cases/infinity-real-sailboat.jpg' | relative_url }}" alt="Real photograph of two people sailing" data-zoomable loading="lazy"></figure>
    <div class="aigid-sample-status"><span class="aigid-verdict-real">Real</span><span>0 / 8 criteria flagged</span></div>
  </article>
  <article class="aigid-sample-card">
    <header class="aigid-sample-heading"><span>02</span><div><h4>Infinity</h4><small>AI-generated</small></div></header>
    <figure><img src="{{ '/assets/img/projects/lpcvc2026/cases/infinity-generated-no-fish.png' | relative_url }}" alt="AI-generated image of a steaming cauldron over a fire" data-zoomable loading="lazy"></figure>
    <div class="aigid-sample-status"><span class="aigid-verdict-generated">AI-generated</span><span>5 / 8 criteria flagged</span></div>
    <p class="aigid-flag-summary">Lighting · edges · texture · physical logic · materials</p>
  </article>
  <article class="aigid-sample-card">
    <header class="aigid-sample-heading"><span>03</span><div><h4>Janus Pro</h4><small>Real · ImageNet</small></div></header>
    <figure><img src="{{ '/assets/img/projects/lpcvc2026/cases/janus-real-snake.jpg' | relative_url }}" alt="Real close-up photograph of a green snake" data-zoomable loading="lazy"></figure>
    <div class="aigid-sample-status"><span class="aigid-verdict-real">Real</span><span>0 / 8 criteria flagged</span></div>
  </article>
  <article class="aigid-sample-card">
    <header class="aigid-sample-heading"><span>04</span><div><h4>Janus Pro</h4><small>AI-generated</small></div></header>
    <figure><img src="{{ '/assets/img/projects/lpcvc2026/cases/janus-generated-bicycle.png' | relative_url }}" alt="AI-generated image showing a person with a red bicycle" data-zoomable loading="lazy"></figure>
    <div class="aigid-sample-status"><span class="aigid-verdict-generated">AI-generated</span><span>6 / 8 criteria flagged</span></div>
    <p class="aigid-flag-summary">Edges · texture · physical logic · text · human structure · materials</p>
  </article>
  <article class="aigid-sample-card">
    <header class="aigid-sample-heading"><span>05</span><div><h4>LlamaGen</h4><small>Real · ImageNet</small></div></header>
    <figure><img src="{{ '/assets/img/projects/lpcvc2026/cases/llamagen-real-planetarium.jpg' | relative_url }}" alt="Real photograph of the Zeiss Planetarium Bochum" data-zoomable loading="lazy"></figure>
    <div class="aigid-sample-status"><span class="aigid-verdict-real">Real</span><span>0 / 8 criteria flagged</span></div>
  </article>
  <article class="aigid-sample-card">
    <header class="aigid-sample-heading"><span>06</span><div><h4>LlamaGen</h4><small>AI-generated</small></div></header>
    <figure><img src="{{ '/assets/img/projects/lpcvc2026/cases/llamagen-generated-room.png' | relative_url }}" alt="AI-generated image of a room with distorted wall text" data-zoomable loading="lazy"></figure>
    <div class="aigid-sample-status"><span class="aigid-verdict-generated">AI-generated</span><span>5 / 8 criteria flagged</span></div>
    <p class="aigid-flag-summary">Edges · texture · perspective · text · materials</p>
  </article>
  <article class="aigid-sample-card">
    <header class="aigid-sample-heading"><span>07</span><div><h4>Open MAGVIT2</h4><small>Real · ImageNet</small></div></header>
    <figure><img src="{{ '/assets/img/projects/lpcvc2026/cases/open-magvit2-real-blossoms.jpg' | relative_url }}" alt="Real photograph of cherry blossoms against a blue sky" data-zoomable loading="lazy"></figure>
    <div class="aigid-sample-status"><span class="aigid-verdict-real">Real</span><span>0 / 8 criteria flagged</span></div>
  </article>
  <article class="aigid-sample-card">
    <header class="aigid-sample-heading"><span>08</span><div><h4>Open MAGVIT2</h4><small>AI-generated</small></div></header>
    <figure><img src="{{ '/assets/img/projects/lpcvc2026/cases/open-magvit2-generated-shorebird.png' | relative_url }}" alt="AI-generated image of a shorebird standing on wet sand" data-zoomable loading="lazy"></figure>
    <div class="aigid-sample-status"><span class="aigid-verdict-generated">AI-generated</span><span>5 / 8 criteria flagged</span></div>
    <p class="aigid-flag-summary">Edges · texture · physical logic · human structure · materials</p>
  </article>
</div>

</section>

<section class="project-section" markdown="1">

## BibTeX

```bibtex
@misc{ssuper_aigid_2026,
  title        = {SSUPER-AIGID: AI-Generated Image Detection on Edge Devices},
  author       = {Kil, Dayoung and Kim, Doeon and Lee, Junyoon},
  year         = {2026},
  howpublished = {ECV Workshop at CVPR 2026, Denver, CO},
  note         = {LPCVC 2026 Track 3, 2nd Place (Team SSUPER POWER) --- presented June 3, 2026},
  url          = {https://github.com/LPCV-SSUPER-POWER/Track3-AI-Generated-Images-Detection}
}
```

</section>
