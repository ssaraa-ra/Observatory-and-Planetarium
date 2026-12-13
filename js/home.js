document.addEventListener("DOMContentLoaded", () => {
  // Shfaq elementet gradualisht kur hyjnë në pjesën e dukshme të ekranit.
  const revealItems = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -35px 0px" });

    revealItems.forEach((item) => observer.observe(item));
  }

  // Nëse videoja nuk hapet ose luajtja bllokohet, fshihet videoja dhe mbetet pamja rezervë.
  const heroVideo = document.querySelector(".hero-video");
  if (heroVideo) {
    heroVideo.addEventListener("error", () => {
      heroVideo.hidden = true;
    });
    const playPromise = heroVideo.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        heroVideo.hidden = true;
      });
    }
  }
});


// EKSPLORUESI I SISTEMIT DIELLOR
// Të dhënat për Diellin, planetët, Hënën dhe Plutonin ruhen në një objekt të vetëm.
// Çdo element ka titullin, përshkrimin dhe dy fakte që shfaqen në panelin informues.
// Një dëgjues i vetëm i klikimeve menaxhon të gjithë butonat brenda eksploruesit.
document.addEventListener("DOMContentLoaded", () => {
  // Çelësi (p.sh. "mars") lidh butonin HTML me informacionin përkatës.
  const objects = {
    sun: { category: "OUR STAR", title: "The Sun", description: "At the heart of our Solar System, the Sun's gravity guides planets, moons, asteroids and comets. Its light reaches Earth in just over eight minutes.", factLabel: "DIAMETER", fact: "1.39 million km", detailLabel: "LIGHT TO EARTH", detail: "8 min 20 sec", note: "The Sun contains more than 99.8% of the Solar System's total mass." },
    mercury: { category: "01 — THE INNERMOST PLANET", title: "Mercury", description: "A small, rocky world racing around the Sun. Its ancient, cratered surface holds the scars of billions of years of impacts, while its skies are almost entirely airless.", factLabel: "AVERAGE DISTANCE FROM SUN", fact: "57.9 million km", detailLabel: "ONE YEAR LASTS", detail: "88 Earth days", note: "Mercury completes an orbit in less time than Earth takes to complete a season." },
    venus: { category: "02 — THE VEILED PLANET", title: "Venus", description: "Wrapped in thick clouds, Venus hides a volcanic landscape beneath its brilliant appearance. Its powerful greenhouse effect makes it the hottest planet in our Solar System.", factLabel: "AVERAGE DISTANCE FROM SUN", fact: "108.2 million km", detailLabel: "ONE YEAR LASTS", detail: "225 Earth days", note: "A rotation of Venus takes longer than its journey around the Sun." },
    earth: { category: "03 — OUR PALE BLUE DOT", title: "Earth", description: "Our pale blue home is the only world known to support life. Oceans, an atmosphere and a constantly changing surface make it extraordinary.", factLabel: "AVERAGE DISTANCE FROM SUN", fact: "149.6 million km", detailLabel: "ONE YEAR LASTS", detail: "365.25 days", note: "Earth is the only planet currently known to host life." },
    mars: { category: "04 — THE RED PLANET", title: "Mars", description: "A cold desert world of towering volcanoes, deep valleys and ancient riverbeds. Its rusty colour comes from iron-rich dust, and its surface preserves clues to a wetter past.", factLabel: "AVERAGE DISTANCE FROM SUN", fact: "227.9 million km", detailLabel: "ONE YEAR LASTS", detail: "687 Earth days", note: "Olympus Mons is the tallest known volcano in the Solar System." },
    jupiter: { category: "05 — THE GIANT", title: "Jupiter", description: "A colossal gas giant wrapped in bands of cloud and enormous storms. Its Great Red Spot is a long-lived storm, while its many moons form worlds of their own.", factLabel: "AVERAGE DISTANCE FROM SUN", fact: "778.6 million km", detailLabel: "ONE YEAR LASTS", detail: "11.86 Earth years", note: "Jupiter is more than twice as massive as all the other planets combined." },
    saturn: { category: "06 — THE RINGED PLANET", title: "Saturn", description: "A giant world surrounded by a spectacular system of rings made mostly from countless pieces of ice and rocky debris. Its soft gold tones conceal a dynamic atmosphere.", factLabel: "AVERAGE DISTANCE FROM SUN", fact: "1.43 billion km", detailLabel: "ONE YEAR LASTS", detail: "29.4 Earth years", note: "Saturn's rings are extraordinarily wide, yet remarkably thin." },
    uranus: { category: "07 — THE ICE GIANT", title: "Uranus", description: "A pale blue-green ice giant with an unusual tilt. Uranus rotates almost on its side, giving it some of the most extreme seasons in the Solar System.", factLabel: "AVERAGE DISTANCE FROM SUN", fact: "2.87 billion km", detailLabel: "ONE YEAR LASTS", detail: "84 Earth years", note: "Its axis is tilted by about 98 degrees." },
    neptune: { category: "08 — THE OUTERMOST PLANET", title: "Neptune", description: "A distant, deep-blue ice giant swept by supersonic winds. Sunlight is faint here, yet its atmosphere remains surprisingly active.", factLabel: "AVERAGE DISTANCE FROM SUN", fact: "4.50 billion km", detailLabel: "ONE YEAR LASTS", detail: "164.8 Earth years", note: "Neptune was the first planet discovered through mathematical prediction." },
    moon: { category: "EARTH'S NATURAL SATELLITE", title: "The Moon", description: "Our closest celestial neighbour is a world of ancient impact craters, dark basalt plains and dramatic shadows. Its familiar face has guided human curiosity for millennia.", factLabel: "AVERAGE DISTANCE FROM EARTH", fact: "384,400 km", detailLabel: "ONE ORBIT TAKES", detail: "27.3 days", note: "The same lunar hemisphere generally faces Earth because the Moon rotates in step with its orbit." },
    pluto: { category: "A DWARF PLANET IN THE KUIPER BELT", title: "Pluto", description: "A small, icy world far beyond Neptune. Pluto has mountains, glaciers and a thin atmosphere that changes as it travels along its elongated orbit.", factLabel: "AVERAGE DISTANCE FROM SUN", fact: "5.9 billion km", detailLabel: "ONE YEAR LASTS", detail: "248 Earth years", note: "Pluto is classified as a dwarf planet, not one of the Solar System's eight planets." }
  };
  // Gjejmë seksionin kryesor. Nëse nuk ekziston në këtë faqe, ndalojmë pa shkaktuar gabim.
  const explorer = document.getElementById("explore-universe");
  if (!explorer) return;
  // Këto janë fushat HTML që JavaScript do t'i përditësojë pas çdo zgjedhjeje.
  const fields = {
    category: document.getElementById("universe-category"), title: document.getElementById("universe-title"),
    description: document.getElementById("universe-description"), factLabel: document.getElementById("universe-fact-label"),
    fact: document.getElementById("universe-fact"), detailLabel: document.getElementById("universe-detail-label"),
    detail: document.getElementById("universe-detail"), note: document.getElementById("universe-note"),
    count: document.getElementById("universe-count")
  };
  // Rendi përdoret për numëruesin që tregon pozicionin e objektit të zgjedhur.
  const order = ["sun", "mercury", "venus", "earth", "mars", "jupiter", "saturn", "uranus", "neptune", "moon", "pluto"];
  // Funksioni merr çelësin e objektit dhe rifreskon tekstet, faktet dhe gjendjen e butonave.
  const choose = (key) => {
    const item = objects[key];
    if (!item) return;
    fields.category.textContent = item.category;
    fields.title.replaceChildren(document.createTextNode(item.title));
    const dot = document.createElement("span"); dot.textContent = "."; fields.title.append(dot);
    fields.description.textContent = item.description;
    fields.factLabel.textContent = item.factLabel; fields.fact.textContent = item.fact;
    fields.detailLabel.textContent = item.detailLabel; fields.detail.textContent = item.detail;
    fields.note.textContent = item.note;
    fields.count.textContent = String(order.indexOf(key) + 1).padStart(2, "0") + " / " + String(order.length).padStart(2, "0");
    // Vetëm butoni i objektit të zgjedhur merr pamjen aktive dhe aria-pressed="true".
    explorer.querySelectorAll("[data-celestial]").forEach((button) => {
      const active = button.dataset.celestial === key;
      button.classList.toggle("is-selected", active && button.classList.contains("solar-planet"));
      button.classList.toggle("is-active", active && !button.classList.contains("solar-planet"));
      button.setAttribute("aria-pressed", String(active));
    });
  };
  // Delegimi i klikimit: një dëgjues mbulon hartën, listën dhe butonat e tjerë.
  // data-celestial tregon cilin objekt duhet të ngarkojmë.
  explorer.addEventListener("click", (event) => {
    const button = event.target.closest("[data-celestial]");
    if (!button || !explorer.contains(button)) return;
    choose(button.dataset.celestial);
  });
  // Kur hapet faqja, paneli fillon duke paraqitur Diellin.
  choose("sun");
});



// GALERIA E TEMAVE ASTRONOMIKE
// Ndërron tekstin dhe fotografinë kur vizitori zgjedh Galaktikat, Nebulozat ose Planetët.
document.addEventListener("DOMContentLoaded", () => {
  // Përmbajtja tekstuale për secilën temë që shfaqet në galerinë e zbulimit.
  const stories = {
    galaxies: {
      kicker: "TOPIC 01 / GALAXIES",
      title: "Explore<br><span>galaxies.</span>",
      description: "Learn what galaxies are, how they form and what they contain. Discover the Milky Way and the billions of stars found in galaxies across the universe.",
      caption: "THE MILKY WAY IS THE GALAXY WE CALL HOME"
    },
    nebulae: {
      kicker: "TOPIC 02 / NEBULAE",
      title: "Learn about<br><span>nebulae.</span>",
      description: "Nebulae are large clouds of gas and dust in space. Some are places where new stars form, while others are created when stars reach the end of their lives.",
      caption: "LARGE CLOUDS OF GAS AND DUST IN SPACE"
    },
    planets: {
      kicker: "TOPIC 03 / PLANETS",
      title: "Discover<br><span>the planets.</span>",
      description: "Explore the planets in our Solar System and learn how they differ in size, temperature and composition. Find out what makes Earth, Mars, Jupiter and other planets unique.",
      caption: "THE EIGHT PLANETS OF OUR SOLAR SYSTEM"
    }
  };

  // Marrim butonat, fushat e tekstit dhe fotografitë që do të ndërrohen.
  const choices = document.querySelectorAll("[data-discover]");
  const title = document.getElementById("discover-title");
  const kicker = document.getElementById("discover-kicker");
  const description = document.getElementById("discover-description");
  const caption = document.getElementById("discover-caption");
  const frames = document.querySelectorAll("[data-art]");

  choices.forEach((choice) => {
    choice.addEventListener("click", () => {
      // Vlera data-discover përputhet me një nga çelësat e objektit stories.
      const key = choice.dataset.discover;
      const story = stories[key];

      if (!story) return;

      kicker.textContent = story.kicker;
      title.innerHTML = story.title;
      description.textContent = story.description;
      caption.textContent = story.caption;

      choices.forEach((item) => {
        const active = item === choice;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });

      // Shfaqet vetëm fotografia që i përket temës së zgjedhur.
      frames.forEach((frame) => {
        frame.classList.toggle("is-current", frame.dataset.art === key);
      });
    });
  });
});


document.addEventListener("DOMContentLoaded", () => {
  const backToTopButton = document.getElementById("back-to-top");

  if (!backToTopButton) return;

  const updateButton = () => {
    backToTopButton.classList.toggle("is-visible", window.scrollY > 400);
  };

  window.addEventListener("scroll", updateButton, { passive: true });

  backToTopButton.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  updateButton();
});