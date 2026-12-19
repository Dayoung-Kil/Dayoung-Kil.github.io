document.addEventListener("DOMContentLoaded", () => {
  const list = document.querySelector(".publication-list");
  const filters = Array.from(document.querySelectorAll("[data-publication-topic-filter]"));
  if (!list || filters.length === 0) return;

  const papers = Array.from(list.querySelectorAll("ol.bibliography > li"));
  const topicsFor = (paper) => {
    const taggedEntry = paper.querySelector("[data-publication-topics]");
    return (taggedEntry?.dataset.publicationTopics || "").split(/\s+/).filter(Boolean);
  };

  const updateGroups = () => {
    list.querySelectorAll("h2.bibliography").forEach((heading) => {
      const orderedList = heading.nextElementSibling;
      if (!orderedList || !orderedList.matches("ol.bibliography")) return;
      const hasVisiblePaper = Array.from(orderedList.querySelectorAll(":scope > li")).some((paper) => !paper.hidden);
      heading.hidden = !hasVisiblePaper;
      orderedList.hidden = !hasVisiblePaper;
    });
  };

  const applyFilter = (selectedTopic) => {
    filters.forEach((button) => {
      const active = button.dataset.publicationTopicFilter === selectedTopic;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    papers.forEach((paper) => {
      paper.hidden = selectedTopic !== "all" && !topicsFor(paper).includes(selectedTopic);
    });
    updateGroups();
  };

  filters.forEach((button) => {
    const topic = button.dataset.publicationTopicFilter;
    const count = topic === "all" ? papers.length : papers.filter((paper) => topicsFor(paper).includes(topic)).length;
    button.querySelector("[data-topic-count]").textContent = `(${count})`;
    button.addEventListener("click", () => applyFilter(topic));
  });
  applyFilter("all");
});
