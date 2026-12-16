---
layout: project
title: Efficient Unified Multimodal Understanding
description: One compact model that tags images, detects open-vocabulary objects, and writes captions by sharing visual features and refining predictions across tasks.
img: assets/img/projects/eumu/teaser.png
importance: 1
category: 2026
type: award
paper: https://arxiv.org/abs/2609.19451
github: https://github.com/Dayoung-Kil/EUMU
model: https://huggingface.co/Dayoung-space/EUMU
project_context: 1st Place | MUMU Track | 8th LSVOS Challenge at ECCV 2026
project_people: Dayoung Kil and Seong-heum Kim
project_affiliation: Soongsil University
project_headline: Three vision tasks, one model
project_results:
  - label: MUMU Track placement
    value: 1st
  - label: Official challenge score
    value: "17.3409"
  - label: Peak memory
    value: 4.5 GB
project_flow:
  title: EUMU at a glance
  illustration: eumu-illustration.liquid
  steps:
    - title: Encode the image
      illustration: input
      description: Shared Florence-2 features
    - title: Predict
      illustration: outputs
      description: Tags, detections, and a caption
    - title: Refine across tasks
      illustration: detections
      description: Reuse cues from other tasks
project_primary_link:
  label: See the results
  url: https://arxiv.org/html/2609.19451v1#S3.SS3
  icon: fa-solid fa-ranking-star
---

<section class="project-section" markdown="1">

## The challenge

The **Mobile Unified Multimodal Understanding (MUMU)** track asked each team to solve three image tasks with **one integrated model**. The submission had to stay under **500 million parameters** and **8 GB peak inference memory** on a PC.

<div class="project-task-grid">
  <div>
    <strong>Image tagging</strong>
    <div class="project-task-example">
      <dl class="project-task-tags">
        <div><dt>Quality</dt><dd>Good</dd></div>
        <div><dt>Scene</dt><dd>Stadium</dd></div>
        <div><dt>Event</dt><dd>Sports event</dd></div>
      </dl>
    </div>
    <span>Label image quality, scene, and event.</span>
  </div>
  <div>
    <strong>Open-vocabulary detection</strong>
    <div class="project-task-example">
      {% include eumu-illustration.liquid variant="detections" %}
    </div>
    <span>Locate objects, including categories outside the training labels.</span>
  </div>
  <div>
    <strong>Image captioning</strong>
    <div class="project-task-example">
      <blockquote>
        <p>The image shows a baseball game in progress. The batter is at home plate in the process of swinging at a pitch.</p>
      </blockquote>
    </div>
    <span>Describe the scene in natural language.</span>
  </div>
</div>

The track scores tagging Macro-F1, novel-aware detection mAP, and caption quality using CIDEr, SPICE, and CLIPScore.

</section>

<section class="project-section" markdown="1">

## How EUMU works

{% include project-flow.liquid flow=page.project_flow %}

A <strong class="project-emphasis">frozen Florence-2-base backbone</strong> shares visual features across all three tasks. Caption cues recover missed objects, and the detections help refine the caption and tags.

<details markdown="1">
<summary>Model and refinement details</summary>

{% include figure.liquid loading="lazy" avoid_scaling=true cache_bust=true path="assets/img/projects/eumu/pipeline.png" width="2260" height="960" zoomable=true alt="EUMU end-to-end pipeline: train lightweight tagging heads on shared Florence-2 features, run prompt-based tasks with one frozen model, then refine detections, captions, and tags in sequence" caption="The shared backbone produces initial outputs; a directed refinement pass then uses caption cues for detection, detections for captioning, and both outputs for semantic tags." %}

- Train only the tagging heads on the official split. Augment quality labels with blur, noise, low light, and overexposure, and derive extra event labels from captions.
- Use the caption to propose objects for open-vocabulary detection and phrase grounding. Merge boxes, remove duplicates, and normalize labels.
- Refine captions with object labels. Use image statistics for quality tags and filter scene and event predictions with caption and detection cues.

</details>

</section>

<section class="project-section" markdown="1">

## Results

EUMU met both resource limits with <strong class="project-emphasis">239.169M parameters</strong> and <strong class="project-emphasis">4.5 GB</strong> peak inference memory.

{% include figure.liquid loading="lazy" avoid_scaling=true cache_bust=true path="assets/img/projects/eumu/qualitative.png" width="1800" height="953" zoomable=true alt="Eight input images with their predicted tags, object detections, and captions" caption="Examples of EUMU's three outputs across different scenes." %}

<details markdown="1">
<summary>Leaderboard and validation details</summary>

### Local validation

At 224 × 224, inference used 23.947 GFLOPs. Task-aware refinement improved tagging Macro-F1 from 0.4300 to 0.4634, detection mAP from 0.195 to 0.334, and the caption composite score from 30.49 to 30.63.

### MUMU scores {#official-leaderboard}

<div class="project-table" role="region" aria-label="Official MUMU leaderboard scores by task" tabindex="0" markdown="1">

| Task                      | Leaderboard score |
| ------------------------- | ----------------: |
| Multi-concept tagging     |           27.1808 |
| Open-vocabulary detection |            8.2151 |
| Image captioning          |           47.3354 |

</div>

{% include figure.liquid loading="lazy" avoid_scaling=true cache_bust=true path="assets/img/projects/eumu/teaser.png" width="1774" height="887" zoomable=true alt="EUMU overview showing the MUMU challenge tasks, one shared model producing three outputs, and the first-place result" caption="EUMU combines image tagging, open-vocabulary detection, and captioning in one model; it ranked first in the MUMU Track." %}

</details>

</section>
