---
layout: sub
permalink: /publications/
title: Publications
description: 
years: [2027, 2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016]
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
