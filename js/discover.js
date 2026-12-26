/* =========================================
1. ASTRONOMY ARTICLES
   Section 03 - preserved
========================================= */

const discoverArticles = [
  {
    id: "milky-way",
    category: "GALAXIES",
    level: "Beginner",
    readTime: "4 min",
    title: "Inside the Milky Way",
    summary: "Discover the structure of our home spiral galaxy and the vast space beyond it.",
    description: "Discover the structure of our home spiral galaxy and the vast space beyond it.",
    image: "https://images-assets.nasa.gov/image/PIA10748/PIA10748~large.jpg",
    alt: "NASA artist concept showing the barred spiral structure of the Milky Way",
    sourceUrl: "https://images.nasa.gov/details/PIA10748",
    content: "Our solar system sits within the Orion Spur of a barred spiral galaxy containing hundreds of billions of stars, dust lanes, and a supermassive black hole at its center."
  },
  {
    id: "planets",
    category: "PLANETS",
    level: "Beginner",
    readTime: "4 min",
    title: "Worlds Around the Sun",
    summary: "A look at rocky worlds, gas giants and moons that shape our Solar System.",
    description: "A look at rocky worlds, gas giants and moons that shape our Solar System.",
    image: "https://images-assets.nasa.gov/image/PIA00545/PIA00545~large.jpg",
    alt: "NASA montage of the eight planets and Earth's Moon",
    sourceUrl: "https://images.nasa.gov/details/PIA00545",
    content: "From inner rocky worlds to outer gas and ice giants, the eight planets and their moons preserve the dynamical history of the early Solar System."
  },
  {
    id: "nebula",
    category: "NEBULAE",
    level: "Beginner",
    readTime: "5 min",
    title: "Clouds Where Stars Are Born",
    summary: "How gas and dust clouds glow across space and nurture young stars.",
    description: "How gas and dust clouds glow across space and nurture young stars.",
    image: "https://images-assets.nasa.gov/image/carina_nebula/carina_nebula~large.jpg",
    alt: "James Webb Space Telescope view of the star-forming Cosmic Cliffs in the Carina Nebula",
    sourceUrl: "https://images.nasa.gov/details/carina_nebula",
    content: "Nebulae act as stellar nurseries across interstellar space. When gravity overcomes gas pressure inside dense molecular clouds, cores heat up until nuclear fusion begins. Ultraviolet light from newborn stars excites surrounding gas into vivid hues."
  },
  {
    id: "saturn-system",
    category: "PLANETS",
    level: "Beginner",
    readTime: "4 min",
    title: "Rings & Ice Moons of Saturn",
    summary: "An iconic ring system made of ice and rock alongside Titan, the only moon with a dense atmosphere.",
    image: "https://images-assets.nasa.gov/image/PIA05413/PIA05413~large.jpg",
    alt: "Cassini spacecraft image of Saturn and its rings",
    sourceUrl: "https://images.nasa.gov/details/PIA05413",
    content: "Saturn's rings stretch hundreds of thousands of kilometers wide while remaining remarkably thin. Its largest moon, Titan, features a thick nitrogen-rich atmosphere and liquid hydrocarbon lakes, offering a unique analog for planetary chemistry."
  },
  {
    id: "andromeda",
    category: "GALAXIES",
    level: "Intermediate",
    readTime: "5 min",
    title: "Andromeda: Our Galactic Neighbor",
    summary: "The largest spiral galaxy in the Local Group, visible as a faint smudge under dark skies.",
    image: "https://images-assets.nasa.gov/image/PIA26276/PIA26276~large.jpg",
    alt: "Infrared composite image of the Andromeda Galaxy from NASA's Spitzer Space Telescope",
    sourceUrl: "https://images.nasa.gov/details/PIA26276",
    content: "Located about 2.5 million light-years away, Andromeda (M31) contains roughly one trillion stars. It is moving toward the Milky Way, and billions of years from now the two systems will merge into a larger elliptical galaxy."
  },
  {
    id: "exoplanets",
    category: "EXOPLANETS",
    level: "Intermediate",
    readTime: "6 min",
    title: "Beyond the Solar System",
    summary: "Transit photometry, super-Earths, and how astronomers probe distant atmospheres.",
    image: "https://images-assets.nasa.gov/image/PIA21472/PIA21472~large.jpg",
    alt: "NASA artist concept of the hot Jupiter exoplanet KELT-9b orbiting its star",
    sourceUrl: "https://images.nasa.gov/details/PIA21472",
    content: "More than 5,500 exoplanets have been confirmed to date. Transit photometry measures tiny, periodic dips in starlight as a planet crosses its host star, while transmission spectroscopy helps identify atmospheric gases."
  },
  {
    id: "observing-lab",
    category: "OBSERVING",
    level: "Practical",
    readTime: "4 min",
    title: "Field Guide: Moon, Auroras & Dark Skies",
    summary: "Dark adaptation, magnification choices, and reading solar-terrestrial sky phenomena.",
    image: "https://images-assets.nasa.gov/image/art002e010032/art002e010032~large.jpg",
    alt: "Artemis II view of the lunar terminator, with sunlight casting deep shadows across craters",
    sourceUrl: "https://images.nasa.gov/details/art002e010032",
    content: "For sharper sessions, avoid full Moon nights when hunting faint deep-sky objects, start with low magnification to locate targets, and observe craters along the lunar terminator where shadows maximize relief."
  }
];


/* =========================================
02. HERO STATISTICS
========================================= */

const cosmicFacts = [
  { number: "100B+", label: "Stars in our galaxy" },
  { number: "5,500+", label: "Worlds beyond our Sun" },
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
          <a
            class="article-image-source"
            style="display:block;width:100%;height:100%;"
            href="${item.sourceUrl}"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View the original NASA image for ${item.title}"
          >
            <img
              src="${item.image}"
              alt="${item.alt}"
              loading="lazy"
              referrerpolicy="no-referrer"
              onerror="this.onerror=null;this.src='../assets/images/discover-observatory-hero.webp'"
            >
          </a>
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
    scoreEl.textContent = `Score: ${score} / ${quizQuestions.length}`;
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
  const modalPanel = modal?.querySelector('[role="dialog"]');
  let lastTrigger = null;

  function closeArticleModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    lastTrigger?.focus();
  }

  filters?.addEventListener("click", (event) => {
    const chip = event.target.closest(".filter-chip");
    if (!chip) return;

    filters
      .querySelectorAll(".filter-chip")
      .forEach((element) => {
        element.classList.remove("is-active");
      });

    chip.classList.add("is-active");
    filters.querySelectorAll(".filter-chip").forEach((element) => {
      element.setAttribute("aria-pressed", String(element === chip));
    });
    renderArticles();
  });

  search?.addEventListener("input", () => {
    renderArticles();
  });

  grid?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-id]");
    if (!button || !modal) return;

    const item = discoverArticles.find(
      (article) => article.id === button.dataset.id
    );
    lastTrigger = button;
    if (!item) return;

    const img = document.getElementById("modal-img");
    img.src = item.image;
    img.alt = item.alt;
    img.onerror = () => {
      img.src = "../assets/images/discover-observatory-hero.webp";
    };

    document.getElementById("modal-category").textContent =
      `${item.category} · ${item.level} · ${item.readTime}`;
    document.getElementById("modal-title").textContent = item.title;
    document.getElementById("modal-text").textContent = item.content;

    modal.hidden = false;
    modalPanel?.focus();
  });

  closeBtn?.addEventListener("click", closeArticleModal);
  modal?.querySelectorAll("[data-modal-close]").forEach((element) => {
    element.addEventListener("click", closeArticleModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal && !modal.hidden) {
      closeArticleModal();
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
