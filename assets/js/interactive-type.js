(() => {
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const supportsTextClip =
    window.CSS &&
    (CSS.supports("background-clip", "text") || CSS.supports("-webkit-background-clip", "text"));

  const mainTitles = document.querySelectorAll(
    ".home-about .post-title, .project-header h1, .project-overview h2"
  );

  const ruleHeadings = document.querySelectorAll(
    ".home-research h2, .home-section-header h2, .project-section > h2"
  );

  if (finePointer.matches && !reducedMotion.matches) {
    ruleHeadings.forEach((heading) => {
      const moveRule = (event) => {
        const bounds = heading.getBoundingClientRect();
        const ruleWidth = 38;
        const left = Math.max(0, Math.min(event.clientX - bounds.left - ruleWidth / 2, bounds.width - ruleWidth));
        heading.style.setProperty("--title-rule-x", `${left}px`);
        heading.classList.add("title-rule-active");
      };

      const clearRule = () => {
        heading.style.removeProperty("--title-rule-x");
        heading.classList.remove("title-rule-active");
      };

      heading.addEventListener("pointerenter", moveRule);
      heading.addEventListener("pointermove", moveRule);
      heading.addEventListener("pointerleave", clearRule);
      heading.addEventListener("pointercancel", clearRule);
    });
  }

  if (!finePointer.matches || reducedMotion.matches || !supportsTextClip) return;

  mainTitles.forEach((heading) => {
    heading.classList.add("interactive-type");

    const moveHighlight = (event) => {
      const bounds = heading.getBoundingClientRect();
      heading.style.setProperty("--type-x", `${event.clientX - bounds.left}px`);
      heading.style.setProperty("--type-y", `${event.clientY - bounds.top}px`);
    };

    const clearHighlight = () => {
      heading.style.removeProperty("--type-x");
      heading.style.removeProperty("--type-y");
    };

    heading.addEventListener("pointerenter", moveHighlight);
    heading.addEventListener("pointermove", moveHighlight);
    heading.addEventListener("pointerleave", clearHighlight);
    heading.addEventListener("pointercancel", clearHighlight);
  });
})();
