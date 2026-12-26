(() => {
  const range = document.querySelector("#phase");
  const play = document.querySelector("#play-cycle");
  const names = [
    "New moon",
    "Waxing crescent",
    "First quarter",
    "Waxing gibbous",
    "Full moon",
    "Waning gibbous",
    "Last quarter",
    "Waning crescent",
  ];
  let animation;
  function draw() {
    const fraction = range.valueAsNumber / 1000;
    const angle = fraction * 2 * Math.PI;
    const light = (1 - Math.cos(angle)) / 2;
    const days = (29.5 * fraction).toFixed(1);
    const quadrant = Math.round(fraction * 4);
    const nearQuarter = Math.abs(fraction * 4 - quadrant) <= 0.022;
    const phase = names[nearQuarter ? (quadrant * 2) % 8 : Math.floor(fraction * 4) * 2 + 1];
    if (nearQuarter && quadrant === 2) document.dispatchEvent(new CustomEvent("aok:stamp", { detail: "moon" }));
    const lit = Math.round(light * 100) + "% lit";
    // Hija kufizohet nga skaji i diskut dhe nje gjysme elipse.
    const direction = fraction <= 0.5 ? 1 : -1;
    const x = direction * Math.cos(angle);
    const edge = x >= 0 ? 0 : 1;
    const arc = direction === 1 ? 0 : 1;
    const middle =
      Math.abs(x) < 0.00001 ? "L50 100" : "A" + 50 * Math.abs(x) + " 50 0 0 " + (1 - edge) + " 50 100";
    document
      .querySelector("#moon-shade")
      .setAttribute("d", "M50 0 " + middle + " A50 50 0 0 " + (1 - arc) + " 50 0Z");
    document.querySelector("#phase-name").textContent = phase;
    document.querySelector("#lit").textContent = lit;
    document.querySelector(".lunar-day span").textContent = days;
    document.querySelector(".track").style.transform = "rotate(" + angle + "rad)";
    range.setAttribute("aria-valuetext", "Day " + days + ", " + phase + ", " + lit);
  }
  function pause() {
    cancelAnimationFrame(animation);
    animation = null;
    play.textContent = "Play cycle";
    play.classList.remove("playing");
  }
  play.onclick = () => {
    if (animation) return pause();
    if (range.valueAsNumber === 1000) range.value = 0;
    const start = performance.now() - range.valueAsNumber * 16;
    play.textContent = "Pause";
    play.classList.add("playing");
    function step(time) {
      range.value = Math.min(1000, Math.round((time - start) / 16));
      draw();
      if (range.valueAsNumber === 1000) pause();
      else animation = requestAnimationFrame(step);
    }
    animation = requestAnimationFrame(step);
  };
  range.oninput = () => {
    pause();
    draw();
  };
  document.querySelector("#full").onclick = () => {
    pause();
    range.value = 500;
    draw();
  };
  draw();
})();
