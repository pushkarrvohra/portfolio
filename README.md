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

## Structure

```
index.html          Home page
assets/css/style.css design system + page styles
assets/js/main.js    mobile nav toggle
assets/js/projects.js venture/project data (source for Selected Work + future pages)
assets/fonts/         Archivo variable font (self-hosted woff2)
assets/img/           portrait photos
```

## Status

Only the Home page (`index.html`) is implemented. The nav and footer link to
Work, About, Ideas, Speaking and Contact pages that don't exist yet — those
are follow-up work.
