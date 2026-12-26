---
layout: research-topic
permalink: /research/ai-education-scientific-learning/
title: AI for Education and Scientific Learning
description:
nav: false
topics: true
wide: true
importance: 95
papers: education

question: Can AI help teachers see how students think, not only whether an answer is right?
hero:
  image: education.webp
  width: 1200
  height: 600
  alt: Twelve colorful science drawings of circuits, habitats, cells, photosynthesis, forces, and the carbon cycle.
  caption: "Simulated student science drawings (DrawSim-PD, AIED 2026)."

vision:
  - Students show what they understand in many ways. They draw, talk, point, and build. Teachers read this evidence every day, but time is short and good examples to learn from are hard to share.
  - We develop multimodal AI that works with this evidence, including science drawings, classroom video, and the reasoning behind teaching decisions. We also test where current models fail, because a correct answer for the wrong reason does not help a teacher.
  - Our long-term goal is AI that supports the judgment of educators and does not replace it.

themes:
  - title: Student Reasoning
    question: What does a drawing tell us about what a student understands?
    text: "A science drawing can show both knowledge and misconceptions. We study how to score hand-drawn models from elementary students, and how to link what is visible in a drawing to the understanding behind it."
    projects:
      - {name: DrawSim-PD, url: "https://vilab-group.com/project/drawsim-pd/"}
      - {name: Hand-drawn models, url: "https://researchdiscovery.drexel.edu/esploro/outputs/conferencePoster/Automatically-Assess-Elementary-Students-Hand-Drawn-Scientific/991022092222604721"}
  - title: Classroom Understanding
    text: "Good science teaching is more than what is said. We study whether AI can recognize four core teaching practices in classroom video, and whether it can point to the right evidence."
    levels:
      - {name: Big ideas, text: Choosing ideas that connect what students see to how it works}
      - {name: Eliciting, text: Drawing out what students already think}
      - {name: Modeling, text: Helping students use models to explain observations}
      - {name: Pressing, text: Asking students to support claims with evidence}
    projects:
      - {name: SciIBI, url: "https://vilab-group.com/project/sciibi/"}
  - title: Teacher Learning
    text: "Teachers learn to interpret student work by seeing many examples, but privacy rules limit the sharing of real work. We generate realistic drawings with known gaps in understanding, so that teachers can practice without using any child's work."
    projects:
      - {name: DrawSim-PD, url: "https://arxiv.org/abs/2602.01578"}
  - title: AI-Assisted Assessment
    text: "Our results suggest a clear division of work: AI finds and organizes evidence, and educators decide what it means. We are studying how to build tools for assessment and feedback on this basis."
    projects:
      - {name: SciIBI, url: "https://arxiv.org/abs/2602.18466"}
    status: Ongoing research

featured:
  - name: DrawSim-PD
    tagline: Simulated student drawings for teacher training
    venue: AIED 2026
    text: "Generates a student-like drawing, the student's reasoning, and a map for the teacher that links them, at four levels of performance. The collection has 10,000 artifacts on 100 science topics from kindergarten to grade 12. In a study with six current and former science teachers, more than 84% of ratings on core items were positive."
    image: drawing-diagnosis.webp
    width: 1800
    height: 944
    alt: "An example for grade 3: a drawing of two sunflowers, one watered and one wilting, a concept map that links features of the drawing to understanding, and a list of evidence statements."
    caption: "One example: a simulated drawing, a map from visible features to understanding, and the evidence a teacher would look for."
    links:
      - {name: Project, url: "https://vilab-group.com/project/drawsim-pd/"}
      - {name: Paper, url: "https://arxiv.org/abs/2602.01578"}
      - {name: Code, url: "https://github.com/VILab-Drexel/DrawSim-PD"}
  - name: SciIBI
    tagline: Can AI understand science teaching?
    venue: AIED 2026
    text: "A benchmark of 113 classroom clips labeled by education experts. Tests of eight models show that they often succeed through surface cues and confuse similar teaching practices."
    links:
      - {name: Project, url: "https://vilab-group.com/project/sciibi/"}
      - {name: Paper, url: "https://arxiv.org/abs/2602.18466"}
      - {name: Code, url: "https://github.com/VILab-Drexel/SciIBI"}
  - name: Hand-Drawn Scientific Models
    tagline: Scoring drawings by elementary students
    venue: ICLS 2023 (poster)
    text: "An early study of deep learning for scoring the scientific models that elementary students draw by hand."
    links:
      - {name: Record, url: "https://researchdiscovery.drexel.edu/esploro/outputs/conferencePoster/Automatically-Assess-Elementary-Students-Hand-Drawn-Scientific/991022092222604721"}

open_questions:
  - How can AI tell a misconception from an incomplete drawing?
  - How can we check that a model used the right evidence, and not only gave the right label?
  - Do teachers who practice with simulated work read real student work better?
  - Which decisions should always stay with the teacher?

applies:
  - K-12 science education
  - Teacher professional development
  - Formative assessment
  - Educational technology
  - Learning analytics
---
