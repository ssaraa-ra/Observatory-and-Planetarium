(() => {
  const gallery = document.querySelector("#night-view");
  const photo = gallery.querySelector(".night-photo");
  const titles = ["Dusk", "Midnight", "Dawn"];
  const captions = [
    "An observer adjusts a telescope above the valley as the last orange light slips behind the hills.",
    "Star trails circle a quiet dome. A long exposure reveals the sky’s apparent motion as Earth turns.",
    "A thin crescent hangs above the mist. Lights in the village fade into the morning sky.",
  ];
  let index = 0;
  function show(n) {
    index = (n + titles.length) % titles.length;
    gallery.querySelector(".photo-index").textContent = "0" + (index + 1) + " / 03";
    gallery.querySelector("h3").textContent = titles[index];
    gallery.querySelector("p").textContent = captions[index];
    photo.dataset.scene = index;
    photo.setAttribute("aria-label", captions[index]);
  }
  document.querySelectorAll(".night-frames button").forEach((button, i) => {
    button.onclick = () => {
      show(i);
      gallery.showModal();
    };
  });
  gallery.querySelector(".photo-bar button").onclick = () => gallery.close();
  gallery.querySelector(".photo-arrows button:first-child").onclick = () => show(index - 1);
  gallery.querySelector(".photo-arrows button:last-child").onclick = () => show(index + 1);
  gallery.onclick = (e) => {
    if (e.target === gallery) gallery.close();
  };
  gallery.onkeydown = (e) => {
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  };
  let origin;
  photo.addEventListener(
    "touchstart",
    (e) => {
      origin = e.touches[0].clientX;
    },
    { passive: true },
  );
  photo.addEventListener("touchend", (e) => {
    const delta = e.changedTouches[0].clientX - origin;
    if (Math.abs(delta) > 45) show(index + (delta < 0 ? 1 : -1));
  });
})();
