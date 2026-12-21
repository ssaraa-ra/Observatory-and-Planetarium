const discoverArticles = [
  {
    id: "milky-way",
    category: "GALAXIES",
    title: "Inside the Milky Way",
    description: "Discover the structure of our home spiral galaxy and the vast space beyond it.",
    image: "../assets/images/milky-way.jpg",
    alt: "Spiral galaxy in deep space"
  },
  {
    id: "planets",
    category: "PLANETS",
    title: "Worlds Around the Sun",
    description: "A look at rocky worlds, gas giants and moons that shape our Solar System.",
    image: "../assets/images/planets.jpg",
    alt: "Planets orbiting in the Solar System"
  },
  {
    id: "nebula",
    category: "NEBULAE",
    title: "Clouds Where Stars Are Born",
    description: "How gas and dust clouds glow across space and nurture young stars.",
    image: "../assets/images/nebula.jpeg",
    alt: "Glowing cosmic nebula in space"
  }
];

function renderDiscoverArticles(items = discoverArticles) {
  const container = document.getElementById("discover-articles");
  if (!container) return;

  container.innerHTML = items.map((item) => `
    <article class="article-card" data-category="${item.category.toLowerCase()}">
      <img src="${item.image}" alt="${item.alt}" loading="lazy">
      <div class="article-body">
        <p class="eyebrow">${item.category}</p>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </div>
    </article>
  `).join("");
}

document.addEventListener("DOMContentLoaded", () => renderDiscoverArticles());