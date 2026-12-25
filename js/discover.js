
/* =========================================
   01. ASTRONOMY ARTICLES
   Section 03 - preserved
========================================= */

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
    image: "../assets/images/Beyondthesolarsystem.jpeg",
    alt: "Exoplanetary systems overview",
    content: "More than 5,500 exoplanets have been confirmed to date. Transit photometry measures tiny, periodic dips in starlight as a planet crosses its host star, while transmission spectroscopy helps identify atmospheric gases."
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


/* =========================================
   02. HERO STATISTICS
========================================= */

const cosmicFacts = [
  { number: "100B+", label: "Stars in the Milky Way" },
  { number: "5,500+", label: "Confirmed exoplanets" },
  { number: "2.5M ly", label: "Distance to Andromeda" },
  { number: "13.8B", label: "Estimated age of the universe" }
];


/* =========================================
   03. COSMIC SCALE
========================================= */

const scaleSteps = [
  {
    range: "10³–10⁴ km",
    title: "Earth & Moon",
    desc: "Our closest cosmic neighbours and the starting point for understanding planetary distances."
  },
  {
    range: "10⁹ km",
    title: "Solar System",
    desc: "A family of planets, moons, asteroids and distant icy objects orbiting our Sun."
  },
  {
    range: "10⁵ ly",
    title: "Milky Way",
    desc: "Our home galaxy, containing billions of stars, gas clouds and planetary systems."
  },
  {
    range: "10¹⁰+ ly",
    title: "Observable Universe",
    desc: "An immense cosmic structure containing galaxies, clusters, filaments and vast voids."
  }
];


/* =========================================
   04. OBSERVING GUIDES
========================================= */

const observingGuides = [
  {
    code: "01",
    title: "Dark Adaptation",
    desc: "Allow 20–30 minutes away from bright white screens. Use dim red light to preserve your night vision."
  },
  {
    code: "02",
    title: "Lunar Terminator",
    desc: "Observe the boundary between lunar day and night. Its shadows reveal craters and mountain ridges."
  },
  {
    code: "03",
    title: "Light Pollution",
    desc: "Choose a darker observing location away from city lights to improve the visibility of faint objects."
  }
];


/* =========================================
   05. ASTRONOMY GLOSSARY
========================================= */

const glossaryTerms = [
  {
    term: "Light-year",
    def: "The distance light travels in one year: approximately 9.46 trillion kilometres."
  },
  {
    term: "Transit method",
    def: "A technique for detecting exoplanets by measuring small, repeated dips in a star's brightness."
  },
  {
    term: "Terminator",
    def: "The boundary separating the illuminated and dark sides of a moon or planet."
  },
  {
    term: "Redshift",
    def: "The shift of light towards longer wavelengths, often caused by the expansion of the universe."
  }
];


/* =========================================
   06. QUIZ QUESTIONS
========================================= */

const quizQuestions = [
  {
    q: "Which planet is best known for its bright icy rings?",
    options: ["Mars", "Saturn", "Venus"],
    answer: 1
  },
  {
    q: "What is the name of the galaxy we live in?",
    options: ["Milky Way", "Andromeda", "Orion"],
    answer: 0
  },
  {
    q: "Roughly how far away is the Andromeda Galaxy?",
    options: ["100,000 ly", "2.5 million ly", "13.8 billion ly"],
    answer: 1
  }
];


/* =========================================
   07. FREQUENTLY ASKED QUESTIONS
========================================= */

const faqItems = [
  {
    q: "Why do nebula images have such vivid colours?",
    a: "Many astronomical images combine narrowband filters, such as hydrogen, sulfur and oxygen, or map infrared wavelengths into visible colours. These techniques reveal structures and details that the unaided eye cannot detect directly."
  },
  {
    q: "What is the difference between a star, a planet, and a galaxy?",
    a: "A star is a luminous sphere of plasma powered by nuclear fusion. A planet orbits a star and reflects its light. A galaxy is a vast gravitationally bound system containing stars, gas, dust and dark matter."
  },
  {
    q: "How can someone start observing on a modest budget?",
    a: "Begin with a sky-chart app, a pair of steady binoculars and a clear night away from direct streetlights. You do not need an expensive telescope to start exploring the night sky."
  }
];


/* =========================================
   08. QUIZ STORAGE
========================================= */

const QUIZ_STORAGE_KEY = "aok_discover_quiz_v1";

let quizState = {
  answers: {},
  score: 0
};

function loadQuizState() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(QUIZ_STORAGE_KEY) || "null"
    );

    if (
      saved &&
      typeof saved === "object" &&
      saved.answers &&
      typeof saved.answers === "object"
    ) {
      quizState = saved;
    }
  } catch (error) {
    quizState = { answers: {}, score: 0 };
  }
}

function saveQuizState() {
  try {
    localStorage.setItem(
      QUIZ_STORAGE_KEY,
      JSON.stringify(quizState)
    );
  } catch (error) {
    // The page still works if browser storage is unavailable.
  }
}


/* =========================================
   09. ARTICLE FILTERS AND SEARCH
   Section 03 - preserved
========================================= */

function getFilterState() {
  const category =
    document.querySelector(".filter-chip.is-active")?.dataset.category || "ALL";

  const query = (
    document.getElementById("discover-search")?.value || ""
  ).trim().toLowerCase();

  return { category, query };
}

function renderArticles() {
  const container = document.getElementById("discover-articles");
  const countEl = document.getElementById("results-count");

  if (!container) return;

  const { category, query } = getFilterState();

  const list = discoverArticles.filter((item) => {
    const okCat =
      category === "ALL" || item.category === category;

    const okQuery =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.summary.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query);

    return okCat && okQuery;
  });

  if (countEl) {
    countEl.textContent =
      `${list.length} ${list.length === 1 ? "article" : "articles"}`;
  }

  if (!list.length) {
    container.innerHTML = `
      <p style="opacity:0.8;">
        No articles match this filter. Try another category or keyword.
      </p>
    `;
    return;
  }

  container.innerHTML = list
    .map((item) => `
      <article class="article-card">
        <div class="article-media">
          <img
            src="${item.image}"
            alt="${item.alt}"
            loading="lazy"
            onerror="this.src='../assets/images/milky-way.jpg'"
          >
          <span class="article-badge">${item.category}</span>
        </div>

        <div class="article-body">
          <div class="article-meta">
            <span>${item.level}</span>
            <span>${item.readTime} read</span>
          </div>

          <h3>${item.title}</h3>

          <p style="opacity:0.85;">${item.summary}</p>

          <button
            type="button"
            class="article-btn"
            data-id="${item.id}"
          >
            Read more &rarr;
          </button>
        </div>
      </article>
    `)
    .join("");
}


/* =========================================
   10. RENDER OTHER PAGE SECTIONS
========================================= */

function renderSections() {

  // HERO STATISTICS

  const facts = document.getElementById("cosmic-facts");

  if (facts) {
    facts.innerHTML = cosmicFacts
      .map((fact) => `
        <div class="stat-card">
          <strong>${fact.number}</strong>
          <span>${fact.label}</span>
        </div>
      `)
      .join("");
  }


  // COSMIC SCALE

  const scale = document.getElementById("scale-ladder");

  if (scale) {
    scale.innerHTML = scaleSteps
      .map((step, index) => `
        <article class="scale-card">
          <div class="pillar-num">
            ${String(index + 1).padStart(2, "0")} / ${step.range}
          </div>

          <h3>${step.title}</h3>

          <p style="opacity:0.85; margin-top:0.45rem;">
            ${step.desc}
          </p>
        </article>
      `)
      .join("");
  }


  // OBSERVING GUIDES

  const guides = document.getElementById("sky-highlights");

  if (guides) {
    guides.innerHTML = observingGuides
      .map((guide) => `
        <article class="guide-card">
          <div class="pillar-num">
            GUIDE / ${guide.code}
          </div>

          <h3>${guide.title}</h3>

          <p style="opacity:0.85; margin-top:0.45rem;">
            ${guide.desc}
          </p>
        </article>
      `)
      .join("");
  }


  // GLOSSARY

  const glossary = document.getElementById("discover-glossary");

  if (glossary) {
    glossary.innerHTML = glossaryTerms
      .map((item) => `
        <article class="glossary-card">
          <div class="pillar-num">KEY TERM</div>

          <h3>${item.term}</h3>

          <p style="opacity:0.85; margin-top:0.45rem;">
            ${item.def}
          </p>
        </article>
      `)
      .join("");
  }


  // FAQ

  const faq = document.getElementById("discover-faq");

  if (faq) {
    faq.innerHTML = faqItems
      .map((item) => `
        <details class="faq-item">
          <summary>${item.q}</summary>
          <p>${item.a}</p>
        </details>
      `)
      .join("");
  }
}


/* =========================================
   11. INTERACTIVE QUIZ
========================================= */

function renderQuiz() {
  const container = document.getElementById("cosmic-quiz");
  const scoreEl = document.getElementById("quiz-score");

  if (!container) return;

  loadQuizState();

  let score = 0;

  container.innerHTML = quizQuestions
    .map((item, qIdx) => {
      const picked = quizState.answers[qIdx];

      const answered = typeof picked === "number";
      const isCorrect = answered && picked === item.answer;

      if (isCorrect) {
        score += 1;
      }

      const feedbackText = answered
        ? (
            isCorrect
              ? "Correct! Well done."
              : `Not quite. Correct answer: ${item.options[item.answer]}.`
          )
        : "";

      return `
        <article class="quiz-card" data-q="${qIdx}">

          <div class="pillar-num">
            QUESTION 0${qIdx + 1}
          </div>

          <h3 style="margin:0; font-size:1.02rem;">
            ${item.q}
          </h3>

          <div class="quiz-options">
            ${item.options
              .map((option, optionIdx) => {
                let className = "quiz-btn";

                if (answered) {
                  if (optionIdx === item.answer) {
                    className += " is-correct";
                  } else if (optionIdx === picked) {
                    className += " is-wrong";
                  }
                }

                return `
                  <button
                    type="button"
                    class="${className}"
                    data-q="${qIdx}"
                    data-opt="${optionIdx}"
                    ${answered ? "disabled" : ""}
                  >
                    ${option}
                  </button>
                `;
              })
              .join("")}
          </div>

          <p class="quiz-feedback" id="quiz-fb-${qIdx}">
            ${feedbackText}
          </p>

        </article>
      `;
    })
    .join("");

  quizState.score = score;

  saveQuizState();

  if (scoreEl) {
    scoreEl.textContent =
      `Score: ${score} / ${quizQuestions.length}`;
  }

  if (container.dataset.bound === "1") return;

  container.dataset.bound = "1";

  container.addEventListener("click", (event) => {
    const button = event.target.closest(".quiz-btn");

    if (!button || button.disabled) return;

    const questionIndex = Number(button.dataset.q);
    const optionIndex = Number(button.dataset.opt);

    quizState.answers[questionIndex] = optionIndex;

    saveQuizState();

    renderQuiz();
  });
}


/* =========================================
   12. ARTICLE MODAL AND PAGE EVENTS
========================================= */

function bindDiscover() {
  const filters = document.getElementById("discover-filters");
  const search = document.getElementById("discover-search");
  const grid = document.getElementById("discover-articles");

  const modal = document.getElementById("discover-modal");
  const closeBtn = document.getElementById("modal-close");

  // FILTER BUTTONS

  filters?.addEventListener("click", (event) => {
    const chip = event.target.closest(".filter-chip");

    if (!chip) return;

    filters
      .querySelectorAll(".filter-chip")
      .forEach((element) => {
        element.classList.remove("is-active");
      });

    chip.classList.add("is-active");

    renderArticles();
  });


  // SEARCH

  search?.addEventListener("input", () => {
    renderArticles();
  });


  // ARTICLE MODAL

  grid?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-id]");

    if (!button || !modal) return;

    const item = discoverArticles.find(
      (article) => article.id === button.dataset.id
    );

    if (!item) return;

    const img = document.getElementById("modal-img");

    img.src = item.image;
    img.alt = item.alt;

    img.onerror = () => {
      img.src = "../assets/images/milky-way.jpg";
    };

    document.getElementById("modal-category").textContent =
      `${item.category} · ${item.level} · ${item.readTime}`;

    document.getElementById("modal-title").textContent =
      item.title;

    document.getElementById("modal-text").textContent =
      item.content;

    modal.hidden = false;
  });


  // CLOSE MODAL

  closeBtn?.addEventListener("click", () => {
    if (modal) {
      modal.hidden = true;
    }
  });

  modal?.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.hidden = true;
    }
  });

  // CLOSE MODAL WITH ESCAPE

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal && !modal.hidden) {
      modal.hidden = true;
    }
  });
}


/* =========================================
   13. INITIALIZE DISCOVER PAGE
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  renderSections();
  renderArticles();
  renderQuiz();
  bindDiscover();
});
/* Shto në fund të js/discover.js (vetëm për 05 & 06) */
(() => {
  const sections = document.querySelectorAll('.sky-tonight-section, #glossary-section');
  sections.forEach((sec) => {
    if (sec.querySelector('.cosmic-stars-canvas')) return;
    const canvas = document.createElement('canvas');
    canvas.className = 'cosmic-stars-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    sec.prepend(canvas);

    const ctx = canvas.getContext('2d');
    const draw = () => {
      const w = (canvas.width = sec.clientWidth);
      const h = (canvas.height = sec.clientHeight);
      ctx.clearRect(0, 0, w, h);
      const count = Math.min(140, Math.floor((w * h) / 7000));
      for (let i = 0; i < count; i++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        const r = Math.random() * 1.25 + 0.25;
        const a = Math.random() * 0.45 + 0.12;
        ctx.fillStyle = i % 5 === 0 ? `rgba(169,197,255,${a})` : `rgba(241,245,255,${a})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    draw();
    window.addEventListener('resize', draw, { passive: true });
  });
})();