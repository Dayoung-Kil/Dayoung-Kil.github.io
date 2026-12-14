---
layout: page
permalink: /patents/
title: Patents
description: Patents and software registrations
nav: true
nav_order: 5
---

{% assign patent_years = site.data.cv.cv.sections.Patents | group_by: 'year' | sort: 'name' | reverse %}

<div class="patent-list">
  {% for year in patent_years %}
    <section class="patent-year" aria-labelledby="patents-{{ year.name }}">
      <h2 id="patents-{{ year.name }}">{{ year.name }}</h2>
      <ul class="patent-entries" role="list">
        {% for entry in year.items %}
          {% assign patent_type = 'Patent' %}
          {% if entry.jurisdiction == 'KR' %}
            {% assign patent_type = 'Korean patent' %}
          {% endif %}
          {% case entry.kind %}
            {% when 'Patent Application' %}
              {% assign record_type = patent_type %}
              {% assign number_label = 'Application no.' %}
            {% when 'Korean Patent No.', 'Patent No.' %}
              {% assign record_type = patent_type %}
              {% assign number_label = 'Patent no.' %}
            {% when 'Software Registration No.' %}
              {% assign record_type = 'Software registration' %}
              {% assign number_label = 'Registration no.' %}
            {% else %}
              {% assign record_type = entry.kind | remove: ' No.' %}
              {% assign number_label = 'No.' %}
          {% endcase %}
          <li class="patent-entry">
            <div class="patent-type">{{ record_type | escape }}</div>
            <h3 lang="ko">{{ entry.title | escape }}</h3>
            {% if entry.title_en %}<p class="patent-translation" lang="en">{{ entry.title_en | escape }}</p>{% endif %}
            <dl class="patent-numbers">
              <div>
                <dt>{{ number_label }}</dt>
                <dd>{{ entry.number | escape }}{% if entry.jurisdiction %} ({{ entry.jurisdiction | escape }}){% endif %}</dd>
              </div>
              {% if entry.application_number %}
                <div>
                  <dt>Application no.</dt>
                  <dd>{{ entry.application_number | escape }}</dd>
                </div>
              {% endif %}
            </dl>
            {% if entry.inventors %}<p class="patent-inventors">{{ entry.inventors | escape }}</p>{% endif %}
          </li>
        {% endfor %}
      </ul>
    </section>
  {% endfor %}
</div>
