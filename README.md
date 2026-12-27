<div align="center">

# National Observatory & Planetarium of Kosovo

</div>

<div align="center">

### Explore the Universe. Discover the Unknown.

**An immersive astronomy, education & visitor experience platform.**

<br/>

[![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github)](https://github.com/ssaraa-ra/Observatory-and-Planetarium)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)

<br/>

*Inspired by the National Observatory & Planetarium of Kosovo, located in Rashincë, Shtime.*

</div>

---

## ☄️ About the Project

The **National Observatory & Planetarium of Kosovo** is a modern website concept designed around astronomy, scientific discovery, and public engagement.

Developed as part of the **Client-Side Web Programming** course at the University of Prishtina, the project brings together an immersive visual experience and practical functionality to make exploring the universe more accessible and engaging.

From interactive solar system explorations and educational astronomy content to event discovery, visitor bookings, and personalized dashboards, the platform combines multiple experiences into one cohesive digital environment.

### ✧ The Experience

| Discover | Explore | Connect |
|:---:|:---:|:---:|
| Astronomy articles, educational content, and interactive learning. | Events, planetarium experiences, and observing activities. | Visitor accounts, bookings, reviews, and personalized dashboards. |

---

## 🖥️ Website Preview

The platform features a collection of astronomy-inspired interfaces, interactive experiences, and visitor services.

**Homepage**

<!-- Add your homepage screenshot here -->
<!-- ![Homepage](assets/images/readme/homepage.png) -->

**Explore the Platform**

<!-- Add screenshots of Events, Discover, and About pages here -->

**Interactive Experiences**

<!-- Add screenshots of Moon Phases, Star Lab, and Night Gallery here -->

*Screenshots can be added to `assets/images/readme/`.*

---

## ✨ Features

### 🌌 Immersive Homepage
- Cinematic, space-inspired hero section.
- Interactive solar system exploration.
- Animated planetary elements.
- Custom spaceship-inspired scroll-to-top interaction.
- Responsive navigation and atmospheric visual effects.

### 🔭 Events & Experiences
- Dynamic event listings with search and category filtering.
- Date-based event filtering.
- Interactive event detail dialogs.
- Booking and ticket quantity controls.
- Automatic price calculations.
- Event capacity and availability information.

### 🪐 Discover Astronomy
- Educational astronomy articles and observing guides.
- Topic-based filtering and interactive article views.
- Interactive astronomy quiz.

### 🌙 About & Educational Experiences
- Observatory mission, story, and team presentations.
- Observatory interior experience.
- Interactive moon phases.
- Star Lab and constellation activities.
- Night Gallery with a dusk-to-dawn experience.

### 📬 Contact & Community
- Contact form.
- Location information and map section.
- Visitor reviews and ratings.

### 👤 User Platform
- Login and registration.
- Personalized user dashboard.
- Booking overview and history.
- Profile management.
- Favorites and settings interfaces.

### ⚙️ Administration
- Admin authentication.
- Dashboard overview.
- Event and booking management.
- User management.
- Message management.

---

## 🧭 Website Architecture

The website is organized into interconnected sections, each designed around a specific visitor experience.

| Section | Pages & Experiences |
|:---|:---|
| **Main Website** | Home, Events, Discover |
| **About** | About, Our Mission, Our Story, Meet the Team |
| **Education** | Inside the Observatory, Moon Phases, Star Lab, Night Gallery |
| **Communication** | Contact |
| **Authentication** | Login, Register |
| **User Dashboard** | Overview, My Bookings, My Profile |
| **Administration** | Admin Login, Admin Dashboard |

---

## 🎨 Design & Visual Identity

The visual direction draws inspiration from deep space: cinematic, immersive, and quietly futuristic.

The interface combines dark surfaces, atmospheric gradients, luminous accents, layered compositions, and subtle motion to create a consistent visual experience.

**Design highlights**
- Dark, space-inspired color palette.
- Atmospheric gradients and layered backgrounds.
- Carefully structured typography and visual hierarchy.
- Custom illustrations and astronomy-inspired details.
- Responsive layouts across screen sizes.
- Smooth transitions and interactive feedback.

**Typography**

- **DM Sans** — clean, readable interface typography.
- **Space Grotesk** — expressive headings and visual hierarchy.

---

## 🛠️ Technology Stack

The project includes two separate front-end implementations.

### Main Website

| Technology | Purpose |
|:---|:---|
| HTML5 | Semantic page structure |
| CSS3 | Layouts, styling, animations, and responsive design |
| JavaScript | Interactions and application logic |
| jQuery | DOM utilities used in selected sections |
| Local Storage | Persistent browser-based demo data |
| Session Storage | Browser-based session handling |

### React Implementation

| Technology | Purpose |
|:---|:---|
| React | Component-based interface |
| React DOM | Rendering React components |
| React Bootstrap | Reusable UI components |
| Bootstrap | Responsive layout and styling utilities |
| Vite | Development server and build tooling |

---

## 📁 Project Structure

The repository contains the original multi-page website and a separate React application.

```text
National-Observatory-Planetarium-of-Kosovo/
│
├── index.html
│
├── pages/
│   ├── about.html
│   ├── admin-login.html
│   ├── admin.html
│   ├── contact.html
│   ├── discover.html
│   ├── events.html
│   ├── inside.html
│   ├── login.html
│   ├── moon-phases.html
│   ├── my-bookings.html
│   ├── my-profile.html
│   ├── night-gallery.html
│   ├── our-mission.html
│   ├── our-story.html
│   ├── register.html
│   ├── star-lab.html
│   └── team.html
│
├── assets/
│   ├── images/
│   ├── fonts/
│   └── other media assets
│
├── css/
│   ├── tokens.css
│   ├── base.css
│   ├── components.css
│   ├── home.css
│   ├── events.css
│   ├── discover.css
│   ├── about.css
│   ├── pages.css
│   ├── platform.css
│   ├── admin.css
│   ├── responsive.css
│   └── motion.css
│
├── js/
│   ├── main.js
│   ├── storage.js
│   ├── home.js
│   ├── events.js
│   ├── discover.js
│   ├── contact.js
│   ├── auth.js
│   ├── bookings.js
│   ├── profile.js
│   ├── admin.js
│   └── about/
│
└── react-app/
    ├── public/
    ├── src/
    │   ├── components/
    │   ├── data/
    │   ├── App.jsx
    │   ├── App.css
    │   ├── index.css
    │   └── main.jsx
    ├── index.html
    ├── package.json
    └── vite.config.js
```

---

## ⚛️ React Implementation

Alongside the original website, the repository includes a separate React application inside `react-app/`.

The selected page for the React implementation is the **Contact page**, recreated using React and React Bootstrap.

The implementation uses reusable components to keep the interface organized and maintainable.

**Main components**

| Component | Responsibility |
|:---|:---|
| `Brand.jsx` | Brand identity |
| `SiteHeader.jsx` | Navigation and header |
| `ContactForm.jsx` | Contact form experience |
| `Reviews.jsx` | Visitor reviews |
| `SiteFooter.jsx` | Footer layout |
| `App.jsx` | Main application composition |

The React application is independent of the original HTML/CSS/JavaScript implementation. Both versions are preserved in the repository.

---

## 🚀 Getting Started

### Prerequisites

- A modern web browser.
- [Git](https://git-scm.com/).
- [Node.js](https://nodejs.org/) and npm for the React application.

### 1. Clone the Repository

```bash
git clone https://github.com/ssaraa-ra/Observatory-and-Planetarium.git
```

```bash
cd Observatory-and-Planetarium
```

### 2. Run the Main Website

The original website is built with HTML, CSS, and JavaScript.

You can launch it using the VS Code Live Server extension or Python's built-in HTTP server.

```bash
python -m http.server 8000
```

Open the following address in your browser:

```text
http://localhost:8000
```

### 3. Run the React Application

Navigate to the React application:

```bash
cd react-app
```

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Vite will display the local development address in your terminal.

### Available Scripts

| Command | Description |
|:---|:---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates the production build |
| `npm run preview` | Previews the production build |
| `npm run lint` | Runs the configured linting process |

---

## 💾 Demo Architecture & Data

The project uses browser storage to simulate application functionality without requiring a backend.

The central storage implementation is located in:

```text
js/storage.js
```

| Storage | Purpose |
|:---|:---|
| `localStorage` | Persistent browser-based application data |
| `sessionStorage` | Current browser session information |

The demonstration data includes users, events, bookings, messages, and ratings.

The React Contact page also uses browser-based storage for its demonstration functionality.

---

## 🎓 Academic Context & Team

This project was developed collaboratively as part of the **Client-Side Web Programming** course at the **University of Prishtina**.

**Project:** National Observatory & Planetarium of Kosovo — Website Concept

**Team Members**

- Sara Ramadani
- Belina Semetishti
- Rina Krelani
- Redon Pajaziti
- Redon Mehmeti

The project demonstrates the practical application of front-end development concepts through semantic HTML, responsive CSS, JavaScript interactivity, browser storage, and a separate React implementation.

---

<div align="center">

## ✦ Explore Beyond the Ordinary

*Making astronomy more accessible through technology, creativity, and discovery.*

<br/>

[![View Live Website](https://img.shields.io/badge/VIEW-LIVE%20WEBSITE-8B5CF6?style=for-the-badge&logo=githubpages&logoColor=white)](https://ssaraa-ra.github.io/Observatory-and-Planetarium/)

<br/>

<sub>National Observatory & Planetarium of Kosovo · University of Prishtina</sub>

</div>
