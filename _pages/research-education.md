---
layout: research-topic
permalink: /research/ai-education-scientific-learning/
title: AI for Education and Scientific Learning
seo_title: "AI for Education and Scientific Learning | Feng Liu"
description: "A survey of 308 studies on computer vision for education, simulated student science drawings for teacher practice, and tests of multimodal AI on classroom video."
og_image: education.jpg
og_image_alt: "Simulated student drawings of circuits, habitats, cells, and other science topics."
nav: false
topics: true
v2: true
wide: true
importance: 95
papers: education


question: When does better computer vision lead to better teaching and learning?
finding: "We survey what the evidence supports, generate simulated student work for teacher practice, and test whether AI can follow a science lesson on video. Throughout, we keep the evidence visible so that a teacher can check it."

themes:
  - title: From Vision to Learning
    question: When a model performs well, what has it shown about learning?
    text: "We reviewed 308 studies, from classrooms and student drawings to physical skills and accessible graphics. As a system moves from observing to assessing to giving feedback, it makes a different claim at each step, and each claim needs its own evidence. The capability–validity gap is the difference between what technical performance suggests and what that evidence supports."
    custom: [fig-evidence.html]
    result_text: "Most learning studies evaluated a whole intervention. What vision itself adds to learning is still largely unresolved."
    source: CV4Edu survey
    links:
      - {name: Project, url: "https://vilab-group.com/project/cv4edu/"}
      - {name: Paper, url: "https://arxiv.org/abs/2612.49915"}
  - title: Simulated Student Work
    question: What does a drawing tell us about what a student understands?
    text: "Teachers learn to interpret student work by seeing many examples, and privacy rules limit the sharing of real ones. DrawSim-PD generates drawings with planned gaps in understanding, together with the student's reasoning and a map for the teacher."
    custom: [fig-drawing.html]
    result_text: "The collection has 10,000 artifacts on 100 science topics, from kindergarten to grade 12, at four levels of performance. Teachers found the topics well aligned with the standards. They were less sure that a drawing looked right for its grade."
    after: chart-teachers.html
    source: DrawSim-PD
    links:
      - {name: Project, url: "https://vilab-group.com/project/drawsim-pd/"}
      - {name: Paper, url: "https://arxiv.org/abs/2602.01578"}
    related:
      - {name: Scoring hand-drawn models by elementary students, venue: ICLS 2023 Poster, url: "https://researchdiscovery.drexel.edu/esploro/outputs/conferencePoster/Automatically-Assess-Elementary-Students-Hand-Drawn-Scientific/991022092222604721"}
  - title: Understanding Science Teaching
    question: Can AI tell what a teacher's question is for?
    text: "The same words can serve different purposes. SciIBI asks models to recognize four core practices in classroom video, and to point to the evidence. Two published errors show what goes wrong."
    compare:
      caption: "Two errors made by InternVL3-78B, from the failure analysis in the SciIBI paper (AIED 2026)."
      cases:
        - quote: "What do you think will happen when we drop both objects?"
          model: "Eliciting ideas, because the teacher asks for a prediction."
          expert: "Framing a big idea. The question introduces the event that the lesson will explain."
        - quote: "How do we explain where this is now?"
          model: "Pressing for evidence, because the teacher asks for an explanation."
          expert: "Eliciting ideas. The teacher collects first thoughts and does not ask for support."
    levels:
      - {name: Big ideas, text: Choosing ideas that connect what students see to how it works}
      - {name: Eliciting, text: Drawing out what students already think}
      - {name: Making sense, text: Helping students use models to explain observations}
      - {name: Pressing, text: Asking students to support claims with evidence}
    result:
      text: "The best of eight models named the correct practice in 53.6% of clips, using video and transcript with no example cases. Models often relied on surface wording and confused practices that sound alike."
      note: "Benchmark of 113 clips labeled by trained education researchers, with four practices to choose from. The clips come from public videos and may not reflect everyday lessons."
    source: SciIBI
    links:
      - {name: Project, url: "https://vilab-group.com/project/sciibi/"}
      - {name: Paper, url: "https://arxiv.org/abs/2602.18466"}
      - {name: Code, url: "https://github.com/VILab-Drexel/SciIBI"}
  - title: AI-Assisted Assessment
    status: Ongoing research
    question: Which part of an assessment should AI do, and which part belongs to the teacher?
    text: "The errors above suggest a division of work. AI finds and organizes evidence, and educators decide what it means. We are studying how to build tools for assessment and feedback on this basis."

open_questions:
  - Does a model's visual mistake change what a student learns?
  - How can AI tell a misconception from an unfinished drawing?
  - Do teachers who practice with simulated work read real student work better?
  - Which decisions should always stay with the teacher?

applies:
  - K-12 science education
  - Teacher professional development
  - Formative assessment
  - Educational technology
  - Learning analytics
---
