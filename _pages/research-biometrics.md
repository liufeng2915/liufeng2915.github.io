---
layout: research-topic
permalink: /research/biometrics-digital-identity/
title: Human Recognition and Digital Identity
seo_title: "Human Recognition, Biometrics and Digital Identity | Feng Liu"
description: "Foundation models that recognize people by face, body, and gait, from SapiensID to person re-identification at long range, with work on synthetic identities and altered media."
og_image: recognition.jpg
og_image_alt: "The word SapiensID formed by a mosaic of thousands of small images."
nav: false
topics: true
v2: true
wide: true
importance: 92
papers: identity


question: How can a model recognize the same person across changes in appearance, viewpoint and motion?
finding: "We develop foundation models that recognize people from faces, whole-body images, and gait. We also study synthetic identities that stay distinct from enrolled people, and methods that detect altered media."

themes:
  - title: Foundation Models for Human Recognition
    custom: [fig-sapiensid.html]
  - title: Recognition Across Observations
    question: Which cues still identify someone when distance, viewpoint, or clothing changes?
    text: "<a href='https://arxiv.org/abs/2505.04616' target='_blank' rel='noopener'>FarSight 2.0</a> (TPAMI 2027) combines face, body shape, and gait to recognize people in long-range outdoor video, at distances up to 1,000 m and from the air. Its test data also include people who are not in the gallery."
    custom: [fig-observations.html]
    parts:
      - title: Clothing, activity, and time
        text: "Clothing can help within one recording and mislead across several. How long it stays useful depends on the setting, so we learn representations of body shape and movement that do not depend on it."
        links:
          - {name: HAMoBE, url: "https://arxiv.org/abs/2508.05038"}
          - {name: 3DInvarReID, url: "https://arxiv.org/abs/2308.10658"}
          - {name: CLIP3DReID, url: "https://cvlab.cse.msu.edu/project-clip3dreid.html"}
      - title: When the right answer is no match
        text: "Many people who pass a camera are not in the database. An open-set system has to reject them, not return the nearest name."
        links:
          - {name: Open-Set Biometrics, url: "https://arxiv.org/abs/2407.16133"}
      - title: Long, real-world video
        status: Ongoing research
        text: "Cameras record far more video than anyone can watch. We study who appears, when they return, and which moments are worth computing. We are extending this so that a user who is not an expert can guide a search with a few example clips and short corrections."
        links:
          - {name: IDSelect, url: "https://arxiv.org/abs/2602.18990"}
          - {name: AG-VPReID, url: "https://arxiv.org/abs/2503.08121"}
          - {name: Survey of aerial person recognition, url: "https://arxiv.org/abs/2511.17674"}
    result:
      text: "On CCVID, IDSelect achieved 95.9% Rank-1 accuracy using 92.4% fewer FLOPs than QME."
      note: "CCVID is a video benchmark with clothing changes. QME is an earlier method that runs a fixed set of models on every video. IDSelect picks one face, one gait, and one body model per video (WACV 2027)."
    source: IDSelect
    links:
      - {name: Project, url: "https://vilab-group.com/project/idselect/"}
      - {name: Paper, url: "https://arxiv.org/abs/2602.18990"}
      - {name: Code, url: "https://github.com/VILab-Drexel/IDSelect"}
  - title: Synthetic Identity
    question: Can a synthetic face have an identity of its own without matching an enrolled person?
    text: "Generated faces already serve as training data for recognition, and AI agents and robots may need faces of their own. Biometric Identity Provisioning (BIP) reserves an identity first and renders the face second, so the check against enrolled people comes before any image exists."
    custom: [fig-bip.html]
    result:
      text: "We allocated 10 million virtual identity embeddings against a gallery of 360,232 enrolled identities, with no collision observed. We evaluated face image generation at a separate scale of up to one million images, where 98.61% of the faces still matched no one in the gallery."
      note: "Measured with one ArcFace matcher at a cosine threshold of 0.391. The result depends on the matcher, the enrolled gallery, and the threshold. It does not show that a face is unique among people who are not enrolled, and it is not a guarantee of privacy."
    source: BIP
    links:
      - {name: Project, url: "https://vilab-group.com/project/bip/"}
      - {name: Paper, url: "https://arxiv.org/abs/2605.18238"}
      - {name: Code, url: "https://github.com/VILab-Drexel/BIP"}
    related:
      - {name: "DCFace, synthetic training data", url: "https://arxiv.org/abs/2304.07060"}
  - title: Media Authenticity
    question: Has this face been altered, and what has a detector really learned?
    text: "We develop methods that detect altered faces, show where the change was made, and ask which model produced a given image or text. We also examine the benchmarks used to judge such detectors."
    custom: [fig-forgery.html]
    result:
      text: "In an audit of video, image, and audio benchmarks, a simple linear probe on general-purpose features came close to detectors built for the task. A high score is therefore weak evidence that a detector has learned to recognize forgery."
      note: "The probe is trained on frozen, self-supervised representations that were not designed for forensics."
    source: Benchmark audit
    links:
      - {name: Paper, url: "https://arxiv.org/abs/2606.26384"}
    related:
      - {name: Digital Face Manipulation, url: "https://arxiv.org/abs/1910.01717"}
      - {name: AI-FAKER, url: "https://arxiv.org/abs/2504.04279"}

open_questions:
  - Which traits identify a person reliably over months and years?
  - How can a system know that the evidence is too weak for any match?
  - What proof of authenticity will still hold as generative models improve?

applies:
  - Public safety
  - Defense and national security
  - Large-scale video analytics
  - Forensics
  - Smart infrastructure
---
