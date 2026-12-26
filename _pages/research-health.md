---
layout: research-topic
permalink: /research/ai-health-human-performance/
title: AI for Health and Human Performance
seo_title: "Video-Based Gait Analysis and Human Performance | Feng Liu"
description: "Gait assessment from ordinary clinic video with BioGait-VLM, which explains its classification in words, and exercise feedback based on joint motion with BioCoach."
og_image: gait.jpg
og_image_alt: "A 3D body model with a visible skeleton walks along a mat in a clinic."
nav: false
topics: true
v2: true
wide: true
importance: 94
papers: health


question: Which features of gait can clinicians verify in a video-based assessment?
finding: "BioGait-VLM classifies gait from video and explains its result with quantities a clinician can check, such as the timing of each step. We evaluate the classification and the explanations separately."
hero:
  image: gait-analysis.webp
  width: 1200
  height: 600
  alt: "A 3D body model with a visible skeleton walks along a mat in a clinic, in place of the recorded person."
  caption: "A 3D body model fitted to a walking video in an outpatient clinic (BioGait-VLM, MICCAI 2026)."

themes:
  - title: Clinical Gait Assessment
    question: Is the model looking at the way a person walks, or at the room?
    text: "Video models can learn shortcuts from the background. BioGait-VLM adds explicit information about joint motion and is tested on people it has never seen. The study includes patients with degenerative cervical myelopathy (DCM), a spinal cord condition that affects walking."
    custom: [chart-gait.html]
    source: BioGait-VLM
    links:
      - {name: Project, url: "https://vilab-group.com/project/biogait-vlm/"}
      - {name: Paper, url: "https://arxiv.org/abs/2603.08564"}
    related:
      - {name: How the model works, page: "/research/physical-human-intelligence/#biogait-vlm"}
  - title: Explanations Clinicians Can Check
    question: Does an explanation cite evidence, or does it only sound right?
    custom: [fig-steptime.html]
    after: chart-ratings.html
    result_text: "We asked experts in DCM to rate written explanations. On evidence grounding, they gave the full model 4.23 out of 5 and the general model 2.31. Without the joint-motion input, the rating fell to 1.98."
    source: BioGait-VLM
    links:
      - {name: "Paper, Figure 3 and Table 2", url: "https://arxiv.org/abs/2603.08564"}
  - title: Exercise Coaching
    question: Can feedback be specific enough to act on?
    text: "BioCoach applies the same idea outside the clinic. It finds the joints that matter for an exercise, compares the movement with a reference, and explains what to adjust (CVPR 2026)."
    source: BioCoach
    links:
      - {name: Project, url: "https://vilab-group.com/project/biocoach/"}
      - {name: Paper, url: "https://arxiv.org/abs/2603.26938"}
      - {name: Code, url: "https://github.com/VILab-Drexel/BioCoach"}
    related:
      - {name: See an example of its feedback, page: "/research/physical-human-intelligence/#biocoach"}
  - title: Change over Time
    status: Research goal
    question: Is this person walking differently from last month, or did the measurement change?
    text: "Recovery is a process, not a single test. We aim to follow the same person across weeks and months, and to separate real change from normal variation and measurement error. We have not yet validated a method for this."

open_questions:
  - How large must a change be before we can trust that it is real?
  - How well do methods trained in one clinic work in another, or at home?
  - What evidence do clinicians need before they act on a measurement from video?

applies:
  - Hospitals and clinics
  - Rehabilitation
  - Medical devices
  - Clinical trials
  - Sports medicine
  - Remote patient monitoring
  - Defense medical and readiness
---
