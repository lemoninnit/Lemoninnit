# Lenon Lee O. Natividad — Personal Portfolio

> Built for the **Mata Technologies Inc. — Skills Showcase Challenge** (IT & Operations — IT & Programming Intern).

## Live Website

- **Live URL:** _TBD — deploy to GitHub Pages, Vercel, or Netlify and paste your live link here before submitting._

## Description

A responsive, lightweight personal portfolio for **Lenon Lee O. Natividad** (4th-year BSIT student at Cebu Institute of Technology – University and freelance full-stack web developer based in Cebu City). Inspired by the crisp midnight-blue, electric-cyan, and razor-cut geometric UI aesthetic of *Persona 3 Reload*, built from scratch with semantic **HTML5**, modern **CSS3**, and **Vanilla JavaScript (ES6+)**.

## Features

- **Home (`#home`):** Name, angled profile portrait frame, CIT-U / freelance full-stack overview, bio, quick highlights, and primary CTAs.
- **Projects (`#projects`):** 6 real projects (**ServiLine**, **InkPrinta PIMS**, **InkPrinta Custom Apparel Platform**, **CipherQuest**, **EZTasks**, **PAWPAW**) rendered as Social Link–style cards with live deployed links, a view-only production client notice on InkPrinta PIMS, custom SVG artwork placeholders (ready to swap for screenshots), tech stack tags, and an interactive **Project Detail Modal** (`ESC` supported).
- **Live GitHub Repositories (Bonus):** Automatically fetches public repositories for **`@lemoninnit`** from the **GitHub REST API** (`api.github.com/users/lemoninnit/repos`), with an interactive username lookup and graceful rate-limit/error states.
- **Skills & Background (`#skills`):** Filterable technical skill bars (`ALL`, `FRONTEND`, `BACKEND & DB`, `CLOUD & DEPLOY`, `TOOLS & OPS`), plus Professional Experience, Academic History, Certifications, Soft Skills, and Languages.
- **Contact (`#contact`):** P3R Mail–inspired contact terminal with direct channels (Email, Mobile, Location, GitHub, LinkedIn) and an interactive **Name / Email / Message** form with client-side validation, character counter, inline **Success Alert**, and floating HUD toast notification.
- **Dark Hour / Daylight Theme Toggle (Bonus):** Switches between Dark Hour (midnight blue/cyan) and Daylight (sky blue/white) themes and saves the preference in `localStorage`.
- **Responsive & Accessible:** Cleanly adapts across desktop, tablet, and mobile screens with a collapsible mobile drawer, keyboard navigation, skip link, and `prefers-reduced-motion` support.

## Technologies Used

- **HTML5** (semantic sections, ARIA attributes, accessible form labels)
- **CSS3** (CSS Custom Properties, Flexbox, CSS Grid, `clip-path`, keyframe animations, responsive media queries)
- **Vanilla JavaScript (ES6+)** (Config-driven rendering, GitHub Fetch API, `IntersectionObserver`, `localStorage`, `<canvas>` ambient shards)
- **SVG** (custom lightweight favicon, monogram portrait placeholder, and per-project preview visuals)

## Setup Instructions

No build step or package installation is required.

```bash
# 1. Clone the repository
git clone https://github.com/lemoninnit/<your-repo-name>.git
cd <your-repo-name>

# 2. Run locally (choose any static server, or open index.html directly)
# Option A: VS Code Live Server extension -> Right-click index.html -> "Open with Live Server"
# Option B: Node.js
npx serve .
```

## Optional Next Tweaks Before Submission

- **Profile Photo:** Drop your portrait photo into `assets/profile.jpg` and set `avatar: "assets/profile.jpg"` in `js/config.js`.
- **Per-Project Links / Screenshots:** Add specific `demoUrl`, `repoUrl`, or screenshot images for any of your 5 projects in `js/config.js`.
- **Live Deployment:** Push to a public GitHub repo and enable **GitHub Pages** (or deploy on **Vercel** / **Netlify**), then paste your live URL at the top of this README.

## Screenshots

<!-- Add desktop & mobile screenshots here after deploying -->
_Coming soon_
