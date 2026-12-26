---
layout: research-topic
permalink: /research/generative-multimodal-ai/
title: Generative AI for the Physical World
seo_title: "Generative AI for Science and 3D Modeling | Feng Liu"
description: "Generative models for physical structure: OrgFlow for organic crystal structure prediction, TIGER for 3D point clouds, and DCFace for controllable face synthesis."
og_image: crystal.jpg
og_image_alt: "Aspirin molecules in a crystal, with one unit cell outlined in gold."
nav: false
topics: true
v2: true
wide: true
importance: 93
papers: generative


question: How can generative models account for geometric and physical constraints?
finding: "A molecular graph specifies which atoms are bonded. The same molecule can form different crystal structures. OrgFlow predicts how molecules arrange in a periodic lattice from a molecular graph."
overlay:
  image: crystals.webp
  width: 1800
  height: 600
  alt: "Three molecules drawn as connected atoms. Predicted structures in green lie almost on top of the reference structures in gray."
  caption: "Three OrgFlow predictions (green) drawn over their reference structures (gray). The rings line up closely. The side groups, where green and gray separate, are harder to predict (arXiv preprint, 2026)."

themes:
  - title: Organic Crystal Structure Generation
    status: Preprint
    alias: [generative-ai-for-science]
    text: "Packing affects the properties of pharmaceuticals and functional materials. OrgFlow is a flow-matching model that respects the symmetry of crystals and uses a loss that keeps bond lengths realistic."
    custom: [fig-packing.html, chart-orgflow.html]
    source: OrgFlow
    links:
      - {name: Paper, url: "https://arxiv.org/abs/2602.20195"}
  - title: 3D Shape and Geometry
    question: How much 3D structure can a model learn from 2D images alone?
    text: "An image generator can supply many views of an object. We train a 3D model on those views, and an uncertainty module marks the image regions that should not be trusted. TIGER instead generates 3D point clouds directly, using a diffusion model whose denoising network changes over time."
    figure:
      image: photo-to-shape.webp
      width: 1012
      height: 358
      alt: "Six photos of horses, motorcycles, and potted plants, with the 3D shape recovered from each photo shown below it."
      caption: "Single photos (top) and the 3D shapes recovered from them, learned without 3D supervision (ECCV 2022)."
    source: 2D GANs for 3D reconstruction
    links:
      - {name: Paper, url: "https://arxiv.org/abs/2207.10183"}
      - {name: Code, url: "https://github.com/liufeng2915/GANSVR"}
    related:
      - {name: TIGER, url: "https://openaccess.thecvf.com/content/CVPR2024/papers/Ren_TIGER_Time-Varying_Denoising_Model_for_3D_Point_Cloud_Generation_with_CVPR_2024_paper.pdf"}
      - {name: TIGER code, url: "https://github.com/Zhiyuan-R/Tiger-Diffusion"}
      - {name: Fully Understanding Generic Objects, url: "https://arxiv.org/abs/2104.00858"}
  - title: Controllable Generation
    question: Can a generator change how a face looks without changing who it shows?
    text: "DCFace separates the two. One control sets the identity and the other sets the style, so the model can produce many varied images of the same synthetic person."
    result:
      text: "Recognition models trained on DCFace images outperformed those trained on DigiFace, an earlier synthetic dataset, on four of five face verification benchmarks."
      note: "Benchmarks: LFW, CFP-FP, CPLFW, AgeDB, and CALFW (CVPR 2023)."
    source: DCFace
    links:
      - {name: Paper, url: "https://arxiv.org/abs/2304.07060"}
      - {name: Code, url: "https://github.com/mk-minchul/dcface"}
    related:
      - {name: Controllable face synthesis, url: "https://arxiv.org/abs/2207.10180"}
  - title: Part Fit and Function
    status: Ongoing research
    question: Do the parts of a generated chair meet where they should, and can a hinged part turn without hitting another?
    text: "Function depends on parts and how they relate. Our earlier work finds which parts match across objects of different design, and recognizes when a part has no match. It says nothing about strength or load. We are now studying how to generate objects whose parts fit and move as intended."
    figure:
      image: correspondence.webp
      width: 1600
      height: 290
      wide: true
      alt: "Seven seats of different designs, from a plain chair to a long bench, with matching parts in matching colors and armrests in red."
      caption: "Matching colors mark matching parts. Red marks parts, such as armrests, that the reference chair on the left does not have (NeurIPS 2020 Oral)."
    source: Dense shape correspondence
    links:
      - {name: Paper, url: "https://arxiv.org/abs/2010.12320"}
      - {name: Code, url: "https://github.com/liufeng2915/Implicit_Dense_Correspondence"}
    related:
      - {name: "World models that respond to actions (LCVN)", page: "/research/multimodal-embodied-ai/", paper: "https://arxiv.org/abs/2603.26741"}

open_questions:
  - How can we specify and measure whether the parts of a generated object work together?
  - Which physical constraints should be built into a model, and which can it learn from data?
  - When is a generated structure good enough to guide a real experiment?
---
