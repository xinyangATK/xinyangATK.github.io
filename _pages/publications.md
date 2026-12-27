---
layout: default
permalink: /publications/
title: Publications
description: "* Equal contribution"
meta_description: Explore Xinyang Liu's publications on post-training and distillation, efficiency and system co-design, generative modeling, and representation learning.
years: [2026, 2025, 2024, 2023]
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
        {% for topic in site.data.publication_topics %}
        <button type="button" role="tab" id="tab-{{ topic.icon }}" aria-controls="panel-{{ topic.icon }}"
                aria-label="{{ topic.title | escape }}" aria-selected="false" tabindex="-1">
          {% include topic-icon.html icon=topic.icon %}
          <span class="topic-label">{% include topic-label.html title=topic.title %}<sup>{{ topic.papers | size }}</sup></span>
        </button>
        {% endfor %}
      </div>
      {% for topic in site.data.publication_topics %}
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
{% include paper-viewer.html %}
<script src="{{ '/assets/js/publications.js' | relative_url }}"></script>
