---
layout: project
toc: true
title: Face Out
description: A web app that keeps a selected person visible while applying a mosaic to everyone else's face in a photo or video.
img: assets/img/projects/face_out.png
importance: 2
category: 2021
type: award
github: https://github.com/2021-1-SSU-CapstoneDesign/Face-Out
project_context: Soongsil University Capstone Design · 2021
---

## Demo {#demo}

<div class="project-demo">
  <div class="project-comparison">
    {% include figure.liquid loading="eager" avoid_scaling=true path="assets/img/projects/face_out_demo_in.gif" width="600" height="464" alt="Original video clip with several visible faces" caption="Original video" %}
    {% include figure.liquid loading="eager" avoid_scaling=true path="assets/img/projects/face_out_demo_out.gif" width="600" height="464" alt="Processed clip with a mosaic over faces other than the selected person" caption="Processed video" %}
  </div>

  <p class="project-demo-caption"><strong>Selected person in this demo: IU.</strong> Face Out applies a mosaic to everyone else's face in the clip.</p>
</div>

## How it works

{% include figure.liquid path="assets/img/projects/face_out_arch.png" width="757" height="453" zoomable=true alt="Face Out system architecture from media upload through face recognition and output storage" caption="The web interface sends uploaded media to the recognition and processing pipeline." %}

1. **Upload a reference.** Provide one photo of the person to keep visible, then select a photo or clip to process.
2. **Detect and compare.** The system extracts a face embedding for each detection and compares it with the reference.
3. **Apply the mosaic and export.** Faces that do not match the reference are mosaicked. Guests can download the result, and signed-in users can save it to their account.

**Photos** are processed once. **Video** is processed frame by frame, and Face Out generates a thumbnail for each clip.

<details markdown="1">
<summary>Implementation</summary>

Flask runs the recognition pipeline. SQLAlchemy and MySQL store accounts and media metadata.

</details>

## Team and recognition

- **Dayoung Kil** — frontend, backend, and face recognition
- **Seoyoon Choi** — frontend concept and recognition model
- **Sunyoung Song** — frontend, backend, and database

The project received **two honorable mentions** at Soongsil University, one at the Capstone Design Competition in September 2021 and one at the AI Convergence Competition in November 2021.
