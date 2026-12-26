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
  caption: "A different exercise from the figure above: exercise video, 3D skeleton, and the joint angles estimated from each frame. For this clip, BioCoach (CVPR 2026) reported too much pelvis movement and suggested keeping the pelvis steadier (paraphrased model output, not advice from a trainer)."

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
    <div class="workshop with-figure">
      <figure>
        <a href="https://physhuman.org/" target="_blank" rel="noopener"><img src="{{ '/assets/img/research/physhuman-2027.webp' | relative_url }}" alt="Side view of a figure lifting a 15 kg box. Arrows show the weight of the box and the ground reaction force of 834 N; labels give a hip moment of 190 N·m and a trunk lean of 42 degrees." width="810" height="942" loading="lazy"></a>
        <figcaption>Simplified model from the workshop site. Change the load there and see how posture, ground force, and hip moment respond.</figcaption>
      </figure>
      <div>
        <div class="workshop-title"><a href="https://physhuman.org/" target="_blank" rel="noopener">2nd PhysHuman Workshop @ CVPR 2027 &mdash; Physically Grounded Human Understanding in the Age of Embodied and Agentic AI</a></div>
        <div class="workshop-meta">Seattle &middot; June 20 or 21, 2027 &middot; Lead organizers: Feng Liu, Youngjoong Kwon, Cheng Zhang, Chaitanya Patel</div>
        <p>People adapt their contact, balance, and effort to what they handle, but video shows only the
        visible motion. The second edition extends physical human perception and modeling to
        human-to-robot learning, human-centered world models, and agentic reasoning. It asks what
        physical knowledge we can extract from human behavior, what must stay valid when that behavior
        is transferred to another body, and how an agent can detect that its physical explanation or plan is wrong.</p>
        <p><b>Invited speakers:</b> Angjoo Kanazawa (UC Berkeley) &middot; Hanbyul Joo (Seoul National University)
        &middot; Umar Iqbal (NVIDIA) &middot; Georgios Pavlakos (UT Austin)</p>
        <p><b><a href="https://physhuman.org/#cfp" target="_blank" rel="noopener">Call for papers</a>:</b> submissions open January 15, 2027.
        Full papers (8 pages, archival) are due March 1; short papers (4 pages, non-archival) are due April 12.</p>
        <p class="workshop-keynotes"><a href="https://physhuman.org/2026/" target="_blank" rel="noopener">1st PhysHuman Workshop @ CVPR 2026</a>
        &middot; Denver, June 4, 2026 &middot; 20 accepted papers &middot; Keynotes: Jiajun Wu, Xin Li,
        Christian Theobalt, Ehsan Adeli, Dima Damen</p>
      </div>
    </div>
</div>
