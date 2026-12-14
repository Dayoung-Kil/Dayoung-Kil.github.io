---
layout: project
toc: true
title: Lightweight Room Layout Estimation
description: A compact model that reconstructs the 3D layout of a room from a single panorama.
img: assets/img/projects/room_layout.png
importance: 3
category: 2022
type: publication
github: https://github.com/Dayoung-Kil/Lightweight-Deep-Learning-for-Room-Layout-Estimation-with-a-Single-Panoramic-Image
paper: https://ieeexplore.ieee.org/document/10003901
project_context: IEEE ICCAS · Busan, 2022
project_people: Dayoung Kil and Seong-heum Kim · VIP Lab, Soongsil University
---

<div class="room-layout-teaser">
  {% include figure.liquid loading="eager" path="assets/img/projects/room_layout.png" width="1180" height="901" zoomable=true alt="Room panorama and its reconstructed three-dimensional layout" caption="From one panorama to a 3D estimate of the room's walls, floor, and ceiling." %}
</div>

## Approach

HorizonNet's feature extractor is costly on embedded hardware. We kept its panorama alignment and 3D reconstruction stages and **replaced the feature extractor** that predicts the room boundaries.

- **Backbone.** We replaced ResNet-50 with **MnasNet** and searched the channel and repeat counts of six inverted-residual blocks.
- **Sequence model.** We replaced the LSTM with a **GRU**, which uses fewer gates and states to model the boundary sequence.

<details markdown="1">
<summary>Backbone search space</summary>

{% include figure.liquid path="assets/img/projects/room_layout_arch.png" width="2368" height="862" alt="Factorized MnasNet search space for six inverted-residual blocks" zoomable=true caption="The search varied kernel size, stride, expansion ratio, repeat count, and output channels." %}

</details>

## Results

The compact model uses **54% fewer parameters**, with a **2-point drop in 2D IoU**.

We trained on Stanford2D3D and PanoContext and inspected 3D reconstructions on RICOH THETA Z1 panoramas.

<div class="project-table room-layout-results" role="region" aria-label="Room layout results" tabindex="0" markdown="1">

| Metric     | HorizonNet | MnasNet + GRU |
| ---------- | ---------: | ------------: |
| Parameters |     81.6 M |    **37.6 M** |
| 2D IoU     |      87.07 |         85.07 |
| 3D IoU     |      84.53 |         81.89 |
| MSE        |       0.18 |          0.21 |

</div>

<details markdown="1">
<summary>Ablation results</summary>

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
