# Nishu Agrawal — Portfolio

A lightweight, responsive personal portfolio built with plain HTML, CSS, and JavaScript (no build step or dependencies required).

## Files

- `index.html` — Page structure and accessible landmarks
- `styles.css` — Light/dark theme tokens, layout, and responsive styles
- `data.js` — Your personal content (edit this file to add projects, skills, links, branch, etc.)
- `script.js` — Theme toggle, mobile menu, copy-email button, project search/filter, active section ruler, and contact form validation

## Run Locally

Open `index.html` directly in a browser, or run a local server:

```bash
python3 -m http.server 4173
```

Then visit `http://localhost:4173`.

## Customize

Open `data.js` and add items to:
- `socials` — GitHub, LinkedIn, Instagram, etc.
- `skills` — Languages and tools you want listed
- `projects` — Projects with `title`, `category` (`Web`, `College`, or `Experiments`), `year`, `summary`, `tags`, `liveUrl`, and `repoUrl`
- `education` — Add your degree, branch, subjects, or grades
