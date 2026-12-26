---
layout: research-topic
permalink: /research/biometrics-digital-identity/
title: Human Recognition and Digital Identity
description: "Research on recognizing people by face, body shape, and gait across distance and clothing, on synthetic identities kept distinct from real people, and on detecting altered media."
nav: false
topics: true
wide: true
importance: 92
papers: identity


question: What makes a person recognizable, and how should identity be protected when people can be synthesized?
finding: "A face matcher accepts two images as the same person when their similarity passes a threshold. We work on both sides of that line. We recognize people across distance, clothing, and viewpoint, and we give synthetic faces identities that stay clear of the people enrolled in a gallery."
hero:
  image: bip.webp
  width: 1800
  height: 760
  wide: true
  alt: "Left: AI agents, humanoid robots, and digital employees receive virtual IDs that must not collide with a gallery of real IDs. Right: a map where virtual identities sit in the gaps between real identities."
  caption: "Biometric Identity Provisioning (BIP, NeurIPS 2026 Oral). In the map on the right, the dashed circle around each enrolled person is the matching threshold. A face that falls inside it would be accepted as that person, so virtual identities are placed only in the gaps."
  key:
    - {name: Enrolled people, color: "#1f4fd8", text: "Real identities in the gallery, marked R"}
    - {name: Virtual identities, color: "#2e8b2e", text: "New identities, placed outside every circle"}

vision: Our long-term goal is recognition that is accurate in realistic conditions, open about its uncertainty, and able to protect identity in a world shared by real and synthetic people.

themes:
  - title: Recognition Across Observations
    question: Which cues still identify someone when distance, viewpoint, or clothing changes?
    text: "Face, body shape, and gait each carry identity, and each can fail. FarSight 2.0 combines all three to recognize people in long-range video, at distances up to 1,000 m. SapiensID uses one model for everything from a close-up face to a full body."
    figure:
      image: clothing-change.webp
      width: 1600
      height: 454
      wide: true
      alt: "Frames from three videos of the same man: walking in a blue shirt, standing in a white shirt, and walking in the white shirt."
      caption: "Three videos of one person. The blue shirt separates the first video from the others, although the person is the same (HAMoBE, ICCV 2025)."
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
    related:
      - {name: FarSight 2.0, url: "https://arxiv.org/abs/2505.04616"}
      - {name: SapiensID, url: "https://arxiv.org/abs/2504.04708"}
      - {name: SapiensID 2.0, url: "https://arxiv.org/abs/2608.10497"}
  - title: Synthetic Identity
    question: Can a synthetic face have an identity of its own without matching an enrolled person?
    text: "AI agents and robots may one day need faces of their own, and generated faces already serve as training data for recognition. BIP reserves an identity first and renders the face second, so the check against real people comes before any image exists."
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
    figure:
      image: face-forgery.webp
      width: 1288
      height: 697
      alt: "A real face and three altered versions with a swapped expression, a swapped identity, and changed attributes. Below each, a map highlights the altered region."
      caption: "A real face, three manipulations of it, and the regions the detector marks as altered (CVPR 2020)."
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
