---
layout: research-topic
permalink: /research/ai-health-human-performance/
title: AI for Health and Human Performance
description: "Video-based gait assessment that shows its evidence, a pilot study with expert raters, and feedback on exercise, from Feng Liu's group at Drexel University."
nav: false
topics: true
wide: true
importance: 94
papers: health


question: Can an ordinary video describe how a person moves in terms a clinician can check?
finding: "BioGait-VLM states the evidence behind its reading of a walk, such as the timing of each step, so that an expert can agree or disagree. In a small blinded pilot, experts rated its explanations as better grounded in evidence than those of a general model."
hero:
  caption: "Paraphrased from an explanation that BioGait-VLM generated for one gait video (Fig. 3 of the paper, MICCAI 2026). This is research output, not a medical diagnosis."
  example:
    title: Step time reported by the model
    bars:
      - {label: Left step, value: 62, text: "0.50 s"}
      - {label: Right step, value: 100, text: "0.81 s"}
    cells:
      - {name: What the model reports, text: "The left step takes 0.50 s and the right step takes 0.81 s."}
      - {name: What a clinician can check, text: "The timing of each step, against the video."}
      - {name: What stays uncertain, text: "The cause of the difference. The timing alone does not explain it."}

vision: Many assessments of movement rely on a short visit, a subjective score, or special equipment. Our long-term goal is assessment that is easy to repeat, respects privacy, and supports the judgment of experts.

themes:
  - title: Clinical Gait Assessment
    question: Is the model looking at the way a person walks, or at the room?
    text: "Video models can learn shortcuts from the background. BioGait-VLM adds explicit information about joint motion and is tested on people it has never seen. The study includes patients with degenerative cervical myelopathy (DCM), a spinal cord condition that affects walking."
    figure:
      image: gait-pipeline.webp
      width: 1800
      height: 770
      wide: true
      alt: "Diagram: gait videos pass through a temporal branch, a visual branch, and a biomechanical branch. The combined result gives a gait class and a written clinical rationale."
      caption: "The green branch turns 3D skeletal motion into tokens that the language model reads alongside the video. The output is a gait class and a written explanation."
    result:
      text: "Across eight gait classes, BioGait-VLM reached 68.1% accuracy, compared with 37.1% for the best standard video model in the study."
      note: "Tested on people who were not in the training data. Classes were uneven in size and some remain hard to recognize. The average F1 score over all classes was 52.9%. Without the joint-motion branch, accuracy was 64.3%."
    source: BioGait-VLM
    links:
      - {name: Project, url: "https://vilab-group.com/project/biogait-vlm/"}
      - {name: Paper, url: "https://arxiv.org/abs/2603.08564"}
  - title: Explanations Clinicians Can Check
    question: Does an explanation cite evidence, or does it only sound right?
    text: "We asked experts in DCM to rate explanations without knowing which model wrote them. They compared the full model with a general model and with a version that lacked the joint-motion branch."
    result:
      text: "Evidence grounding was rated 4.23 out of 5 for the full model and 2.31 for the general model. Without the joint-motion branch it fell to 1.98."
      table:
        title: Average expert rating, from 1 to 5
        head: [Quality rated, General model, Without joint motion, Full model]
        rows:
          - [Evidence grounding, "2.31", "1.98", "4.23"]
          - [Explainability, "2.98", "2.12", "3.98"]
          - [Clinical usefulness, "2.46", "1.83", "3.69"]
          - [Consistency, "3.85", "2.13", "4.15"]
      note: "Pilot study with 52 recordings from six patients. Each of four evaluators reviewed 13 different recordings, so no recording was rated twice. The general model is InternVL3.5-1B without further training. The ratings describe the explanations. They do not measure diagnostic accuracy or patient outcomes."
    source: BioGait-VLM
    links:
      - {name: "Paper, Table 2", url: "https://arxiv.org/abs/2603.08564"}
  - title: Exercise Coaching
    question: Can feedback be specific enough to act on?
    text: "BioCoach applies the same idea outside the clinic. It finds the joints that matter for an exercise, compares the movement with a reference, and explains what to adjust (CVPR 2026)."
    source: BioCoach
    links:
      - {name: Project, url: "https://vilab-group.com/project/biocoach/"}
      - {name: Paper, url: "https://arxiv.org/abs/2603.26938"}
      - {name: Code, url: "https://github.com/VILab-Drexel/BioCoach"}
    related:
      - {name: See the video and an example of its feedback, page: "/research/physical-human-intelligence/#s-skill-and-physical-function"}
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
