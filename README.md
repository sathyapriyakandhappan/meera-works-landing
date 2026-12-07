# Meera Works — Single-Page Marketing Landing Page

A responsive, mobile-first single-page React marketing application built with **Vite**, **React 18**, and **Tailwind CSS** to replace the legacy landing page for **Meera Works**.

## Features

- **Semantic HTML5 Structure**: Uses `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>` landmarks with a single `<h1>` heading and a keyboard-accessible skip link.
- **Modular Component Architecture**: Clean functional components in `src/components/`:
  - `Header.jsx` — Brand logo linking to `#home`, desktop navigation, and a keyboard-accessible collapsible mobile menu (supports `Escape` to close and restores focus).
  - `Hero.jsx` — Eyebrow, headline, description, primary (`#features`) and secondary (`#about`) CTAs, and workspace illustration in a fluid responsive grid.
  - `Features.jsx` — DRY-rendered feature cards mapped from `src/content.json` using responsive CSS Grid (`1` column on mobile, `2` on tablet, `3` on desktop).
  - `Footer.jsx` — Closing brand band and `#about` anchor target.
- **Zero Inline Styles**: All styling uses Tailwind CSS utility classes and modular `@layer` rules in `src/styles.css`.
- **Responsive Design**: Fluid layouts tested across `320px`, `390px`, `768px`, and `1440px` viewports with no horizontal overflow.

## Tech Stack & Dependencies

### Runtime Dependencies
- `react` (`18.3.1`)
- `react-dom` (`18.3.1`)

### Development Dependencies
- `vite` (`5.4.21`)
- `@vitejs/plugin-react` (`4.3.4`)
- `tailwindcss` (`3.4.17`)
- `postcss` (`8.4.49`)
- `autoprefixer` (`10.4.20`)

## Prerequisites

- **Node.js 22 LTS** (or Node.js >= 18) and **npm**

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```
   Open the local URL printed by Vite (typically `http://localhost:5173`).

## Production Build & Preview

1. Create an optimized production bundle in `dist/`:
   ```bash
   npm run build
   ```

2. Preview the production build locally:
   ```bash
   npm run preview
   ```

## Project Structure

```text
meera-works-landing/
├── public/
│   └── assets/
│       ├── logo.svg
│       └── workspace.svg
├── src/
│   ├── components/
│   │   ├── Features.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   └── Hero.jsx
│   ├── App.jsx
│   ├── content.json
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## Deployment

Deploy from the repository using **Vercel** or **Netlify**:
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
