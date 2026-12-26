---
layout: research-topic
permalink: /research/multimodal-embodied-ai/
title: Multimodal and Embodied AI
seo_title: "Multimodal and Embodied AI | Feng Liu"
description: "Vision-language models and agents that see, plan, and act: language-guided visual navigation, planning when objects are hidden, and robotic grasping guided by surface geometry."
og_image: robot.jpg
og_image_alt: "A robot arm grasps a tomato and places it upright in a holder."
nav: false
topics: true
wide: true
importance: 93
papers: embodied


question: How can AI turn what it sees and knows into reliable action?
finding: "When an agent fails, it may have misread the scene or chosen the wrong action. We design experiments that tell the two apart, in navigation, in planning, and on a robot arm."
hero:
  image: world-model.webp
  width: 1800
  height: 963
  wide: true
  alt: "A starting photo of a corridor and an instruction with four steps. Below, rows of predicted views are compared with the real views, next to a plot of predicted and true paths."
  caption: "From one starting view and a written instruction, two agents predict the views ahead and the path to take (LCVN, NeurIPS 2026 Oral). Compare the top and bottom rows of images with the middle row, which the camera recorded."
  key:
    - {name: "Blue: LCVN-Uni", color: "#9ecbe0", text: "One model predicts views and actions together"}
    - {name: "Red: LCVN-WM with LCVN-AC", color: "#ee8585", text: "A world model predicts views, and a second model picks actions"}
    - {name: "Gray: ground truth", color: "#808080", text: "The path that was recorded"}

vision: Our long-term goal is embodied AI that acts reliably around people, can explain its decisions, and can learn from human skill. The projects below are separate studies. They address different links between seeing and acting, and no single system combines them yet.

themes:
  - title: Language-Guided Navigation
    question: Can an agent follow an instruction by imagining what it will see?
    text: "An agent gets one view and one instruction, with no further feedback. It has to predict the whole route. LCVN compares two ways to join prediction with action on the same data."
    result:
      text: "In environments absent from training, the path predicted by LCVN-Uni ended at the goal in 27% of cases, compared with 19% for the world-model agent and 13% for the best earlier method adapted to this task. Over longer sequences, the world-model agent stayed structurally closer to the recorded views."
      note: "LCVN dataset: 39,016 trajectories and 117,048 human-verified instructions. The agents were scored against recorded trajectories, not on a robot moving in real time. View quality was measured in environments seen during training."
    source: LCVN
    links:
      - {name: Paper, url: "https://arxiv.org/abs/2603.26741"}
      - {name: Code, url: "https://github.com/UWMILab/LCVN"}
  - title: Perception and Planning
    question: Does a plan fail because the model cannot reason, or because it did not see correctly?
    text: "We ask the model only what each view shows. An explicit method then combines the views, and a classical planner searches for the plan. Using the planner alone was not enough on the hard cases, which points to how the model combined what the views showed."
    figure:
      image: blocks.webp
      width: 1465
      height: 560
      alt: "Front and side photos of colored blocks in a starting arrangement and in a goal arrangement. Some blocks are hidden in each view."
      caption: "One planning problem, seen from the front and the side. The purple block is missing from the front view of the initial state, so neither view alone shows how the blocks are stacked (EACL 2027)."
    result:
      text: "With perception separated from planning, success on the hardest cases rose from near zero to between 84% and 97%."
      table:
        title: Plan success on the hard set chosen for each model
        head: [Model, Hard set, Existing methods, Perception separated]
        rows:
          - [Gemma-4-31B, Ambiguous depth, "1%", "97%"]
          - [Qwen3.5-122B-A10B, Ambiguous depth, "0%", "95%"]
          - [Gemini-3.1-Pro, 100 blocks, "3%", "84%"]
      note: "Each set has 110 problems. Existing methods is the better of two. With 100 blocks, Gemma and Qwen stayed at 0% because they missed most of the blocks. A validator checked the plans, and none was run on a robot."
    source: Isolating Perception
    links:
      - {name: Paper, url: "https://arxiv.org/abs/2611.19179"}
      - {name: Code, url: "https://github.com/kevinnguyen267/isolating-perception"}
    related:
      - {name: VLM Formalization, url: "https://arxiv.org/abs/2509.21576"}
      - {name: VLM Formalization code, url: "https://github.com/RiddleHe/vlm-as-formalizer"}
  - title: Geometry-Guided Manipulation
    question: How should a robot grasp an object that has to be set down the right way up?
    text: "ROG-Grasp finds the root of a fruit or vegetable, estimates its direction from the 3D surface, and plans a grasp and a motion that place it with the root facing down."
    figures:
      - image: robot-grasp.webp
        alt: "Four photos of a robot arm: approaching two tomatoes, grasping one, carrying it, and releasing it upright in a holder."
        caption: "Tomato: approach, grasp, carry, and place."
      - image: robot-onion.webp
        width: 1200
        height: 676
        alt: "Four photos of a robot arm: approaching an onion on a table, lifting it, turning it, and placing it in a holder."
        caption: "Onion: approach, lift, turn, and place."
    result:
      text: "On a real robot, ROG-Grasp succeeded more often than a learned vision-language-action policy in every condition we tested."
      table:
        title: Successful placements
        head: [Condition, ROG-Grasp, Learned policy]
        rows:
          - ["Tomato, single object", "85%", "40%"]
          - ["Onion, single object", "90%", "35%"]
          - ["Tomato, several objects", "80%", "10%"]
          - ["Onion, several objects", "80%", "5%"]
      note: "Success means the root faces down within 20 degrees. The learned policy was trained on 50 teleoperated episodes, so more data could change the comparison (CASE 2026)."
    source: ROG-Grasp
    links:
      - {name: Paper, url: "https://arxiv.org/abs/2606.00449"}
      - {name: Robot video, url: "https://youtu.be/Ir2UtGODdMo"}
  - title: Learning from People
    status: Future direction
    question: Can a robot learn a skill from how a person moves?
    text: "People are both the partners of robots and a rich source of skill. We aim to connect our work on human movement with robot learning. BioCoach is a first step on the language side. It reasons over joint angles, so its advice rests on how the body moved."
    related:
      - {name: BioCoach, page: "/research/physical-human-intelligence/#s-skill-and-physical-function", paper: "https://arxiv.org/abs/2603.26938"}
      - {name: "Bridge, visual models that hold up when conditions change", url: "https://mingbohong.github.io/Bridge/"}

open_questions:
  - What should be built in as geometry or rules, and what should be learned from data?
  - How can a robot learn from human movement when its body differs from ours?
  - How can an agent know when to ask for help instead of acting?
---
