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

<div class="publications publication-list">

{% bibliography %}

</div>

{% if site.enable_publication_badges.google_scholar and site.data.citations.metadata.last_updated %}

  <p class="small text-muted mt-3">
    Google Scholar citation counts checked
    <time datetime="{{ site.data.citations.metadata.last_updated | date: '%Y-%m-%d' }}">{{ site.data.citations.metadata.last_updated | date: '%B %-d, %Y' }}</time>.
  </p>
{% endif %}
