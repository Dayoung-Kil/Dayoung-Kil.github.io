---
layout: project
title: Face Out
description: A web app that keeps a selected person visible while applying a mosaic to everyone else's face in a photo or video.
img: assets/img/projects/face_out.png
importance: 2
category: 2021
type: award
github: https://github.com/2021-1-SSU-CapstoneDesign/Face-Out
project_context: Soongsil University Capstone Design · 2021
project_people: Dayoung Kil, Seoyoon Choi, and Sunyoung Song
project_headline: Keep one face visible
project_results:
  - label: Soongsil University competitions
    value: 2 honorable mentions
project_flow:
  title: Face Out processing flow
  illustration: face-out-illustration.liquid
  steps:
    - title: Choose a reference
      illustration: reference
      description: One photo of the selected person
    - title: Match the faces
      illustration: match
      description: Compare detected faces with the reference
    - title: Export the result
      illustration: mosaic
      description: Mosaic all other faces
---

<section class="project-section" markdown="1">

## Demo {#demo}

<div class="project-demo">
  <div class="project-comparison">
    {% include figure.liquid loading="eager" avoid_scaling=true path="assets/img/projects/face_out_demo_in.gif" width="600" height="464" alt="Original video clip with several visible faces" caption="Original video" %}
    {% include figure.liquid loading="eager" avoid_scaling=true path="assets/img/projects/face_out_demo_out.gif" width="600" height="464" alt="Processed clip with a mosaic over faces other than the selected person" caption="Processed video" %}
  </div>

  <p class="project-demo-caption"><strong>Selected person in this demo: IU.</strong> Face Out applies a mosaic to everyone else's face in the clip.</p>
</div>

</section>

<section class="project-section" markdown="1">

## How it works

{% include project-flow.liquid flow=page.project_flow %}

Face Out compares each detected face with the reference photo. It <strong class="project-emphasis">mosaics faces that do not match</strong> and lets users download the result.

<details markdown="1">
<summary>Implementation</summary>

Flask runs the recognition pipeline. SQLAlchemy and MySQL store accounts and media metadata. Signed-in users can save results, and the app generates a thumbnail for each video.

{% include figure.liquid loading="lazy" avoid_scaling=true path="assets/img/projects/face_out.png" width="1433" height="972" zoomable=true alt="Face Out web app with separate fields for a reference photo and a file to process" caption="Reference photo and media upload in the original app." %}

{% include figure.liquid path="assets/img/projects/face_out_arch.png" width="757" height="453" zoomable=true alt="Face Out system architecture from media upload through face recognition and output storage" caption="The web interface sends uploaded media to the recognition and processing pipeline." %}

</details>

</section>

<section class="project-section" markdown="1">

## Team and recognition

- **Dayoung Kil** — frontend, backend, and face recognition
- **Seoyoon Choi** — frontend concept and recognition model
- **Sunyoung Song** — frontend, backend, and database

The project received <strong class="project-emphasis">two honorable mentions</strong> at Soongsil University, one at the Capstone Design Competition in September 2021 and one at the AI Convergence Competition in November 2021.

</section>
