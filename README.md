# Pushkar Vohra — Portfolio

Warm, neumorphic personal portfolio site. Cream background, soft-shadow cards,
Archivo type, emerald accent. No build step, no external requests at runtime —
the Archivo variable font is self-hosted under `assets/fonts/`.

## Run it

```bash
python3 -m http.server 4173 --bind 127.0.0.1
# open http://127.0.0.1:4173
```

Any static file server works; there is no backend.

## Deploy

Static site, no build step — Vercel serves the repo root as-is. Import the
repo at vercel.com (or run `vercel` from the CLI) and deploy with the
defaults; `vercel.json` sets long-lived cache headers for fonts/images.

## Structure

```
index.html            Home page
work.html             Work — filterable venture list
project.html          Case study page, reads ?slug= (e.g. project.html?slug=aconomy)
about.html            About
ideas.html            Ideas / writing
speaking.html         Speaking
contact.html          Contact form (mailto fallback, no backend)
assets/css/style.css  design system + page styles
assets/js/main.js     mobile nav toggle (shared by all pages)
assets/js/projects.js venture/project data, source of truth for Work/Project/Home
assets/js/work.js     Work page filtering + rendering
assets/js/project.js  Project page rendering from the slug in the query string
assets/js/contact.js  contact form validation + mailto handoff
assets/fonts/         Archivo variable font (self-hosted woff2)
assets/img/           portrait photos and venture logos
```

## Status

All pages are implemented. Venture cover images and Project page media use a
tasteful placeholder tile (no real product photography exists yet) — swap in
real screenshots under `assets/img/` and update `work.js`/`project.js` when
available. Social links (LinkedIn, X) and the contact email are placeholders.
