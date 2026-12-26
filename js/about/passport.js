(() => {
  const stamps = [
    {
      id: "moon",
      title: "Moon watcher",
      goal: "Find the full Moon",
      url: "about.html#moon",
      color: "#ffcf89",
      mark: "M68 71A27 27 0 0 1 40 25A28 28 0 1 0 68 71ZM67 24L69 33L78 35L69 37L67 46L65 37L56 35L65 33ZM56 50V60M51 55H61",
    },
    {
      id: "focus",
      title: "Sharp eye",
      goal: "Focus the telescope",
      url: "inside.html#focus",
      color: "#9fdcff",
      mark: "M24 49L66 25L75 41L33 65ZM26 53L19 57L23 64L30 60M61 28L70 44M29 46L38 62M50 56V79M50 58L33 79M50 58L67 79M36 24V35M30.5 29.5H41.5M73 56V65M68.5 60.5H77.5",
    },
    {
      id: "chart",
      title: "Star mapper",
      goal: "Finish one pattern",
      url: "star-lab.html#dipper",
      color: "#d0abff",
      mark: "M22 45L38 63L51 40L65 56L77 30M22 39L23 44L28 45L23 46L22 51L21 46L16 45L21 44ZM38 57L39 62L44 63L39 64L38 69L37 64L32 63L37 62ZM51 33L52 39L58 40L52 41L51 47L50 41L44 40L50 39ZM65 50L66 55L71 56L66 57L65 62L64 57L59 56L64 55ZM77 24L78 29L83 30L78 31L77 36L76 31L71 30L76 29Z",
    },
    {
      id: "quiz",
      title: "Sky scholar",
      goal: "Finish the sky quiz",
      url: "star-lab.html#sky-quiz",
      color: "#95e2cf",
      mark: "M50 36L54 46L66 47L57 55L60 66L50 60L40 66L43 55L34 47L46 46ZM29 26Q13 50 29 74M71 26Q87 50 71 74M50 20V27M50 73V80M19 50H26M74 50H81",
    },
  ];
  const key = "aok.passport.v1";
  const container = document.querySelector("#passport");
  const toast = document.createElement("div");
  toast.className = "stamp-note";
  toast.setAttribute("role", "status");
  document.body.append(toast);
  let saved = true;
  let timer;
  let earned = new Set();
  function load() {
    try {
      const data = JSON.parse(localStorage.getItem(key) || "[]");
      if (Array.isArray(data))
        earned = new Set(stamps.filter((s) => data.includes(s.id)).map((s) => s.id));
    } catch {
      saved = false;
      if (window !== parent && location.href === "about:srcdoc") {
        try {
          earned = new Set(parent.aokVisit || []);
        } catch {}
      }
    }
  }
  function save() {
    try {
      localStorage.setItem(key, JSON.stringify([...earned]));
    } catch {
      saved = false;
      if (window !== parent && location.href === "about:srcdoc") {
        try {
          parent.aokVisit = [...earned];
        } catch {}
      }
    }
  }
  const isHome = !!container;
  const bookIcon =
    '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="4" y="2" width="16" height="20" rx="3"/><circle cx="12" cy="10" r="4"/><path d="M8 17H16M8 10H16M12 6Q9 10 12 14Q15 10 12 6"/></svg>';
  const jump = document.createElement("a");
  jump.className = "passport-jump";
  jump.setAttribute("href", isHome ? "#passport" : "about.html#passport");
  (document.querySelector(".crumb") || document.querySelector(".sky-foot")).append(jump);
  function paint() {
    jump.innerHTML = bookIcon + " Passport &nbsp; " + earned.size + "/4";
    jump.setAttribute("aria-label", "Astronomy Passport, " + earned.size + " of 4 stamps");
    if (!isHome) return;
    const finished = earned.size === stamps.length;
    document.querySelector("#pass-count").textContent = finished
      ? "All four stamps collected"
      : earned.size + " of 4 stamps collected";
    document.querySelector("#pass-track").value = earned.size;
    document.querySelector("#pass-save").hidden = !finished;
    document.querySelector("#pass-reset").hidden = earned.size === 0;
    document.querySelector("#pass-info").textContent = saved
      ? "Saved in this browser on this device."
      : "Browser storage is off. Progress may be temporary.";
    for (const item of stamps) {
      const link = document.getElementById("stamp-" + item.id);
      const complete = earned.has(item.id);
      link.classList.toggle("earned", complete);
      link.querySelector("small").textContent = complete ? "✓ Collected" : item.goal + " →";
    }
  }
  if (isHome) {
    for (const item of stamps) {
      const link = document.createElement("a");
      link.id = "stamp-" + item.id;
      link.className = "pass-stamp";
      link.style.setProperty("--tint", item.color);
      link.setAttribute("href", item.url.replace("about.html", ""));
      link.innerHTML =
        '<svg viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.25"><circle cx="50" cy="50" r="47" stroke-opacity=".56"/><circle cx="50" cy="50" r="43" stroke-dasharray="1 3"/><circle cx="50" cy="50" r="37" stroke-opacity=".23"/><path d="' +
        item.mark +
        '" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.9"/></svg><strong>' +
        item.title +
        "</strong><small></small>";
      document.querySelector(".pass-grid").append(link);
    }
    const reset = document.querySelector("#pass-dialog");
    document.querySelector("#pass-reset").onclick = () => reset.showModal();
    reset.querySelector("form").addEventListener("submit", (event) => {
      if (event.submitter?.value !== "clear") return;
      event.preventDefault();
      reset.close();
      clearTimeout(timer);
      toast.replaceChildren();
      earned.clear();
      save();
      paint();
      document.querySelector("#pass-title").focus({ preventScroll: true });
    });
    document.querySelector("#pass-save").onclick = download;
  }
  function earn(id) {
    const item = stamps.find((s) => s.id === id);
    if (!item || earned.has(id)) return;
    if (saved) load();
    earned.add(id);
    save();
    paint();
    const link = document.createElement("a");
    link.setAttribute("href", jump.getAttribute("href"));
    link.textContent = "✦  " + item.title + "  ·  " + earned.size + "/4  ·  View passport →";
    toast.replaceChildren(link);
    clearTimeout(timer);
    timer = setTimeout(() => toast.replaceChildren(), 4400);
  }
  function download() {
    const canvas = document.createElement("canvas");
    canvas.width = 1600;
    canvas.height = 920;
    const c = canvas.getContext("2d");
    const sky = c.createLinearGradient(0, 0, 1450, 920);
    sky.addColorStop(0, "#050b1e");
    sky.addColorStop(0.54, "#172d57");
    sky.addColorStop(1, "#120e2b");
    c.fillStyle = sky;
    c.fillRect(0, 0, 1600, 920);
    for (let i = 1; i < 780; i++) {
      c.fillStyle = "rgba(196,220,255," + ((i % 9) + 1) / 15 + ")";
      c.beginPath();
      c.arc((i * 827) % 1600, (i * i * 47 + i * 117) % 920, ((i % 7) + 1) * 0.21, 0, 2 * Math.PI);
      c.fill();
    }
    c.strokeStyle = "#7793bf";
    c.strokeRect(32, 32, 1536, 856);
    c.textAlign = "center";
    function write(text, y, size, color) {
      c.fillStyle = color;
      c.font = "500 " + size + "px 'Space Grotesk',sans-serif";
      c.fillText(text, 800, y);
    }
    write("A S T R O N O M Y   O U T R E A C H   O F   K O S O V O", 137, 24, "#b9d5ff");
    write("Astronomy Passport", 278, 102, "#f1f5ff");
    write("4 / 4   ·   COLLECTION COMPLETE", 350, 26, "#c0d8ff");
    stamps.forEach((item, i) => {
      c.save();
      c.translate(176 + 352 * i, 419);
      c.scale(1.92, 1.92);
      c.strokeStyle = item.color;
      c.lineWidth = 1.2;
      for (const radius of [48, 44]) {
        c.beginPath();
        c.arc(50, 50, radius, 0, 2 * Math.PI);
        c.stroke();
        c.setLineDash([1, 3]);
      }
      c.setLineDash([]);
      c.lineWidth = 2;
      c.lineJoin = "round";
      c.stroke(new Path2D(item.mark));
      c.restore();
      c.fillStyle = item.color;
      c.font = "500 35px 'DM Sans',sans-serif";
      c.fillText(item.title, 272 + 352 * i, 681);
    });
    write("National Observatory & Planetarium   ·   Rashincë, Kosovo", 819, 28, "#c6daf9");
    const a = document.createElement("a");
    a.href = canvas.toDataURL();
    a.download = "AOK-Astronomy-Passport.png";
    a.click();
  }
  document.addEventListener("aok:stamp", (event) => earn(event.detail));
  function refresh() {
    if (saved) load();
    paint();
  }
  window.addEventListener("storage", (e) => {
    if (e.key === key || !e.key) refresh();
  });
  window.addEventListener("pageshow", refresh);
  refresh();
})();
