/**
 * ==========================================================================
 * Persona 3 Reload - Portfolio Interaction & Animation Engine
 * Authentic Atlus Aesthetic (60fps, Zero-Latency Audio, Zero Bugs)
 * ==========================================================================
 */

// --------------------------------------------------------------------------
// 1. Data Structures & Configuration
// --------------------------------------------------------------------------
const colors = ["fill-button-1", "fill-button-2", "fill-button-3"];

const options = [
  {
    name: "PROJECT",
    description: "View Featured Works & Projects",
    rotation: -20,
    zIndex: 1,
    offsetX: -40,
    offsetY: 25,
    fontSize: "5.15rem",
    bannerScaleX: 1.07,
    bannerScaleY: 3.35,
    tag: "PORTFOLIO WORKS",
    summary: "Building full-stack web & mobile applications from Cebu City, Philippines",
    cards: [
      {
        title: "ServiLine — Full-Stack & Android Mobile",
        desc: "Digital service portal for Barangay Labangon residents and admins (reports, certificates, GCash, announcements). Stack: React, Vite, Spring Boot, Supabase, Android, Kotlin, Render."
      },
      {
        title: "InkPrinta PIMS — Production Client System",
        desc: "Real-time print management system for InkPrinta (order.inkprinta.com) & Cebu Pop Print (cpp.inkprinta.com). Active production client business system — view only, please do not submit test orders or spam. Stack: React 18, TypeScript, Firebase Firestore & Storage, Vite, Firebase Hosting."
      },
      {
        title: "InkPrinta — Custom Apparel Platform",
        desc: "Custom apparel web platform showcasing personalized T-shirt and print offerings for InkPrinta. Stack: React, Vite, CSS3, Responsive UI, Render."
      },
      {
        title: "CipherQuest — Full-Stack E-Learning",
        desc: "Gamified e-learning platform teaching Caesar, Vigenère, and Playfair ciphers with server-verified progression. Stack: React, Vite, Spring Boot, Supabase, Cloudflare Workers, Render."
      },
      {
        title: "PAWPAW — Java Desktop Game",
        desc: "Java adventure desktop game where a cat explores an island, collects items, solves puzzles, and avoids monsters (Not Web-Deployed)."
      },
      {
        title: "Bus Seat Reservation System (Studio + ServiceNow)",
        desc: "Group project on ServiceNow with a custom Service Portal, interactive seat map, patron/guest bookings, operator approval panel, admin management, and automatic email notifications."
      },
      {
        title: "EZTasks — Team Task Management",
        desc: "Full-stack team task management web app with dark glassmorphism UI, Spring Boot, and Supabase backend deployed on Render."
      }
    ]
  },
  {
    name: "SKILLS",
    description: "View Technical Abilities & Stack",
    rotation: -12,
    zIndex: 2,
    offsetX: -65,
    offsetY: 30,
    fontSize: "4.55rem",
    bannerScaleX: 0.96,
    bannerScaleY: 3.05,
    tag: "ABILITIES & PROFICIENCY",
    summary: "Full-stack web development, backend APIs, databases, cloud deployment & tools",
    cards: [
      {
        title: "Programming & Web Development",
        desc: "Java, JavaScript, Python, C, Kotlin, SQL, ReactJS, HTML5, CSS3, JSX / TSX, REST API Integration."
      },
      {
        title: "Database & Backend",
        desc: "Spring Boot, Supabase, Neon, Firebase (Firestore, Storage, Hosting), MySQL."
      },
      {
        title: "Cloud & Deployment",
        desc: "AWS Lightsail, Vercel, Render, Cloudflare Workers."
      },
      {
        title: "Certifications",
        desc: "Cybersecurity Fundamentals (Oct 2026), Artificial Intelligence Fundamentals (Aug 2026), Python Coder (Jan 2025), Introduction to Programming Using HTML (Jan 2025), Graphic Design Essentials — Canva Design School (Sep 2024)."
      }
    ]
  },
  {
    name: "ABOUT",
    description: "Developer Profile & Background",
    rotation: -4,
    zIndex: 3,
    offsetX: -80,
    offsetY: 35,
    fontSize: "4.85rem",
    bannerScaleX: 1.02,
    bannerScaleY: 3.25,
    tag: "PROFILE & JOURNEY",
    summary: "Freelance Full-Stack Web Developer | BSIT 4th Year Student at CIT-U",
    cards: [
      {
        title: "Developer Identity",
        desc: "Lenon Lee O. Natividad — Fourth-year BSIT student at Cebu Institute of Technology – University, building full-stack web & mobile applications from Cebu City, Philippines."
      },
      {
        title: "Freelance Experience (May 2026 – Present)",
        desc: "Client-based frontend and full-stack web developer using ReactJS, JavaScript, HTML, CSS, Java, Spring Boot, REST APIs, Supabase, Neon, Firebase, MySQL, AWS Lightsail, Render, Vercel, and Cloudflare Workers."
      },
      {
        title: "Internship Status",
        desc: "Open for IT & Operations (IT & Programming) Internship to apply academic foundations, collaborate with an experienced team, and gain practical software experience."
      }
    ]
  },
  {
    name: "CONTACT",
    description: "Initiate Communication",
    rotation: 5,
    zIndex: 4,
    offsetX: -85,
    offsetY: 40,
    fontSize: "4.65rem",
    bannerScaleX: 1.04,
    bannerScaleY: 3.2,
    tag: "COMMUNICATION CHANNELS",
    summary: "Open for IT & Operations (IT & Programming) Internship and freelance inquiries",
    cards: [
      {
        title: "Direct Email",
        desc: "lenonleenatividad4@gmail.com — Priority channel for internship and project inquiries."
      },
      {
        title: "GitHub Repository",
        desc: "github.com/lemoninnit — Explore repositories, full-stack systems, and source code."
      },
      {
        title: "LinkedIn, Facebook & Mobile",
        desc: "linkedin.com/in/lenon-lee-natividad-128415416 · facebook.com/lemoninnit18 · +63 993 288 6723."
      }
    ]
  }
];

const slinkData = [
  {
    numeral: "I",
    title: "SERVILINE",
    subtitle: "Barangay Digital Portal · React, Spring Boot, Supabase, Kotlin",
    url: "https://serviline-web.onrender.com/",
    github: "https://github.com/lemoninnit",
    description: "Digital service portal for the residents and administrators of Barangay Labangon on web and Android. Residents can file reports, request official certificates, pay via GCash, and view announcements.",
    techStack: ["React", "Vite", "Spring Boot", "Supabase", "Android", "Kotlin", "Render"],
    platforms: [
      {
        id: "web",
        label: "WEB",
        slides: [
          { src: "assets/Projects/ServiLine_Landing.png", caption: "Web — Landing Page" },
          { src: "assets/Projects/ServiLine_Dashboard.png", caption: "Web — Dashboard" },
          { src: "assets/Projects/ServiLine_Announcement.png", caption: "Web — Community Announcements" },
          { src: "assets/Projects/ServiLine_Request.png", caption: "Web — Certificate Requests" },
          { src: "assets/Projects/ServiLine_Report.png", caption: "Web — Incident Reporting" }
        ]
      },
      {
        id: "mobile",
        label: "MOBILE",
        slides: [
          { src: "assets/Projects/ServiLine_Profile_Mobile.jpg", caption: "Mobile — Resident Profile" },
          { src: "assets/Projects/ServiLine_News_Mobile.jpg", caption: "Mobile — Barangay News & Announcements" },
          { src: "assets/Projects/ServiLine_Report_Mobile.jpg", caption: "Mobile — File Report" },
          { src: "assets/Projects/ServiLine_Request_Mobile.jpg", caption: "Mobile — Request Certificate" }
        ]
      }
    ]
  },
  {
    numeral: "II",
    title: "CIPHERQUEST",
    subtitle: "Gamified Cipher E-Learning · React, Spring Boot, Cloudflare Workers",
    url: "https://citu.cipherquest.workers.dev/",
    github: "https://github.com/lemoninnit",
    description: "Gamified web-based e-learning platform teaching Caesar, Vigenère, and Playfair ciphers through interactive mini-games and server-verified player progression.",
    techStack: ["React", "Vite", "Spring Boot", "Supabase", "Cloudflare Workers", "Render"],
    slides: [
      { src: "assets/Projects/CipherQuest.png", caption: "CipherQuest — Home & Overview" },
      { src: "assets/Projects/CipherQuest_Badges.png", caption: "Achievement Badges" },
      { src: "assets/Projects/CipherQuest_Leaderboard.png", caption: "Global Leaderboard" },
      { src: "assets/Projects/CipherQuest_Fishing.png", caption: "Mini-Game — Cipher Fishing" },
      { src: "assets/Projects/CipherQuest_Pacman.png", caption: "Mini-Game — Cipher Pacman" },
      { src: "assets/Projects/CipherQuest_Sprint.png", caption: "Mini-Game — Cipher Sprint" }
    ]
  },
  {
    numeral: "III",
    title: "INKPRINTA PIMS",
    subtitle: "Production Client System — View Only, No Test Orders",
    url: "https://order.inkprinta.com/",
    secondaryUrl: "https://cpp.inkprinta.com/",
    note: "Active production client business system — view only, please do not submit test orders or spam.",
    description: "Real-time print management system powering two production brands (Cebu Pop Print and InkPrinta) with self-service order portals, a live admin ticket board, and analytics dashboard.",
    techStack: ["React 18", "TypeScript", "Firebase Firestore", "Firebase Storage", "Vite", "Firebase Hosting"],
    dualCards: [
      {
        tag: "CPP",
        title: "Cebu Pop Print",
        image: "assets/Projects/Inkprinta(cpp).png",
        caption: "Cebu Pop Print — Personalized Jigsaw Puzzle Printing Portal",
        description: "Self-service customer order portal for Cebu Pop Print personalized jigsaw puzzles, connected in real time to the shared PIMS ticket board and admin analytics.",
        url: "https://cpp.inkprinta.com/",
        urlLabel: "Visit cpp.inkprinta.com",
        note: "Active production client system — view only, please do not submit test orders or spam.",
        techStack: ["React 18", "TypeScript", "Firestore", "Firebase Storage", "Vite"]
      },
      {
        tag: "INKPRINTA",
        title: "InkPrinta Portal",
        image: "assets/Projects/Inkprinta(tshirt).png",
        caption: "InkPrinta — Custom T-Shirt & Direct-to-Film Printing Portal",
        description: "Real-time custom T-shirt and Direct-to-Film (DTF) order portal powered by the unified InkPrinta PIMS order tracking board and Firebase Hosting backend.",
        url: "https://order.inkprinta.com/",
        urlLabel: "Visit order.inkprinta.com",
        note: "Active production client system — view only, please do not submit test orders or spam.",
        techStack: ["React 18", "TypeScript", "Firestore", "Firebase Hosting", "Vite"]
      }
    ]
  },
  {
    numeral: "IV",
    title: "INKPRINTA APPAREL",
    subtitle: "Custom Apparel Platform · React, Vite, CSS3, Render",
    url: "https://inkprinta.onrender.com/",
    github: "https://github.com/lemoninnit",
    description: "Custom apparel web platform showcasing personalized T-shirt and print offerings for the InkPrinta brand, featuring interactive previews and order flows deployed on Render.",
    techStack: ["React", "Vite", "CSS3", "Responsive UI", "Render"],
    slides: [
      { src: "assets/Projects/Inkprinta(apparel).png", caption: "InkPrinta Apparel — Storefront" },
      { src: "assets/Projects/Inkpritna(apparel)_preview.png", caption: "Custom Apparel Live Preview" },
      { src: "assets/Projects/Inkpritna(apparel)_order.png", caption: "Custom Order Configuration" }
    ]
  },
  {
    numeral: "V",
    title: "PAWPAW",
    subtitle: "Java Island Adventure Desktop Game (Not Web-Deployed)",
    url: "#",
    github: "https://github.com/lemoninnit",
    description: "Java desktop adventure game where the player controls a cat exploring an island, collecting items, solving puzzles, and avoiding monsters.",
    techStack: ["Java", "Desktop Game"],
    slides: [
      { src: "assets/Projects/Pawpaw_Java_1.jpg", caption: "PAWPAW — Screenshot 1" },
      { src: "assets/Projects/Pawpaw_Java_2.jpg", caption: "PAWPAW — Screenshot 2" },
      { src: "assets/Projects/Pawpaw_Java_3.jpg", caption: "PAWPAW — Screenshot 3" },
      { src: "assets/Projects/Pawpaw_Java_4.jpg", caption: "PAWPAW — Screenshot 4" },
      { src: "assets/Projects/Pawpaw_Java_5.jpg", caption: "PAWPAW — Screenshot 5" },
      { src: "assets/Projects/Pawpaw_Java_6.jpg", caption: "PAWPAW — Screenshot 6" },
      { src: "assets/Projects/Pawpaw_Java_7.jpg", caption: "PAWPAW — Screenshot 7" },
      { src: "assets/Projects/Pawpaw_Java_8.jpg", caption: "PAWPAW — Screenshot 8" },
      { src: "assets/Projects/Pawpaw_Java_9.jpg", caption: "PAWPAW — Screenshot 9" },
      { src: "assets/Projects/Pawpaw_Java_10.jpg", caption: "PAWPAW — Screenshot 10" }
    ]
  },
  {
    numeral: "VI",
    title: "BUS SEAT RESERVATION",
    modalTitle: "Bus Seat Reservation System (Studio + ServiceNow)",
    subtitle: "ServiceNow Platform · Custom Service Portal & Interactive Seat Map",
    url: "#",
    statusBadge: "ServiceNow Studio · Group Project",
    github: "https://github.com/lemoninnit",
    description: "Bus Seat Reservation System is a group project built on the ServiceNow platform with a custom-themed Service Portal. Passengers, either logged-in patrons or anonymous guests, can browse available buses, choose an origin and destination, pick a seat from an interactive seat map, and manage their bookings. Operators review and approve reservations from an operator panel, and admins manage buses, stops, users, and reports. The system also sends automatic email notifications when reservations or bus details change.",
    techStack: ["ServiceNow", "ServiceNow Studio", "Service Portal", "Interactive Seat Map", "Email Notifications"],
    slides: [
      { src: "assets/Projects/ServiceNow_Bus.png", caption: "Browse Available Buses & Routes" },
      { src: "assets/Projects/ServiceNow-MyReservation.png", caption: "My Reservations & Booking Management" },
      { src: "assets/Projects/ServiceNow-Reserve.png", caption: "Interactive Seat Map & Seat Selection" }
    ]
  },
  {
    numeral: "VII",
    title: "EZTASKS",
    subtitle: "Team Task Management · React, Spring Boot, Supabase, Render",
    url: "https://eztasks-frontend.onrender.com/",
    github: "https://github.com/lemoninnit",
    description: "Full-stack task management web application for teams featuring a dark glassmorphism UI powered by a Spring Boot and Supabase backend deployed on Render.",
    techStack: ["React", "Vite", "Spring Boot", "Supabase", "Render"],
    slides: [
      { src: "assets/Projects/EZTask.png", caption: "EZTasks — Team Task Dashboard" }
    ]
  }
];

const skillTabsList = [
  { id: "frontend", code: "01", label: "WEB & LANGS" },
  { id: "backend", code: "02", label: "BACKEND & DB" },
  { id: "cloud", code: "03", label: "CLOUD & TOOLS" },
  { id: "certificates", code: "04", label: "CERTIFICATES" }
];

const MAX_VISIBLE_STAT_BARS = 6;

const skillGroupsData = [
  {
    id: "frontend",
    title: "LANGUAGES & FRONTEND",
    code: "01",
    skills: [
      { name: "React", level: 92, logo: "assets/techstacks-logos/React.png" },
      { name: "TypeScript", level: 88, logo: "assets/techstacks-logos/Ttypescript.png" },
      { name: "CSS3", level: 92, logo: "assets/techstacks-logos/CSS3.png" },
      { name: "Vite", level: 90, logo: "assets/techstacks-logos/Vite.png" },
      { name: "Java", level: 88, logo: "assets/techstacks-logos/Java.png" },
      { name: "Kotlin", level: 84, logo: "assets/techstacks-logos/Kotlin.png" },
      { name: "Python", level: 82, logo: "assets/techstacks-logos/Python.png" }
    ]
  },
  {
    id: "backend",
    title: "BACKEND & DATABASES",
    code: "02",
    skills: [
      { name: "Spring Boot", level: 86, logo: "assets/techstacks-logos/SpringBoot.png" },
      { name: "Supabase", level: 88, logo: "assets/techstacks-logos/Supabase.png" },
      { name: "PostgreSQL", level: 85, logo: "assets/techstacks-logos/PostgreSQL.png" }
    ]
  },
  {
    id: "cloud",
    title: "CLOUD & DEVELOPER TOOLS",
    code: "03",
    skills: [
      { name: "AWS", level: 80, logo: "assets/techstacks-logos/AWS.png" },
      { name: "Git", level: 92, logo: "assets/techstacks-logos/Git.png" },
      { name: "Figma", level: 86, logo: "assets/techstacks-logos/Figma.png" },
      { name: "ServiceNow", level: 82, logo: "assets/techstacks-logos/ServinceNow.png" }
    ]
  },
  {
    id: "certificates",
    title: "CERTIFICATIONS",
    code: "04",
    skills: [
      {
        name: "Cybersecurity Fundamentals",
        date: "October 2026",
        image: "assets/certificates/Cybersecurity Fundamentals.png"
      },
      {
        name: "Artificial Intelligence Fundamentals",
        date: "August 2026",
        image: "assets/certificates/Artificial Intelligence Fundamentals.png"
      },
      {
        name: "Python Coder",
        date: "January 2025",
        image: "assets/certificates/Phyton Coder.jpg"
      },
      {
        name: "Introduction to Programming Using HTML",
        date: "January 2025",
        image: "assets/certificates/Introduction to Programming Using HTML.png"
      },
      {
        name: "Graphic Design Essentials, Canva Design School",
        date: "September 2024",
        image: null
      }
    ]
  }
];

// --------------------------------------------------------------------------
// 2. Global State & DOM Element Cache
// --------------------------------------------------------------------------
let isLoaded = false;
let isStarted = false;
let selectedIndex = 0;
let isModalOpen = false;
let isProjectModalOpen = false;
let activeProjectModalItem = null;
let activeProjectPlatformIdx = 0;
let activeProjectSlideIdx = 0;
let isProjectPageOpen = false;
let selectedSlinkIndex = 0;
const MAX_VISIBLE_SLINK_CARDS = 5;
let slinkCarouselOffset = 0;
let lastSlinkWheelTime = 0;
let slinkTouchStartY = null;
let isSkillPageOpen = false;
let currentSkillTab = "frontend";
let selectedCertIndex = 0;
let skillCarouselOffset = 0;
let lastSkillWheelTime = 0;
let skillTouchStartY = null;
let isAboutPageOpen = false;
let isContactPageOpen = false;
let selectedContactIndex = 0;
let isWavyTransitionRunning = false;

// DOM Elements: Main Menu & Background
const bgVideoIntro = document.getElementById("background-video-intro") || document.getElementById("background-video");
const bgVideoLoop = document.getElementById("background-video-loop");
const optionsList = document.getElementById("options-list");
const sideNumber = document.getElementById("side-number");
const wavyTransitionPortal = document.getElementById("wavy-transition-portal");

// DOM Elements: Modal
const portfolioModal = document.getElementById("portfolio-modal");
const modalTag = document.getElementById("modal-tag");
const modalTitle = document.getElementById("modal-title");
const modalSummary = document.getElementById("modal-summary");
const modalCardsContainer = document.getElementById("modal-cards-container");
const modalCloseBtn = document.getElementById("modal-close-btn");
const modalFooterCloseBtn = document.getElementById("modal-footer-close-btn") || document.getElementById("modal-footer-close");

// DOM Elements: Project Showcase Modal
const projectShowcaseModal = document.getElementById("project-showcase-modal");

// DOM Elements: Project Screen (S.Link)
const projectPage = document.getElementById("project-page");
const slinkBgVideo = document.getElementById("slink-bg-video");
const slinkCardsContainer = document.getElementById("slink-cards-container");
const slinkGithubBtn = document.getElementById("slink-github-btn");
const slinkConfirmBtn = document.getElementById("slink-confirm-btn");
const slinkBackBtn = document.getElementById("slink-back-btn");

// DOM Elements: Theme Toggle (Persisted in localStorage)
const themeToggleBtn = document.getElementById("theme-toggle-btn");
const themeToggleIcon = document.getElementById("theme-toggle-icon");
const themeToggleLabel = document.getElementById("theme-toggle-label");
const THEME_STORAGE_KEY = "p3r-portfolio-theme";
let cachedGitHubRepos = null;

// DOM Elements: Skill Screen
const skillPage = document.getElementById("skill-page");
const skillBgVideo = document.getElementById("skill-bg-video");
const skillHeaderDiv = document.getElementById("skill-header-div");
const skillTabsNav = document.getElementById("skill-tabs-nav");
const p3rSkillsContainer = document.getElementById("p3r-skills-container");
const skillBackBtn = document.getElementById("skill-back-btn");
const skillTabPrevBtn = document.getElementById("skill-tab-prev-btn");
const skillTabNextBtn = document.getElementById("skill-tab-next-btn");

// DOM Elements: About Screen
const aboutPage = document.getElementById("about-page");
const aboutBgVideo = document.getElementById("about-bg-video");
const aboutHeaderDiv = document.getElementById("about-header-div");
const aboutBackBtn = document.getElementById("about-back-btn");
const aboutPhotoBox = document.getElementById("about-photo-box");
const aboutPhotoBase = document.getElementById("about-photo-base");
const aboutPhotoNext = document.getElementById("about-photo-next");

// About Profile Photo Rotator (5 images, 3s interval + click-to-switch P3R diagonal slash)
const aboutProfilePhotos = [
  "assets/profile.jpg",
  "assets/profile2.jpg",
  "assets/profile3.jpg",
  "assets/profile4.jpg",
  "assets/profile5.jpg"
];
let currentAboutPhotoIdx = 0;
let aboutPhotoInterval = null;
let aboutPhotoAnimTimer = null;
let isAboutPhotoTransitioning = false;

aboutProfilePhotos.forEach((src) => {
  const preloadImg = new Image();
  preloadImg.src = src;
});

// DOM Elements: Contact Screen
const contactPage = document.getElementById("contact-page");
const contactBgVideo = document.getElementById("contact-bg-video");
const contactBackBtn = document.getElementById("contact-back-btn");
const contactMailRows = document.querySelectorAll(".p3r-mail-row");
const contactForm = document.getElementById("p3r-contact-form");
const contactNameInput = document.getElementById("contact-name");
const contactEmailInput = document.getElementById("contact-email");
const contactMessageInput = document.getElementById("contact-message");
const contactFormAlert = document.getElementById("p3r-form-alert");
let contactAlertTimer = null;

// DOM Elements: Loading Screen
const loadingScreen = document.getElementById("loading-screen");
const loadingBar = document.getElementById("loading-bar");
const loadingPercent = document.getElementById("loading-percent");

// --------------------------------------------------------------------------
// 3. Low-Latency Audio Engine (Web Audio API + Audio Pools + HTML5 Fallbacks)
// --------------------------------------------------------------------------
let audioCtx = null;
let sfxAudioBuffer = null;
let closeMenuAudioBuffer = null;
let menuUtamaAudioBuffer = null;

const SFX_POOL_SIZE = 4;
const sfxAudioPool = [];
const closeMenuAudioPool = [];
const menuUtamaAudioPool = [];
let sfxPoolIndex = 0;
let closeMenuPoolIndex = 0;
let menuUtamaPoolIndex = 0;

let hasMenuUtamaSFXPlayed = false;
let experienceEntryTime = 0;

function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass({ latencyHint: "interactive" });
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => { });
  }
  return audioCtx;
}

// Pre-create light fallback HTMLAudioElement pools
for (let i = 0; i < 2; i++) {
  const a = new Audio("sfx/navigation.wav");
  a.preload = "auto";
  a.volume = 0.6;
  sfxAudioPool.push(a);

  const b = new Audio("sfx/close-menu.mp3");
  b.preload = "auto";
  b.volume = 0.75;
  closeMenuAudioPool.push(b);

  const c = new Audio("sfx/menu-utama.mp3");
  c.preload = "auto";
  c.volume = 0.8;
  menuUtamaAudioPool.push(c);
}

// Background buffer decoding for instantaneous hardware playback
async function loadAudioBuffers() {
  try {
    const [navRes, closeRes, menuRes] = await Promise.all([
      fetch("sfx/navigation.wav"),
      fetch("sfx/close-menu.mp3"),
      fetch("sfx/menu-utama.mp3")
    ]);
    const ctx = getAudioContext();
    if (ctx) {
      if (navRes.ok && !sfxAudioBuffer) {
        const buf = await navRes.arrayBuffer();
        sfxAudioBuffer = await ctx.decodeAudioData(buf);
      }
      if (closeRes.ok && !closeMenuAudioBuffer) {
        const buf = await closeRes.arrayBuffer();
        closeMenuAudioBuffer = await ctx.decodeAudioData(buf);
      }
      if (menuRes.ok && !menuUtamaAudioBuffer) {
        const buf = await menuRes.arrayBuffer();
        menuUtamaAudioBuffer = await ctx.decodeAudioData(buf);
      }
    }
  } catch (_) { }
}
loadAudioBuffers();

// Clean unified audio playback dispatcher
function playAudioChannel({
  buffer,
  staticElId,
  pool,
  getPoolIdx,
  setPoolIdx,
  volume = 0.6,
  onPlaySuccess
}) {
  const ctx = getAudioContext();
  if (ctx && ctx.state === "running" && buffer) {
    try {
      const source = ctx.createBufferSource();
      const gainNode = ctx.createGain();
      gainNode.gain.value = volume;
      source.buffer = buffer;
      source.connect(gainNode);
      gainNode.connect(ctx.destination);
      source.start(0);
      if (onPlaySuccess) onPlaySuccess();
      return true;
    } catch (_) { }
  }

  const staticEl = document.getElementById(staticElId);
  if (staticEl) {
    try {
      staticEl.currentTime = 0;
      staticEl.volume = volume;
      const p = staticEl.play();
      if (p !== undefined) {
        p.then(() => { if (onPlaySuccess) onPlaySuccess(); }).catch(() => { });
      }
      return true;
    } catch (_) { }
  }

  if (pool && pool.length > 0) {
    try {
      const idx = getPoolIdx();
      const sound = pool[idx];
      sound.currentTime = 0;
      sound.volume = volume;
      const sp = sound.play();
      if (sp !== undefined) {
        sp.then(() => { if (onPlaySuccess) onPlaySuccess(); }).catch(() => { });
      }
      setPoolIdx((idx + 1) % pool.length);
      return true;
    } catch (_) { }
  }
  return false;
}

function playSFX() {
  if (!isStarted) return;
  playAudioChannel({
    buffer: sfxAudioBuffer,
    staticElId: "sfx-navigation-el",
    pool: sfxAudioPool,
    getPoolIdx: () => sfxPoolIndex,
    setPoolIdx: (v) => { sfxPoolIndex = v; },
    volume: 0.6
  });
}

function playCloseMenuSFX() {
  playAudioChannel({
    buffer: closeMenuAudioBuffer,
    staticElId: "sfx-close-menu-el",
    pool: closeMenuAudioPool,
    getPoolIdx: () => closeMenuPoolIndex,
    setPoolIdx: (v) => { closeMenuPoolIndex = v; },
    volume: 0.75
  });
}

async function playMenuUtamaSFX() {
  if (hasMenuUtamaSFXPlayed) return true;
  const ctx = getAudioContext();
  if (ctx && ctx.state !== "running") {
    try { await ctx.resume(); } catch (_) { }
  }
  playAudioChannel({
    buffer: menuUtamaAudioBuffer,
    staticElId: "sfx-menu-utama-el",
    pool: menuUtamaAudioPool,
    getPoolIdx: () => menuUtamaPoolIndex,
    setPoolIdx: (v) => { menuUtamaPoolIndex = v; },
    volume: 0.95,
    onPlaySuccess: () => { hasMenuUtamaSFXPlayed = true; }
  });
  return true;
}

// Early Audio Unlocker on First User Gesture
async function unlockAudioEngine() {
  const ctx = getAudioContext();
  if (ctx) {
    if (ctx.state !== "running") {
      try { await ctx.resume(); } catch (_) { }
    }
    try {
      const buffer = ctx.createBuffer(1, 1, 22050);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.start(0);
    } catch (_) { }
  }

  if (isStarted && !hasMenuUtamaSFXPlayed) {
    if (Date.now() - experienceEntryTime < 2500) {
      playMenuUtamaSFX();
    } else {
      hasMenuUtamaSFXPlayed = true;
    }
  }
}

["pointerdown", "mousedown", "touchstart", "touchend", "click", "keydown", "focus"].forEach((evt) => {
  window.addEventListener(evt, unlockAudioEngine, { capture: true, passive: true });
});

// --------------------------------------------------------------------------
// 4. Main Menu SVG Dynamic Mask Inversion Engine
// --------------------------------------------------------------------------
const selectorPath = "M 24.853754, 93.31573 135.14625, 49.684266 114.14751, 97.331142 Z";
const selectorBackgroundPath = "M 12.7428765,95.50088 144.25712,47.499123 116.75625,95.465764 Z";

let cachedOptionItems = [];

function renderOptions() {
  optionsList.innerHTML = "";
  cachedOptionItems = [];

  options.forEach((opt, index) => {
    const colorClass = colors[(index + 2) % colors.length];
    const cleanName = opt.name.replace(/ /g, "");
    const bannerScaleFactorX = opt.bannerScaleX || 1.0;
    const bannerScaleY = opt.bannerScaleY || 3.2;
    const scaleX = (cleanName.length * 0.52 + 1.6) * bannerScaleFactorX;
    const selectorTransform = `translate(-60, -9) rotate(8, 0, 100) scale(${scaleX}, ${bannerScaleY})`;
    const maskId = `selector-mask-${index}`;

    const item = document.createElement("div");
    item.className = `option-item ${index === 0 ? "selected" : ""}`;
    item.id = `option-item-${index}`;
    item.style.zIndex = index === 0 ? 15 : opt.zIndex;

    item.innerHTML = `
      <button 
        class="option-hitbox" 
        data-index="${index}" 
        aria-label="${opt.name}">
      </button>

      <svg
        width="950"
        height="200"
        xmlns="http://www.w3.org/2000/svg"
        class="option-svg"
        style="transform: translate(${opt.offsetX}px, ${opt.offsetY}px) rotate(${opt.rotation}deg);"
      >
        <defs>
          <mask
            id="${maskId}"
            maskUnits="userSpaceOnUse"
            maskContentUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="950"
            height="200"
          >
            <rect width="100%" height="100%" fill="black" />
            <g transform="${selectorTransform}" transform-origin="left center">
              <path fill="white" d="${selectorPath}" />
              <path class="pulse-anim" transform-origin="52 100" fill="white" d="${selectorBackgroundPath}" />
            </g>
          </mask>
        </defs>

        <!-- Selector banner when selected -->
        <g class="selector-group" transform="${selectorTransform}" transform-origin="left center">
          <path class="fill-pink pulse-anim" transform-origin="52 100" d="${selectorBackgroundPath}" />
          <path class="fill-fg" d="${selectorPath}" />
        </g>

        <!-- Base Text -->
        <text
          x="150"
          y="122"
          class="option-text base-text ${colorClass}"
          style="font-size: ${opt.fontSize || '4.8rem'};"
        >
          ${opt.name}
        </text>

        <!-- Masked Red Text (Over the white selector) -->
        <g class="masked-red-group" mask="url(#${maskId})">
          <text
            x="150"
            y="122"
            class="option-text fill-red"
            style="font-size: ${opt.fontSize || '4.8rem'};"
          >
            ${opt.name}
          </text>
        </g>
      </svg>
    `;

    // Interactive event triggers
    const hitbox = item.querySelector(".option-hitbox");
    hitbox.addEventListener("mouseenter", () => {
      if (selectedIndex !== index) {
        setIndex(index);
      }
    });

    hitbox.addEventListener("click", (e) => {
      setIndex(index);
      handleOptionConfirm(index, e);
    });

    optionsList.appendChild(item);
    cachedOptionItems.push(item);
  });
}

function setIndex(index) {
  if (index === selectedIndex && cachedOptionItems.length > 0) return;
  selectedIndex = index;

  playSFX();

  if (sideNumber) {
    sideNumber.textContent = (selectedIndex + 1).toString().padStart(2, "0");
  }

  // Speculatively preload the selected subpage's video just in time
  if (index === 0 && slinkBgVideo && slinkBgVideo.preload !== "auto") slinkBgVideo.preload = "auto";
  else if (index === 1 && skillBgVideo && skillBgVideo.preload !== "auto") skillBgVideo.preload = "auto";
  else if (index === 2 && aboutBgVideo && aboutBgVideo.preload !== "auto") aboutBgVideo.preload = "auto";
  else if (index === 3 && contactBgVideo && contactBgVideo.preload !== "auto") contactBgVideo.preload = "auto";

  for (let idx = 0; idx < cachedOptionItems.length; idx++) {
    const item = cachedOptionItems[idx];
    if (idx === selectedIndex) {
      item.classList.add("selected");
      item.style.zIndex = 15;
    } else {
      item.classList.remove("selected");
      item.style.zIndex = options[idx].zIndex;
    }
  }
}

// --------------------------------------------------------------------------
// 5. Wavy Ripple Geometric Math & Screen Transition Engine
// --------------------------------------------------------------------------
function generateWavyPolygon(
  cx,
  cy,
  r,
  numPoints = 72,
  waves1 = 7,
  amp1 = 0.085,
  waves2 = 14,
  amp2 = 0.035,
  phase = 0.0,
  scaleX = 1.25,
  scaleY = 1.05
) {
  if (r <= 0.5) {
    const pt = `${cx.toFixed(1)}px ${cy.toFixed(1)}px`;
    return `polygon(${new Array(numPoints).fill(pt).join(", ")})`;
  }
  const points = [];
  const step = (2 * Math.PI) / numPoints;
  for (let i = 0; i < numPoints; i++) {
    const theta = i * step;
    const wave = 1.0 + amp1 * Math.sin(waves1 * theta + phase) + amp2 * Math.cos(waves2 * theta + phase * 1.6);
    const px = cx + r * wave * Math.cos(theta) * scaleX;
    const py = cy + r * wave * Math.sin(theta) * scaleY;
    points.push(`${px.toFixed(1)}px ${py.toFixed(1)}px`);
  }
  return `polygon(${points.join(", ")})`;
}

function calculateTargetRadius(origin) {
  const maxDist = Math.hypot(
    Math.max(origin.x, window.innerWidth - origin.x),
    Math.max(origin.y, window.innerHeight - origin.y)
  );
  return Math.ceil(maxDist * 1.85);
}

// Universal Origin Locators
function getOptionCenter(optionIndex, clickEvent, fallbackXRatio = 0.56, fallbackYRatio = 0.48) {
  if (clickEvent && typeof clickEvent.clientX === "number" && (clickEvent.clientX > 0 || clickEvent.clientY > 0)) {
    return { x: clickEvent.clientX, y: clickEvent.clientY };
  }

  const optionItem = document.getElementById(`option-item-${optionIndex}`) || document.querySelectorAll(".option-item")[optionIndex];
  if (optionItem) {
    const textEls = optionItem.querySelectorAll(".option-text");
    for (let i = 0; i < textEls.length; i++) {
      const tr = textEls[i].getBoundingClientRect();
      if (tr.width > 0 && tr.height > 0) {
        return {
          x: tr.left + tr.width * 0.5,
          y: tr.top + tr.height * 0.5
        };
      }
    }
    const ir = optionItem.getBoundingClientRect();
    if (ir.width > 0 && ir.height > 0) {
      return {
        x: ir.left + ir.width * 0.45,
        y: ir.top + ir.height * 0.5
      };
    }
  }

  return {
    x: window.innerWidth * fallbackXRatio,
    y: window.innerHeight * fallbackYRatio
  };
}

function getExitOrigin(buttonElOrId, fallbackX, fallbackY) {
  const btn = typeof buttonElOrId === "string" ? document.getElementById(buttonElOrId) : buttonElOrId;
  if (btn) {
    const r = btn.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      return {
        x: r.left + r.width * 0.5,
        y: r.top + r.height * 0.5
      };
    }
  }
  return {
    x: fallbackX !== undefined ? fallbackX : window.innerWidth - 120,
    y: fallbackY !== undefined ? fallbackY : window.innerHeight - 55
  };
}

// Named Aliases for Backward Compatibility & Direct Script Control (Updated for menu layout)
const getProjectOptionCenter = (evt) => getOptionCenter(0, evt, 0.62, 0.38);
const getSkillOptionCenter = (evt) => getOptionCenter(1, evt, 0.60, 0.48);
const getAboutOptionCenter = (evt) => getOptionCenter(2, evt, 0.58, 0.57);
const getContactOptionCenter = (evt) => getOptionCenter(3, evt, 0.57, 0.66);

const getProjectExitOrigin = () => getExitOrigin(slinkBackBtn, window.innerWidth - 120, window.innerHeight - 55);
const getSkillExitOrigin = () => getExitOrigin(skillBackBtn, window.innerWidth - 120, window.innerHeight - 55);
const getAboutExitOrigin = () => getExitOrigin(aboutBackBtn, window.innerWidth - 120, window.innerHeight - 55);
const getContactExitOrigin = () => getExitOrigin(contactBackBtn, 80, window.innerHeight - 60);

// Unified WAAPI Ripple Reveal & Close Transitions
function executeWavyReveal({
  pageEl,
  origin,
  bodyClass,
  videoEl,
  onStart,
  onComplete,
  duration = 520,
  easing = "cubic-bezier(0.2, 1, 0.35, 1)"
}) {
  if (!pageEl) {
    if (bodyClass) document.body.classList.add(bodyClass);
    if (onComplete) onComplete();
    return;
  }

  isWavyTransitionRunning = true;
  if (onStart) onStart();

  const targetRadius = calculateTargetRadius(origin);

  pageEl.classList.remove("active");
  pageEl.classList.add("circle-transitioning");
  pageEl.setAttribute("aria-hidden", "false");

  // Pause main menu background video while subpage is displayed to eliminate dual-video GPU decode load
  if (bgVideoLoop && !bgVideoLoop.paused) {
    bgVideoLoop.pause();
  }

  if (videoEl) {
    videoEl.currentTime = 0;
    videoEl.muted = true;
    videoEl.play().catch(() => { });
  }

  const anim = pageEl.animate([
    {
      clipPath: generateWavyPolygon(origin.x, origin.y, 0, 72, 7, 0.085, 14, 0.035, 0.0, 1.25, 1.05)
    },
    {
      clipPath: generateWavyPolygon(origin.x + 22, origin.y - 12, targetRadius * 0.45, 72, 7, 0.09, 14, 0.035, 1.2, 1.25, 1.05),
      offset: 0.38
    },
    {
      clipPath: generateWavyPolygon(origin.x + 10, origin.y - 5, targetRadius * 0.85, 72, 7, 0.075, 14, 0.025, 2.2, 1.20, 1.05),
      offset: 0.70
    },
    {
      clipPath: generateWavyPolygon(origin.x, origin.y, targetRadius, 72, 7, 0.05, 14, 0.015, 3.4, 1.15, 1.02)
    }
  ], {
    duration,
    easing,
    fill: "forwards"
  });

  anim.onfinish = () => {
    pageEl.classList.remove("circle-transitioning");
    pageEl.classList.add("active");
    pageEl.style.clipPath = "";
    if (bodyClass) document.body.classList.add(bodyClass);
    try { anim.cancel(); } catch (_) { }
    isWavyTransitionRunning = false;
    if (onComplete) onComplete();
  };
}

function executeWavyClose({
  pageEl,
  exitOrigin,
  bodyClass,
  videoEl,
  onComplete,
  duration = 480,
  easing = "cubic-bezier(0.16, 1, 0.3, 1)"
}) {
  playCloseMenuSFX();

  if (!pageEl) {
    if (bodyClass) document.body.classList.remove(bodyClass);
    isWavyTransitionRunning = false;
    return;
  }

  isWavyTransitionRunning = true;
  const targetRadius = calculateTargetRadius(exitOrigin);

  if (bodyClass) document.body.classList.remove(bodyClass);

  pageEl.classList.remove("active");
  pageEl.classList.add("circle-transitioning");

  const anim = pageEl.animate([
    {
      clipPath: generateWavyPolygon(exitOrigin.x, exitOrigin.y, targetRadius, 72, 9, 0.07, 18, 0.025, 0.0, 1.15, 1.25)
    },
    {
      clipPath: generateWavyPolygon(exitOrigin.x - 20, exitOrigin.y - 12, targetRadius * 0.80, 72, 9, 0.08, 18, 0.03, 1.0, 1.15, 1.25),
      offset: 0.32
    },
    {
      clipPath: generateWavyPolygon(exitOrigin.x - 28, exitOrigin.y - 18, targetRadius * 0.42, 72, 9, 0.085, 18, 0.03, 2.0, 1.15, 1.25),
      offset: 0.65
    },
    {
      clipPath: generateWavyPolygon(exitOrigin.x, exitOrigin.y, 0, 72, 9, 0.08, 18, 0.025, 3.0, 1.15, 1.25)
    }
  ], {
    duration,
    easing,
    fill: "forwards"
  });

  anim.onfinish = () => {
    pageEl.classList.remove("circle-transitioning", "active");
    pageEl.style.clipPath = "";
    pageEl.setAttribute("aria-hidden", "true");
    if (videoEl) videoEl.pause();
    // Resume main menu loop video seamlessly
    if (bgVideoLoop && bgVideoLoop.paused) {
      bgVideoLoop.play().catch(() => { });
    }
    try { anim.cancel(); } catch (_) { }
    isWavyTransitionRunning = false;
    if (onComplete) onComplete();
  };
}

// --------------------------------------------------------------------------
// 6. Subpage: PROJECT (S.Link Cards Stack)
// --------------------------------------------------------------------------
function triggerProjectTitleAnimation() {
  const projectDiv = document.getElementById("slink-project-div");
  if (projectDiv) {
    projectDiv.classList.remove("animating");
    void projectDiv.offsetWidth;
    projectDiv.classList.add("animating");
  }
}

function isSlinkIndexVisible(index) {
  const total = slinkData.length;
  if (total <= MAX_VISIBLE_SLINK_CARDS) return true;
  for (let i = 0; i < MAX_VISIBLE_SLINK_CARDS; i++) {
    if ((slinkCarouselOffset + i) % total === index) return true;
  }
  return false;
}

function renderSlinkCards(rollDirection = null) {
  if (!slinkCardsContainer) return;
  slinkCardsContainer.innerHTML = "";

  const total = slinkData.length;
  const useCarousel = total > MAX_VISIBLE_SLINK_CARDS;
  const visibleCount = useCarousel ? MAX_VISIBLE_SLINK_CARDS : total;
  const rollClass = rollDirection === "down" ? " slink-roll-down" : rollDirection === "up" ? " slink-roll-up" : "";

  for (let slotIdx = 0; slotIdx < visibleCount; slotIdx++) {
    const origIdx = useCarousel ? (slinkCarouselOffset + slotIdx) % total : slotIdx;
    const item = slinkData[origIdx];
    const card = document.createElement("button");
    const isActive = origIdx === selectedSlinkIndex;
    card.className = `slink-card${isActive ? " active" : ""}${rollClass}`;
    card.id = `slink-card-${origIdx}`;
    card.setAttribute("data-orig-idx", origIdx);
    card.setAttribute("role", "tab");
    card.setAttribute("aria-selected", isActive ? "true" : "false");
    card.style.setProperty("--card-idx", slotIdx);
    if (rollDirection) {
      card.style.animationDelay = "0ms";
    }

    card.innerHTML = `
      <div class="card-unified-row">
        <!-- Solid Sharp Box for Roman Numeral -->
        <div class="card-numeral-box">
          <span class="card-numeral-text">${item.numeral}</span>
        </div>

        <!-- Unified Main Body: Title & Caption Together -->
        <div class="card-main-body">
          <div class="card-title-text">${item.title}</div>
          <div class="card-subtitle-text">${item.subtitle}</div>
          <div class="card-red-accent" aria-hidden="true"></div>
        </div>
      </div>
    `;

    card.addEventListener("mouseenter", () => {
      if (isProjectPageOpen && !isWavyTransitionRunning && selectedSlinkIndex !== origIdx) {
        selectSlinkCard(origIdx);
      }
    });

    card.addEventListener("click", () => {
      if (isProjectPageOpen && !isWavyTransitionRunning) {
        if (selectedSlinkIndex !== origIdx) {
          selectSlinkCard(origIdx);
        }
        confirmSlinkSelection();
      }
    });

    slinkCardsContainer.appendChild(card);
  }

  if (useCarousel) {
    const bar = document.createElement("div");
    bar.className = "slink-carousel-bar";
    bar.setAttribute("aria-label", "Project carousel navigation");
    bar.innerHTML = `
      <button type="button" class="slink-carousel-btn slink-carousel-up" aria-label="Previous project">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>
      </button>
      <div class="slink-carousel-indicator">
        <span>${String(selectedSlinkIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")} · SCROLL ↑↓</span>
      </div>
      <button type="button" class="slink-carousel-btn slink-carousel-down" aria-label="Next project">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
      </button>
    `;
    const upBtn = bar.querySelector(".slink-carousel-up");
    const downBtn = bar.querySelector(".slink-carousel-down");
    if (upBtn) upBtn.addEventListener("click", (e) => { e.stopPropagation(); rollSlinkCarousel(-1); });
    if (downBtn) downBtn.addEventListener("click", (e) => { e.stopPropagation(); rollSlinkCarousel(1); });
    slinkCardsContainer.appendChild(bar);
  }
}

function rollSlinkCarousel(step) {
  const total = slinkData.length;
  if (total <= MAX_VISIBLE_SLINK_CARDS) return;
  slinkCarouselOffset = ((slinkCarouselOffset + step) % total + total) % total;
  if (!isSlinkIndexVisible(selectedSlinkIndex)) {
    selectedSlinkIndex = step > 0
      ? (slinkCarouselOffset + MAX_VISIBLE_SLINK_CARDS - 1) % total
      : slinkCarouselOffset;
  }
  playSFX();
  renderSlinkCards(step > 0 ? "down" : "up");
}

function navigateSlinkStep(step) {
  const total = slinkData.length;
  const nextIndex = ((selectedSlinkIndex + step) % total + total) % total;
  selectedSlinkIndex = nextIndex;

  if (total > MAX_VISIBLE_SLINK_CARDS && !isSlinkIndexVisible(nextIndex)) {
    slinkCarouselOffset = ((slinkCarouselOffset + step) % total + total) % total;
    playSFX();
    renderSlinkCards(step > 0 ? "down" : "up");
    return;
  }

  selectSlinkCard(nextIndex);
}

function selectSlinkCard(index, playSound = true) {
  selectedSlinkIndex = index;
  const cards = document.querySelectorAll(".slink-card");
  cards.forEach((c) => {
    const origIdx = parseInt(c.getAttribute("data-orig-idx"), 10);
    if (origIdx === selectedSlinkIndex) {
      c.classList.add("active");
      c.setAttribute("aria-selected", "true");
    } else {
      c.classList.remove("active");
      c.setAttribute("aria-selected", "false");
    }
  });
  const indicatorSpan = slinkCardsContainer ? slinkCardsContainer.querySelector(".slink-carousel-indicator span") : null;
  if (indicatorSpan) {
    indicatorSpan.textContent = `${String(selectedSlinkIndex + 1).padStart(2, "0")} / ${String(slinkData.length).padStart(2, "0")} · SCROLL ↑↓`;
  }
  if (playSound) playSFX();
}

function confirmSlinkSelection() {
  const item = slinkData[selectedSlinkIndex];
  if (item) {
    openProjectModal(item);
  } else {
    playSFX();
  }
}

function getActiveProjectSlides() {
  if (!activeProjectModalItem) return [];
  if (activeProjectModalItem.platforms && activeProjectModalItem.platforms.length > 0) {
    const plat = activeProjectModalItem.platforms[activeProjectPlatformIdx] || activeProjectModalItem.platforms[0];
    return plat.slides || [];
  }
  return activeProjectModalItem.slides || [];
}

function updateProjectSlideView() {
  if (!projectShowcaseModal || !activeProjectModalItem || activeProjectModalItem.dualCards) return;
  const slides = getActiveProjectSlides();
  if (slides.length === 0) return;

  const slide = slides[activeProjectSlideIdx] || slides[0];
  const imgEl = projectShowcaseModal.querySelector(".proj-stage-img");
  const capEl = projectShowcaseModal.querySelector(".proj-slide-caption");
  const counterEl = projectShowcaseModal.querySelector(".proj-slide-counter");
  const dots = projectShowcaseModal.querySelectorAll(".proj-slide-dot");

  if (imgEl) {
    imgEl.src = encodeURI(slide.src);
    imgEl.alt = slide.caption || activeProjectModalItem.title;
  }
  if (capEl) capEl.textContent = slide.caption || "";
  if (counterEl) counterEl.textContent = `${activeProjectSlideIdx + 1} / ${slides.length}`;
  dots.forEach((d, i) => d.classList.toggle("active", i === activeProjectSlideIdx));
}

function prevProjectSlide() {
  const slides = getActiveProjectSlides();
  if (slides.length <= 1) return;
  activeProjectSlideIdx = (activeProjectSlideIdx - 1 + slides.length) % slides.length;
  playSFX();
  updateProjectSlideView();
}

function nextProjectSlide() {
  const slides = getActiveProjectSlides();
  if (slides.length <= 1) return;
  activeProjectSlideIdx = (activeProjectSlideIdx + 1) % slides.length;
  playSFX();
  updateProjectSlideView();
}

function renderProjectModalContent() {
  if (!projectShowcaseModal || !activeProjectModalItem) return;
  const item = activeProjectModalItem;

  if (item.dualCards && item.dualCards.length === 2) {
    const cardsHTML = item.dualCards.map((card) => `
      <div class="proj-modal-card">
        <div class="proj-modal-header">
          <div class="proj-modal-title-wrap">
            <span class="modal-tag">${card.tag}</span>
            <h2 class="proj-modal-title">${card.title}</h2>
          </div>
        </div>

        <div class="proj-modal-body">
          <div class="proj-media-stage single-slide">
            <img src="${encodeURI(card.image)}" alt="${card.caption}" class="proj-stage-img" />
          </div>
          <p class="proj-desc-text">${card.description}</p>
          ${card.note ? `<div class="proj-warning-banner">${card.note}</div>` : ""}
          <div class="proj-tech-row">
            ${(card.techStack || []).map((t) => `<span class="proj-tech-pill">${t}</span>`).join("")}
          </div>
        </div>

        <div class="proj-modal-footer">
          <div class="proj-footer-actions">
            <a href="${card.url}" target="_blank" rel="noopener noreferrer" class="proj-action-btn proj-action-primary">${card.urlLabel} ↗</a>
          </div>
        </div>
      </div>
    `).join("");

    projectShowcaseModal.innerHTML = `<div class="proj-dual-wrap">${cardsHTML}</div>`;
  } else {
    const slides = getActiveProjectSlides();
    const activeSlide = slides[activeProjectSlideIdx] || slides[0];
    const hasMulti = slides.length > 1;

    const platformTabsHTML = item.platforms
      ? `<div class="proj-platform-tabs" role="tablist" aria-label="Platform View">
          ${item.platforms.map((p, idx) => `
            <button class="proj-platform-tab ${idx === activeProjectPlatformIdx ? "active" : ""}" data-plat-idx="${idx}" role="tab" aria-selected="${idx === activeProjectPlatformIdx}">
              <span>${p.label} (${p.slides.length})</span>
            </button>
          `).join("")}
        </div>`
      : "";

    const navHTML = hasMulti
      ? `<button class="proj-nav-btn proj-nav-prev" aria-label="Previous screenshot">
           <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
         </button>
         <button class="proj-nav-btn proj-nav-next" aria-label="Next screenshot">
           <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
         </button>`
      : "";

    const dotsHTML = hasMulti
      ? `<div class="proj-slide-dots">
           ${slides.map((_, i) => `<button class="proj-slide-dot ${i === activeProjectSlideIdx ? "active" : ""}" data-slide-idx="${i}" aria-label="Slide ${i + 1}"></button>`).join("")}
         </div>`
      : "";

    const liveBtnHTML = item.url && item.url !== "#"
      ? `<a href="${item.url}" target="_blank" rel="noopener noreferrer" class="proj-action-btn proj-action-primary">Live Demo ↗</a>`
      : `<span class="proj-action-badge">${item.statusBadge || "Desktop App · Not Web-Deployed"}</span>`;

    const githubBtnHTML = item.github
      ? `<a href="${item.github}" target="_blank" rel="noopener noreferrer" class="proj-action-btn proj-action-secondary">GitHub ↗</a>`
      : "";

    projectShowcaseModal.innerHTML = `
      <div class="proj-modal-card">
        <div class="proj-modal-header">
          <div class="proj-modal-title-wrap">
            <span class="modal-tag">PROJECT ${item.numeral}</span>
            <h2 class="proj-modal-title">${item.modalTitle || item.title}</h2>
          </div>
        </div>

        <div class="proj-modal-body">
          ${platformTabsHTML}
          <div class="proj-media-stage ${hasMulti ? "" : "single-slide"}">
            ${navHTML}
            ${activeSlide ? `<img src="${encodeURI(activeSlide.src)}" alt="${activeSlide.caption || item.title}" class="proj-stage-img" />` : ""}
          </div>
          <div class="proj-slide-meta">
            <span class="proj-slide-caption">${activeSlide ? activeSlide.caption : ""}</span>
            ${dotsHTML}
            <span class="proj-slide-counter">${activeProjectSlideIdx + 1} / ${slides.length}</span>
          </div>
          <p class="proj-desc-text">${item.description}</p>
          <div class="proj-tech-row">
            ${(item.techStack || []).map((t) => `<span class="proj-tech-pill">${t}</span>`).join("")}
          </div>
        </div>

        <div class="proj-modal-footer">
          <div class="proj-footer-actions">
            ${liveBtnHTML}
            ${githubBtnHTML}
          </div>
        </div>
      </div>
    `;

    // Bind platform tabs
    projectShowcaseModal.querySelectorAll(".proj-platform-tab").forEach((tabBtn) => {
      tabBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const nextIdx = parseInt(tabBtn.getAttribute("data-plat-idx"), 10);
        if (!isNaN(nextIdx) && nextIdx !== activeProjectPlatformIdx) {
          activeProjectPlatformIdx = nextIdx;
          activeProjectSlideIdx = 0;
          playSFX();
          renderProjectModalContent();
        }
      });
    });

    // Bind prev/next buttons & dots
    const prevBtn = projectShowcaseModal.querySelector(".proj-nav-prev");
    const nextBtn = projectShowcaseModal.querySelector(".proj-nav-next");
    if (prevBtn) prevBtn.addEventListener("click", (e) => { e.stopPropagation(); prevProjectSlide(); });
    if (nextBtn) nextBtn.addEventListener("click", (e) => { e.stopPropagation(); nextProjectSlide(); });

    projectShowcaseModal.querySelectorAll(".proj-slide-dot").forEach((dot) => {
      dot.addEventListener("click", (e) => {
        e.stopPropagation();
        const idx = parseInt(dot.getAttribute("data-slide-idx"), 10);
        if (!isNaN(idx) && idx !== activeProjectSlideIdx) {
          activeProjectSlideIdx = idx;
          playSFX();
          updateProjectSlideView();
        }
      });
    });
  }

  // Bind close triggers
  projectShowcaseModal.querySelectorAll(".proj-close-trigger").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      closeProjectModal();
    });
  });
}

function openProjectModal(project) {
  if (!projectShowcaseModal || !project) return;
  activeProjectModalItem = project;
  activeProjectPlatformIdx = 0;
  activeProjectSlideIdx = 0;

  renderProjectModalContent();

  isProjectModalOpen = true;
  projectShowcaseModal.setAttribute("aria-hidden", "false");
  void projectShowcaseModal.offsetWidth;
  projectShowcaseModal.classList.add("active");
  playSFX();
}

function closeProjectModal() {
  if (!isProjectModalOpen) return;
  isProjectModalOpen = false;
  playCloseMenuSFX();

  projectShowcaseModal.classList.remove("active");
  projectShowcaseModal.setAttribute("aria-hidden", "true");
}

// Bonus: Saved Dark / Light Theme Toggle
function applyTheme(mode) {
  const isLight = mode === "light";
  document.body.classList.toggle("p3r-light-mode", isLight);
  if (themeToggleBtn) themeToggleBtn.setAttribute("aria-pressed", isLight ? "true" : "false");
  if (themeToggleIcon) themeToggleIcon.textContent = isLight ? "☾" : "☀";
  if (themeToggleLabel) themeToggleLabel.textContent = isLight ? "DAYLIGHT" : "DARK HOUR";
}

function initThemePreference() {
  let saved = "dark";
  try {
    saved = localStorage.getItem(THEME_STORAGE_KEY) || "dark";
  } catch (_) {}
  applyTheme(saved);
}

function toggleThemePreference() {
  const nextMode = document.body.classList.contains("p3r-light-mode") ? "dark" : "light";
  applyTheme(nextMode);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, nextMode);
  } catch (_) {}
  playSFX();
}

// Bonus: Dynamic GitHub API Repositories Modal
function renderGitHubReposModal(state, repos = []) {
  if (!projectShowcaseModal) return;

  let bodyInner = "";
  if (state === "loading") {
    bodyInner = `<div class="gh-status-msg">Fetching live repositories from <strong>api.github.com/users/lemoninnit</strong>...</div>`;
  } else if (state === "error") {
    bodyInner = `<div class="gh-status-msg">Unable to reach GitHub API right now (rate limit or offline). Visit <a href="https://github.com/lemoninnit" target="_blank" rel="noopener noreferrer" style="color: inherit; text-decoration: underline;">github.com/lemoninnit</a> directly.</div>`;
  } else if (repos.length === 0) {
    bodyInner = `<div class="gh-status-msg">No public repositories found yet.</div>`;
  } else {
    bodyInner = `
      <div class="gh-repos-grid">
        ${repos.map((repo) => {
          const safeName = (repo.name || "").replace(/[<>&"']/g, "");
          const safeDesc = (repo.description || "No description provided.").replace(/[<>&"']/g, "");
          const lang = (repo.language || "Code").replace(/[<>&"']/g, "");
          const updated = repo.updated_at ? new Date(repo.updated_at).toLocaleDateString("en-US", { month: "short", year: "numeric" }) : "";
          return `
            <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="gh-repo-card">
              <div>
                <div class="gh-repo-name">${safeName} ↗</div>
                <p class="gh-repo-desc">${safeDesc}</p>
              </div>
              <div class="gh-repo-meta">
                <span>${lang}</span>
                <span>★ ${repo.stargazers_count || 0} · ${updated}</span>
              </div>
            </a>
          `;
        }).join("")}
      </div>
    `;
  }

  projectShowcaseModal.innerHTML = `
    <div class="proj-modal-card">
      <div class="proj-modal-header">
        <div class="proj-modal-title-wrap">
          <span class="modal-tag">GITHUB API</span>
          <h2 class="proj-modal-title">LIVE REPOSITORIES (@lemoninnit)</h2>
        </div>
      </div>

      <div class="proj-modal-body">
        ${bodyInner}
      </div>

      <div class="proj-modal-footer">
        <div class="proj-footer-actions">
          <a href="https://github.com/lemoninnit?tab=repositories" target="_blank" rel="noopener noreferrer" class="proj-action-btn proj-action-primary">View All on GitHub ↗</a>
        </div>
      </div>
    </div>
  `;
}

async function openGitHubReposModal() {
  if (!projectShowcaseModal) return;
  activeProjectModalItem = null;
  isProjectModalOpen = true;

  if (cachedGitHubRepos) {
    renderGitHubReposModal("ready", cachedGitHubRepos);
  } else {
    renderGitHubReposModal("loading");
  }

  projectShowcaseModal.setAttribute("aria-hidden", "false");
  void projectShowcaseModal.offsetWidth;
  projectShowcaseModal.classList.add("active");
  playSFX();

  if (cachedGitHubRepos) return;

  try {
    const res = await fetch("https://api.github.com/users/lemoninnit/repos?sort=updated&per_page=6", {
      headers: { Accept: "application/vnd.github+json" }
    });
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    const data = await res.json();
    cachedGitHubRepos = Array.isArray(data) ? data : [];
    if (isProjectModalOpen && !activeProjectModalItem) {
      renderGitHubReposModal("ready", cachedGitHubRepos);
    }
  } catch (_) {
    if (isProjectModalOpen && !activeProjectModalItem) {
      renderGitHubReposModal("error");
    }
  }
}

function openProjectPage(clickEvent) {
  if (isProjectPageOpen || isWavyTransitionRunning) return;
  isProjectPageOpen = true;
  selectedSlinkIndex = 0;
  slinkCarouselOffset = 0;
  playSFX();

  executeWavyReveal({
    pageEl: projectPage,
    origin: getProjectOptionCenter(clickEvent),
    bodyClass: "project-screen-active",
    videoEl: slinkBgVideo,
    onStart: () => {
      renderSlinkCards();
      selectSlinkCard(0, false);
      triggerProjectTitleAnimation();
    }
  });
}

function closeProjectPage() {
  if (!isProjectPageOpen || isWavyTransitionRunning) return;
  isProjectPageOpen = false;

  executeWavyClose({
    pageEl: projectPage,
    exitOrigin: getProjectExitOrigin(),
    bodyClass: "project-screen-active",
    videoEl: slinkBgVideo
  });
}

const playWavyCircleTransition = (clickEvent, onComplete) => {
  openProjectPage(clickEvent);
  if (onComplete) setTimeout(onComplete, 850);
};

// --------------------------------------------------------------------------
// 7. Subpage: SKILLS (Stats & Abilities Interface)
// --------------------------------------------------------------------------
function triggerSkillTitleAnimation() {
  if (skillHeaderDiv) {
    skillHeaderDiv.classList.remove("animating");
    void skillHeaderDiv.offsetWidth;
    skillHeaderDiv.classList.add("animating");
  }
}

function renderSkillsTabs() {
  if (!skillTabsNav) return;
  skillTabsNav.innerHTML = "";

  skillTabsList.forEach((tab) => {
    const btn = document.createElement("button");
    const isActive = (tab.id === currentSkillTab);
    btn.className = `p3r-skill-tab ${isActive ? "active" : ""}`;
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", isActive ? "true" : "false");
    btn.innerHTML = `
      <span class="p3r-tab-tag">${tab.code}</span>
      <span class="p3r-tab-label">${tab.label}</span>
    `;

    btn.addEventListener("click", () => {
      if (currentSkillTab !== tab.id) {
        setSkillTab(tab.id);
      }
    });

    skillTabsNav.appendChild(btn);
  });
}

function setSkillTab(tabId) {
  currentSkillTab = tabId;
  skillCarouselOffset = 0;
  playSFX();
  renderSkillsTabs();
  renderSkillStats(currentSkillTab);
}

function prevSkillTab() {
  const currIdx = skillTabsList.findIndex(t => t.id === currentSkillTab);
  const prevIdx = (currIdx - 1 + skillTabsList.length) % skillTabsList.length;
  setSkillTab(skillTabsList[prevIdx].id);
}

function nextSkillTab() {
  const currIdx = skillTabsList.findIndex(t => t.id === currentSkillTab);
  const nextIdx = (currIdx + 1) % skillTabsList.length;
  setSkillTab(skillTabsList[nextIdx].id);
}

function getCertificatesList() {
  const certGroup = skillGroupsData.find((g) => g.id === "certificates");
  return certGroup ? certGroup.skills : [];
}

function selectCertRow(index, playSound = true) {
  const certs = getCertificatesList();
  if (certs.length === 0) return;
  selectedCertIndex = ((index % certs.length) + certs.length) % certs.length;
  const rows = p3rSkillsContainer ? p3rSkillsContainer.querySelectorAll(".p3r-cert-row") : [];
  rows.forEach((row, idx) => {
    const isActive = idx === selectedCertIndex;
    row.classList.toggle("active", isActive);
    row.setAttribute("aria-selected", isActive ? "true" : "false");
    if (isActive) {
      row.scrollIntoView({ block: "nearest" });
    }
  });
  if (playSound) playSFX();
}

function openSelectedCertificate() {
  const certs = getCertificatesList();
  const cert = certs[selectedCertIndex];
  if (cert) {
    openCertificateModal(cert);
  }
}

function getActiveSkillGroup() {
  return skillGroupsData.find((g) => g.id === currentSkillTab) || null;
}

function rollSkillCarousel(step) {
  const group = getActiveSkillGroup();
  if (!group || !group.skills || group.skills.length <= MAX_VISIBLE_STAT_BARS) return;
  const total = group.skills.length;
  skillCarouselOffset = ((skillCarouselOffset + step) % total + total) % total;
  playSFX();
  renderSkillStats(currentSkillTab, step > 0 ? "down" : "up");
}

function renderSkillStats(category = "frontend", rollDirection = null) {
  if (!p3rSkillsContainer) return;
  p3rSkillsContainer.innerHTML = "";
  if (category === "certificates" && !rollDirection) {
    selectedCertIndex = 0;
  }

  const groupsToDisplay = skillGroupsData.filter(g => g.id === category);
  const firstGroup = groupsToDisplay[0];
  const isCarousel = Boolean(firstGroup && firstGroup.skills.length > MAX_VISIBLE_STAT_BARS);
  p3rSkillsContainer.classList.toggle("carousel-active", isCarousel);

  groupsToDisplay.forEach((group) => {
    const groupDiv = document.createElement("div");
    groupDiv.className = "p3r-skill-group";
    groupDiv.id = `skill-group-${group.id}`;

    const total = group.skills.length;
    const useCarousel = total > MAX_VISIBLE_STAT_BARS;
    const visibleItems = useCarousel
      ? Array.from({ length: MAX_VISIBLE_STAT_BARS }, (_, i) => {
          const origIdx = (skillCarouselOffset + i) % total;
          return { skill: group.skills[origIdx], origIdx, slotIdx: i };
        })
      : group.skills.map((skill, idx) => ({ skill, origIdx: idx, slotIdx: idx }));

    const rollClass = rollDirection === "down" ? " roll-down" : rollDirection === "up" ? " roll-up" : "";

    let rowsHTML = "";
    visibleItems.forEach(({ skill, origIdx, slotIdx }) => {
      const animStyle = rollDirection ? "" : `animation-delay: ${slotIdx * 0.06}s;`;
      if (skill.date) {
        const isActive = origIdx === selectedCertIndex;
        rowsHTML += `
        <div class="p3r-stat-row p3r-cert-row${isActive ? " active" : ""}${rollClass}" data-cert-idx="${origIdx}" role="button" tabindex="0" aria-selected="${isActive ? "true" : "false"}" aria-label="View certificate: ${skill.name}" style="${animStyle} justify-content: space-between; cursor: pointer;">
          <div class="p3r-stat-name-col" style="width: auto; flex: 1;">
            <span class="p3r-stat-name" title="${skill.name}">${skill.name}</span>
          </div>
          <div style="transform: skewX(14deg); flex-shrink: 0;">
            <span class="p3r-stat-name" style="color: #16cffb; font-size: clamp(0.92rem, 1.0vw, 1.08rem);">${skill.date}</span>
          </div>
        </div>
      `;
      } else {
        const logoHTML = skill.logo
          ? `<div class="p3r-skill-logo-wrap" aria-hidden="true"><img src="${encodeURI(skill.logo)}" alt="${skill.name} logo" class="p3r-skill-logo" /></div>`
          : "";
        rowsHTML += `
        <div class="p3r-stat-row${rollClass}" style="${animStyle}">
          <div class="p3r-stat-name-col">
            ${logoHTML}
            <span class="p3r-stat-name">${skill.name}</span>
          </div>
          <div class="p3r-stat-bar-track">
            <div class="p3r-stat-bar-fill" data-v="${skill.level}" style="width: ${skill.level}%;">
              <div class="p3r-stat-bar-tip" aria-hidden="true"></div>
            </div>
          </div>
          <div class="p3r-stat-lv">
            <span class="p3r-stat-lv-prefix">LV</span>
            <span class="p3r-stat-lv-val">${skill.level}</span>
          </div>
        </div>
      `;
      }
    });

    const carouselControlsHTML = useCarousel
      ? `<div class="p3r-carousel-controls" aria-label="Scroll skills carousel">
           <button type="button" class="p3r-carousel-btn p3r-carousel-up" aria-label="Roll up">
             <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>
           </button>
           <span class="p3r-carousel-counter">${skillCarouselOffset + 1}/${total} · SCROLL</span>
           <button type="button" class="p3r-carousel-btn p3r-carousel-down" aria-label="Roll down">
             <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
           </button>
         </div>`
      : "";

    groupDiv.innerHTML = `
      <div class="p3r-skill-group-header">
        <h3 class="p3r-group-title">${group.title}</h3>
        <div class="p3r-group-line"></div>
        ${carouselControlsHTML}
      </div>
      <div class="p3r-skill-rows-list">
        ${rowsHTML}
      </div>
    `;

    const upBtn = groupDiv.querySelector(".p3r-carousel-up");
    const downBtn = groupDiv.querySelector(".p3r-carousel-down");
    if (upBtn) upBtn.addEventListener("click", (e) => { e.stopPropagation(); rollSkillCarousel(-1); });
    if (downBtn) downBtn.addEventListener("click", (e) => { e.stopPropagation(); rollSkillCarousel(1); });

    groupDiv.querySelectorAll(".p3r-cert-row").forEach((rowEl) => {
      const certIdx = parseInt(rowEl.getAttribute("data-cert-idx"), 10);
      const certItem = group.skills[certIdx];
      if (!certItem) return;
      rowEl.addEventListener("mouseenter", () => {
        if (selectedCertIndex !== certIdx) {
          selectCertRow(certIdx, true);
        }
      });
      rowEl.addEventListener("click", (e) => {
        selectCertRow(certIdx, false);
        openCertificateModal(certItem, e);
      });
      rowEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectCertRow(certIdx, false);
          openCertificateModal(certItem, e);
        }
      });
    });

    p3rSkillsContainer.appendChild(groupDiv);
  });
}

function openSkillPage(clickEvent) {
  if (isSkillPageOpen || isWavyTransitionRunning) return;
  isSkillPageOpen = true;
  playSFX();

  executeWavyReveal({
    pageEl: skillPage,
    origin: getSkillOptionCenter(clickEvent),
    bodyClass: "skill-screen-active",
    videoEl: skillBgVideo,
    onStart: () => {
      renderSkillsTabs();
      renderSkillStats(currentSkillTab);
      triggerSkillTitleAnimation();
    }
  });
}

function closeSkillPage() {
  if (!isSkillPageOpen || isWavyTransitionRunning) return;
  isSkillPageOpen = false;

  executeWavyClose({
    pageEl: skillPage,
    exitOrigin: getSkillExitOrigin(),
    bodyClass: "skill-screen-active",
    videoEl: skillBgVideo
  });
}

// --------------------------------------------------------------------------
// 8. Subpage: ABOUT (Profile & Philosophy Interface)
// --------------------------------------------------------------------------
function transitionAboutPhoto(nextIdx, withSFX = false) {
  if (!aboutPhotoBox || !aboutPhotoBase || !aboutPhotoNext) return;
  const targetIdx = ((nextIdx % aboutProfilePhotos.length) + aboutProfilePhotos.length) % aboutProfilePhotos.length;
  if (targetIdx === currentAboutPhotoIdx && !isAboutPhotoTransitioning) return;

  if (aboutPhotoAnimTimer) {
    clearTimeout(aboutPhotoAnimTimer);
    aboutPhotoAnimTimer = null;
  }

  // If clicked mid-transition, immediately commit current next image as base
  if (isAboutPhotoTransitioning) {
    aboutPhotoBase.src = aboutProfilePhotos[currentAboutPhotoIdx];
    aboutPhotoBox.classList.remove("slashing");
    void aboutPhotoBox.offsetWidth;
  }

  currentAboutPhotoIdx = targetIdx;
  const nextSrc = aboutProfilePhotos[currentAboutPhotoIdx];
  aboutPhotoNext.src = nextSrc;

  isAboutPhotoTransitioning = true;
  if (withSFX) playSFX();

  aboutPhotoBox.classList.remove("slashing");
  void aboutPhotoBox.offsetWidth;
  aboutPhotoBox.classList.add("slashing");

  aboutPhotoAnimTimer = setTimeout(() => {
    aboutPhotoBase.src = nextSrc;
    aboutPhotoBox.classList.remove("slashing");
    isAboutPhotoTransitioning = false;
    aboutPhotoAnimTimer = null;
  }, 490);
}

function startAboutPhotoCycle() {
  stopAboutPhotoCycle();
  aboutPhotoInterval = setInterval(() => {
    if (isAboutPageOpen) {
      transitionAboutPhoto(currentAboutPhotoIdx + 1, false);
    }
  }, 3000);
}

function stopAboutPhotoCycle() {
  if (aboutPhotoInterval) {
    clearInterval(aboutPhotoInterval);
    aboutPhotoInterval = null;
  }
}

function triggerAboutTitleAnimation() {
  if (aboutHeaderDiv) {
    aboutHeaderDiv.classList.remove("animating");
    void aboutHeaderDiv.offsetWidth;
    aboutHeaderDiv.classList.add("animating");
  }
}

function openAboutPage(clickEvent) {
  if (isAboutPageOpen || isWavyTransitionRunning) return;
  isAboutPageOpen = true;
  playSFX();

  executeWavyReveal({
    pageEl: aboutPage,
    origin: getAboutOptionCenter(clickEvent),
    bodyClass: "about-screen-active",
    videoEl: aboutBgVideo,
    onStart: () => {
      triggerAboutTitleAnimation();
      startAboutPhotoCycle();
    }
  });
}

function closeAboutPage() {
  if (!isAboutPageOpen || isWavyTransitionRunning) return;
  isAboutPageOpen = false;
  stopAboutPhotoCycle();

  executeWavyClose({
    pageEl: aboutPage,
    exitOrigin: getAboutExitOrigin(),
    bodyClass: "about-screen-active",
    videoEl: aboutBgVideo
  });
}

// --------------------------------------------------------------------------
// 9. Subpage: CONTACT (Mail / Phone Messaging UI)
// --------------------------------------------------------------------------
function selectContactRow(index) {
  if (!contactMailRows || contactMailRows.length === 0) return;
  selectedContactIndex = Math.max(0, Math.min(index, contactMailRows.length - 1));
  contactMailRows.forEach((row, i) => {
    if (i === selectedContactIndex) {
      row.classList.add("active");
    } else {
      row.classList.remove("active");
    }
  });
  playSFX();
}

function triggerContactPhoneAnimation() {
  const phoneWrap = document.querySelector(".p3r-mail-phone-wrap");
  if (phoneWrap) {
    phoneWrap.style.animation = "none";
    void phoneWrap.offsetWidth;
    phoneWrap.style.animation = "";
  }
}

function openContactPage(clickEvent) {
  if (isContactPageOpen || isWavyTransitionRunning) return;
  isContactPageOpen = true;
  playSFX();

  executeWavyReveal({
    pageEl: contactPage,
    origin: getContactOptionCenter(clickEvent),
    bodyClass: "contact-screen-active",
    videoEl: contactBgVideo,
    onStart: () => {
      triggerContactPhoneAnimation();
      selectContactRow(0);
    }
  });
}

function closeContactPage() {
  if (!isContactPageOpen || isWavyTransitionRunning) return;
  isContactPageOpen = false;

  executeWavyClose({
    pageEl: contactPage,
    exitOrigin: getContactExitOrigin(),
    bodyClass: "contact-screen-active",
    videoEl: contactBgVideo
  });
}

// --------------------------------------------------------------------------
// 10. Portfolio Modal System (General Fallback for ITEM, EQUIP, SYSTEM)
// --------------------------------------------------------------------------
function getModalExitOrigin() {
  if (modalCloseBtn) {
    const r = modalCloseBtn.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      return { x: r.left + r.width * 0.5, y: r.top + r.height * 0.5 };
    }
  }
  return { x: window.innerWidth * 0.78, y: window.innerHeight * 0.22 };
}

let modalCleanupTimer = null;

function openCertificateModal(cert) {
  if (!portfolioModal) return;
  if (modalCleanupTimer) {
    clearTimeout(modalCleanupTimer);
    modalCleanupTimer = null;
  }

  portfolioModal.classList.add("cert-modal-mode");
  modalTag.textContent = "CERTIFICATE";
  modalTitle.textContent = cert.name;
  modalSummary.textContent = `Completed: ${cert.date}`;
  modalCardsContainer.style.cssText = "";

  if (cert.image) {
    modalCardsContainer.innerHTML = `
      <img
        src="${encodeURI(cert.image)}"
        alt="${cert.name} Certificate"
        class="cert-modal-img"
      />
    `;
  } else {
    modalCardsContainer.innerHTML = `
      <div class="cert-modal-placeholder">
        <video class="cert-placeholder-video" autoplay loop muted playsinline>
          <source src="assets/contact-bg.mp4" type="video/mp4">
        </video>
        <div class="cert-placeholder-overlay">
          <div style="font-family: var(--font-skip), sans-serif; font-size: clamp(1rem, 1.5vw, 1.25rem); font-weight: 700; font-style: italic; color: #ffffff; text-shadow: 0 2px 8px rgba(0,0,0,0.85);">
            ${cert.name}
          </div>
          <div style="font-size: 0.88rem; color: #7de6fd; text-shadow: 0 1px 6px rgba(0,0,0,0.85);">
            Certificate Preview Placeholder · ${cert.date}
          </div>
        </div>
      </div>
    `;
    const vid = modalCardsContainer.querySelector(".cert-placeholder-video");
    if (vid) {
      vid.muted = true;
      vid.play().catch(() => { });
    }
  }

  isModalOpen = true;
  portfolioModal.setAttribute("aria-hidden", "false");
  void portfolioModal.offsetWidth;
  portfolioModal.classList.add("active");
  playSFX();
}

function openModal(index) {
  if (!portfolioModal) return;
  if (modalCleanupTimer) {
    clearTimeout(modalCleanupTimer);
    modalCleanupTimer = null;
  }

  portfolioModal.classList.remove("cert-modal-mode");
  modalCardsContainer.style.cssText = "";

  const opt = options[index];
  modalTag.textContent = opt.tag;
  modalTitle.textContent = opt.name;
  modalSummary.textContent = opt.summary;

  modalCardsContainer.innerHTML = "";
  opt.cards.forEach((card) => {
    const cardEl = document.createElement("div");
    cardEl.className = "modal-card";
    cardEl.innerHTML = `
      <div class="card-glow"></div>
      <div class="card-title">${card.title}</div>
      <div class="card-desc">${card.desc}</div>
      <div class="card-corner"></div>
    `;
    modalCardsContainer.appendChild(cardEl);
  });

  isModalOpen = true;
  portfolioModal.setAttribute("aria-hidden", "false");
  void portfolioModal.offsetWidth;
  portfolioModal.classList.add("active");
  playSFX();
}

function closeModal() {
  if (!isModalOpen) return;
  isModalOpen = false;
  playCloseMenuSFX();

  const placeholderVid = portfolioModal ? portfolioModal.querySelector(".cert-placeholder-video") : null;
  if (placeholderVid) placeholderVid.pause();

  portfolioModal.classList.remove("active");
  portfolioModal.setAttribute("aria-hidden", "true");

  if (modalCleanupTimer) clearTimeout(modalCleanupTimer);
  modalCleanupTimer = setTimeout(() => {
    if (!isModalOpen) {
      portfolioModal.classList.remove("cert-modal-mode");
    }
    modalCleanupTimer = null;
  }, 300);
}

// Option Confirmation Dispatcher (Strictly 4 Options: PROJECT, SKILLS, ABOUT, CONTACT)
function handleOptionConfirm(index, clickEvent) {
  if (index === 0) {
    openProjectPage(clickEvent);
  } else if (index === 1) {
    openSkillPage(clickEvent);
  } else if (index === 2) {
    openAboutPage(clickEvent);
  } else if (index === 3) {
    openContactPage(clickEvent);
  }
}

// --------------------------------------------------------------------------
// 11. Background Video Flow in Menu Utama (Intro -> Loop Seamless Cut)
// --------------------------------------------------------------------------
let hasSwitchedToLoop = false;

function switchToLoopVideo() {
  if (hasSwitchedToLoop) return;
  hasSwitchedToLoop = true;

  if (bgVideoLoop) {
    if (bgVideoLoop.preload !== "auto") bgVideoLoop.preload = "auto";
    bgVideoLoop.currentTime = 0;
    const playPromise = bgVideoLoop.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          if (bgVideoIntro) {
            bgVideoIntro.classList.add("fade-out");
            setTimeout(() => {
              bgVideoIntro.pause();
              bgVideoIntro.style.display = "none";
            }, 300);
          }
        })
        .catch((err) => {
          console.warn("Loop video playback notice:", err);
          if (bgVideoIntro) bgVideoIntro.classList.add("fade-out");
        });
    } else {
      if (bgVideoIntro) bgVideoIntro.classList.add("fade-out");
    }
  }
}

if (bgVideoIntro) {
  bgVideoIntro.addEventListener("ended", switchToLoopVideo);
  bgVideoIntro.addEventListener("error", switchToLoopVideo);
  bgVideoIntro.addEventListener("timeupdate", () => {
    if (!hasSwitchedToLoop && bgVideoIntro.duration > 0) {
      if (bgVideoIntro.currentTime >= bgVideoIntro.duration * 0.4) {
        if (bgVideoLoop && bgVideoLoop.preload !== "auto") {
          bgVideoLoop.preload = "auto";
        }
      }
      if (bgVideoIntro.currentTime >= bgVideoIntro.duration - 0.08) {
        switchToLoopVideo();
      }
    }
  });
}

// --------------------------------------------------------------------------
// 12. Loading Screen & Experience Entry Sequence
// --------------------------------------------------------------------------
let currentProgress = 0;
let targetProgress = 15;
let progressTimer = null;

function setProgress(val) {
  targetProgress = Math.min(100, Math.max(targetProgress, Math.round(val)));
}

function updateProgressUI(val) {
  const rounded = Math.min(100, Math.max(0, Math.round(val)));
  if (loadingBar) loadingBar.style.width = `${rounded}%`;
  if (loadingPercent) loadingPercent.textContent = `${rounded}%`;
  if (loadingScreen) loadingScreen.setAttribute("aria-valuenow", rounded);
}

function runProgressTicker() {
  return new Promise((resolve) => {
    function tick() {
      if (currentProgress < targetProgress) {
        const step = Math.max(1, Math.ceil((targetProgress - currentProgress) * 0.35));
        currentProgress = Math.min(targetProgress, currentProgress + step);
        updateProgressUI(currentProgress);
      }

      if (currentProgress >= 100) {
        updateProgressUI(100);
        resolve();
      } else {
        requestAnimationFrame(tick);
      }
    }
    requestAnimationFrame(tick);
  });
}

async function startLoadingSequence() {
  const tickerPromise = runProgressTicker();

  if (bgVideoIntro) {
    bgVideoIntro.muted = true;
    bgVideoIntro.defaultMuted = true;
  }
  if (bgVideoLoop) {
    bgVideoLoop.muted = true;
    bgVideoLoop.defaultMuted = true;
  }

  // Preload audio and fonts with minimal latency
  loadAudioBuffers();
  setProgress(55);

  try {
    if (document.fonts && document.fonts.ready) {
      await Promise.race([
        document.fonts.ready,
        new Promise((r) => setTimeout(r, 120))
      ]);
    }
  } catch (_) { }

  setProgress(100);
  await tickerPromise;
  updateProgressUI(100);
  isLoaded = true;

  await new Promise((r) => setTimeout(r, 60));

  const ctx = getAudioContext();
  if (ctx && ctx.state !== "running") {
    ctx.resume().catch(() => { });
  }

  enterExperience();
}

function enterExperience() {
  if (isStarted) return;
  isStarted = true;
  experienceEntryTime = Date.now();

  playMenuUtamaSFX();

  if (loadingScreen) {
    loadingScreen.classList.add("dismissed");
    setTimeout(() => {
      loadingScreen.style.display = "none";
    }, 450);
  }

  const menuColumn = document.getElementById("menu-column");
  if (menuColumn) menuColumn.classList.add("menu-entered");
  const menuProfileHeader = document.getElementById("menu-profile-header");
  if (menuProfileHeader) menuProfileHeader.classList.add("menu-entered");

  if (bgVideoIntro) {
    if (bgVideoIntro.preload !== "auto") bgVideoIntro.preload = "auto";
    bgVideoIntro.currentTime = 0;
    bgVideoIntro.muted = true;
    const playP = bgVideoIntro.play();
    if (playP !== undefined) {
      playP.catch((err) => {
        console.warn("Intro playback notice:", err);
        switchToLoopVideo();
      });
    }
  }
}

// --------------------------------------------------------------------------
// 13. Event Listeners & Keyboard Navigation
// --------------------------------------------------------------------------
if (modalCloseBtn) modalCloseBtn.addEventListener("click", (e) => { e.stopPropagation(); closeModal(); });
if (modalFooterCloseBtn) modalFooterCloseBtn.addEventListener("click", (e) => { e.stopPropagation(); closeModal(); });
if (portfolioModal) {
  portfolioModal.addEventListener("click", (e) => {
    if (e.target === portfolioModal) closeModal();
  });
}
if (projectShowcaseModal) {
  projectShowcaseModal.addEventListener("click", (e) => {
    if (e.target === projectShowcaseModal || e.target.classList.contains("proj-dual-wrap")) {
      closeProjectModal();
    }
  });
}

if (slinkGithubBtn) slinkGithubBtn.addEventListener("click", openGitHubReposModal);
if (slinkConfirmBtn) slinkConfirmBtn.addEventListener("click", confirmSlinkSelection);
if (slinkBackBtn) slinkBackBtn.addEventListener("click", closeProjectPage);
if (themeToggleBtn) themeToggleBtn.addEventListener("click", toggleThemePreference);

if (projectPage) {
  projectPage.addEventListener("wheel", (e) => {
    if (!isProjectPageOpen || isProjectModalOpen || isWavyTransitionRunning) return;
    if (slinkData.length <= MAX_VISIBLE_SLINK_CARDS) return;
    e.preventDefault();
    const now = Date.now();
    if (now - lastSlinkWheelTime < 120) return;
    if (Math.abs(e.deltaY) < 4) return;
    lastSlinkWheelTime = now;
    rollSlinkCarousel(e.deltaY > 0 ? 1 : -1);
  }, { passive: false });
}

if (slinkCardsContainer) {
  slinkCardsContainer.addEventListener("touchstart", (e) => {
    if (e.touches && e.touches.length === 1) {
      slinkTouchStartY = e.touches[0].clientY;
    }
  }, { passive: true });

  slinkCardsContainer.addEventListener("touchend", (e) => {
    if (slinkTouchStartY === null || slinkData.length <= MAX_VISIBLE_SLINK_CARDS) {
      slinkTouchStartY = null;
      return;
    }
    const endY = e.changedTouches && e.changedTouches[0] ? e.changedTouches[0].clientY : slinkTouchStartY;
    const diffY = slinkTouchStartY - endY;
    slinkTouchStartY = null;
    if (Math.abs(diffY) > 28) {
      rollSlinkCarousel(diffY > 0 ? 1 : -1);
    }
  }, { passive: true });
}
if (skillBackBtn) skillBackBtn.addEventListener("click", closeSkillPage);
if (skillTabPrevBtn) skillTabPrevBtn.addEventListener("click", prevSkillTab);
if (skillTabNextBtn) skillTabNextBtn.addEventListener("click", nextSkillTab);
if (p3rSkillsContainer) {
  p3rSkillsContainer.addEventListener("wheel", (e) => {
    const group = getActiveSkillGroup();
    if (!isSkillPageOpen || isModalOpen || !group || group.skills.length <= MAX_VISIBLE_STAT_BARS) return;
    e.preventDefault();
    const now = Date.now();
    if (now - lastSkillWheelTime < 120) return;
    if (Math.abs(e.deltaY) < 4) return;
    lastSkillWheelTime = now;
    rollSkillCarousel(e.deltaY > 0 ? 1 : -1);
  }, { passive: false });

  p3rSkillsContainer.addEventListener("touchstart", (e) => {
    if (e.touches && e.touches.length === 1) {
      skillTouchStartY = e.touches[0].clientY;
    }
  }, { passive: true });

  p3rSkillsContainer.addEventListener("touchend", (e) => {
    const group = getActiveSkillGroup();
    if (skillTouchStartY === null || !group || group.skills.length <= MAX_VISIBLE_STAT_BARS) {
      skillTouchStartY = null;
      return;
    }
    const endY = e.changedTouches && e.changedTouches[0] ? e.changedTouches[0].clientY : skillTouchStartY;
    const diffY = skillTouchStartY - endY;
    skillTouchStartY = null;
    if (Math.abs(diffY) > 28) {
      rollSkillCarousel(diffY > 0 ? 1 : -1);
    }
  }, { passive: true });
}
if (aboutBackBtn) aboutBackBtn.addEventListener("click", closeAboutPage);
if (aboutPhotoBox) {
  aboutPhotoBox.addEventListener("click", () => {
    transitionAboutPhoto(currentAboutPhotoIdx + 1, true);
    startAboutPhotoCycle();
  });
  aboutPhotoBox.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      transitionAboutPhoto(currentAboutPhotoIdx + 1, true);
      startAboutPhotoCycle();
    }
  });
}
if (contactBackBtn) contactBackBtn.addEventListener("click", closeContactPage);

if (contactMailRows && contactMailRows.length > 0) {
  contactMailRows.forEach((row, idx) => {
    row.addEventListener("mouseenter", () => {
      selectContactRow(idx);
    });
  });
}

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = contactNameInput ? contactNameInput.value.trim() : "";
    const email = contactEmailInput ? contactEmailInput.value.trim() : "";
    const message = contactMessageInput ? contactMessageInput.value.trim() : "";
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (contactAlertTimer) {
      clearTimeout(contactAlertTimer);
      contactAlertTimer = null;
    }

    if (!name || !email || !message) {
      if (contactFormAlert) {
        contactFormAlert.className = "p3r-form-alert error";
        contactFormAlert.textContent = "Please fill in your name, email, and message.";
        contactFormAlert.hidden = false;
      }
      playSFX();
      return;
    }

    if (!emailPattern.test(email)) {
      if (contactFormAlert) {
        contactFormAlert.className = "p3r-form-alert error";
        contactFormAlert.textContent = "Please enter a valid email address.";
        contactFormAlert.hidden = false;
      }
      playSFX();
      return;
    }

    playSFX();
    if (contactFormAlert) {
      contactFormAlert.className = "p3r-form-alert success";
      contactFormAlert.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;" aria-hidden="true">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        <span>Message sent! Thank you, ${name.replace(/[<>&"']/g, "")} — I'll get back to you soon.</span>
      `;
      contactFormAlert.hidden = false;
    }

    contactForm.reset();
    contactAlertTimer = setTimeout(() => {
      if (contactFormAlert) contactFormAlert.hidden = true;
      contactAlertTimer = null;
    }, 5500);
  });
}

// Keyboard Router
document.addEventListener("keydown", (e) => {
  // Do not hijack typing inside form inputs or textareas
  const activeTag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : "";
  if (activeTag === "INPUT" || activeTag === "TEXTAREA") {
    if (e.key === "Escape") {
      e.target.blur();
    }
    return;
  }

  if (!isStarted) {
    if (isLoaded || e.key === "Enter" || e.key === " ") {
      enterExperience();
    }
    return;
  }

  // Active Screen: Project Showcase Modal (takes precedence over Project Page)
  if (isProjectModalOpen) {
    if (e.key === "Escape" || e.key.toLowerCase() === "b" || e.key.toLowerCase() === "backspace") {
      e.preventDefault();
      closeProjectModal();
    } else if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") {
      e.preventDefault();
      prevProjectSlide();
    } else if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") {
      e.preventDefault();
      nextProjectSlide();
    }
    return;
  }

  // Active Screen: Modal (takes precedence over any underlying page)
  if (isModalOpen) {
    if (e.key === "Escape" || e.key.toLowerCase() === "b" || e.key.toLowerCase() === "backspace") {
      e.preventDefault();
      closeModal();
    }
    return;
  }

  // Active Screen: Project
  if (isProjectPageOpen) {
    if (e.key === "Escape" || e.key.toLowerCase() === "b" || e.key.toLowerCase() === "backspace") {
      e.preventDefault();
      closeProjectPage();
    } else if (e.key === "ArrowDown" || e.key.toLowerCase() === "s") {
      e.preventDefault();
      navigateSlinkStep(1);
    } else if (e.key === "ArrowUp" || e.key.toLowerCase() === "w") {
      e.preventDefault();
      navigateSlinkStep(-1);
    } else if (e.key === "Enter" || e.key === " " || e.key.toLowerCase() === "a") {
      e.preventDefault();
      confirmSlinkSelection();
    }
    return;
  }

  // Active Screen: Skill
  if (isSkillPageOpen) {
    const activeGroup = getActiveSkillGroup();
    const isCarouselTab = Boolean(activeGroup && activeGroup.skills.length > MAX_VISIBLE_STAT_BARS);
    if (e.key === "Escape" || e.key.toLowerCase() === "b" || e.key.toLowerCase() === "backspace") {
      e.preventDefault();
      closeSkillPage();
    } else if (e.key.toLowerCase() === "q" || e.key === "ArrowLeft") {
      e.preventDefault();
      prevSkillTab();
    } else if (e.key.toLowerCase() === "e" || e.key === "ArrowRight") {
      e.preventDefault();
      nextSkillTab();
    } else if (currentSkillTab === "certificates" && (e.key === "ArrowDown" || e.key.toLowerCase() === "s")) {
      e.preventDefault();
      selectCertRow(selectedCertIndex + 1, true);
    } else if (currentSkillTab === "certificates" && (e.key === "ArrowUp" || e.key.toLowerCase() === "w")) {
      e.preventDefault();
      selectCertRow(selectedCertIndex - 1, true);
    } else if (currentSkillTab === "certificates" && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      openSelectedCertificate();
    } else if (isCarouselTab && (e.key === "ArrowDown" || e.key.toLowerCase() === "s")) {
      e.preventDefault();
      rollSkillCarousel(1);
    } else if (isCarouselTab && (e.key === "ArrowUp" || e.key.toLowerCase() === "w")) {
      e.preventDefault();
      rollSkillCarousel(-1);
    }
    return;
  }

  // Active Screen: About
  if (isAboutPageOpen) {
    if (e.key === "Escape" || e.key.toLowerCase() === "b" || e.key.toLowerCase() === "backspace") {
      e.preventDefault();
      closeAboutPage();
    }
    return;
  }

  // Active Screen: Contact
  if (isContactPageOpen) {
    if (e.key === "Escape" || e.key.toLowerCase() === "b" || e.key.toLowerCase() === "backspace") {
      e.preventDefault();
      closeContactPage();
    } else if (e.key === "ArrowDown" || e.key.toLowerCase() === "s") {
      e.preventDefault();
      selectContactRow((selectedContactIndex + 1) % contactMailRows.length);
    } else if (e.key === "ArrowUp" || e.key.toLowerCase() === "w") {
      e.preventDefault();
      selectContactRow((selectedContactIndex - 1 + contactMailRows.length) % contactMailRows.length);
    } else if (e.key === "Enter" || e.key === " ") {
      if (contactMailRows[selectedContactIndex]) {
        contactMailRows[selectedContactIndex].click();
      }
    }
    return;
  }

  // Main Menu Navigation
  if (e.key === "ArrowDown" || e.key.toLowerCase() === "s") {
    e.preventDefault();
    setIndex((selectedIndex + 1) % options.length);
  } else if (e.key === "ArrowUp" || e.key.toLowerCase() === "w") {
    e.preventDefault();
    setIndex((selectedIndex - 1 + options.length) % options.length);
  } else if (e.key === "Enter" || e.key === " " || e.key.toLowerCase() === "b") {
    e.preventDefault();
    handleOptionConfirm(selectedIndex);
  } else if (e.key === "Escape" || e.key.toLowerCase() === "a") {
    playSFX();
  }
});

// --------------------------------------------------------------------------
// 14. Initialization & Window Exports
// --------------------------------------------------------------------------
initThemePreference();
renderOptions();

const urlParams = new URLSearchParams(window.location.search);
const initialSelect = parseInt(urlParams.get("select"), 10);
if (!isNaN(initialSelect) && initialSelect >= 0 && initialSelect < options.length) {
  setIndex(initialSelect);
} else {
  setIndex(0);
}

// Expose public API for debugging, URL parameters, and automated testing
window.openProjectPage = openProjectPage;
window.closeProjectPage = closeProjectPage;
window.openSkillPage = openSkillPage;
window.closeSkillPage = closeSkillPage;
window.openAboutPage = openAboutPage;
window.closeAboutPage = closeAboutPage;
window.openContactPage = openContactPage;
window.closeContactPage = closeContactPage;
window.triggerContactPhoneAnimation = triggerContactPhoneAnimation;
window.playWavyCircleTransition = playWavyCircleTransition;

// URL Navigation Shortcuts & Responsive Init
if (urlParams.get("page") === "project") {
  if (loadingScreen) loadingScreen.style.display = "none";
  isStarted = true;
  isLoaded = true;
  openProjectPage();
  triggerProjectTitleAnimation();
} else if (urlParams.get("page") === "skill" || urlParams.get("page") === "skills") {
  if (loadingScreen) loadingScreen.style.display = "none";
  isStarted = true;
  isLoaded = true;
  const tabParam = urlParams.get("tab") || urlParams.get("cat");
  if (tabParam && skillTabsList.some((t) => t.id === tabParam)) {
    currentSkillTab = tabParam;
  }
  openSkillPage();
  triggerSkillTitleAnimation();
} else if (urlParams.get("page") === "about") {
  if (loadingScreen) loadingScreen.style.display = "none";
  isStarted = true;
  isLoaded = true;
  openAboutPage();
  triggerAboutTitleAnimation();
} else if (urlParams.get("page") === "contact") {
  if (loadingScreen) loadingScreen.style.display = "none";
  isStarted = true;
  isLoaded = true;
  openContactPage();
} else if (urlParams.get("skip_loading") === "1") {
  if (loadingScreen) loadingScreen.style.display = "none";
  enterExperience();
  switchToLoopVideo();
} else {
  startLoadingSequence();
}
