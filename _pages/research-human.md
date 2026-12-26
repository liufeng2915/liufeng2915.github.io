---
layout: research-topic
permalink: /research/physical-human-intelligence/
title: 3D Human Modeling and Measurement
seo_title: "3D Human Modeling and Biomechanics | Feng Liu"
description: "3D human modeling and motion analysis from images and video: MyoFLAME estimates facial muscle activation, and BioCoach and BioGait-VLM ground vision-language models in joint motion."
og_image: modeling.jpg
og_image_alt: "A fitted 3D face beside its predicted skull and colored facial muscles."
nav: false
topics: true
v2: true
wide: true
importance: 90
papers: human


question: How accurately can 3D models capture the way a person moves?
finding: "We reconstruct human shape and motion from images and video and study how errors in reconstruction affect measurements of physical function."
hero_custom: fig-myoflame.html
clip:
  image: human-motion.webp
  video: human-motion.mp4
  alt: "Three synchronized panels: a person doing squats and punches, the reconstructed 3D skeleton, and a table of joint angles."
  caption: "A different exercise from the figure above: exercise video, 3D skeleton, and the joint angles estimated from each frame. For this clip, BioCoach reported too much pelvis movement and suggested keeping the pelvis steadier (paraphrased model output, not advice from a trainer)."

themes:
  - title: Human Geometry and Anatomy
    text: "We build statistical and neural models of the face and body, fit them to images, and register raw 3D scans. MyoFLAME adds anatomy to a fitted face. For any FLAME face, it returns 42 named muscle coordinates with a matching skull and skin surface."
    fine: "The training data contain no electrical recordings of muscle activity (EMG). Reading the coordinates as physiological effort would first require calibration against such recordings."
    source: MyoFLAME
    links:
      - {name: Project, url: "https://vilab-group.com/project/myoflame/"}
      - {name: Paper, url: "https://arxiv.org/abs/2612.18467"}
      - {name: Code, url: "https://github.com/VILab-Drexel/MyoFLAME"}
    related:
      - {name: 3D face models from raw scans, url: "https://arxiv.org/abs/1902.04943"}
      - {name: Dense shape correspondence, url: "https://arxiv.org/abs/2010.12320"}
    more:
      summary: From a raw face scan to a registered mesh
      figure:
        image: face-geometry.webp
        width: 820
        height: 277
        max: 820
        alt: "Four views of one face: a raw 3D scan, its sampled points, the registered mesh, and a color map of surface error from 0 to 5 millimeters."
        caption: "The color map shows where the registered mesh departs from the raw scan, in millimeters (Shape My Face, IJCV 2021)."
      links:
        - {name: Shape My Face paper, url: "https://arxiv.org/abs/2012.09235"}
  - title: Measurement Fidelity
    status: Ongoing research
    question: Two reconstructions of the same walk can look nearly identical. Does the knee bend through the same range, and does each foot land at the same moment?
    text: "A realistic reconstruction can still give a wrong measurement. We study which biomechanical quantities are preserved when motion is reconstructed, compressed, or generated."
    levels:
      - {name: Knee excursion, text: "The difference between the largest and smallest knee angle in a stride. Smoothing can lower the peak while the skeleton still looks right."}
      - {name: Step timing, text: "The interval between one foot landing and the next. At 30 frames per second, an error of one frame already moves it by about 0.03 seconds."}
  - title: Biomechanics-Grounded Vision–Language Models
    alias: [skill-and-physical-function]
    text: "We give vision–language models explicit estimates of joint motion, so that their feedback and explanations can refer to how the body moves and not only to how the video looks."
    custom: [fig-marks.html, fig-biocoach.html, fig-biogait.html]

open_questions:
  - Which physical quantities can be identified from ordinary video, and which need another sensor?
  - How can a body representation keep its measurements correct across people, cameras, and settings?
  - How can we tell a real change in physical function from an error in the reconstruction?
---

<h2>Community</h2>
<div class="research">
    <div class="workshop">
      <div class="workshop-title"><a href="https://physhuman.github.io/" target="_blank">1st PhysHuman Workshop @ CVPR 2026 &mdash; Physically Grounded Human Perception and Modeling</a></div>
      <div class="workshop-meta">Denver, CO &middot; June 4, 2026 &middot; Co-organized by Feng Liu</div>
      <p>Vision and generative models can reconstruct and synthesize humans with high visual fidelity,
      but rarely model how bodies move under real-world physical constraints. This workshop brings
      together computer vision, biomechanics, simulation, and XR researchers to make physical
      quantities &mdash; ground reaction forces, center-of-mass dynamics, joint torques, and
      contact/friction states &mdash; first-class targets for learning from video, IMU, and
      multimodal data, and to benchmark the physical plausibility of human perception, modeling, and
      generation. These physically grounded representations are increasingly central to
      <b>embodied AI</b> and <b>humanoid robotics</b>, where agents must perceive, imitate, and act
      with human-like contact and force.</p>
      <p class="workshop-keynotes">Keynotes: Jiajun Wu (Stanford) &middot; Xin Li (Texas A&amp;M)
      &middot; Christian Theobalt (MPI for Informatics) &middot; Ehsan Adeli (Stanford) &middot;
      Dima Damen (Bristol &amp; Google DeepMind).</p>
    </div>
</div>
