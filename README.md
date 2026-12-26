<div align="center">
Observatory & Planetarium
Discover. Experience. Explore.
An interactive astronomy and planetarium website that brings together space education, observatory experiences, event reservations, and member services.
![HTML5](https://img.shields.io/badge/HTML5-markup-orange?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-styling-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=222)
![jQuery](https://img.shields.io/badge/jQuery-3.x-0769AD?logo=jquery&logoColor=white)
![Responsive](https://img.shields.io/badge/Design-responsive-6C5CE7)
</div>
---
Preview
<div align="center">
<!-- Replace this preview panel with a project screenshot when one is available. -->
<table>
  <tr>
    <td align="center">
      <strong>Observatory homepage preview</strong><br/>
      <em>Screenshot placeholder — add a capture of the homepage here.</em>
    </td>
  </tr>
</table>
Live demo: No public deployment URL is configured in this repository.
</div>
Overview
Observatory & Planetarium is a multi-page, client-side website for an astronomy observatory. It combines an editorial-style public experience with interactive astronomy content and a browser-based reservation platform.
Visitors can explore the observatory, learn about astronomical subjects, browse events, submit reservation requests, and manage a member account. A separate administrator area provides tools for managing events, reservations, visitors, and contact messages.
The project is implemented with semantic HTML, CSS, vanilla JavaScript, and jQuery. Application data is stored in the browser; it does not currently use a remote API or server-side database.
Key Features
Public website
Homepage: Observatory introduction, featured content, visual hero experience, and an interactive Solar System explorer with information panels for celestial objects.
Discover: Astronomy articles with category filtering, text search, article detail dialogs, and an interactive knowledge quiz.
About: Observatory information and dedicated experiences across the About, Mission, Story, Team, Inside, and Star Lab pages.
Events: Upcoming event listings with search, category and date filters, event details, availability information, and ticket quantity and price calculation.
Contact: Validated contact form and member review/rating experience.
Interactive astronomy experiences
Interactive celestial-object information in the homepage Solar System explorer.
Star-pattern selection and drawing interactions in Star Lab.
Astronomy quiz interactions.
Observatory tour and focus interactions.
Moon visualization and animation controls.
Interactive gallery and visit-related content.
Passport-style progress and downloadable visitor passport functionality.
Member accounts and reservations
Member registration and login with input validation.
Password visibility controls on authentication forms.
Member profile editing, including name and email validation.
Password change form with current-password and confirmation checks.
Member reservation history and booking cancellation.
Reservation requests with event selection, visitor quantity, capacity checks, and calculated totals.
Booking reference generation and booking status tracking.
Session-aware account navigation.
Administrator area
Separate administrator login and protected admin-page navigation.
Overview metrics for bookings, pending requests, active events, and visitor places.
Booking search and status filtering.
Event creation, editing, activation/deactivation, and deletion.
Visitor search and management views.
Contact-message inbox with search and status filtering.
> **Implementation note:** Authentication, roles, bookings, messages, ratings, and event records are client-side demonstrations. They are not secure production authentication or a shared multi-user booking service. Browser storage is local to each visitor's browser.
Pages
Page	File	Purpose
Home	`index.html`	Main website and Solar System explorer
About	`pages/about.html`	Observatory introduction and interactive About content
Contact	`pages/contact.html`	Contact form and member ratings
Discover	`pages/discover.html`	Astronomy articles, filters, and quiz
Events	`pages/events.html`	Event discovery and ticket selection
Inside	`pages/inside.html`	Interactive observatory tour
Our Mission	`pages/our-mission.html`	Mission and outreach content
Our Story	`pages/our-story.html`	Observatory story experience
Star Lab	`pages/star-lab.html`	Interactive star-pattern experience and quiz
Team	`pages/team.html`	Team information
Login	`pages/login.html`	Member sign-in
Register	`pages/register.html`	Member registration
My Bookings	`pages/my-bookings.html`	Reservation creation and history
My Profile	`pages/my-profile.html`	Member details and password management
Admin Login	`pages/admin-login.html`	Administrator sign-in
Admin	`pages/admin.html`	Administration dashboard
Auth shell	`pages/auth.html`	Empty placeholder file in the current repository
Tech Stack
Technology	Usage
HTML5	Page structure, semantic content, forms, and dialogs
CSS3	Layout, visual design, responsive styling, transitions, and animations
Vanilla JavaScript	Application logic, DOM interactions, validation, filtering, and state
jQuery 3.x	Selected navigation and interactive UI behaviours
Web Storage APIs	`localStorage` for application data and `sessionStorage` for the active session
Google Fonts / local font assets	Typography assets; DM Sans and Space Grotesk font files are included locally
NASA image assets	Remote astronomy imagery referenced by Discover article content
There is no frontend framework or package-managed build tool in the current source tree. The repository does not contain a `package.json`, React application, backend service, or automated test suite.
Project Structure
```text
Observatory-and-Planetarium-main/
├── index.html
├── README.md
│
├── assets/
│   ├── about/
│   │   ├── chapters.webp
│   │   ├── dm-sans-license.txt
│   │   ├── dm-sans.woff2
│   │   ├── dome.webp
│   │   ├── gallery.webp
│   │   ├── night.webp
│   │   ├── planetarium.webp
│   │   ├── space-grotesk-license.txt
│   │   ├── space-grotesk.woff2
│   │   ├── telescope.webp
│   │   └── workshop.webp
│   ├── icons/
│   │   └── favicon.svg
│   ├── images/
│   │   ├── events/
│   │   │   ├── astronomy-workshop.svg
│   │   │   ├── night-observation.svg
│   │   │   ├── planetarium.svg
│   │   │   └── solar-observation.svg
│   │   ├── astronomy.jpg
│   │   ├── discover-nebula.webp
│   │   ├── discover-observatory-hero.webp
│   │   ├── discover-saturn.webp
│   │   ├── equipment.jpg
│   │   ├── events-hero-sky.jpg
│   │   ├── experience.jpg
│   │   ├── galaxy-poster.jpg
│   │   ├── galaxy.jpg
│   │   ├── image_experiences1.jpg
│   │   ├── imazh1.jpg
│   │   ├── imazh2.jpg
│   │   ├── imazh3.jpg
│   │   ├── imazhiobservatorit.png
│   │   ├── milky-way.jpg
│   │   ├── nebula.jpeg
│   │   ├── nebula.jpg
│   │   ├── nightsky.jpg
│   │   ├── observatori2.png
│   │   ├── observatori3.jpg
│   │   ├── planetarium-experience.png
│   │   ├── planetarium.jpg
│   │   ├── planets.jpg
│   │   ├── solar-observation.jpg
│   │   └── telescope.png
│   └── videos/
│       └── 18298798-uhd_3840_2160_25fps.mp4
│
├── css/
│   ├── about.css
│   ├── admin.css
│   ├── aok-effects.css
│   ├── aok-gallery.css
│   ├── aok-inside.css
│   ├── aok-moon.css
│   ├── aok-outreach.css
│   ├── aok-passport.css
│   ├── aok-stars.css
│   ├── aok-story.css
│   ├── aok-team.css
│   ├── aok-visit.css
│   ├── base.css
│   ├── booking.css
│   ├── components.css
│   ├── discover.css
│   ├── events.css
│   ├── home.css
│   ├── member-profile.css
│   ├── motion.css
│   ├── pages.css
│   ├── platform.css
│   ├── responsive.css
│   ├── style.css
│   ├── tokens.css
│   └── variables.css
│
├── js/
│   ├── about/
│   │   ├── choices.js
│   │   ├── effects.js
│   │   ├── focus.js
│   │   ├── gallery.js
│   │   ├── moon.js
│   │   ├── passport.js
│   │   ├── quiz.js
│   │   ├── star-lab.js
│   │   ├── story.js
│   │   ├── team.js
│   │   ├── tour.js
│   │   ├── visit.js
│   │   └── vendor/
│   │       └── jquery-3.6.1.min.js
│   ├── admin.js
│   ├── auth.js
│   ├── bookings.js
│   ├── contact.js
│   ├── discover.js
│   ├── events.js
│   ├── home.js
│   ├── main.js
│   ├── profile.js
│   └── storage.js
│
└── pages/
    ├── about.html
    ├── admin-login.html
    ├── admin.html
    ├── auth.html
    ├── contact.html
    ├── discover.html
    ├── events.html
    ├── inside.html
    ├── login.html
    ├── my-bookings.html
    ├── my-profile.html
    ├── our-mission.html
    ├── our-story.html
    ├── register.html
    ├── star-lab.html
    └── team.html
```
The `assets/images/` directory also contains the site's individual image files; they are grouped above to keep the tree readable.
Getting Started
Requirements
A modern web browser.
Python 3 (recommended for running a local static HTTP server), or another static file server.
An internet connection for pages that load jQuery from the CDN and for remotely hosted astronomy images.
No npm installation or compilation step is required.
1. Clone the repository
Replace the repository URL with the clone URL for your GitHub repository:
```bash
git clone <repository-url>
cd Observatory-and-Planetarium-main
```
If you downloaded the source as a ZIP, extract it and open a terminal in the extracted `Observatory-and-Planetarium-main` directory instead.
2. Start a local server
From the project root, run:
```bash
python -m http.server 8000
```
On some systems, the command may be:
```bash
python3 -m http.server 8000
```
3. Open the website
Visit:
```text
http://localhost:8000
```
Open the member and administrator pages through the site's navigation. For direct access, the relevant routes are:
```text
/pages/events.html
/pages/discover.html
/pages/about.html
/pages/contact.html
/pages/login.html
/pages/register.html
/pages/my-bookings.html
/pages/my-profile.html
/pages/admin-login.html
/pages/admin.html
```
Use a local HTTP server rather than opening the HTML files directly with `file://`; this provides consistent relative asset loading and browser storage behaviour.
Environment variables
No environment variables or `.env` file are used by the current project.
Data and Demo Behaviour
The application data layer is defined in `js/storage.js` and exposed through `window.Observatory`.
Application records are stored in `localStorage` under `observatoryDemoData`.
The active login session is stored in `sessionStorage` under `observatoryDemoSession`.
Sample users, events, bookings, messages, and ratings are initialized by the client-side data layer.
Member and administrator sessions are browser-local.
Booking and contact form submissions update local browser data; they do not send requests to a server.
Clearing the browser's site data removes the locally stored demonstration records and session.
The administrator login is implemented directly in `js/auth.js`, and sample member records are defined in `js/storage.js`. These are demonstration credentials and data, not production account infrastructure. Do not use real personal information or real passwords with this implementation.
Development Notes
Keep page-specific behaviour in the corresponding file under `js/`.
Shared storage, session helpers, formatting, and feedback utilities belong in `js/storage.js`.
Shared navigation and account-link behaviour are handled by `js/main.js`.
Shared design foundations and responsive rules are organized under `css/`.
Preserve the relative paths when moving HTML pages or assets.
Some pages load jQuery 3.7.1 from the official CDN; About-related pages also include a bundled jQuery 3.6.1 file. Keep these references in mind when testing without internet access.
Roadmap
Potential next steps for evolving the current implementation:
Add a backend API and persistent database for shared users, events, bookings, messages, and ratings.
Replace browser-only demo authentication with secure server-side authentication, password hashing, and authorization checks.
Add server-side validation and booking-capacity enforcement to prevent conflicting reservations.
Connect contact submissions to a real support inbox or notification service.
Add a real deployment URL and representative screenshots to this README.
Add automated tests for authentication flows, booking rules, form validation, and administrator operations.
Review accessibility, performance, and cross-browser behaviour as part of release checks.
Add a React implementation as a separate deliverable if required by the course brief; no React application is present in this repository at the moment.
License
No project-level `LICENSE` file is included in the current repository. Until a license is added, the project's source code should be treated as all rights reserved; cloning or viewing the repository does not grant permission to redistribute or reuse it.
The bundled font assets include their own license text files under `assets/about/`. Review those files for the applicable font licensing terms.
---
<div align="center">
Observatory & Planetarium  
Discover. Experience. Explore.
</div>
