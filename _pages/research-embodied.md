---
layout: research-topic
permalink: /research/multimodal-embodied-ai/
title: Multimodal and Embodied AI
description:
nav: false
topics: true
wide: true
importance: 93
papers: embodied

question: How can AI turn what it sees and knows into reliable action?
hero:
  image: robot-grasp.webp
  alt: "Four photos of a robot arm: approaching two tomatoes, grasping one, carrying it, and releasing it upright in a holder."
  caption: "A robot finds, grasps, carries, and places a tomato upright (ROG-Grasp, CASE 2026)."

vision:
  - Seeing, reasoning, and acting are often studied apart. An agent in the real world needs all three at once. It must understand a scene from partial views, connect that understanding to language and knowledge, and choose actions that work.
  - We study where this chain breaks. Our work examines how well vision-language models ground what they see, how explicit structure such as geometry and formal planning makes decisions more reliable, and how agents can predict the results of their actions.
  - Our long-term goal is embodied AI that acts reliably around people, can explain its decisions, and can learn from human skill.

themes:
  - title: Multimodal Physical Reasoning
    text: "We connect vision and language with physical knowledge. In coaching, for example, a language model reasons over joint angles and movement constraints, so its advice rests on how the body actually moved. We also study how visual models stay reliable when lighting, weather, or style changes."
    projects:
      - {name: BioCoach, url: "https://vilab-group.com/project/biocoach/"}
      - {name: Bridge, url: "https://mingbohong.github.io/Bridge/"}
  - title: Visual Grounding and Planning
    question: Does a plan fail because the model cannot reason, or because it did not see correctly?
    text: "We separate the two. Vision-language models plan far better when they describe the problem formally and leave the search to a solver. When objects hide one another, it helps further to let the model report only what each view shows, and to combine the views with an explicit method."
    figure:
      image: blocks.webp
      width: 1465
      height: 560
      alt: "Front and side photos of colored blocks in a starting arrangement and in a goal arrangement. Some blocks are hidden in each view."
      caption: "A planning problem seen from the front and the side. Neither view alone shows how the blocks are stacked (EACL 2027)."
    projects:
      - {name: VLM Formalization, url: "https://arxiv.org/abs/2509.21576"}
      - {name: Isolating Perception, url: "https://arxiv.org/abs/2611.19179"}
  - title: Robotic Perception and Manipulation
    text: "Some tasks depend on orientation as well as position. We estimate how an object is oriented from its 3D surface, then plan a grasp and a motion that place it the right way up. We test this on a real robot with tomatoes and onions."
    figure:
      image: robot-onion.webp
      width: 1200
      height: 676
      alt: "Four photos of a robot arm: approaching an onion on a table, lifting it, turning it, and placing it in a holder."
      caption: "The same method applied to an onion: approach, grasp, turn, and place (ROG-Grasp, CASE 2026)."
    projects:
      - {name: ROG-Grasp, url: "https://arxiv.org/abs/2606.00449"}
      - {name: Robot video, url: "https://youtu.be/Ir2UtGODdMo"}
  - title: Vision-Language-Action Models
    text: "Models that map images and instructions directly to actions are flexible, but they need data and can fail in clutter. In our grasping experiments, a geometry-based method was faster and more reliable than a learned policy trained on 50 demonstrations. When to rely on structure, and when to learn, is a question we continue to study."
    projects:
      - {name: ROG-Grasp, url: "https://arxiv.org/abs/2606.00449"}
      - {name: LCVN, url: "https://arxiv.org/abs/2603.26741"}
    status: Ongoing research
  - title: Human-Aware Robotics
    text: "People are both the partners of robots and a rich source of skill. We aim to connect our work on human movement with robot learning, so that robots can learn from how people act and respond safely to those around them."
    status: Future direction

featured:
  - name: LCVN
    tagline: Following instructions by imagining what comes next
    venue: NeurIPS 2026 (Oral)
    text: "Given one starting view and an instruction in plain language, an agent predicts what it will see and how it should move. The work introduces a benchmark of 39,016 trajectories and 117,048 human-verified instructions, and compares two ways to join prediction with action."
    image: world-model.webp
    width: 1800
    height: 963
    alt: "A starting photo of a corridor and an instruction with four steps. Below, rows of predicted views are compared with the real views, next to a plot of predicted and true paths."
    caption: "From one view and an instruction, two agents (blue and red) predict future views and a path. The middle row and the gray path are the ground truth."
    links:
      - {name: Paper, url: "https://arxiv.org/abs/2603.26741"}
      - {name: Code, url: "https://github.com/UWMILab/LCVN"}
  - name: ROG-Grasp
    tagline: Grasping and placing by surface geometry
    venue: CASE 2026
    text: "Finds the root of a fruit or vegetable, estimates its direction, and places it upright. It succeeded in 85% of tomato trials and 90% of onion trials with single objects, and in 80% with several objects."
    links:
      - {name: Paper, url: "https://arxiv.org/abs/2606.00449"}
      - {name: Video, url: "https://youtu.be/Ir2UtGODdMo"}
  - name: VLM Formalization
    tagline: Let the model describe, and let a solver plan
    venue: ECCV Workshop 2026 (Best Paper)
    text: "Five pipelines turn images and instructions into a formal planning problem. They greatly outperform asking the model for a plan directly."
    links:
      - {name: Paper, url: "https://arxiv.org/abs/2509.21576"}
      - {name: Code, url: "https://github.com/RiddleHe/vlm-as-formalizer"}
  - name: Isolating Perception
    tagline: Planning when objects hide one another
    venue: EACL 2027
    text: "The model reports what it sees in each view, and external solvers combine the views and plan. On hard cases chosen for each model, plan success rises from 1% to 97% for the best of three models."
    links:
      - {name: Paper, url: "https://arxiv.org/abs/2611.19179"}
      - {name: Code, url: "https://github.com/kevinnguyen267/isolating-perception"}
  - name: BioCoach
    tagline: Language feedback grounded in biomechanics
    venue: CVPR 2026
    text: "Combines video with 3D skeletal motion to give precise, personalized advice on how an exercise is performed."
    links:
      - {name: Project, url: "https://vilab-group.com/project/biocoach/"}
      - {name: Paper, url: "https://arxiv.org/abs/2603.26938"}
      - {name: Code, url: "https://github.com/VILab-Drexel/BioCoach"}

open_questions:
  - How can an agent tell a failure of perception from a failure of reasoning?
  - What should be built in as geometry or rules, and what should be learned from data?
  - How can robots learn from human movement when their bodies differ from ours?
  - How can an agent know when it should ask for help instead of acting?
---
