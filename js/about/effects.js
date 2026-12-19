(() => {
  const topButton = document.createElement("button");
  topButton.id = "aok-top";
  topButton.type = "button";
  topButton.setAttribute("aria-label", "Back to top");
  topButton.title = "Back to top";
  topButton.innerHTML =
    '<svg viewBox="0 0 32 32" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M11 22C9 13 12 6 16 3C20 6 23 13 21 22ZM10 15L6 20V25L11 22M22 15L26 20V25L21 22M14 25L16 30L18 25"/><circle cx="16" cy="13" r="2.4"/></svg>';
  document.body.append(topButton);
  function update() {
    topButton.hidden = scrollY < Math.min(600, innerHeight * 0.68);
  }
  window.addEventListener("scroll", update, { passive: true });
  update();
  topButton.onclick = () => {
    document.querySelector(".site-header .brand")?.focus({ preventScroll: true });
    window.scrollTo({
      top: 0,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const hero = document.querySelector(".sky");
  if (hero) {
    const sky = document.createElement("div");
    sky.className = "night-motion";
    sky.setAttribute("aria-hidden", "true");
    sky.innerHTML = "<i></i><i></i>";
    hero.prepend(sky);
    hero.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse" || reduce.matches) return;
      const box = sky.getBoundingClientRect();
      sky.style.setProperty("--x", e.clientX - box.left + "px");
      sky.style.setProperty("--y", e.clientY - box.top + "px");
    });
  }
  if (reduce.matches || !("IntersectionObserver" in window)) return;
  const reveal = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("aok-arrive");
      reveal.unobserve(entry.target);
    }
  });
  document
    .querySelectorAll(
      ".mission-intro,.chapter-grid,.passport,.moon-lab .duo,.star-invite,.night-frames,.questions,.feature-band,.team-choice,.mission-path",
    )
    .forEach((el) => {
      if (el.getBoundingClientRect().top > innerHeight) reveal.observe(el);
    });
})();
