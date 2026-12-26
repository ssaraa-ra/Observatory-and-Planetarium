// Pozitat jane relative ndaj nje harte ilustrative 100 x 60.
const patterns = [
  {
    name: "Cassiopeia",
    clue: "Look for a zigzag. Start with any bright star and tap its neighbours to reveal the letter W.",
    fact: "Five stars form the familiar W of Cassiopeia. Depending on how the pattern is turned in the sky, you may see an M instead.",
    stars: [
      ["Segin", 12, 15],
      ["Ruchbah", 29, 43],
      ["Gamma Cas", 50, 23],
      ["Schedar", 70, 41],
      ["Caph", 87, 11],
    ],
    lines: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ],
  },
  {
    name: "Big Dipper",
    clue: "Find the curved handle on the left, then join the four stars that form the bowl.",
    fact: "The Big Dipper is part of Ursa Major. Follow an imaginary line from Merak through Dubhe, beyond the bowl, to look for Polaris, the North Star.",
    stars: [
      ["Alkaid", 10, 23],
      ["Mizar", 22, 12],
      ["Alioth", 35, 16],
      ["Megrez", 48, 24],
      ["Phecda", 56, 43],
      ["Merak", 79, 41],
      ["Dubhe", 88, 18],
    ],
    lines: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 3],
    ],
  },
  {
    name: "Summer Triangle",
    clue: "Three stars from three different constellations make one large triangle. Tap all three to close the shape.",
    fact: "Vega belongs to Lyra, Deneb to Cygnus and Altair to Aquila. Together they form an easy-to-spot pattern called the Summer Triangle.",
    stars: [
      ["Deneb", 20, 18],
      ["Vega", 75, 10],
      ["Altair", 57, 48],
    ],
    lines: [
      [0, 1],
      [1, 2],
      [2, 0],
    ],
  },
];

const picker = document.querySelector(".pattern-picker");
const chart = document.querySelector(".dots");
const paths = document.querySelector(".paths");
const hint = document.querySelector("#hint");
const progress = document.querySelector("progress");
const result = document.querySelector(".sky-result");
const statusText = document.querySelector("#star-status");
const state = patterns.map(() => ({ selected: new Set(), guide: false }));
let active = 0;

function choosePattern(index) {
  active = index;
  const pattern = patterns[index];
  chart.replaceChildren();
  document.querySelector("#pattern-name").textContent = pattern.name;
  pattern.stars.forEach(([name, x, y], i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.style.left = x + "%";
    button.style.top = (y / 60) * 100 + "%";
    button.setAttribute("aria-label", name);
    const label = document.createElement("span");
    label.textContent = name;
    button.append(label);
    button.onclick = () => {
      const selected = state[active].selected;
      if (selected.has(i)) selected.delete(i);
      else selected.add(i);
      drawPattern();
    };
    chart.append(button);
  });
  drawPattern();
}

function drawPattern() {
  const { stars, lines, clue, fact, name } = patterns[active];
  const { selected, guide } = state[active];
  const done = selected.size === stars.length;
  paths.replaceChildren();
  for (const [a, b] of lines) {
    const joined = selected.has(a) && selected.has(b);
    if (!joined && !guide) continue;
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", stars[a][1]);
    line.setAttribute("y1", stars[a][2]);
    line.setAttribute("x2", stars[b][1]);
    line.setAttribute("y2", stars[b][2]);
    if (!joined) line.setAttribute("class", "guide");
    paths.append(line);
  }
  Array.from(chart.children).forEach((el, i) => el.setAttribute("aria-pressed", selected.has(i)));
  let complete = 0;
  Array.from(picker.children).forEach((el, i) => {
    const finished = state[i].selected.size === patterns[i].stars.length;
    if (finished) complete++;
    el.textContent = patterns[i].name + (finished ? " ✓" : "");
    el.setAttribute("aria-pressed", active === i);
  });
  progress.max = stars.length;
  progress.value = selected.size;
  document.querySelector("#count").textContent = selected.size + " / " + stars.length + " stars";
  document.querySelector("#last-choice").textContent = done
    ? "Complete"
    : selected.size
      ? stars[Array.from(selected).pop()][0]
      : "";
  document.querySelector("#clue").textContent = done ? fact : clue;
  document.querySelector("#pattern-number").textContent = done
    ? "✦ Pattern complete"
    : "Pattern 0" + (active + 1) + " / 03";
  document.querySelector("#total").textContent =
    complete === 3 ? "All three patterns complete!" : complete + " of 3 patterns complete";
  if (done) document.dispatchEvent(new CustomEvent("aok:stamp", { detail: "chart" }));
  result.hidden = !done;
  hint.hidden = done;
  hint.setAttribute("aria-pressed", guide);
  hint.textContent = guide ? "Hide guide" : "Show guide";
  document.querySelector("#next-sky").textContent = complete === 3 ? "Play again ↻" : "Next pattern →";
  statusText.textContent =
    name + " · " + selected.size + " of " + stars.length + " stars. " + (done ? fact : "");
}

patterns.forEach((pattern, i) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "chapter-btn";
  button.onclick = () => choosePattern(i);
  picker.append(button);
});
hint.onclick = () => {
  state[active].guide = !state[active].guide;
  drawPattern();
};
document.querySelector("#restart").onclick = () => {
  state[active].selected.clear();
  state[active].guide = false;
  drawPattern();
  chart.firstChild.focus({ preventScroll: true });
};
document.querySelector("#next-sky").onclick = () => {
  let next = (active + 1) % patterns.length;
  if (state.every((s, i) => s.selected.size === patterns[i].stars.length)) {
    state.forEach((s) => {
      s.selected.clear();
      s.guide = false;
    });
    next = 0;
  } else {
    while (state[next].selected.size === patterns[next].stars.length) next = (next + 1) % patterns.length;
  }
  choosePattern(next);
  picker.children[next].focus();
  picker.scrollIntoView({ block: "start" });
};

// Kartolina vizatohet lokalisht dhe shkarkohet ne formatin PNG.
document.querySelector("#save-chart").onclick = () => {
  const pattern = patterns[active];
  const canvas = document.createElement("canvas");
  canvas.width = 1500;
  canvas.height = 1050;
  const ctx = canvas.getContext("2d");
  const sky = ctx.createRadialGradient(1080, 360, 20, 700, 500, 1050);
  sky.addColorStop(0, "#243e79");
  sky.addColorStop(0.62, "#101e43");
  sky.addColorStop(1, "#050a19");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1500, 1050);
  let seed = 153;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  for (let i = 0; i < 1600; i++) {
    ctx.fillStyle = "rgba(210,230,255," + (random() * 0.7 + 0.12) + ")";
    ctx.beginPath();
    ctx.arc(random() * 1500, random() * 1050, 0.45 + random() * 1.45, 0, 2 * Math.PI);
    ctx.fill();
  }
  ctx.fillStyle = "#bdd8ff";
  ctx.font = "500 24px 'DM Sans', sans-serif";
  ctx.fillText("✦   AOK     /     SKY WORKSHOP", 84, 94);
  ctx.fillStyle = "#ffffff";
  ctx.font = "500 84px 'Space Grotesk', sans-serif";
  ctx.fillText(pattern.name, 80, 197);
  ctx.strokeStyle = "#a4ccff";
  ctx.lineWidth = 3;
  const pts = pattern.stars.map(([label, x, y]) => [label, 90 + x * 13.2, 210 + y * 12]);
  for (const [a, b] of pattern.lines) {
    ctx.beginPath();
    ctx.moveTo(pts[a][1], pts[a][2]);
    ctx.lineTo(pts[b][1], pts[b][2]);
    ctx.stroke();
  }
  for (const [name, x, y] of pts) {
    ctx.shadowColor = "#8ed7ff";
    ctx.shadowBlur = 28;
    ctx.fillStyle = "white";
    ctx.beginPath();
    ctx.arc(x, y, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.font = "500 23px 'DM Sans', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(name, x, y + 49);
  }
  ctx.textAlign = "left";
  ctx.font = "500 24px 'DM Sans',sans-serif";
  ctx.fillStyle = "#c9ddff";
  ctx.fillText("National Observatory & Planetarium of Kosovo", 84, 980);
  ctx.textAlign = "right";
  ctx.fillText("Rashincë, Shtime", 1416, 980);
  const a = document.createElement("a");
  a.href = canvas.toDataURL("image/png");
  a.download = pattern.name.replaceAll(" ", "-") + "-AOK.png";
  a.click();
};
choosePattern(
  location.hash === "#dipper" || document.documentElement.dataset.entry === "#dipper" ? 1 : 0,
);
