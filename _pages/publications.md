---
layout: default
permalink: /publications/
title: Publications
description: "* Equal contribution"
years: [2026, 2025, 2024, 2023]
# Citation key and publication month. Years come from papers.bib.
# Within the same month, list newer preprints first.
topics:
  - title: Trajectory Matching & Distillation
    icon: trajectories
    papers:
      Lin2026skipstop: 12
      Liu2026matchwhilealive: 12
      Zheng2025didiinstruct: 4
  - title: Efficient Inference
    icon: inference
    papers:
      Huang2026blade: 11
      Lin2026s1arenamm: 11
      Wang2026loopseek: 11
      Chen2026system1arena: 10
      Wen2025seqtopk: 11
      Wang2023keqing: 12
  - title: Generative Modeling & Representation Learning
    icon: distribution
    papers:
      Hu2026disentangle: 10
      wen2025csr: 7
      liu2024hutch++: 5
      he2024betagraph: 4
      wang2024scalable: 10
      liu2024patch: 7
      xu2023metacetm: 12
      wang2023align: 12
      li2023patchct: 10
      mlr-v202-duan23c: 7
nav: true
nav_order: 1
---
<div class="post publication-index">
  <header class="post-header">
    <h1 class="post-title">{{ page.title }}</h1>
    <p class="post-description">{{ page.description }}</p>
    <div class="publication-switch" role="group" aria-label="Group publications" hidden>
      <button type="button" aria-controls="by-topic" aria-pressed="true">By topic</button>
      <button type="button" aria-controls="by-year" aria-pressed="false">By year</button>
    </div>
  </header>
  <article class="publications">
    <div id="by-topic" hidden>
      <div class="publication-topics" role="tablist" aria-label="Research topics">
        {% for topic in page.topics %}
        <button type="button" role="tab" id="tab-{{ topic.icon }}" aria-controls="panel-{{ topic.icon }}"
                aria-label="{{ topic.title | escape }}" aria-selected="false" tabindex="-1">
          {% include topic-icon.html icon=topic.icon %}
          <span class="topic-label">{{ topic.title | escape | replace: ' &amp; ', ' <br>&amp; ' }}<sup>{{ topic.papers | size }}</sup></span>
        </button>
        {% endfor %}
      </div>
      {% for topic in page.topics %}
      <section id="panel-{{ topic.icon }}" role="tabpanel" tabindex="0" aria-labelledby="tab-{{ topic.icon }}"
               data-papers="{{ topic.papers | jsonify | escape }}" hidden>
        <ol class="bibliography"></ol>
      </section>
      {% endfor %}
    </div>
    <div id="by-year">
      {% assign years = page.years | sort | reverse %}
      {% for y in years %}
      <section>
        <h2>{{ y }}</h2>
        {% bibliography -f papers -q @*[year={{y}}]* %}
      </section>
      {% endfor %}
    </div>
  </article>
</div>
<script src="{{ '/assets/js/publications.js' | relative_url }}"></script>
