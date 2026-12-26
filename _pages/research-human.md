---
layout: research-topic
permalink: /research/physical-human-intelligence/
title: 3D Human Modeling and Measurement
description:
nav: false
topics: true
wide: true
importance: 90
papers: human

question: How much can we learn about the human body from visual observations alone?
hero:
  image: human-motion.webp
  video: human-motion.mp4
  alt: "Three synchronized panels: a person doing squats and punches, the reconstructed 3D skeleton, and a table of joint angles."
  caption: "An exercise video, the 3D skeleton recovered from it, and the estimated joint angles (BioCoach, CVPR 2026)."

vision:
  - Human movement reflects the coordinated interaction of anatomy, mechanics, and motor control. Images and videos provide a rich yet incomplete view of these processes.
  - Our research develops computational models that connect visual observations with the underlying structure and mechanics of the human body. We investigate which physical quantities can be recovered from visual data, how accurately they can be measured, and when these measurements support meaningful conclusions about human function.
  - Our long-term goal is to make computer vision a reliable scientific instrument for studying human movement in everyday environments.

themes:
  - title: Modeling Human Geometry and Anatomy
    text: "We build statistical and neural models of the face and body: parametric shape models, 3D face reconstruction from images, and dense correspondence between raw scans. Recent work adds the anatomy beneath the surface, linking skin to the skull and facial muscles."
    figure:
      image: face-geometry.webp
      width: 820
      height: 277
      alt: "Four views of one face: a raw 3D scan, its sampled points, the registered mesh, and a color map of surface error from 0 to 5 millimeters."
      caption: "A raw face scan, its sampled points, the registered 3D mesh, and the surface error in millimeters (Shape My Face, IJCV 2021)."
    projects:
      - {name: MyoFLAME, url: "https://vilab-group.com/project/myoflame/"}
      - {name: Shape My Face, url: "https://arxiv.org/abs/2012.09235"}
      - {name: 3D face models from raw scans, url: "https://arxiv.org/abs/1902.04943"}
      - {name: Dense shape correspondence, url: "https://arxiv.org/abs/2010.12320"}
  - title: Inferring the Mechanics of Human Movement
    text: "A camera records how a body looks, not the forces and muscles that move it. We use biomechanics and inverse physics to connect the two, and we keep apart what is seen, what is estimated, and what is inferred through a physical model."
    levels:
      - {name: Observed, text: "Appearance and motion in the image"}
      - {name: Estimated, text: "3D shape, pose, and joint angles"}
      - {name: Inferred, text: "Muscle activation, from a physical model rather than a direct measurement"}
    projects:
      - {name: MyoFLAME, url: "https://vilab-group.com/project/myoflame/"}
      - {name: BioCoach, url: "https://vilab-group.com/project/biocoach/"}
      - {name: BioGait-VLM, url: "https://vilab-group.com/project/biogait-vlm/"}
  - title: Measurement Fidelity in Human Representations
    question: Two reconstructed walking sequences may look nearly identical. Do they preserve the same knee motion, step timing, and arm swing?
    text: "Visual realism does not guarantee a correct measurement. We study which biomechanical quantities survive when human motion is reconstructed, compressed, or generated, and how to test this directly."
    status: Ongoing research
  - title: Understanding Human Skill and Physical Function
    text: "Measurements matter when they help someone act. We turn body kinematics into explanations that people can check: feedback on how an exercise is performed, and reasoning about walking patterns for clinical gait assessment."
    quote:
      text: "Pelvis tilt variance 10° (target: <5°). Stabilize the pelvis throughout the squat-punch sequence."
      caption: Excerpt of the feedback BioCoach generated for the exercise video at the top of this page.
    projects:
      - {name: BioCoach, url: "https://vilab-group.com/project/biocoach/"}
      - {name: BioGait-VLM, url: "https://vilab-group.com/project/biogait-vlm/"}

featured:
  - name: MyoFLAME
    tagline: From facial motion to underlying muscle activation
    venue: SIGGRAPH Asia 2026
    text: "MyoFLAME connects statistical 3D face models with anatomically informed muscle modeling. It enables the estimation of muscle activation patterns underlying observed facial deformations through inverse physical modeling."
    image: myoflame.webp
    width: 1800
    height: 506
    alt: "A gray 3D face with an open mouth is turned into a skull, a face with colored muscles, and a bar chart of the most active muscles."
    caption: "From a fitted 3D face (left) to the skull, the facial muscles, and their estimated activation (right)."
    links:
      - {name: Project, url: "https://vilab-group.com/project/myoflame/"}
      - {name: Paper, url: "https://arxiv.org/abs/2612.18467"}
      - {name: Code, url: "https://github.com/VILab-Drexel/MyoFLAME"}
  - name: BioCoach
    tagline: Exercise coaching grounded in biomechanics
    venue: CVPR 2026
    text: "BioCoach combines video with 3D skeletal motion to give precise, personalized feedback. It focuses on the joints that matter for each exercise and checks them against biomechanical constraints."
    links:
      - {name: Project, url: "https://vilab-group.com/project/biocoach/"}
      - {name: Paper, url: "https://arxiv.org/abs/2603.26938"}
      - {name: Code, url: "https://github.com/VILab-Drexel/BioCoach"}
  - name: BioGait-VLM
    tagline: Interpretable clinical gait assessment
    venue: MICCAI 2026
    text: "BioGait-VLM reasons about joint mechanics alongside video and language, so its assessment depends less on the background. It is evaluated on public gait videos and a clinical cohort with cervical myelopathy."
    links:
      - {name: Project, url: "https://vilab-group.com/project/biogait-vlm/"}
      - {name: Paper, url: "https://arxiv.org/abs/2603.08564"}

open_questions:
  - What physical quantities are identifiable from ordinary video?
  - How can human representations preserve measurements across individuals and environments?
  - How can we distinguish genuine changes in physical function from errors introduced by reconstruction?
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
