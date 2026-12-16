---
layout: project
title: Lightweight Room Layout Estimation
description: A compact model that reconstructs the 3D layout of a room from a single panorama.
img: assets/img/projects/room_layout.png
importance: 3
category: 2022
type: publication
github: https://github.com/Dayoung-Kil/Lightweight-Deep-Learning-for-Room-Layout-Estimation-with-a-Single-Panoramic-Image
paper: https://ieeexplore.ieee.org/document/10003901
project_context: IEEE ICCAS · Busan, 2022
project_people: Dayoung Kil and Seong-heum Kim
project_affiliation: Soongsil University
project_headline: Room reconstruction at half the model size
project_results:
  - label: Fewer parameters
    value: 54%
  - label: 2D IoU
    value: "85.07"
project_flow:
  title: Panorama to room layout
  illustration: room-layout-illustration.liquid
  steps:
    - title: Align the panorama
      illustration: panorama
      description: HorizonNet alignment
    - title: Predict boundaries
      illustration: boundaries
      description: MnasNet and GRU
    - title: Reconstruct the room
      illustration: reconstruction
      description: 3D walls, floor, and ceiling
---

<section class="project-section" markdown="1">

## Approach

{% include project-flow.liquid flow=page.project_flow %}

We kept HorizonNet's panorama alignment and 3D reconstruction, replacing its ResNet-50 and LSTM with <strong class="project-emphasis">MnasNet and a GRU</strong> to predict room boundaries with fewer parameters.

<details markdown="1">
<summary>Backbone search space</summary>

We searched the channel and repeat counts of six inverted-residual blocks. The GRU uses fewer gates and states than the original LSTM.

{% include figure.liquid path="assets/img/projects/room_layout_arch.png" width="2368" height="862" alt="Factorized MnasNet search space for six inverted-residual blocks" zoomable=true caption="The search varied kernel size, stride, expansion ratio, repeat count, and output channels." %}

</details>

</section>

<section class="project-section" markdown="1">

## Results

The compact model trades **2 points of 2D IoU** for <strong class="project-emphasis">54% fewer parameters</strong>.

{% include figure.liquid loading="lazy" avoid_scaling=true path="assets/img/projects/room_layout.png" width="1180" height="901" zoomable=true alt="Two panoramas and their reconstructed 3D room layouts" caption="Input panoramas and the corresponding 3D reconstructions." %}

<div class="project-table room-layout-results" role="region" aria-label="Room layout results" tabindex="0">
  <table>
    <thead>
      <tr>
        <th scope="col">Model</th>
        <th scope="col">Parameters</th>
        <th scope="col">2D IoU</th>
        <th scope="col">3D IoU</th>
        <th scope="col">MSE</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">HorizonNet</th>
        <td>81.6 M</td>
        <td>87.07</td>
        <td>84.53</td>
        <td>0.18</td>
      </tr>
      <tr class="project-result">
        <th scope="row">MnasNet + GRU</th>
        <td><strong class="project-emphasis">37.6 M</strong></td>
        <td>85.07</td>
        <td>81.89</td>
        <td>0.21</td>
      </tr>
    </tbody>
  </table>
</div>

<details markdown="1">
<summary>Ablation results</summary>

We trained on Stanford2D3D and PanoContext and inspected reconstructions from RICOH THETA Z1 panoramas.

MnasNet accounts for most of the parameter savings. Adding the GRU further lowers the model size and improves MSE compared with MnasNet paired with the LSTM.

<div class="project-table" role="region" aria-label="Room layout ablation results" tabindex="0" markdown="1">

| Model            | Parameters | FLOPs |  MSE |
| ---------------- | ---------: | ----: | ---: |
| ResNet-50 + LSTM |     81.6 M | 71.83 | 0.18 |
| MnasNet + LSTM   |     40.4 M | 59.19 | 0.23 |
| MnasNet + GRU    |     37.6 M | 58.48 | 0.21 |

</div>

</details>

<p class="project-note">Supported by the National Research Foundation of Korea (MSIT), grant NRF-2021R1G1A1009828.</p>

</section>
