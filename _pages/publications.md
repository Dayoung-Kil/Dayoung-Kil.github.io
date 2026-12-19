---
layout: page
permalink: /publications/
title: Publications
description: Journal articles, conference papers, and preprints.
nav: true
nav_order: 2
---

<!-- _pages/publications.md -->

<!-- Bibsearch Feature -->

{% include bib_search.liquid %}

<div class="publication-topic-filters" role="group" aria-label="Filter publications by research topic">
  <button type="button" class="publication-filter-button is-active" data-publication-topic-filter="all" aria-pressed="true">
    All <span class="filter-count" data-topic-count></span>
  </button>
  {% for category in site.data.publication_topics.categories %}
    <button type="button" class="publication-filter-button" data-publication-topic-filter="{{ category.id }}" aria-pressed="false">
      {{ category.label }} <span class="filter-count" data-topic-count></span>
    </button>
  {% endfor %}
</div>

<div class="publications publication-list">

{% bibliography %}

</div>

{% if site.enable_publication_badges.google_scholar and site.data.citations.metadata.last_updated %}

  <p class="small text-muted mt-3">
    Google Scholar citation counts checked
    <time datetime="{{ site.data.citations.metadata.last_updated | date: '%Y-%m-%d' }}">{{ site.data.citations.metadata.last_updated | date: '%B %-d, %Y' }}</time>.
  </p>
{% endif %}

<script src="{{ '/assets/js/publication-filter.js' | relative_url | bust_file_cache }}" defer></script>
