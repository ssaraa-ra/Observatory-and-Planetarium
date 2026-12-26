# Observatory — React Contact Page

A standalone React recreation of the Contact page from the National Observatory & Planetarium of Kosovo website. The original HTML/CSS/JavaScript website is not modified by this application.

## Stack

- React 19
- Vite 8
- React Bootstrap 2
- Bootstrap 5
- Custom CSS and responsive layouts

## Run locally

Use Node.js 22.18+ (recommended by the current dependency tree).

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production build:

```bash
npm run build
npm run preview
```

## Included page sections

- Responsive Observatory header and mobile navigation
- Contact introduction and feature highlights
- Validated contact form with local demo-message persistence
- Embedded map and contact information
- Member-only visitor reviews, rating updates and review list
- Observatory footer

## Demo data integration

The page uses the same browser storage keys as the main frontend demo (`observatoryDemoData` in localStorage and `observatoryDemoSession` in sessionStorage). Contact messages are added to the demo data's `messages` array. Member reviews are created or updated in the `ratings` array when a valid member session exists.

This is a frontend university-project demonstration. It does not send email or provide production authentication, authorization, or server-side persistence.

## Project structure

```text
react-app/
├── public/
│   ├── favicon.svg
│   └── media/
├── src/
│   ├── components/
│   ├── data/
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```
