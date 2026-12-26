

<div align="center">

# Kosovo's National Observatory & Planetarium

### Beyond the Known.

An interactive, multi-page web platform for the National Observatory and Planetarium of Kosovo, combining institutional information, astronomy education, event discovery, visitor reservations, and member account management.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![jQuery](https://img.shields.io/badge/jQuery-0769AD?style=flat-square&logo=jquery&logoColor=white)](https://jquery.com/)
[![Git](https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white)](https://git-scm.com/)

[Repository](https://github.com/ssaraa-ra/Observatory-and-Planetarium)

</div>

---

## Table of Contents

- [Overview](#overview)
- [Core Features](#core-features)
- [Application Pages](#application-pages)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
- [Running Locally](#running-locally)
- [Application Functionality](#application-functionality)
- [Data Storage and Configuration](#data-storage-and-configuration)
- [Project Structure](#project-structure)
- [Development Guidelines](#development-guidelines)
- [Known Limitations](#known-limitations)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [Academic Context](#academic-context)
- [Acknowledgements](#acknowledgements)
- [License](#license)

---

## Overview

Kosovo's National Observatory & Planetarium is a frontend web application designed to present the observatory's activities, provide astronomy-related educational content, and demonstrate visitor-facing reservation and account-management workflows.

The application combines a public institutional website with interactive functionality for visitors, registered members, and administrators.

Its main focus is the complete visitor experience:

- Discover the observatory and its activities.
- Browse upcoming events and educational experiences.
- Explore event details, availability, and pricing.
- Register for an account and manage reservations.
- Access personal account information.
- Manage events, reservations, visitors, and contact messages through an administrative interface.

The project also includes dedicated educational experiences, astronomy articles, interactive activities, and visual explorations.

**Implementation:** Static, multi-page frontend application built with HTML5, CSS3, vanilla JavaScript, and jQuery. Application data is stored locally in the browser for demonstration purposes.

---

## Core Features

### 1. Public Website

- Dedicated homepage introducing the observatory.
- Responsive navigation and mobile menu.
- Institutional information and mission-related content.
- Dedicated pages covering the observatory's history, facilities, and team.
- Custom visual effects, transitions, and interactive interface elements.
- Responsive layouts and reduced-motion support.

### 2. Event Discovery and Reservations

The event section provides a visitor-facing event discovery and reservation workflow.

**Event discovery:**
- Browse upcoming events.
- Search events by title, category, or description.
- Filter events by category and date.
- View event descriptions and details.
- Check available places and displayed prices.
- Select the number of visitors.

**Reservation management:**
- Create reservation requests through a member account.
- Select an event, visit time, and visitor count.
- Calculate reservation totals.
- Generate unique reservation references.
- View reservation history.
- Filter reservations by upcoming, past, and cancelled status.
- Cancel existing reservations.

Reservations are initially stored with a `Pending` status.

### 3. Member Authentication and Profiles

The application includes a demonstration account-management system.

**Authentication:**
- Member registration.
- Member login.
- Input validation.
- Duplicate email detection.
- Password confirmation.
- Separate administrator login.
- Session-based navigation.

**Member profiles:**
- View account information.
- Update personal details.
- Change passwords.
- Access reservation history.
- Log out of the application.

### 4. Administrative Dashboard

The administration interface provides management functionality across five main areas:

| Section | Functionality |
|---|---|
| Overview | Summary of application activity, recent reservations, and upcoming events. |
| Bookings | Search reservations and manage reservation statuses. |
| Events | Create, edit, activate, deactivate, and delete events. |
| Visitors | View visitor-related records. |
| Messages | Review, search, update, and delete contact messages. |

Additional event-management functionality includes:

- Event descriptions and categories.
- Event dates.
- Visitor capacity.
- Displayed prices.
- Event images.
- Capacity validation against existing reservations.

### 5. Astronomy Education and Discovery

The Discover section provides educational astronomy content and interactive learning features.

**Educational content:**
- Astronomy articles.
- Article search and category filters.
- Cosmic scale information.
- Practical observing guides.
- Astronomy glossary.

**Interactive learning:**
- Astronomy knowledge quiz.
- Answer selection and score tracking.
- Saved quiz progress in browser storage.

### 6. Contact and Member Reviews

The Contact section provides:

- Contact information.
- A validated contact form.
- Local storage of submitted messages.
- Administrative access to submitted messages.
- Member-only rating and review submission.
- Review display and average rating calculation.
- Review updates by existing members.

### 7. Interactive Observatory Experiences

The About section and its dedicated pages contain additional educational and interactive experiences:

- Institutional mission and history.
- Observatory facilities and equipment information.
- Team information.
- Astronomy Passport activities.
- Interactive Moon-related experience.
- Constellation activities.
- Telescope exploration and guided interactions.
- Astronomy knowledge activities.

The homepage also includes a secondary interactive Solar System explorer.

---

## Application Pages

The application uses separate HTML documents rather than a client-side routing framework.

| Page | Path | Purpose |
|---|---|---|
| Home | `index.html` | Main landing page and introduction |
| About | `pages/about.html` | Observatory overview and interactive experiences |
| Discover | `pages/discover.html` | Astronomy education and articles |
| Events | `pages/events.html` | Event discovery and event details |
| Contact | `pages/contact.html` | Contact messages and member reviews |
| Login | `pages/login.html` | Member authentication |
| Registration | `pages/register.html` | Member account creation |
| My Bookings | `pages/my-bookings.html` | Reservation creation and management |
| My Profile | `pages/my-profile.html` | Member account settings |
| Admin Login | `pages/admin-login.html` | Administrator authentication |
| Admin Dashboard | `pages/admin.html` | Administrative management |

Additional institutional pages:

- `pages/inside.html` — Observatory facilities and telescope experience.
- `pages/our-mission.html` — Mission and educational activities.
- `pages/our-story.html` — Institutional history.
- `pages/star-lab.html` — Interactive astronomy activities.
- `pages/team.html` — Team information.

---

## Technology Stack

| Technology | Role |
|---|---|
| HTML5 | Page structure, semantic markup, and forms |
| CSS3 | Styling, responsive layouts, animations, and visual effects |
| JavaScript (ES6+) | Application logic, validation, interactions, and data management |
| jQuery | DOM interactions and selected interface behaviors |
| Browser Local Storage | Persistent demonstration application data |
| Browser Session Storage | Temporary authentication session information |
| Git | Version control |
| GitHub | Repository hosting and collaboration |

### External Resources

The application references selected external resources:

- jQuery CDN.
- Google Fonts.
- NASA image resources and educational references.
- External institutional and astronomy-related resources.

An internet connection may therefore be required for some externally hosted assets and content.

---

## Architecture

The application follows a static multi-page architecture.

Each HTML page loads the CSS stylesheets and JavaScript modules required for its functionality.

There is no client-side routing framework, backend API, or server-side application layer in the inspected implementation.

### Shared Application Layer

`js/storage.js` exposes a shared application interface through:

```javascript
window.Observatory
```

This interface centralizes operations for:

- Reading and saving application data.
- Retrieving the current user and session.
- Managing session state.
- Creating identifiers.
- Managing contact messages and ratings.
- Calculating event prices and reserved capacity.
- Formatting dates.
- Escaping HTML.
- Displaying form feedback.

### Page Initialization

`js/main.js` provides shared interface functionality, including:

- Navigation behavior.
- Mobile menu interactions.
- Account-aware navigation.
- Scroll-to-top functionality.
- Header scroll states.

Individual page scripts implement the corresponding page-specific functionality.

### Application Data Flow

```text
HTML Pages
    |
    v
Page-specific JavaScript
    |
    v
Shared Application Layer
(js/storage.js)
    |
    +----------------------+
    |                      |
    v                      v
localStorage          sessionStorage
    |                      |
    v                      v
Application Data      Session Information
```

---

## Getting Started

### Prerequisites

The project does not require Node.js, npm, React, or a frontend build system.

You need:

| Requirement | Purpose |
|---|---|
| Git | Clone the repository |
| Python 3 or VS Code Live Server | Run a local HTTP server |
| Modern web browser | Access and test the application |
| Internet connection | Load selected external resources |

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/ssaraa-ra/Observatory-and-Planetarium.git
```

**2. Navigate to the project directory**

```bash
cd Observatory-and-Planetarium
```

**3. Verify the project files**

```bash
ls
```

The root directory should contain:

```text
index.html
assets/
css/
js/
pages/
README.md
```

---

## Running Locally

Because the application uses multiple HTML pages, browser storage, and relative asset paths, running it through a local HTTP server is recommended.

### Option 1: Python HTTP Server

Make sure Python 3 is installed.

Run:

```bash
python -m http.server 8000
```

On some Windows installations, use:

```bash
py -m http.server 8000
```

Open the application:

```text
http://localhost:8000
```

To access the website's dedicated pages, use their respective paths:

```text
http://localhost:8000/pages/events.html
http://localhost:8000/pages/discover.html
http://localhost:8000/pages/contact.html
http://localhost:8000/pages/login.html
```

### Option 2: Visual Studio Code

1. Open the repository folder in Visual Studio Code.
2. Install the Live Server extension.
3. Open `index.html`.
4. Select **Open with Live Server**.
5. Navigate through the website using its built-in navigation.

---

## Application Functionality

### Member Workflow

The typical member workflow is:

1. Open the Events page.
2. Browse and filter upcoming events.
3. Select an event to view its details.
4. Register for an account or sign in.
5. Open My Bookings.
6. Select the event, visit time, and number of visitors.
7. Submit the reservation request.
8. View the reservation reference and status.
9. Manage or cancel the reservation from the booking history.

### Administrator Workflow

The administrative workflow includes:

1. Open the administrator login page.
2. Authenticate using the demonstration administrator credentials.
3. Access the dashboard.
4. Review booking and visitor information.
5. Create or edit events.
6. Manage event availability and capacity.
7. Update reservation statuses.
8. Review and manage contact messages.

**Important:** Both workflows operate on browser-stored demonstration data. They do not communicate with a production reservation service.

---

## Data Storage and Configuration

### Browser Storage

The application initializes demonstration data when no existing application dataset is available.

The main storage keys are:

| Storage | Key | Purpose |
|---|---|---|
| Local Storage | `observatoryDemoData` | Users, events, bookings, messages, and ratings |
| Session Storage | `observatoryDemoSession` | Current demonstration authentication session |
| Local Storage | `aok_discover_quiz_v1` | Discover quiz progress |

### Sample Data

The initial application dataset contains demonstration records, including:

- Member accounts.
- Upcoming events.
- Example reservations.
- Contact messages.
- Member reviews.

The event prices included in the source code are demonstration values and should not be interpreted as official Observatory prices.

### Environment Variables

No environment variables or `.env` configuration files are required by the inspected implementation.

### Resetting Demonstration Data

To reset the application to its initial demonstration state:

1. Open the browser's Developer Tools.
2. Navigate to the Application or Storage section.
3. Open Local Storage for the application's origin.
4. Remove the following keys:

```text
observatoryDemoData
aok_discover_quiz_v1
```

5. Clear the relevant Session Storage entry:

```text
observatoryDemoSession
```

6. Refresh the application.

The shared storage module will initialize the demonstration dataset again.

---

## Project Structure

The following structure reflects the uploaded repository:

```text
Observatory-and-Planetarium/
│
├── index.html
├── README.md
│
├── assets/
│   ├── about/
│   ├── icons/
│   ├── images/
│   │   └── events/
│   └── videos/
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
│   │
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

### Main JavaScript Modules

| File | Responsibility |
|---|---|
| `main.js` | Shared navigation and interface behavior |
| `storage.js` | Application data and browser storage |
| `home.js` | Homepage interactions and Solar System explorer |
| `events.js` | Event discovery, filters, details, and availability |
| `bookings.js` | Member reservations and booking history |
| `auth.js` | Registration and authentication |
| `profile.js` | Member profile and password management |
| `admin.js` | Administrative dashboard functionality |
| `contact.js` | Contact submissions and member reviews |
| `discover.js` | Astronomy content, filtering, and quiz |

---

## Development Guidelines

When modifying the project:

- Keep page-specific functionality in the appropriate JavaScript modules.
- Use `storage.js` for shared demonstration data operations.
- Keep styling organized in the existing CSS structure.
- Use semantic HTML and accessible form controls.
- Preserve responsive behavior across screen sizes.
- Validate user input before modifying application data.
- Escape dynamic content when inserting user-provided values into HTML.
- Respect the user's reduced-motion preference.
- Test navigation and account-dependent behavior across relevant pages.

There is currently no configured automated test suite or build pipeline in the uploaded repository.

Changes should therefore be manually tested in a modern browser.

---

## Known Limitations

This project is a frontend demonstration and should not be treated as a production-ready reservation or authentication system.

### 1. Client-side data storage

Application records are stored in browser Local Storage.

Consequences:

- Data is specific to the browser and origin.
- Records are not synchronized between users or devices.
- Clearing browser storage can remove application data.
- Users can inspect and modify stored records.

### 2. Demonstration authentication

The authentication implementation is entirely client-side.

- Passwords are stored as readable values in Local Storage.
- Administrator credentials are hardcoded in `js/auth.js`.
- Session information is stored in Session Storage.
- Client-side role checks do not provide server-side access control.

**Never use real passwords, personal information, or sensitive production data with this implementation.**

### 3. No backend integration

The application does not include:

- A server-side authentication system.
- A production database.
- A payment processing integration.
- A server-backed booking service.
- Server-side authorization or validation.
- Automated deployment or CI/CD configuration.

### 4. Demonstration reservations and prices

Reservation creation, availability calculations, and status management operate on local demonstration records.

Displayed prices and sample events are not confirmation of actual Observatory services or official booking fees.

### 5. External dependencies

Some visual resources and content depend on external providers.

If those resources are unavailable, some external images, fonts, or interactive content may not load correctly.

---

## Troubleshooting

### The website does not load correctly

- Make sure you are serving the repository root.
- Confirm that `index.html` exists.
- Use a local HTTP server instead of opening individual pages directly through `file://`.

### Images or stylesheets are missing

- Check the browser's Network panel.
- Verify relative paths.
- Confirm that asset filenames match their references.
- Check your internet connection for externally hosted resources.

### Login or registration does not work

- Confirm that JavaScript is enabled.
- Check the browser console for errors.
- Verify that Local Storage is available.
- Check whether the application data has been modified or cleared.

### Reservations are not appearing

- Verify that you are signed in to the correct member account.
- Check that the selected event is active and upcoming.
- Confirm that sufficient capacity remains.
- Check whether the reservation was saved in Local Storage.

### Changes disappear after clearing browser data

This is expected behavior. The application uses browser storage rather than a persistent remote database.

---

## Contributing

Contributions, suggestions, and improvements are welcome.

### Contribution Workflow

1. Fork the repository.
2. Create a feature branch.
3. Implement your changes.
4. Test the affected pages and workflows.
5. Commit your changes with a descriptive message.
6. Push your branch.
7. Open a Pull Request describing your changes.

### Suggested Branch Naming

```text
feature/event-management
feature/member-profile
fix/booking-validation
docs/readme-update
```

### Commit Message Examples

```bash
git commit -m "feat: improve event filtering"
git commit -m "fix: validate booking capacity"
git commit -m "docs: update installation instructions"
```

Keep contributions focused, maintainable, and consistent with the existing project architecture.

---

## Academic Context

This project was developed as part of the **Client-Side Web Programming** university course.

| Detail | Information |
|---|---|
| University | University of Prishtina |
| Faculty | Faculty of Electrical and Computer Engineering |
| Study Program | Computer and Software Engineering |
| Academic Year | 2026 |
| Course | Client-Side Web Programming |

The project demonstrates practical application of frontend development concepts, including semantic HTML, responsive CSS, JavaScript interactions, browser storage, form validation, and multi-page application organization.

---

## Acknowledgements

Developed as a collaborative university project combining web development, educational content, interactive design, and astronomy.

Special thanks to the course instructors for their guidance and support.

---

## License

No `LICENSE` file was included in the inspected repository.

The project does not currently declare an open-source license.

Before accepting external contributions or distributing the project under an open-source license, add an appropriate license file to the repository root.

See [Choose an Open Source License](https://choosealicense.com/) for guidance.

---

<div align="center">

### Kosovo's National Observatory & Planetarium

**Beyond the Known.**

[Visit the Repository](https://github.com/ssaraa-ra/Observatory-and-Planetarium)

</div>
