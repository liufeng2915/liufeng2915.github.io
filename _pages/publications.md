---
layout: sub
permalink: /publications/
title: Publications
seo_title: "Publications | Feng Liu | Computer Vision and AI"
description: "Papers by Feng Liu and collaborators since 2016 on computer vision, biometrics, 3D modeling, and generative AI, with links to PDFs, code, and project pages."
years: [2027, 2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016]
by_topic:
  - {name: 3D human modeling, url: /research/physical-human-intelligence/}
  - {name: human recognition and biometrics, url: /research/biometrics-digital-identity/}
  - {name: generative AI, url: /research/generative-multimodal-ai/}
  - {name: embodied AI, url: /research/multimodal-embodied-ai/}
  - {name: gait and health, url: /research/ai-health-human-performance/}
  - {name: education, url: /research/ai-education-scientific-learning/}
nav: true
importance: 1
---

<div class="pub-years">

{% for y in page.years %}
  <section>
  <h2>{{ y }}</h2>
  {% bibliography -f papers -T bib_home -q @*[year={{y}}]* %}
  </section>
{% endfor %}

</div>
