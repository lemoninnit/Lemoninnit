/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION — Single Source of Truth
 * ============================================================================
 * Update the placeholder values below with your real personal info, projects,
 * skills, GitHub username, and contact links. Everything on the site renders
 * dynamically from this file.
 */

window.PORTFOLIO_CONFIG = {
  profile: {
    firstName: "Lenon Lee",
    lastName: "Natividad",
    fullName: "Lenon Lee Natividad",
    initials: "LN",
    role: "IT & Programming Intern Applicant",
    tagline: "Building clean, responsive, and interactive web experiences.",
    location: "Philippines",
    status: "Available for Internship",
    avatar: "assets/avatar-placeholder.svg", // Replace with e.g. "assets/profile.jpg"
    bio: [
      "Hi! I'm Lenon Lee Natividad, an aspiring web developer and IT student passionate about turning ideas into fast, clean, and user-friendly web applications.",
      "I focus on responsive layouts, maintainable code, and thoughtful UI details — currently showcasing my frontend and full-stack fundamentals for the Mata Technologies Inc. IT & Operations Internship."
    ],
    highlights: [
      { label: "FOCUS", value: "Web Dev & IT" },
      { label: "STACK", value: "HTML · CSS · JS" },
      { label: "STATUS", value: "Ready to Build" }
    ]
  },

  /**
   * Required: At least 2 projects (real or mock).
   * Each project includes: title, description, tech[], image, demoUrl, repoUrl.
   */
  projects: [
    {
      id: "proj-1",
      rank: "RANK 01",
      arcana: "FEATURED",
      title: "TaskFlow — Team Issue & Sprint Tracker",
      shortDesc: "A responsive kanban task manager with drag-free status filtering, priority tagging, and local persistence.",
      fullDesc: "Built to practice clean state management and responsive CSS Grid layouts. Includes instant search, status filters, priority indicators, and automatic saving via LocalStorage so teams never lose progress.",
      tech: ["HTML5", "CSS Grid", "JavaScript", "LocalStorage"],
      image: "assets/project-1.svg", // Replace with your project screenshot
      demoUrl: "#projects",
      repoUrl: "https://github.com/"
    },
    {
      id: "proj-2",
      rank: "RANK 02",
      arcana: "WEB APP",
      title: "PulseDesk — IT Support Ticket Portal",
      shortDesc: "An internal IT helpdesk dashboard for submitting hardware/software tickets, tracking SLAs, and monitoring resolution status.",
      fullDesc: "Designed around real IT & Operations workflows. Features structured ticket submission, category routing, live status filtering, and clean analytics cards built for both desktop technicians and mobile users.",
      tech: ["JavaScript", "REST API", "Flexbox", "Responsive UI"],
      image: "assets/project-2.svg", // Replace with your project screenshot
      demoUrl: "#projects",
      repoUrl: "https://github.com/"
    },
    {
      id: "proj-3",
      rank: "RANK 03",
      arcana: "UI SYSTEM",
      title: "SkyCast — Real-Time Weather & Forecast HUD",
      shortDesc: "A lightweight weather dashboard displaying live city conditions, 5-day outlooks, and dynamic light/dark themes.",
      fullDesc: "Combines asynchronous API fetching with graceful error states and responsive card components. Built with zero external frameworks to keep bundle size ultra-small and load times instant.",
      tech: ["Vanilla JS", "Fetch API", "CSS Variables", "SVG"],
      image: "assets/project-3.svg", // Replace with your project screenshot
      demoUrl: "#projects",
      repoUrl: "https://github.com/"
    }
  ],

  /**
   * Bonus: Dynamic GitHub Repositories fetched via GitHub REST API.
   * Replace `username` with your actual GitHub username once ready.
   */
  github: {
    username: "", // e.g. "lenonlee" — leave blank to let visitor test or until updated
    fallbackUsername: "octocat", // Used only if user clicks "Preview Sample API"
    maxRepos: 6
  },

  /**
   * Skills displayed with P3R-inspired animated stat meters.
   */
  skills: [
    { name: "HTML5 & Semantic Markup", category: "frontend", level: 92, tag: "CORE" },
    { name: "CSS3, Flexbox & Grid", category: "frontend", level: 90, tag: "CORE" },
    { name: "JavaScript (ES6+)", category: "frontend", level: 85, tag: "CORE" },
    { name: "Responsive Web Design", category: "frontend", level: 90, tag: "UI/UX" },
    { name: "REST APIs & Async Fetch", category: "backend", level: 80, tag: "DATA" },
    { name: "SQL & Relational Databases", category: "backend", level: 74, tag: "DATA" },
    { name: "Git & GitHub Workflows", category: "tools", level: 86, tag: "DEVOPS" },
    { name: "Deployment (Vercel / Pages)", category: "tools", level: 84, tag: "DEVOPS" }
  ],

  /**
   * Contact details shown alongside the interactive Mail form.
   */
  contact: {
    email: "lenonleenatividad4@gmail.com",
    githubUrl: "https://github.com/", // Update with your GitHub profile URL
    linkedinUrl: "https://linkedin.com/", // Update with your LinkedIn URL
    availability: "Open for IT & Operations (IT & Programming) Internship"
  }
};
