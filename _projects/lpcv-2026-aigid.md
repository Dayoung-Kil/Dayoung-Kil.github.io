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
project_people: Dayoung Kil, Doeon Kim, and Junyoon Lee · Team SSUPER_POWER, VIP Lab, Soongsil University
project_primary_link:
  label: See the results
  url: https://lpcv.ai/2026LPCVC/winners/
  icon: fa-solid fa-ranking-star
  emphasized: false
---

{% include figure.liquid loading="eager" avoid_scaling=true cache_bust=true path="assets/img/projects/lpcvc2026/ai-detection-on-edge-2nd-place.png" class="project-cover" width="1774" height="887" zoomable=true alt="SSUPER-AIGID placed second in LPCVC 2026 Track 3 with a 0.725 score and 31.21 tokens per second on Snapdragon 8 Elite" caption="SSUPER-AIGID placed second in Track 3 (AI-Generated Image Detection) at the 2026 IEEE Low-Power Computer Vision Challenge." %}

## What the challenge asked for

LPCVC evaluates computer vision models on hardware with limited compute. The 2026 challenge took place at the **ECV Workshop at CVPR**, with sponsorship from Qualcomm.

- **What to predict.** Give a real or AI-generated verdict, plus a score and written evidence for each of **eight forensic criteria**.
- **Where it had to run.** The complete model had to run on a **Snapdragon 8 Elite** phone at **more than 15 tokens/s**.

<details class="project-scoring" markdown="1">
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

## Our approach

<details markdown="1">
<summary>View the full pipeline</summary>

{% include figure.liquid loading="lazy" avoid_scaling=true cache_bust=true path="assets/img/projects/lpcvc2026/approach_pipeline_full.png" width="2172" height="724" zoomable=true alt="End-to-end pipeline from teacher annotation through four-phase LoRA training to Snapdragon deployment" caption="The SSUPER-AIGID pipeline connects teacher-generated annotations, four-phase LoRA fine-tuning, and two-pass inference on Snapdragon." %}

</details>

### 1. Build training data with visual evidence

To teach the model which visual clues support a verdict, we used **Qwen2.5-VL-7B** to annotate **89,263 images**. About half were real and half were AI-generated.

{% include figure.liquid loading="lazy" avoid_scaling=true cache_bust=true path="assets/img/projects/lpcvc2026/01_training_data_visual_evidence.png" class="project-figure-step" width="640" height="635" zoomable=true alt="Real and AI-generated images go through three visual checks and one text synthesis pass to produce annotated training examples" caption="Qwen2.5-VL-7B combines three visual analyses with a text-only synthesis pass to produce criterion-level scores and written evidence." %}

<div class="project-step-list" markdown="1">

1. **Inspect the image in three passes**
   One pass checks edges, texture, and materials. Another checks physics, text, and anatomy. The third checks lighting and perspective.
2. **Combine the observations**
   A fourth pass reads the three analyses as text and records the overall assessment, criterion scores, and written evidence.
3. **Prepare four training sets**
   Adapt the records for detection, prompt consistency, evidence writing, and JSON formatting.

</div>

<details markdown="1">
<summary>Dataset sources</summary>

- **AI-generated images:** ARForensics, GenImage, SID-Set, and SynthScars.
- **Real images:** ImageNet, COCO train2017, and the real split of SID-Set.

During annotation, the teacher received a hint on known AI-generated images to help it identify specific artifacts.

</details>

### 2. Teach the compact model four skills in sequence

We fine-tuned **Qwen2-VL-2B** in four LoRA phases. Each adapter was merged into the model before the next phase.

{% include figure.liquid loading="lazy" avoid_scaling=true cache_bust=true path="assets/img/projects/lpcvc2026/02_four_phase_lora_training.png" class="project-figure-step" width="797" height="635" zoomable=true alt="LoRA phases P1 through P4 train detection, prompt consistency, evidence, and JSON formatting before producing the merged model" caption="Sequential LoRA fine-tuning adapts Qwen2-VL-2B to detect artifacts, handle prompt variants, write evidence, and produce scored JSON." %}

<div class="project-step-list" markdown="1">

- **P1 · Detect artifacts**
  Predict the criterion scores and overall verdict from a single image prompt. The vision encoder is adapted in this phase.
- **P2 · Handle different prompts**
  Use **four prompt variants per image** to supervise both the overall verdict and the criterion scores across different phrasings.
- **P3 · Write the evidence**
  Describe the observations or artifacts for each criterion in free-form text.
- **P4 · Format the final answer**
  Turn the written analysis into scored JSON. Start with a warm-up, then fine-tune briefly at a lower learning rate.

</div>

The **vision encoder stays frozen after P1**. The extra classification heads used to supervise P1 and P2 are removed before deployment.

### 3. Compile the model for Snapdragon

We compressed the merged model and compiled it for the **Snapdragon 8 Elite NPU**.

{% include figure.liquid loading="lazy" avoid_scaling=true cache_bust=true path="assets/img/projects/lpcvc2026/03_compile_for_snapdragon.png" class="project-figure-step" width="694" height="635" zoomable=true alt="The quantized components are exported through ONNX and compiled to QNN for two-pass inference on Snapdragon" caption="The vision encoder (W8A16) and language model (W4A16) are compiled into QNN graphs for two-pass inference on the Snapdragon 8 Elite NPU." %}

<div class="project-step-list" markdown="1">

1. **Calibrate**
   Use COCO images for the vision encoder and LLaVA instruction examples for the language model.
2. **Quantize**
   Apply AIMET's **W8A16** profile to the vision encoder and **W4A16** to the language model. The profiles target 8-bit and 4-bit weights respectively, both with 16-bit activations.
3. **Compile**
   Export both components through ONNX, compile them to **QNN graphs**, and package them for submission.

</div>

The model runs **two passes on the phone**. It reads the image to write evidence, then turns that analysis into scored JSON.

[Annotation guide](https://github.com/LPCV-SSUPER-POWER/Track3-AI-Generated-Images-Detection/blob/main/md/annotations_en.md) · [Training guide](https://github.com/LPCV-SSUPER-POWER/Track3-AI-Generated-Images-Detection/blob/main/md/train_en.md) · [Deployment guide](https://github.com/LPCV-SSUPER-POWER/Track3-AI-Generated-Images-Detection/blob/main/md/quantize_en.md)

## Results

<dl class="project-metrics">
  <div><dt>Track 3 placement</dt><dd>2nd</dd></div>
  <div><dt>Challenge score</dt><dd>0.725</dd></div>
  <div><dt>On-device throughput</dt><dd>31.21 tokens/s</dd></div>
  <div><dt>QNN binary size</dt><dd>2.6 GB</dd></div>
</dl>
