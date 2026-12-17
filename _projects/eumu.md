---
layout: project
title: Efficient Unified Multimodal Understanding
description: One compact model that tags images, detects open-vocabulary objects, and writes captions by sharing visual features and refining predictions across tasks.
img: assets/img/projects/eumu/teaser.png
importance: 1
category: 2026
type: award
project_style: eumu
paper: https://arxiv.org/abs/2609.19451
paper_label: arXiv
paper_icon: ai ai-arxiv
github: https://github.com/Dayoung-Kil/EUMU
model: https://huggingface.co/Dayoung-space/EUMU
project_context: 1st Place | MUMU Track | 8th LSVOS Challenge at ECCV 2026
project_people: Dayoung Kil and Seong-heum Kim
project_affiliation: Soongsil University
project_headline: "Three vision tasks, one model"
project_abstract: >-
  The Mobile Unified Multimodal Understanding (MUMU) Challenge requires a single efficient model to jointly perform multi-concept image tagging, open-vocabulary object detection, and image captioning. We present Efficient Unified Multimodal Understanding (EUMU), the winning solution for the MUMU Track of the 8th LSVOS Challenge. EUMU builds on a shared pretrained multimodal model, using its prompt-based capabilities for detection and captioning and training lightweight heads on shared visual features to predict quality, scene, and event tags. Rather than treating the three tasks independently, EUMU applies task-aware inference refinement by reusing task outputs as cross-task cues. For detection, caption cues help recover objects missed by the initial detection. For captioning, detection cues help refine the caption to better reflect the detected objects. For tagging, image statistics refine quality predictions, while caption and detection cues refine scene and event predictions. This design unifies all three tasks within a single model while satisfying the challenge's resource constraints. EUMU contains 239.169M parameters, requires 23.947 GFLOPs, uses 4.5 GB of peak inference memory, and achieves a final challenge score of 17.3409.
project_results:
  - label: MUMU Track placement
    value: 1st
    highlight: true
  - label: Official challenge score
    value: "17.3409"
  - label: Peak memory
    value: 4.5 GB
project_examples:
  - title: Live concert
    input: assets/img/projects/eumu/viz/01_band_concert_stage_input.jpg
    detection: assets/img/projects/eumu/viz/01_band_concert_stage_detection.jpg
    quality: [Overexposure, Low light, Low contrast]
    scene: Stage
    events: [Concert, Performance]
    caption: The image shows a band performing on a stage. The stage is lit up with red and yellow lights, creating a dramatic atmosphere. The band members are playing various instruments.
  - title: Hawaiian dance performance
    input: assets/img/projects/eumu/viz/08_festival_dance_stage_input.jpg
    detection: assets/img/projects/eumu/viz/08_festival_dance_stage_detection.jpg
    quality: [Good]
    scene: Stage
    events: [Festival, Parade]
    caption: The image shows a group of four young women and a man performing a traditional Hawaiian dance. They are wearing black and white skirts with fringes and white pom-poms hanging.
  - title: Guitar performance
    input: assets/img/projects/eumu/viz/02_guitar_performance_stage_input.jpg
    detection: assets/img/projects/eumu/viz/02_guitar_performance_stage_detection.jpg
    quality: [Low contrast, Low light]
    scene: Stage
    events: [Concert, Party, Performance]
    caption: The image shows a young man playing an electric guitar on a stage. He is wearing a red plaid shirt and a black fedora. He has long blonde hair.
  - title: Wedding in a park
    input: assets/img/projects/eumu/viz/06_wedding_bride_park_input.jpg
    detection: assets/img/projects/eumu/viz/06_wedding_bride_park_detection.jpg
    quality: [Motion blur, Good]
    scene: Park
    events: [Wedding]
    caption: The image shows a young woman standing on a yellow pedestal in a park. She is wearing a long white dress with a lace overlay and a long train.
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
project_challenge_link:
  label: MUMU Challenge
  url: https://lsvos.github.io/mumu
  icon: fa-solid fa-flag-checkered
project_leaderboard_link:
  label: Official leaderboard
  url: https://www.codabench.org/competitions/17842/#/results-tab
  icon: fa-solid fa-ranking-star
---

<section class="project-section" markdown="1">

## The challenge

At the **8th LSVOS Challenge at ECCV 2026**, the **MUMU (Mobile Unified Multimodal Understanding) Track** evaluated <strong class="project-emphasis">one compact model</strong> on three tasks for the same image: multi-concept tagging, open-vocabulary object detection, and image captioning. Each submission had to stay below <strong class="project-emphasis">500M parameters</strong> and <strong class="project-emphasis">8 GB peak inference memory</strong> on a PC. The example below shows how one baseball image is scored across all three tasks.

<div class="eumu-challenge-demo" aria-label="Three challenge tasks applied to one baseball image">
  <div class="eumu-challenge-source">
    <p class="eumu-eyebrow"><i class="fa-solid fa-image" aria-hidden="true"></i> Input · one shared image</p>
    <img src="{{ '/assets/img/projects/eumu/viz/04_baseball_sports_event_input.jpg' | relative_url }}" alt="A baseball game used as the shared image for all three challenge tasks" data-zoomable loading="lazy">
    <p>One image, three predictions</p>
  </div>
  <span class="eumu-challenge-connector" aria-hidden="true">&rarr;</span>
  <div class="eumu-challenge-output-panel">
    <p class="eumu-eyebrow"><i class="fa-solid fa-list-check" aria-hidden="true"></i> Outputs · evaluated together</p>
    <div class="eumu-challenge-outputs">
      <article>
        <p class="eumu-task-label"><i class="fa-solid fa-tags" aria-hidden="true"></i> Image tagging</p>
        <div class="eumu-challenge-tags"><span>Good quality</span><span>Stadium</span><span>Sports event</span></div>
        <p>Quality · scene · event</p>
      </article>
      <article>
        <p class="eumu-task-label"><i class="fa-solid fa-bullseye" aria-hidden="true"></i> Open-vocabulary detection</p>
        <div class="eumu-challenge-object-list" aria-label="Objects queried in the baseball image"><span>Person</span><span>Bat</span><span>Glove</span><span>Ball</span></div>
        <p>Find objects beyond fixed training labels</p>
      </article>
      <article class="eumu-challenge-caption">
        <p class="eumu-task-label"><i class="fa-solid fa-quote-left" aria-hidden="true"></i> Image captioning</p>
        <blockquote><p>The image shows a baseball game in progress. The batter is at home plate and is in the process of swinging at a pitch.</p></blockquote>
      </article>
    </div>
  </div>
</div>

The track combines tagging <strong class="project-emphasis">Macro-F1</strong>, novel-aware detection mAP, and caption metrics (CIDEr, SPICE, and CLIPScore).

</section>

<section class="project-section" markdown="1">

## How EUMU works

{% include eumu-method.liquid %}

A <strong class="project-emphasis">frozen Florence-2-base backbone</strong> shares visual features across all three tasks. Caption cues recover missed objects, and detections drive <strong class="project-emphasis">cross-task refinement</strong> of captions and tags.

### Model and refinement details

- <strong class="project-emphasis">Train lightweight tagging heads</strong> on the official split. Augment quality labels with blur, noise, low light, and overexposure, and derive extra event labels from captions.
- <strong class="project-emphasis">Use caption cues</strong> to propose objects for open-vocabulary detection and phrase grounding. Merge boxes, remove duplicates, and normalize labels.
- <strong class="project-emphasis">Refine predictions across tasks</strong> with object labels and image statistics for quality, scene, and event tags.

</section>

<section class="project-section" markdown="1">

## Results

EUMU met both resource limits with <strong class="project-emphasis">239.169M parameters</strong> and <strong class="project-emphasis">4.5 GB</strong> peak inference memory.

{% include eumu-results.liquid examples=page.project_examples %}

### Leaderboard and validation details

<h3 class="eumu-subsection-heading">Local validation</h3>

At 224 × 224, inference used 23.947 GFLOPs. Task-aware refinement improved tagging Macro-F1 from 0.4300 to <strong class="project-emphasis">0.4634</strong>, detection mAP from 0.195 to <strong class="project-emphasis">0.334</strong>, and the caption composite score from 30.49 to <strong class="project-emphasis">30.63</strong>.

<h3 class="eumu-subsection-heading" id="official-leaderboard">MUMU scores</h3>

<div class="project-table" role="region" aria-label="Official MUMU leaderboard scores by task" tabindex="0" markdown="1">

| Metric | Multi-concept tagging | Open-vocabulary detection | Image captioning |
| ------ | --------------------: | ------------------------: | ---------------: |
| Score  |               27.1808 |                    8.2151 |          47.3354 |

</div>

</section>

<section class="project-section" markdown="1">

## BibTeX

```bibtex
@article{kil2026eumu,
  title         = {Efficient Unified Multimodal Understanding (EUMU): Winning Solution for the MUMU Track at the 8th LSVOS Challenge},
  author        = {Kil, Dayoung and Kim, Seong-heum},
  journal       = {arXiv preprint arXiv:2609.19451},
  year          = {2026},
  doi           = {10.48550/arXiv.2609.19451},
  url           = {https://arxiv.org/abs/2609.19451}
}
```

</section>
