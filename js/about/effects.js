(() => {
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
