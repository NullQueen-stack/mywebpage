# Baithul Jameeah — Corporate Website

A React + Vite + Tailwind CSS + React Router website for an engineering,
electrical, IT, and generator-maintenance contracting company.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (default `http://localhost:5173`).

## Hero video

The Home page hero references placeholder video files:

```
public/videos/hero1.mp4
public/videos/hero2.mp4
public/videos/hero3.mp4
```

Drop your own royalty-free clips in with those filenames (or edit
`src/components/Hero.jsx`) — the hero falls back to a poster image if no
video is present.

## Project structure

```
src/
  components/     Reusable UI building blocks (Navbar, Footer, cards, etc.)
  pages/          One file per route (Home, About, Services, ...)
  data/           Dummy/placeholder content (services, projects, clients, nav)
  index.css       Tailwind directives + shared component classes
  App.jsx         Route definitions
  main.jsx        App entry point (Router + StrictMode)
```

## Status

✅ Home page — complete
⏳ About, Services, Projects, Clients, Gallery, Careers, Blog, Contact,
   Privacy Policy — added in the next step (say "Continue").

## Tech stack

- React 18 + Vite 5
- React Router v6
- Tailwind CSS (custom navy / brand-blue / signal-orange palette)
