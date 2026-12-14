---
layout: project
title: Face Out
description: A web app that keeps one selected person visible while blurring everyone else in a photo or video.
img: assets/img/projects/face_out.png
importance: 2
category: 2021
type: award
github: https://github.com/2021-1-SSU-CapstoneDesign/Face-Out
project_context: Soongsil University Capstone Design · 2021
project_primary_link:
  label: See the demo
  url: "#demo"
---

## Demo

<div class="project-comparison">
  {% include figure.liquid loading="eager" avoid_scaling=true path="assets/img/projects/face_out_demo_in.gif" alt="Original video clip with several visible faces" caption="Original video" %}
  {% include figure.liquid loading="eager" avoid_scaling=true path="assets/img/projects/face_out_demo_out.gif" alt="The same video with all faces except the selected person's blurred" caption="Processed video" %}
</div>

The demo shows how Face Out keeps the **selected person visible** while blurring the other detected faces.

## How it works

{% include figure.liquid path="assets/img/projects/face_out_arch.png" class="project-figure-compact" alt="Face Out system architecture from media upload through face recognition and output storage" caption="The web interface sends uploaded media to the recognition and processing pipeline." %}

1. **Upload a reference.** Provide one photo of the person to keep visible, then select a photo or clip to process.
2. **Detect and compare.** The system extracts a face embedding for each detection and compares it with the reference.
3. **Blur and export.** Faces that do not match are blurred. Guests can download the result and signed-in users can save it to their account.

**Photos** are processed once. **Video** is processed frame by frame, and Face Out generates a thumbnail for each clip.

<details markdown="1">
<summary>Implementation</summary>

Flask runs the recognition pipeline. SQLAlchemy and MySQL store accounts and media metadata.

</details>

## Team and recognition

- **Dayoung Kil (길다영)** — frontend, backend, and face recognition
- **Seoyoon Choi (최서윤)** — frontend concept and recognition model
- **Sunyoung Song (송선영)** — frontend, backend, and database

The project received **two honorable mentions** at Soongsil University, one at the Capstone Design Competition in September 2021 and one at the AI Convergence Competition in November 2021.
