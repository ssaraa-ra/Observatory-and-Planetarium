function startTour() {
  const exhibits = [
    {
      name: "Telescope",
      title: "The main telescope",
      number: "14 in",
      metric: "Mirror diameter",
      copy: "Look around the telescope from twelve angles. Try its three positions and see how the tube points higher into the sky.",
      control: "Telescope tilt",
      unit: "°",
      max: 80,
    },
    {
      name: "Dome",
      title: "The observing dome",
      number: "6 m",
      metric: "Dome diameter",
      copy: "Explore the telescope dome from every side. Compare the roof closed, halfway open and fully open.",
      control: "Roof opening",
      unit: "%",
      max: 100,
    },
    {
      name: "Planetarium",
      title: "A sky indoors",
      number: "9 m",
      metric: "Projection dome diameter",
      copy: "Look inside the planetarium from twelve angles. Switch on the guide and follow the stars of the Big Dipper above the seats.",
      control: "Big Dipper guide",
    },
  ];
  const tour = document.querySelector("#tour");
  const find = (selector) => tour.querySelector(selector);
  const choices = tour.querySelectorAll(".choices button");
  const viewer = find(".viewer"),
    image = find(".still"),
    area = find(".spin-area");
  const slider = find(".slider input"),
    guide = find(".switch input");
  const dialog = find("dialog"),
    expand = find(".expand");
  let active = 0,
    frame = 0,
    zoom = 1,
    drag = null;
  function draw() {
    const item = exhibits[active];
    const row =
      active === 2 ? Number(guide.checked) * 100 : slider.valueAsNumber * 50;
    // Imazhi ka 12 kolona, nga nje per secilin kend.
    image.style.backgroundPosition = (frame * 100) / 11 + "% " + row + "%";
    image.style.transform = "scale(" + zoom + ")";
    find(".frame-readout").textContent =
      String(frame + 1).padStart(2, "0") + " / 12";
    if (active !== 2) {
      const value = (slider.valueAsNumber * item.max) / 2 + item.unit;
      find("output").textContent = value;
      slider.setAttribute("aria-valuetext", value);
    }
  }
  function select(index) {
    active = index;
    const item = exhibits[index];
    choices.forEach((btn, i) => btn.setAttribute("aria-pressed", i === index));
    image.className = "still still-" + index;
    area.setAttribute(
      "aria-label",
      item.name + ". Drag sideways or use the left and right arrow keys.",
    );
    dialog.setAttribute("aria-label", item.name + " expanded view");
    find(".notes .kicker").textContent = "Exhibit 0" + (index + 1) + " / 03";
    find(".notes h2").textContent = item.title;
    find(".notes p").textContent = item.copy;
    find(".metric b").textContent = item.number;
    find(".metric span").textContent = item.metric;
    find(".slider span").textContent = item.control;
    slider.setAttribute("aria-label", item.control);
    find(".slider").hidden = find(".preset-note").hidden = index === 2;
    find(".switch").hidden = index !== 2;
    slider.value = 1;
    guide.checked = true;
    reset();
  }
  function rotate(n) {
    frame = ((n % 12) + 12) % 12;
    draw();
  }
  const [left, right, minus, plus, home] =
    tour.querySelectorAll(".tools button");
  function scale(n) {
    zoom = Math.max(0.7, Math.min(1.85, n));
    minus.disabled = zoom <= 0.7;
    plus.disabled = zoom >= 1.85;
    draw();
  }
  function reset() {
    frame = 0;
    scale(1);
  }
  choices.forEach((btn, i) => (btn.onclick = () => select(i)));
  slider.oninput = guide.onchange = draw;
  left.onclick = () => rotate(frame - 1);
  right.onclick = () => rotate(frame + 1);
  minus.onclick = () => scale(zoom - 0.15);
  plus.onclick = () => scale(zoom + 0.15);
  home.onclick = reset;
  area.onkeydown = (e) => {
    if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
      e.preventDefault();
      rotate(frame + (e.key === "ArrowLeft" ? -1 : 1));
    }
  };
  area.onpointerdown = (e) => {
    if (e.button !== 0 || !e.isPrimary) return;
    drag = { x: e.clientX, frame, id: e.pointerId };
    area.setPointerCapture(e.pointerId);
  };
  area.onpointermove = (e) => {
    if (drag && drag.id === e.pointerId)
      rotate(drag.frame - Math.round((e.clientX - drag.x) / 25));
  };
  area.onlostpointercapture = () => {
    drag = null;
  };
  expand.onclick = () => {
    if (dialog.open) {
      dialog.close();
      return;
    }
    dialog.append(viewer);
    expand.textContent = "×";
    expand.setAttribute("aria-label", "Close expanded view");
    dialog.showModal();
    area.focus();
  };
  dialog.onclose = () => {
    find(".exhibit").prepend(viewer);
    expand.textContent = "⛶";
    expand.setAttribute("aria-label", "Expand view");
    expand.focus();
  };
  select(0);
}
startTour();
