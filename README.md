# Lenon Lee O. Natividad — Personal Portfolio

An interactive, Persona 3 Reload–inspired personal portfolio website built with pure **HTML5, CSS3, and Vanilla JavaScript**. Designed and developed by **Lenon Lee O. Natividad** (BSIT 4th Year Student at Cebu Institute of Technology – University & Freelance Full-Stack Web Developer) for the **Mata Technologies Inc. — Skills Showcase Challenge (IT & Operations — IT & Programming)**.

## Live Deployed Website

> **Live Demo:** `[PASTE YOUR LIVE DEPLOYED URL HERE — e.g., https://lemoninnit.github.io/ or https://your-site.vercel.app]`

*(Update the link above after deploying to Vercel, GitHub Pages, Netlify, or Render.)*

---

## Features

- **Home & Interactive Main Menu**: Custom SVG mask-inversion menu stack, animated video background transitions, low-latency Web Audio API sound effects, and keyboard/mouse/touch navigation.
- **Projects Showcase (`PROJECT`)**:
  - **7 real projects** (`I`–`VII`) with interactive modal showcases, multi-slide screenshot carousels, tech stack badges, and live demo / GitHub links:
    1. **ServiLine** — Barangay Labangon Digital Portal (Web & Android Mobile screenshot switcher)
    2. **CipherQuest** — Gamified Encryption E-Learning Platform
    3. **InkPrinta PIMS** — Production Client Print Management System (dual side-by-side cards for **Cebu Pop Print** and **InkPrinta Portal**)
    4. **InkPrinta Apparel** — Custom Apparel Web Platform
    5. **PAWPAW** — Java Island Adventure Desktop Game
    6. **Bus Seat Reservation System (Studio + ServiceNow)** — Group ServiceNow Service Portal project with interactive seat map & automated notifications
    7. **EZTasks** — Full-Stack Team Task Management App
  - **Live GitHub Repositories Modal (GitHub API)**: Dynamically fetches the latest public repositories from `https://api.github.com/users/lemoninnit/repos` with descriptions, primary language, star counts, and direct links.
- **Skills & Certifications (`SKILLS`)**:
  - Categorized tech stack with left-aligned logos (`WEB & LANGS`, `BACKEND & DB`, `CLOUD & TOOLS`) and a **fixed 6-bar rolling carousel** when categories contain 6+ items (wheel, keyboard, swipe, and button controls).
  - **Certifications (`04 CERTIFICATES`)** tab with keyboard (`↑`/`↓`/`Enter`) and click support opening full certificate modal previews (including an animated video placeholder for certificates without an image file).
- **About (`ABOUT`)**: Personal statement, freelance experience, and an auto-cycling **5-photo profile portrait** (rotates every 3 seconds or on click with a diagonal Persona 3 Reload slash transition).
- **Contact (`CONTACT`)**:
  - Slanted phone mail UI with direct links to **Gmail**, **GitHub**, **LinkedIn**, **Mobile**, and **Facebook**.
  - Interactive **Contact Form** (`Name`, `Email`, `Message`) with client-side validation and a styled confirmation alert on submit.
- **Saved Theme Toggle (`DARK HOUR` / `DAYLIGHT`)**: Persists user theme preference in `localStorage`.
- **Fully Responsive**: Adapts cleanly across desktop, laptops, tablets, and mobile viewports (`375px` to `1920px+`).

---

## Technologies Used

- **Core**: HTML5, CSS3 (Flexbox, CSS Grid, Custom Properties, Keyframe Animations, Clip-Path), Vanilla JavaScript (ES6+)
- **Browser APIs**: Web Animations API (WAAPI), Web Audio API, `localStorage`, Fetch API (GitHub REST API v3)
- **Typography**: Rodin Pro, NewRodin Pro, Skip Std, Google Fonts (Poppins)

---

## Project Structure

```text
.
├── index.html                   # Main HTML markup (Menu, Project, Skills, About, Contact, Modals)
├── css/
│   └── style.css                # Styling, animations, Dark/Daylight themes & responsive breakpoints
├── js/
│   └── main.js                  # Navigation engine, modals, audio, carousel, GitHub API & form logic
├── assets/
│   ├── *.mp4                    # Background loop & intro videos
│   ├── profile*.jpg             # 5 cycling profile photos
│   ├── Projects/                # Project showcase screenshots (34 images)
│   ├── certificates/            # Certification images
│   └── techstacks-logos/        # 14 tech stack logos
├── fonts/                       # Custom display typefaces
├── sfx/                         # UI navigation & menu sound effects
└── README.md
```

---

## Local Setup Instructions

Because the site uses pure HTML, CSS, and JavaScript (no build step required), you can run it locally with any static web server:

1. **Clone the repository**
   ```bash
   git clone https://github.com/lemoninnit/<your-repo-name>.git
   cd <your-repo-name>
   ```
2. **Start a local static server** *(recommended over opening `index.html` via `file://` so Web Audio SFX and media load reliably)*:
   - **Using VS Code Live Server**: Right-click `index.html` → **Open with Live Server**.
   - **Using Node.js**:
     ```bash
     npx serve .
     ```
   - **Using Python**:
     ```bash
     python -m http.server 5500
     ```
3. Open `http://localhost:5500` (or the URL printed in your terminal) in your browser.

---

## Contact

- **Name**: Lenon Lee O. Natividad
- **Role**: Freelance Full-Stack Web Developer | BSIT 4th Year Student (CIT–U)
- **Email**: lenonleenatividad4@gmail.com
- **GitHub**: https://github.com/lemoninnit
- **LinkedIn**: https://www.linkedin.com/in/lenon-lee-natividad-128415416/
- **Facebook**: https://www.facebook.com/lemoninnit18/
