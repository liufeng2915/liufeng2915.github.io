---
layout: research-topic
permalink: /research/biometrics-digital-identity/
title: Human Recognition and Digital Identity
description:
nav: false
topics: true
wide: true
importance: 92
papers: identity

question: What makes a person recognizable, and how should identity be protected when people can be synthesized?
hero:
  image: recognition.webp
  alt: "Photo grid: one person from eight angles, frames of another person walking, and outdoor views from 100 meters to 1000 meters and from a drone."
  caption: "People seen from different angles, while walking, at distances up to 1,000 m, and from the air (IARPA BRIAR data, FarSight 2.0)."

vision:
  - A person can be recognized from a face, a body shape, or a way of walking. Each cue is informative, and each can fail when the camera is far away, the clothing changes, or years pass.
  - We study which cues carry identity, how to combine them, and when a system should decline to make a match. The same questions now reach beyond real people, because generative models can create faces that belong to no one and alter faces that belong to someone.
  - Our long-term goal is human recognition that is accurate in realistic conditions, honest about its uncertainty, and able to protect identity in a world shared by real and synthetic people.

themes:
  - title: Whole-Body Biometrics
    text: "Face, body shape, and gait complement one another. We build systems that combine them according to quality and cost, and foundation models that recognize people from a close-up face to a full body with one network."
    projects:
      - {name: FarSight 2.0, url: "https://arxiv.org/abs/2505.04616"}
      - {name: SapiensID, url: "https://arxiv.org/abs/2504.04708"}
      - {name: SapiensID 2.0, url: "https://arxiv.org/abs/2608.10497"}
      - {name: IDSelect, url: "https://vilab-group.com/project/idselect/"}
  - title: Recognition Across Environments
    text: "Recognition must hold up at long range, from the air, through turbulence, and at low resolution. It must also handle people who are not in the database at all, where the right answer is no match."
    projects:
      - {name: FarSight 2.0, url: "https://arxiv.org/abs/2505.04616"}
      - {name: AG-VPReID, url: "https://arxiv.org/abs/2503.08121"}
      - {name: Open-Set Biometrics, url: "https://arxiv.org/abs/2407.16133"}
      - {name: Aerial survey, url: "https://arxiv.org/abs/2511.17674"}
  - title: Long, Real-World Video
    question: Who appears, when do they return, and which moments deserve attention?
    text: "Cameras record far more video than anyone can watch. We study how to follow people through long footage from many cameras, how to choose the evidence that is worth computing, and when to leave the decision to a person. We are extending this work so that users who are not experts can guide a search with a few example clips and short corrections."
    projects:
      - {name: IDSelect, url: "https://arxiv.org/abs/2602.18990"}
      - {name: HAMoBE, url: "https://arxiv.org/abs/2508.05038"}
      - {name: AG-VPReID, url: "https://arxiv.org/abs/2503.08121"}
    status: Ongoing research
  - title: Longitudinal Identity
    question: What stays the same about a person when clothing, activity, and time change?
    text: "Clothing is a strong cue for an hour and a misleading one after a week. We learn representations of body shape and movement that separate lasting traits from temporary appearance."
    figure:
      image: clothing-change.webp
      width: 1600
      height: 454
      alt: "Frames from three videos of the same man: walking in a blue shirt, standing in a white shirt, and walking in the white shirt."
      caption: "Three videos of one person, with changes in clothing and activity (HAMoBE, ICCV 2025)."
    projects:
      - {name: HAMoBE, url: "https://arxiv.org/abs/2508.05038"}
      - {name: 3DInvarReID, url: "https://arxiv.org/abs/2308.10658"}
      - {name: CLIP3DReID, url: "https://cvlab.cse.msu.edu/project-clip3dreid.html"}
  - title: Synthetic Identity
    text: "Generated faces can serve as training data for recognition, and AI agents or robots may one day need faces of their own. We study how to create synthetic identities with controlled variation, and how to keep them distinct from real people."
    projects:
      - {name: BIP, url: "https://vilab-group.com/project/bip/"}
      - {name: DCFace, url: "https://arxiv.org/abs/2304.07060"}
  - title: Authenticity and Provenance
    text: "We develop methods that detect altered faces and show where the change was made, and we ask which model produced a given image or text. We also examine the benchmarks themselves: a high score does not always mean a detector has learned forensic evidence."
    figure:
      image: face-forgery.webp
      width: 1288
      height: 697
      alt: "A real face and three altered versions with a swapped expression, a swapped identity, and changed attributes. Below each, a map highlights the altered region."
      caption: "A real face, three manipulations of it, and the regions the detector marks as altered (CVPR 2020)."
    projects:
      - {name: Digital Face Manipulation, url: "https://arxiv.org/abs/1910.01717"}
      - {name: Deepfake benchmark audit, url: "https://arxiv.org/abs/2606.26384"}
      - {name: AI-FAKER, url: "https://arxiv.org/abs/2504.04279"}

featured:
  - name: BIP
    tagline: Virtual identities kept distinct from real people
    venue: NeurIPS 2026 (Oral)
    text: "Biometric Identity Provisioning gives digital entities, such as AI agents and robots, faces that do not match any enrolled person. It places virtual identities in the gaps between real ones, and demonstrates 10 million of them against a gallery of 360,000 real identities."
    image: bip.webp
    width: 1800
    height: 760
    alt: "Left: AI agents, humanoid robots, and digital employees receive virtual IDs that must not collide with a gallery of real IDs. Right: a map where virtual identities sit in the gaps between real identities."
    caption: "The problem (left) and the idea (right): real identities, shown as R, reserve the space around them, and virtual identities take the unclaimed gaps."
    links:
      - {name: Project, url: "https://vilab-group.com/project/bip/"}
      - {name: Paper, url: "https://arxiv.org/abs/2605.18238"}
      - {name: Code, url: "https://github.com/VILab-Drexel/BIP"}
  - name: FarSight 2.0
    tagline: Person recognition at altitude and range
    venue: TPAMI 2027
    text: "An end-to-end system that detects, tracks, restores, and recognizes people from face, gait, and body shape in long-range video. It was also evaluated in the 2025 NIST Face in Video Evaluation."
    links:
      - {name: Paper, url: "https://arxiv.org/abs/2505.04616"}
  - name: SapiensID
    tagline: A foundation model for human recognition
    venue: CVPR 2025
    text: "One model for face and body recognition across poses and scales, trained on WebBody4M, a large dataset introduced with the paper."
    links:
      - {name: Paper, url: "https://arxiv.org/abs/2504.04708"}
      - {name: Code, url: "https://github.com/mk-minchul/sapiensid"}
  - name: IDSelect
    tagline: Choosing which evidence is worth computing
    venue: WACV 2027
    text: "An agent picks one model per cue for each video. On the CCVID benchmark it reaches 95.9% Rank-1 accuracy with 92.4% less computation than strong baselines."
    links:
      - {name: Project, url: "https://vilab-group.com/project/idselect/"}
      - {name: Paper, url: "https://arxiv.org/abs/2602.18990"}
      - {name: Code, url: "https://github.com/VILab-Drexel/IDSelect"}
  - name: DCFace
    tagline: Synthetic faces for training recognition models
    venue: CVPR 2023
    text: "A diffusion model that controls who a face shows and how it looks separately, so it can generate many varied images of the same synthetic person."
    links:
      - {name: Paper, url: "https://arxiv.org/abs/2304.07060"}
      - {name: Code, url: "https://github.com/mk-minchul/dcface"}

open_questions:
  - Which traits identify a person reliably over months and years?
  - How can a recognition system know when the evidence is not good enough for a match?
  - How can synthetic identities be useful without imitating or exposing real people?
  - What evidence of authenticity will still hold as generative models improve?

applies:
  - Public safety
  - Defense and national security
  - Large-scale video analytics
  - Forensics
  - Smart infrastructure
---
