# Lenon Lee Natividad — Personal Portfolio

> Built for the **Mata Technologies Inc. — Skills Showcase Challenge** (IT & Operations — IT & Programming Intern).

## Live Website

- **Live URL:** _TBD — deploy to GitHub Pages, Vercel, or Netlify and paste your live link here before submitting._

## Description

A responsive, lightweight personal portfolio inspired by the crisp midnight-blue, electric-cyan, and razor-cut geometric UI aesthetic of *Persona 3 Reload*. Built from scratch using semantic **HTML5**, modern **CSS3** (Flexbox, Grid, custom properties, clip-path geometry), and **Vanilla JavaScript (ES6+)** with zero heavy media bloat or external framework dependencies.

## Features

- **Home (`#home`):** Name, angled profile portrait frame, role & availability status, short bio, highlights, and quick CTAs.
- **Projects (`#projects`):** Featured Social Link–style project cards with rank badges, preview artwork, tech tags, source/demo links, and an interactive **Project Detail Modal** (`ESC` supported).
- **Live GitHub Repositories (Bonus):** Dynamically fetches public repositories from the **GitHub REST API** (`api.github.com/users/<username>/repos`) with an interactive username lookup and graceful rate-limit/error handling.
- **Skills (`#skills`):** Filterable skill categories (`ALL`, `FRONTEND`, `BACKEND & DATA`, `TOOLS & DEPLOY`) with animated skewed proficiency bars.
- **Contact (`#contact`):** P3R Mail–inspired contact terminal with direct channel links and an interactive **Name / Email / Message** form featuring client-side validation, character counter, inline **Success Alert**, and floating HUD toast notification.
- **Dark Hour / Daylight Theme Toggle (Bonus):** Switches between Dark Hour (midnight blue/cyan) and Daylight (sky blue/white) themes and persists preference in `localStorage`.
- **Responsive & Accessible:** Cleanly adapts across desktop, tablet, and mobile screens with a collapsible mobile drawer, keyboard navigation, skip link, and `prefers-reduced-motion` support.

## Technologies Used

- **HTML5** (semantic sections, ARIA attributes, accessible form labels)
- **CSS3** (CSS Custom Properties, Flexbox, CSS Grid, `clip-path`, keyframe animations, responsive media queries)
- **Vanilla JavaScript (ES6+)** (DOM rendering from config, Fetch API, `IntersectionObserver`, `localStorage`, `<canvas>` ambient shards)
- **SVG** (lightweight custom favicon, portrait placeholder, and project preview graphics)

## Setup Instructions

No build step or package installation is required.

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>

# 2. Run locally (choose any static server, or open index.html directly)
# Option A: VS Code Live Server extension -> Right-click index.html -> "Open with Live Server"
# Option B: Node.js
npx serve .
# Option C: Python
python -m http.server 4173
```

### Customizing Your Information

All personal data lives in a single file: **`js/config.js`**.
1. Update `profile` (name, role, bio, location, and swap `avatar` to your photo in `assets/`).
2. Replace `projects` with your real projects, screenshots, live links, and GitHub repo URLs.
3. Set `github.username` to your GitHub username so your repositories load automatically.
4. Update `skills` and `contact` links (email, GitHub, LinkedIn).

## Screenshots

<!-- Add desktop & mobile screenshots here after personalizing and deploying -->
_Coming soon_
