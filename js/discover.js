const discoverArticles = [
  {
    id: "milky-way",
    category: "GALAXIES",
    level: "Beginner",
    readTime: "4 min",
    title: "Inside the Milky Way",
    summary: "Explore the barred spiral structure, star-forming arms, and the supermassive black hole at our galactic core.",
    image: "../assets/images/milky-way.jpg",
    alt: "Milky Way core across the night sky",
    content: "The Milky Way is a barred spiral galaxy roughly 100,000 light-years across, home to more than 100 billion stars. Our Solar System sits in the Orion Spur about 26,000 light-years from Sagittarius A*, the supermassive black hole anchoring the galactic center."
  },
  {
    id: "planets",
    category: "PLANETS",
    level: "Beginner",
    readTime: "5 min",
    title: "Worlds Around the Sun",
    summary: "From rocky inner worlds to gas giants and ocean moons shaping our Solar System.",
    image: "../assets/images/planets.jpg",
    alt: "Planets of the Solar System",
    content: "The Solar System spans four terrestrial planets (Mercury, Venus, Earth, Mars) and four giant worlds (Jupiter, Saturn, Uranus, Neptune). Ice moons such as Europa and Enceladus harbor subsurface oceans, making them prime targets in planetary science."
  },
  {
    id: "nebula",
    category: "NEBULAE",
    level: "Intermediate",
    readTime: "4 min",
    title: "Clouds Where Stars Are Born",
    summary: "How vast clouds of ionized gas and cosmic dust collapse to ignite new generations of stars.",
    image: "../assets/images/nebula.jpeg",
    alt: "Glowing cosmic nebula",
    content: "Nebulae act as stellar nurseries across interstellar space. When gravity overcomes gas pressure inside dense molecular clouds, cores heat up until nuclear fusion begins. Ultraviolet light from newborn stars excites surrounding gas into vivid hues."
  },
  {
    id: "saturn-system",
    category: "PLANETS",
    level: "Beginner",
    readTime: "4 min",
    title: "Rings & Ice Moons of Saturn",
    summary: "An iconic ring system made of ice and rock alongside Titan, the only moon with a dense atmosphere.",
    image: "../assets/images/saturn-rings.jpg",
    alt: "Saturn and its ring system",
    content: "Saturn's rings stretch hundreds of thousands of kilometers wide while remaining remarkably thin. Its largest moon, Titan, features a thick nitrogen-rich atmosphere and liquid hydrocarbon lakes, offering a unique analog for planetary chemistry."
  },
  {
    id: "andromeda",
    category: "GALAXIES",
    level: "Intermediate",
    readTime: "5 min",
    title: "Andromeda: Our Galactic Neighbor",
    summary: "The largest spiral galaxy in the Local Group, visible as a faint smudge under dark skies.",
    image: "../assets/images/andromeda.jpg",
    alt: "Andromeda galaxy M31",
    content: "Located about 2.5 million light-years away, Andromeda (M31) contains roughly one trillion stars. It is moving toward the Milky Way, and billions of years from now the two systems will merge into a larger elliptical galaxy."
  },
  {
    id: "exoplanets",
    category: "EXOPLANETS",
    level: "Intermediate",
    readTime: "6 min",
    title: "Beyond the Solar System",
    summary: "Transit photometry, super-Earths, and how astronomers probe distant atmospheres.",
    image: "../assets/images/planets.jpg",
    alt: "Exoplanetary systems overview",
    content: "More than 5,500 exoplanets have been confirmed to date. Transit photometry measures tiny, periodic dips in starlight as a planet crosses its host star, while transmission spectroscopy helps identify atmospheric gases."
  },
  {
    id: "cosmology",
    category: "COSMOLOGY",
    level: "Advanced",
    readTime: "6 min",
    title: "Deep Fields & Cosmic History",
    summary: "How space observatories look back in time to trace early galaxies and large-scale structure.",
    image: "../assets/images/jwst-deep-field.jpg",
    alt: "Deep field view of distant galaxies",
    content: "Because light travels at a finite speed, observing distant galaxies means seeing them as they appeared billions of years ago. Infrared instruments pierce cosmic dust to reveal early star formation and the evolution of the cosmic web."
  },
  {
    id: "observing-lab",
    category: "OBSERVING",
    level: "Practical",
    readTime: "4 min",
    title: "Field Guide: Moon, Auroras & Dark Skies",
    summary: "Dark adaptation, magnification choices, and reading solar-terrestrial sky phenomena.",
    image: "../assets/images/moon-craters.jpg",
    alt: "Lunar craters through a telescope",
    content: "For sharper sessions, avoid full Moon nights when hunting faint deep-sky objects, start with low magnification to locate targets, and observe craters along the lunar terminator where shadows maximize relief."
  }
];

const cosmicFacts = [
  { number: "100B+", label: "Stars in the Milky Way" },
  { number: "5,500+", label: "Confirmed exoplanets" },
  { number: "2.5M ly", label: "Distance to Andromeda" },
  { number: "13.8B", label: "Estimated age of the universe" }
];

const scaleSteps = [
  { range: "10\u00B3\u201310\u2074 km", title: "Earth & Moon", desc: "Our observing baseline and the closest laboratory for planetary geology." },
  { range: "10\u2079 km", title: "Solar System", desc: "Planetary orbits, gas giants, and the outer Kuiper Belt." },
  { range: "10\u2075 ly", title: "Milky Way", desc: "Our home spiral galaxy spanning hundreds of billions of stars." },
  { range: "10\u00B9\u2070+ ly", title: "Observable Universe", desc: "The cosmic web of galaxy clusters, filaments, and voids." }
];

const observingGuides = [
  { code: "01", title: "Dark Adaptation", desc: "Allow 20-30 minutes away from bright white screens; use red light for charts." },
  { code: "02", title: "Lunar Terminator", desc: "The shadow line across the Moon highlights craters and mountain ridges best." },
  { code: "03", title: "Light Pollution", desc: "Escaping urban glare dramatically improves contrast for nebulae and star fields." }
];

const glossaryTerms = [
  { term: "Light-year", def: "The distance light travels in one Julian year, about 9.46 trillion km." },
  { term: "Transit method", def: "Detecting exoplanets by measuring periodic dips in a star's brightness." },
  { term: "Terminator", def: "The boundary between the illuminated and dark sides of a moon or planet." },
  { term: "Redshift", def: "Stretching of light toward longer wavelengths as cosmic expansion recedes galaxies." }
];

const quizQuestions = [
  {
    q: "What is at the center of the Milky Way?",
    options: ["A neutron star", "Sagittarius A* (black hole)", "Andromeda"],
    answer: 1
  },
  {
    q: "Which method detects exoplanets by dips in starlight?",
    options: ["Transit method", "Lunar eclipse", "Redshift"],
    answer: 0
  },
  {
    q: "Roughly how far away is the Andromeda Galaxy?",
    options: ["100,000 ly", "2.5 million ly", "13.8 billion ly"],
    answer: 1
  }
];

const faqItems = [
  {
    q: "Why do nebula images have such vivid colors?",
    a: "Many astronomical images combine narrowband filters (such as hydrogen, sulfur, and oxygen) or map infrared wavelengths into visible colors to reveal structures the unaided eye cannot detect directly."
  },
  {
    q: "What is the difference between a star, a planet, and a galaxy?",
    a: "A star is a luminous plasma sphere powered by fusion; a planet orbits a star and reflects its light; a galaxy is a vast gravitationally bound system of billions of stars, gas, dust, and dark matter."
  },
  {
    q: "How can someone start observing on a modest budget?",
    a: "Begin with a sky-chart app, steady binoculars (such as 7x50 or 10x50), and a clear night away from direct streetlights."
  }
];

let quizScore = 0;

function getFilterState() {
  const category = document.querySelector(".filter-chip.is-active")?.dataset.category || "ALL";
  const query = (document.getElementById("discover-search")?.value || "").trim().toLowerCase();
  return { category, query };
}

function renderArticles() {
  const container = document.getElementById("discover-articles");
  const countEl = document.getElementById("results-count");
  if (!container) return;

  const { category, query } = getFilterState();
  const list = discoverArticles.filter((item) => {
    const okCat = category === "ALL" || item.category === category;
    const okQuery =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.summary.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query);
    return okCat && okQuery;
  });

  if (countEl) {
    countEl.textContent = `${list.length} ${list.length === 1 ? "article" : "articles"}`;
  }

  if (!list.length) {
    container.innerHTML = `<p style="opacity:0.8;">No articles match this filter. Try another category or keyword.</p>`;
    return;
  }

  container.innerHTML = list
    .map(
      (item) => `
      <article class="article-card">
        <div class="article-media">
          <img src="${item.image}" alt="${item.alt}" loading="lazy" onerror="this.src='../assets/images/milky-way.jpg'">
          <span class="article-badge">${item.category}</span>
        </div>
        <div class="article-body">
          <div class="article-meta">
            <span>${item.level}</span>
            <span>${item.readTime} read</span>
          </div>
          <h3>${item.title}</h3>
          <p style="opacity:0.85;">${item.summary}</p>
          <button type="button" class="article-btn" data-id="${item.id}">Read more &rarr;</button>
        </div>
      </article>`
    )
    .join("");
}

function renderSections() {
  const facts = document.getElementById("cosmic-facts");
  if (facts) {
    facts.innerHTML = cosmicFacts
      .map((f) => `<div class="stat-card"><strong>${f.number}</strong><span>${f.label}</span></div>`)
      .join("");
  }

  const scale = document.getElementById("scale-ladder");
  if (scale) {
    scale.innerHTML = scaleSteps
      .map(
        (s) => `
        <article class="scale-card">
          <div class="pillar-num">${s.range}</div>
          <h3>${s.title}</h3>
          <p style="opacity:0.85; margin-top:0.45rem;">${s.desc}</p>
        </article>`
      )
      .join("");
  }

  const guides = document.getElementById("sky-highlights");
  if (guides) {
    guides.innerHTML = observingGuides
      .map(
        (g) => `
        <article class="guide-card">
          <div class="pillar-num">${g.code}</div>
          <h3>${g.title}</h3>
          <p style="opacity:0.85; margin-top:0.45rem;">${g.desc}</p>
        </article>`
      )
      .join("");
  }

  const glossary = document.getElementById("discover-glossary");
  if (glossary) {
    glossary.innerHTML = glossaryTerms
      .map(
        (g) => `
        <article class="glossary-card">
          <div class="pillar-num">TERM</div>
          <h3>${g.term}</h3>
          <p style="opacity:0.85; margin-top:0.45rem;">${g.def}</p>
        </article>`
      )
      .join("");
  }

  const faq = document.getElementById("discover-faq");
  if (faq) {
    faq.innerHTML = faqItems
      .map(
        (f) => `
        <details class="faq-item">
          <summary>${f.q}</summary>
          <p>${f.a}</p>
        </details>`
      )
      .join("");
  }
}

function renderQuiz() {
  const container = document.getElementById("cosmic-quiz");
  const scoreEl = document.getElementById("quiz-score");
  if (!container) return;

  quizScore = 0;
  if (scoreEl) scoreEl.textContent = `Score: 0 / ${quizQuestions.length}`;

  container.innerHTML = quizQuestions
    .map(
      (item, qIdx) => `
      <article class="quiz-card" data-q="${qIdx}">
        <div class="pillar-num">QUESTION 0${qIdx + 1}</div>
        <h3 style="margin:0; font-size:1.02rem;">${item.q}</h3>
        <div class="quiz-options">
          ${item.options
            .map(
              (opt, oIdx) =>
                `<button type="button" class="quiz-btn" data-q="${qIdx}" data-opt="${oIdx}">${opt}</button>`
            )
            .join("")}
        </div>
        <p class="quiz-feedback" id="quiz-fb-${qIdx}"></p>
      </article>`
    )
    .join("");

  container.addEventListener("click", (e) => {
    const btn = e.target.closest(".quiz-btn");
    if (!btn || btn.disabled) return;

    const qIdx = Number(btn.dataset.q);
    const oIdx = Number(btn.dataset.opt);
    const card = container.querySelector(`[data-q="${qIdx}"]`);
    const buttons = card.querySelectorAll(".quiz-btn");
    const fb = document.getElementById(`quiz-fb-${qIdx}`);
    const correctIdx = quizQuestions[qIdx].answer;

    buttons.forEach((b) => (b.disabled = true));

    if (oIdx === correctIdx) {
      btn.classList.add("is-correct");
      fb.textContent = "Correct!";
      quizScore += 1;
    } else {
      btn.classList.add("is-wrong");
      buttons[correctIdx].classList.add("is-correct");
      fb.textContent = `Not quite — correct answer: ${quizQuestions[qIdx].options[correctIdx]}.`;
    }

    if (scoreEl) {
      scoreEl.textContent = `Score: ${quizScore} / ${quizQuestions.length}`;
    }
  });
}

function bindDiscover() {
  const filters = document.getElementById("discover-filters");
  const search = document.getElementById("discover-search");
  const grid = document.getElementById("discover-articles");
  const modal = document.getElementById("discover-modal");
  const closeBtn = document.getElementById("modal-close");

  filters?.addEventListener("click", (e) => {
    const chip = e.target.closest(".filter-chip");
    if (!chip) return;
    filters.querySelectorAll(".filter-chip").forEach((el) => el.classList.remove("is-active"));
    chip.classList.add("is-active");
    renderArticles();
  });

  search?.addEventListener("input", () => renderArticles());

  grid?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-id]");
    if (!btn || !modal) return;
    const item = discoverArticles.find((a) => a.id === btn.dataset.id);
    if (!item) return;

    const img = document.getElementById("modal-img");
    img.src = item.image;
    img.alt = item.alt;
    img.onerror = () => {
      img.src = "../assets/images/milky-way.jpg";
    };
    document.getElementById("modal-category").textContent = `${item.category} · ${item.level} · ${item.readTime}`;
    document.getElementById("modal-title").textContent = item.title;
    document.getElementById("modal-text").textContent = item.content;
    modal.hidden = false;
  });

  closeBtn?.addEventListener("click", () => {
    if (modal) modal.hidden = true;
  });

  modal?.addEventListener("click", (e) => {
    if (e.target === modal) modal.hidden = true;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderSections();
  renderArticles();
  renderQuiz();
  bindDiscover();
});