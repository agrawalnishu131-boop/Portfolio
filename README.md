# Nishu Agrawal — Personal Portfolio

A responsive personal portfolio website built with vanilla HTML, CSS, and JavaScript, deployed via GitHub Pages.

**Live Site:** [agrawalnishu131-boop.github.io/Portfolio](https://agrawalnishu131-boop.github.io/Portfolio/)

## Highlights

- **Animated Sky-to-Moon Theme Toggle:** Persistent light and dark modes with smooth transitions.
- **Magnetic Ruler Navigation:** Right-edge desktop section rail with cursor-proximity wave animation and single active section tracking.
- **Scroll-Reveal Animations:** Staggered hero entrance, spring-pop heading accents, skill pill reveals, and animated coding profile progress bars (`prefers-reduced-motion` supported).
- **Projects Section:** Search bar, category filters (`All`, `Web`, `College`, `Experiments`), and project cards with live demo and source links.
- **Coding Profiles:** Real stats and direct links for HackerRank, LeetCode, Codeforces, and GitHub.
- **Education & Achievements:** Academic details for B.Tech CSE at PSIT Kanpur along with hackathon and certification records.
- **Contact:** One-click email copy and a validated contact form with pre-filled Gmail and desktop mail links.

## Tech Stack

- HTML5 (semantic landmarks & accessible navigation)
- CSS3 (custom properties, responsive grid/flex layouts, CSS animations)
- Vanilla JavaScript (ES6)
- GitHub Pages (deployment)

## Project Structure

- `index.html` — Page structure and accessible markup
- `styles.css` — Light/dark theme tokens, layout, and animations
- `data.js` — Structured profile, skills, projects, coding profiles, education, and achievements data
- `script.js` — Theme switching, navigation ruler, filtering, form validation, and scroll reveals
- `profile.png` — Profile photo
- `portfolio-cover.png` — Cover screenshot for the Personal Portfolio project card

## Run Locally

Open `index.html` in a browser, or serve it with a local static server:

```bash
python3 -m http.server 4173
```

Then visit `http://localhost:4173`.
