# OBSERVATORY

A front-end university project for the National Observatory & Planetarium of Kosovo, developed with Astronomy Outreach of Kosovo (AOK).

The website uses HTML, CSS and JavaScript. It is a browser-only demonstration: it does not connect to a server or database.

## Project folders

```text
observatory/
├── index.html
├── pages/
│   ├── about.html
│   ├── admin-login.html
│   ├── admin.html
│   ├── contact.html
│   ├── discover.html
│   ├── events.html
│   ├── login.html
│   ├── my-bookings.html
│   └── register.html
├── css/
│   ├── tokens.css
│   ├── base.css
│   ├── components.css
│   ├── home.css
│   ├── about.css
│   ├── pages.css
│   ├── responsive.css
│   ├── motion.css
│   └── demo-platform.css
├── js/
│   ├── main.js
│   ├── home.js
│   ├── storage.js
│   ├── auth.js
│   ├── bookings.js
│   └── admin.js
└── assets/
    ├── icons/
    └── videos/
```

## Run the website

1. Extract the project folder.
2. Open it in Visual Studio Code.
3. Start `index.html` with the Live Server extension.

Some images, fonts and jQuery load from online sources, so an internet connection is needed for those parts.

## Demo accounts

**Member account**

- Email: `mira@example.com`
- Password: `SkyDemo123!`

**Administrator account**

- Email: `admin@observatory.demo`
- Password: `OrbitAdmin26!`

Visitors can also create their own demo member account through the Register page.

## How the demo works

- `storage.js` creates and saves the sample events, users and bookings in `localStorage`.
- `auth.js` handles member registration, member login and administrator login.
- `bookings.js` lets a signed-in member request or cancel a booking.
- `admin.js` lets the administrator review bookings and add, edit, hide or delete events.
- `main.js` handles the shared navigation and a small jQuery interaction.
- `home.js` controls the homepage interactions.

The member area is the **My Bookings** page. There is no separate member dashboard.

## Important note

This is a learning prototype, not a live booking service. Data is saved only in the current browser. It is not shared between different visitors or devices.

Passwords and administrator access are only for the local demonstration. Real authentication, account security, shared availability and live bookings would need a backend and database.
