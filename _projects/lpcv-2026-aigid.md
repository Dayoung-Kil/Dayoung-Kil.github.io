---
layout: project
title: AI-Generated Image Detection on Edge
description: Our entry, SSUPER-AIGID, detects AI-generated images and explains its verdict entirely on a phone.
img: assets/img/projects/lpcv_challenge.png
importance: 1
category: 2026
type: award
github: https://github.com/LPCV-SSUPER-POWER/Track3-AI-Generated-Images-Detection
model: https://huggingface.co/Dayoung-space/SSUPER-AIGID
project_context: 2026 IEEE Low-Power Computer Vision Challenge · Track 3
project_people: Dayoung Kil, Doeon Kim, and Junyoon Lee
project_affiliation: Team SSUPER_POWER, Soongsil University
project_headline: Image forensics on a phone
project_results:
  - label: Track 3 placement
    value: 2nd
  - label: Challenge score
    value: "0.725"
  - label: On-device throughput
    value: 31.21 tokens/s
project_flow:
  title: Training to deployment
  illustration: edge-illustration.liquid
  steps:
    - title: Annotate training images
      illustration: annotation
      description: Evidence for eight forensic criteria
    - title: Fine-tune
      illustration: training
      description: Four LoRA phases on Qwen2-VL-2B
    - title: Run on Snapdragon
      illustration: inference
      description: Quantized inference on the phone
project_primary_link:
  label: See the results
  url: https://lpcv.ai/2026LPCVC/winners/
  icon: fa-solid fa-ranking-star
---

<section class="project-section" markdown="1">

## What the challenge asked for

LPCVC evaluates computer vision models on hardware with limited compute. The 2026 challenge took place at the **ECV Workshop at CVPR**, with sponsorship from Qualcomm.

- **What to predict.** Give a real or AI-generated verdict, plus a score and written evidence for each of **eight forensic criteria**.
- **Where it had to run.** The complete model had to run on a **Snapdragon 8 Elite** phone at **more than 15 tokens/s**.

<details class="project-scoring no_toc_section" markdown="1">
<summary>Forensic criteria and scoring</summary>

### Eight forensic criteria

<ul class="project-criteria-list">
  <li>Lighting and shadows</li>
  <li>Edges and boundaries</li>
  <li>Texture and resolution</li>
  <li>Perspective and spatial relationships</li>
  <li>Physical plausibility</li>
  <li>Text and symbols</li>
  <li>Human and biological structure</li>
  <li>Materials and object details</li>
</ul>

### How each image is scored

- **Real image:** 100% detection score.
- **AI-generated image:** 50% detection score + 50% explanation score.

The **detection score** checks the overall verdict. The **explanation score** gives equal weight to exact matches on the eight criteria and how closely the written evidence matches the reference in meaning.

[Official Track 3 evaluation rules](https://lpcv.ai/2026LPCVC/tracks/track3/)

</details>

</section>

<section class="project-section" markdown="1">

## Our approach

{% include project-flow.liquid flow=page.project_flow %}

A teacher model annotated <strong class="project-emphasis">89,263 images</strong>. We fine-tuned **Qwen2-VL-2B** with four LoRA phases and compiled it for **Snapdragon 8 Elite**. On the phone, one pass writes evidence and the next produces the scored verdict.

<details markdown="1">
<summary>Training and deployment</summary>

### Training data {#annotation-and-dataset-sources}

Qwen2.5-VL-7B made three visual checks and one text synthesis pass. The dataset was roughly half real and half AI-generated. The teacher received an artifact-search hint for known generated images.

- **AI-generated:** ARForensics, GenImage, SID-Set, and SynthScars.
- **Real:** ImageNet, COCO train2017, and the real split of SID-Set.

{% include figure.liquid loading="lazy" avoid_scaling=true cache_bust=true path="assets/img/projects/lpcvc2026/01_training_data_visual_evidence.png" width="640" height="635" zoomable=true alt="Real and AI-generated images go through three visual checks and one text synthesis pass to produce annotated training examples" caption="Qwen2.5-VL-7B combines three visual analyses with a text-only synthesis pass to produce criterion-level scores and written evidence." %}

### LoRA fine-tuning {#four-phase-lora-training}

The four phases teach detection, prompt consistency, evidence writing, and JSON formatting. The vision encoder is adapted in P1 and then frozen. Each LoRA adapter is merged before the next phase, and the auxiliary classification heads are removed before deployment.

{% include figure.liquid loading="lazy" avoid_scaling=true cache_bust=true path="assets/img/projects/lpcvc2026/02_four_phase_lora_training.png" width="797" height="635" zoomable=true alt="LoRA phases P1 through P4 train detection, prompt consistency, evidence, and JSON formatting before producing the merged model" caption="Sequential LoRA fine-tuning adapts Qwen2-VL-2B to detect artifacts, handle prompt variants, write evidence, and produce scored JSON." %}

### Deployment {#quantization-and-compilation}

Calibrate the vision encoder on COCO and the language model on LLaVA instruction examples. Use AIMET to quantize them to W8A16 and W4A16 respectively, then export through ONNX and compile to QNN.

{% include figure.liquid loading="lazy" avoid_scaling=true cache_bust=true path="assets/img/projects/lpcvc2026/03_compile_for_snapdragon.png" width="694" height="635" zoomable=true alt="The quantized components are exported through ONNX and compiled to QNN for two-pass inference on Snapdragon" caption="The vision encoder (W8A16) and language model (W4A16) are compiled into QNN graphs for two-pass inference on the Snapdragon 8 Elite NPU." %}

### Pipeline and guides {#full-pipeline-and-implementation-guides}

{% include figure.liquid loading="lazy" avoid_scaling=true cache_bust=true path="assets/img/projects/lpcvc2026/approach_pipeline_full.png" width="2172" height="724" zoomable=true alt="End-to-end pipeline from teacher annotation through four-phase LoRA training to Snapdragon deployment" caption="The SSUPER-AIGID pipeline connects teacher-generated annotations, four-phase LoRA fine-tuning, and two-pass inference on Snapdragon." %}

[Annotation guide](https://github.com/LPCV-SSUPER-POWER/Track3-AI-Generated-Images-Detection/blob/main/md/annotations_en.md) · [Training guide](https://github.com/LPCV-SSUPER-POWER/Track3-AI-Generated-Images-Detection/blob/main/md/train_en.md) · [Deployment guide](https://github.com/LPCV-SSUPER-POWER/Track3-AI-Generated-Images-Detection/blob/main/md/quantize_en.md)

</details>

</section>

<section class="project-section" markdown="1">

## Results

The **2.6 GB QNN binary** reached <strong class="project-emphasis">31.21 tokens/s</strong> on Snapdragon 8 Elite, more than twice the challenge's 15 tokens/s minimum.

{% include figure.liquid loading="lazy" avoid_scaling=true cache_bust=true path="assets/img/projects/lpcvc2026/ai-detection-on-edge-2nd-place.png" width="1774" height="887" zoomable=true alt="Track 3 results with an example of a phone displaying an AI-generated verdict and forensic scores" caption="SSUPER-AIGID placed second in Track 3 while running on a phone." %}

</section>
