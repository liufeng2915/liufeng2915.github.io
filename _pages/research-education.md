---
layout: research-topic
permalink: /research/ai-education-scientific-learning/
title: AI for Education and Scientific Learning
description: "Simulated student science drawings for teacher practice, and a benchmark that tests whether AI can follow science teaching in classroom video."
nav: false
topics: true
wide: true
importance: 95
papers: education


question: Can AI help teachers see how students think, not only whether an answer is right?
finding: "We generate simulated student work that teachers can practice on, and we test whether AI can follow what happens in a science lesson. In both, the evidence stays visible so that a teacher can check it."
hero:
  image: drawing-diagnosis.webp
  width: 1800
  height: 944
  wide: true
  alt: "An example for grade 3: a drawing of two sunflowers, one watered and one wilting, a concept map that links features of the drawing to understanding, and a list of evidence statements."
  caption: "A simulated third-grade drawing about watering plants (DrawSim-PD, AIED 2026). No real student's work is shown."
  key:
    - {name: "(a) The drawing", text: "Look at the second plant. It is shorter and wilting."}
    - {name: "(b) The reasoning", text: "The map records that feature and links it to an understanding that plants need water."}
    - {name: "(c) The teacher's evidence", text: "The matching statement is that differences in watering cause visible differences."}

vision: Teachers read student thinking every day, but time is short and good examples are hard to share. Our long-term goal is AI that supports the judgment of educators and does not replace it.

themes:
  - title: Simulated Student Work
    question: What does a drawing tell us about what a student understands?
    text: "Teachers learn to interpret student work by seeing many examples, and privacy rules limit the sharing of real ones. DrawSim-PD generates drawings with planned gaps in understanding, together with the student's reasoning and a map for the teacher."
    result:
      text: "The collection has 10,000 artifacts on 100 science topics, from kindergarten to grade 12, at four levels of performance. Teachers found the science topics well aligned. They were less sure that a drawing looked right for its grade."
      table:
        title: Teacher ratings of 480 artifacts
        head: [Question, "Yes", Partly, "No"]
        rows:
          - [Does the topic match the science standard?, "89.6%", "8.8%", "1.7%"]
          - [Does the drawing show the core idea?, "84.2%", "13.8%", "2.1%"]
          - [Does it match the assigned performance level?, "73.8%", "19.2%", "7.1%"]
          - [Does it look plausible for the grade?, "60.4%", "32.9%", "6.7%"]
      note: "Feasibility study with six current and former science teachers, one rating per artifact. The ratings describe the artifacts. They do not show that teachers or students learned more."
    source: DrawSim-PD
    links:
      - {name: Project, url: "https://vilab-group.com/project/drawsim-pd/"}
      - {name: Paper, url: "https://arxiv.org/abs/2602.01578"}
    related:
      - {name: "Scoring hand-drawn models by elementary students (ICLS 2023 poster)", url: "https://researchdiscovery.drexel.edu/esploro/outputs/conferencePoster/Automatically-Assess-Elementary-Students-Hand-Drawn-Scientific/991022092222604721"}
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
