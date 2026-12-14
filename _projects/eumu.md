---
layout: project
toc: true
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
project_people: Dayoung Kil and Seong-heum Kim | Soongsil University
project_primary_link:
  label: See the results
  url: https://arxiv.org/html/2609.19451v1#S3.SS3
  icon: fa-solid fa-ranking-star
  emphasized: false
---

{% include figure.liquid loading="eager" avoid_scaling=true cache_bust=true path="assets/img/projects/eumu/teaser.png" width="1774" height="887" zoomable=true alt="EUMU overview showing the MUMU challenge tasks, one shared model producing three outputs, and the first-place result" caption="EUMU combines image tagging, open-vocabulary detection, and captioning in one model; it ranked first in the MUMU Track." %}

## The challenge

The **Mobile Unified Multimodal Understanding (MUMU)** track asked each team to solve three image tasks with **one integrated model**. The submission had to stay under **500 million parameters** and **8 GB peak inference memory** on a PC.

<div class="project-task-grid">
  <div><strong>Image tagging</strong><span>Predict image quality, scene, and event labels.</span></div>
  <div><strong>Open-vocabulary detection</strong><span>Locate and label objects, including categories outside the training labels.</span></div>
  <div><strong>Image captioning</strong><span>Describe the image in a concise English sentence.</span></div>
</div>

The challenge score combines tagging Macro-F1, novel-aware detection mAP, and a caption score built from CIDEr, SPICE, and CLIPScore. These tasks reward different kinds of evidence, so EUMU lets their predictions support one another instead of running three unrelated systems.

## How EUMU works

At the center of EUMU is one **frozen Florence-2-base** model. Its shared visual features support all three tasks, with a lightweight tagging path alongside the pretrained prompt-based detection and captioning path.

<div class="project-step-list" markdown="1">

- **One shared backbone** Florence-2-base remains frozen, preserving its pretrained capabilities.
- **Three task outputs** Lightweight heads add quality, scene, and event tags; prompted inference produces detections and a caption.
- **Predictions that work together** Caption and detection results are passed forward as cues to refine later outputs.

</div>

{% include figure.liquid loading="lazy" avoid_scaling=true cache_bust=true path="assets/img/projects/eumu/pipeline.png" width="2260" height="960" zoomable=true alt="EUMU end-to-end pipeline: train lightweight tagging heads on shared Florence-2 features, run prompt-based tasks with one frozen model, then refine detections, captions, and tags in sequence" caption="The shared backbone produces initial outputs; a directed refinement pass then uses caption cues for detection, detections for captioning, and both outputs for semantic tags." %}

### 1. Train only the tagging components

<div class="project-step-list" markdown="1">

- **Three tagging heads** Predict image quality, scene, and event labels from the shared visual features.
- **Train the added components** Train the heads on the official MUMU split; keep Florence-2 frozen, with no extra training for detection or captioning.
- **Enrich sparse labels** Create quality examples with blur, noise, low light, and overexposure, and derive additional event labels from the training captions.

</div>

### 2. Recover objects with caption guidance

<div class="project-step-list" markdown="1">

- **Start with two outputs** Generate base detections and a context caption.
- **Search for missed objects** Extract object names and phrases from the caption, then use open-vocabulary detection and phrase grounding to find additional candidates.
- **Consolidate the detections** Merge candidates, discard invalid boxes, remove duplicates, and normalize labels to the evaluation vocabulary.

</div>

### 3. Refine the caption and tags

<div class="project-step-list" markdown="1">

- **Make the caption match the image** Use detected object labels to refine the context caption.
- **Adjust quality tags** Use brightness, contrast, gradients, noise, and compression artifacts as image-level cues.
- **Check scene and event tags** Combine the refined caption with detected objects, removing predictions that conflict with this evidence.

</div>

## Results

<dl class="project-metrics">
  <div><dt>Track placement</dt><dd>1st</dd></div>
  <div><dt>Official challenge score</dt><dd>17.3409</dd></div>
  <div><dt>Parameters</dt><dd>239.169M</dd></div>
  <div><dt>Peak inference memory</dt><dd>4.5 GB</dd></div>
</dl>

EUMU used **23.947 GFLOPs at 224 x 224** and met both resource limits. In separate local validation experiments, task-aware refinement improved tagging Macro-F1 from **0.4300 to 0.4634**, detection mAP from **0.195 to 0.334**, and the caption composite score from **30.49 to 30.63**. These development results are separate from the official challenge scores below.

<details markdown="1">
<summary>Official per-task leaderboard scores</summary>

<div class="project-table" role="region" aria-label="Official MUMU leaderboard scores by task" tabindex="0" markdown="1">

| Task                      | Leaderboard score |
| ------------------------- | ----------------: |
| Multi-concept tagging     |           27.1808 |
| Open-vocabulary detection |            8.2151 |
| Image captioning          |           47.3354 |

</div>

</details>
