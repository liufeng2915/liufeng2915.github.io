---
layout: research-topic
permalink: /research/physical-human-intelligence/
title: 3D Human Modeling and Measurement
description: "How Feng Liu's group measures the human body from images and video: anatomical face models, joint motion, muscle activation, and feedback on exercise."
nav: false
topics: true
wide: true
importance: 90
papers: human


question: How much can we learn about the human body from visual observations alone?
finding: "A camera records the surface of a moving body. From that surface we can estimate 3D shape, and with an anatomical model we can infer which muscles would explain an expression. We keep these levels apart, because only the first is observed."
hero:
  image: myoflame.webp
  width: 1800
  height: 506
  wide: true
  alt: "A gray 3D face with an open mouth is turned into a skull, a face with colored muscles, and a bar chart of the most active muscles."
  caption: "MyoFLAME (SIGGRAPH Asia 2026) starts from a fitted 3D face (left) and returns a skull, a muscle layer, and a ranking of the muscles that best explain the expression (right). The bars are model estimates, not recordings of muscle activity."
  key:
    - {name: Observed, text: "The moving surface of the face, as a camera or scanner sees it"}
    - {name: Estimated, text: "The gray 3D face on the left, fitted to that surface"}
    - {name: Inferred, text: "The skull and the muscle activation, from an anatomical model"}

vision: Our long-term goal is to make computer vision a reliable scientific instrument for studying movement in everyday settings. That requires knowing which quantities a video can give us, how accurate they are, and when they support a conclusion about physical function.

themes:
  - title: Human Geometry and Anatomy
    question: What can the shape of a surface tell us about what lies beneath it?
    text: "We build statistical and neural models of the face and body, reconstruct them from images, and find matching points across raw scans. MyoFLAME adds anatomy to this work. It links the skin to the skull and facial muscles through inverse physics."
    figure:
      image: face-geometry.webp
      width: 820
      height: 277
      alt: "Four views of one face: a raw 3D scan, its sampled points, the registered mesh, and a color map of surface error from 0 to 5 millimeters."
      caption: "From a raw face scan to a registered 3D mesh. The color map shows where the mesh departs from the scan, in millimeters (Shape My Face, IJCV 2021)."
    result:
      text: "For any face fitted with the widely used FLAME model, MyoFLAME returns 42 named muscle coordinates with a matching skull and skin surface."
      note: "The training data contain no electrical recordings of muscle activity (EMG). Reading the coordinates as physiological effort would first require calibration against such recordings."
    source: MyoFLAME
    links:
      - {name: Project, url: "https://vilab-group.com/project/myoflame/"}
      - {name: Paper, url: "https://arxiv.org/abs/2612.18467"}
      - {name: Code, url: "https://github.com/VILab-Drexel/MyoFLAME"}
    related:
      - {name: Shape My Face, url: "https://arxiv.org/abs/2012.09235"}
      - {name: 3D face models from raw scans, url: "https://arxiv.org/abs/1902.04943"}
      - {name: Dense shape correspondence, url: "https://arxiv.org/abs/2010.12320"}
  - title: Measurement Fidelity
    status: Ongoing research
    question: Two reconstructions of the same walk can look nearly identical. Does the knee bend through the same range, and does each foot land at the same moment?
    text: "A realistic reconstruction can still give a wrong measurement. We study which biomechanical quantities survive when motion is reconstructed, compressed, or generated. Two quantities show why looking is not enough."
    levels:
      - {name: Knee excursion, text: "The difference between the largest and smallest knee angle in a stride. Smoothing can lower the peak while the skeleton still looks right."}
      - {name: Step timing, text: "The interval between one foot landing and the next. At 30 frames per second, an error of one frame already moves it by about 0.03 seconds."}
  - title: Skill and Physical Function
    question: Can a measurement become advice that a person can check?
    text: "BioCoach reads joint angles and movement cycles from streaming video. It selects the joints that matter for the exercise, tests them against biomechanical constraints, and writes the feedback in plain language."
    figure:
      image: human-motion.webp
      video: human-motion.mp4
      alt: "Three synchronized panels: a person doing squats and punches, the reconstructed 3D skeleton, and a table of joint angles."
      caption: "Exercise video, 3D skeleton, and the joint angles estimated from each frame (BioCoach, CVPR 2026)."
    example:
      caption: "Paraphrased from feedback that BioCoach generated for this video. It is model output, not advice from a trainer."
      cells:
        - {name: What the model flags, text: "The pelvis moves too much during the squat and punch sequence."}
        - {name: What it suggests, text: "Keep the pelvis steadier throughout the movement."}
        - {name: What a person can check, text: "The skeleton and the joint angles, frame by frame, against the video."}
    source: BioCoach
    links:
      - {name: Project, url: "https://vilab-group.com/project/biocoach/"}
      - {name: Paper, url: "https://arxiv.org/abs/2603.26938"}
      - {name: Code, url: "https://github.com/VILab-Drexel/BioCoach"}
    related:
      - {name: Clinical gait assessment with BioGait-VLM, page: "/research/ai-health-human-performance/"}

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
