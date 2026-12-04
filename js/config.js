/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION — Lenon Lee O. Natividad
 * ============================================================================
 * Single source of truth for profile, projects, experience, education,
 * certifications, skills, GitHub API integration, and contact details.
 *
 * SCREENSHOT PLACEHOLDERS:
 * Drop real project screenshots into assets/ (e.g., assets/serviline.png)
 * and update each project's `image` field below.
 */

window.PORTFOLIO_CONFIG = {
  profile: {
    firstName: "Lenon Lee O.",
    lastName: "Natividad",
    fullName: "Lenon Lee O. Natividad",
    brandName: "LENON LEE",
    initials: "LN",
    role: "Freelance Full-Stack Web Developer · BSIT 4th Year",
    tagline: "Building full-stack web & mobile applications from Cebu City, Philippines.",
    location: "Tisa, Cebu City, Philippines",
    status: "Open for IT & Operations Internship",
    avatar: "assets/avatar-placeholder.svg", // Swap to "assets/profile.jpg" when ready
    bio: [
      "I am a fourth-year Bachelor of Science in Information Technology student at Cebu Institute of Technology – University. Since May 2026 I have worked as a freelance frontend and full-stack web developer, building web applications for clients.",
      "I am looking for an internship where I can apply what I have learned in school, work with an experienced team, and gain practical experience in real software projects."
    ],
    highlights: [
      { label: "UNIVERSITY", value: "CIT-U · BSIT 4th Yr" },
      { label: "EXPERIENCE", value: "Freelance Full-Stack" },
      { label: "LOCATION", value: "Cebu City, PH" }
    ]
  },

  /**
   * 6 Real Projects — Replace each SVG placeholder `image` with real screenshots anytime.
   */
  projects: [
    {
      id: "serviline",
      rank: "RANK 01",
      arcana: "FULL-STACK + ANDROID",
      title: "ServiLine",
      shortDesc:
        "Digital service portal for residents and administrators of Barangay Labangon across web and Android mobile.",
      fullDesc:
        "Developed a digital service portal for the residents and administrators of Barangay Labangon, available on web and mobile. Residents can file reports, request official certificates, pay through GCash, and view community announcements. Frontend and backend deployed on Render.",
      tech: ["React", "Vite", "Spring Boot", "Supabase", "Android", "Kotlin", "Render"],
      image: "assets/project-serviline.svg", // Replace with real screenshot anytime
      liveLinks: [
        { label: "LIVE SITE", url: "https://serviline-web.onrender.com/" }
      ],
      repoUrl: "https://github.com/lemoninnit"
    },
    {
      id: "inkprinta-pims",
      rank: "RANK 02",
      arcana: "PRODUCTION CLIENT SYSTEM",
      title: "InkPrinta PIMS",
      shortDesc:
        "Real-time print management system powering InkPrinta (DTF/T-shirts) and Cebu Pop Print (jigsaw puzzles) with customer portals & admin analytics.",
      fullDesc:
        "Developed one real-time print management system for two active printing brands: InkPrinta (custom T-shirt and Direct-to-Film printing) and Cebu Pop Print (personalized jigsaw puzzle printing). Built self-service customer order portals, a real-time admin ticket board for managing orders, and an admin analytics dashboard. Deployed on Firebase Hosting using Vite and Firebase CLI.",
      notice:
        "Active production client business system — view only, please do not submit test orders or spam.",
      tech: ["React 18", "TypeScript", "Firebase Firestore", "Firebase Storage", "Vite", "Firebase Hosting"],
      image: "assets/project-inkprinta.svg", // Replace with real screenshot anytime
      liveLinks: [
        { label: "INKPRINTA PORTAL", url: "https://order.inkprinta.com/" },
        { label: "CEBU POP PRINT", url: "https://cpp.inkprinta.com/" }
      ],
      repoUrl: "https://github.com/lemoninnit"
    },
    {
      id: "inkprinta-apparel",
      rank: "RANK 03",
      arcana: "WEB PLATFORM · APPAREL",
      title: "InkPrinta — Custom Apparel Platform",
      shortDesc:
        "Custom apparel web platform showcasing personalized T-shirt and print offerings for the InkPrinta brand.",
      fullDesc:
        "Built a dedicated web platform for InkPrinta focused on custom apparel browsing and order workflows, designed with a clean responsive layout and deployed on Render.",
      tech: ["React", "Vite", "CSS3", "Responsive UI", "Render"],
      image: "assets/project-inkprinta-apparel.svg", // Replace with real screenshot anytime
      liveLinks: [
        { label: "LIVE SITE", url: "https://inkprinta.onrender.com/" }
      ],
      repoUrl: "https://github.com/lemoninnit"
    },
    {
      id: "cipherquest",
      rank: "RANK 04",
      arcana: "FULL-STACK · EDTECH",
      title: "CipherQuest",
      shortDesc:
        "Gamified web e-learning platform teaching Caesar, Vigenère, and Playfair encryption with server-tracked progression.",
      fullDesc:
        "Developed a gamified web-based e-learning platform that teaches data encryption and decryption using the Caesar, Vigenère, and Playfair ciphers. Built interactive mini-games and a progression system where the server tracks and verifies each player's progress. Frontend deployed on Cloudflare Workers and backend on Render.",
      tech: ["React", "Vite", "Spring Boot", "Supabase", "Cloudflare Workers", "Render"],
      image: "assets/project-cipherquest.svg", // Replace with real screenshot anytime
      liveLinks: [
        { label: "LIVE SITE", url: "https://citu.cipherquest.workers.dev/" }
      ],
      repoUrl: "https://github.com/lemoninnit"
    },
    {
      id: "eztasks",
      rank: "RANK 05",
      arcana: "FULL-STACK · PRODUCTIVITY",
      title: "EZTasks",
      shortDesc:
        "Full-stack team task management web application featuring a sleek dark glassmorphism UI and Spring Boot backend.",
      fullDesc:
        "Developed a full-stack task management web application for teams, combining a modern dark glassmorphism interface with a Spring Boot and Supabase backend for managing team tasks cleanly. Frontend and backend deployed on Render.",
      tech: ["React", "Vite", "Spring Boot", "Supabase", "Render"],
      image: "assets/project-eztasks.svg", // Replace with real screenshot anytime
      liveLinks: [
        { label: "LIVE SITE", url: "https://eztasks-frontend.onrender.com/" }
      ],
      repoUrl: "https://github.com/lemoninnit"
    },
    {
      id: "pawpaw",
      rank: "RANK 06",
      arcana: "JAVA DESKTOP GAME",
      title: "PAWPAW",
      shortDesc:
        "Java adventure game where players control a cat exploring an island, collecting items, solving puzzles, and evading monsters.",
      fullDesc:
        "Developed a Java desktop adventure game where the player controls a cat exploring an island, collecting items, solving puzzles, and avoiding monsters—built to sharpen object-oriented design and game-loop logic. Screenshots showcase coming soon.",
      notice: "Desktop Java application (not web-deployed) — gameplay screenshots placeholder ready.",
      tech: ["Java", "OOP", "Game Logic"],
      image: "assets/project-pawpaw.svg", // Replace with gameplay screenshot when ready
      liveLinks: [],
      repoUrl: "https://github.com/lemoninnit"
    }
  ],

  /**
   * Bonus: Dynamic GitHub Repositories fetched live via GitHub REST API
   */
  github: {
    username: "lemoninnit",
    fallbackUsername: "lemoninnit",
    maxRepos: 6
  },

  /**
   * Professional Experience
   */
  experience: [
    {
      role: "Freelance Frontend / Full-Stack Web Developer",
      org: "Client-Based · Cebu, Philippines",
      period: "May 2026 – Present",
      bullets: [
        "Build web applications for clients using ReactJS, JavaScript, HTML, and CSS.",
        "Connect applications to REST APIs and databases such as Supabase, Neon, Firebase, and MySQL.",
        "Work with Java and Spring Boot for backend development.",
        "Deploy applications on AWS Lightsail, Render, Vercel, and Cloudflare Workers.",
        "Use Git and GitHub for version control."
      ]
    }
  ],

  /**
   * Academic History
   */
  education: [
    {
      degree: "Bachelor of Science in Information Technology",
      school: "Cebu Institute of Technology – University",
      detail: "Natalio B. Bacalso Ave, Cebu City · Fourth Year",
      period: "2023 – Present"
    },
    {
      degree: "Senior High School — General Academic Strand",
      school: "Tisa National High School",
      detail: "Cebu City",
      period: "2021 – 2023"
    },
    {
      degree: "Junior High School",
      school: "Tisa National High School",
      detail: "Cebu City",
      period: "2017 – 2021"
    },
    {
      degree: "Grade School",
      school: "Tisa II Elementary School",
      detail: "Cebu City",
      period: "2011 – 2017"
    }
  ],

  /**
   * Certifications
   */
  certifications: [
    { title: "Artificial Intelligence Fundamentals", issuer: "Certification", date: "August 2026" },
    { title: "Python Coder", issuer: "Certification", date: "January 2025" },
    { title: "Introduction to Programming Using HTML", issuer: "Certification", date: "January 2025" },
    { title: "Graphic Design Essentials", issuer: "Canva Design School", date: "September 2024" }
  ],

  /**
   * Skills & Qualifications
   */
  skills: [
    { name: "ReactJS & JSX / TSX", category: "frontend", level: 90, tag: "WEB" },
    { name: "HTML5 & CSS3", category: "frontend", level: 92, tag: "WEB" },
    { name: "JavaScript & REST API Integration", category: "frontend", level: 88, tag: "WEB" },
    { name: "Java & Spring Boot", category: "backend", level: 85, tag: "BACKEND" },
    { name: "Supabase, Neon & MySQL (SQL)", category: "backend", level: 84, tag: "DATABASE" },
    { name: "Firebase (Firestore & Storage)", category: "backend", level: 84, tag: "DATABASE" },
    { name: "Kotlin (Android) · Python · C", category: "backend", level: 78, tag: "LANGUAGES" },
    { name: "AWS Lightsail, Render, Vercel & Cloudflare Workers", category: "cloud", level: 84, tag: "CLOUD" },
    { name: "Git & GitHub", category: "tools", level: 88, tag: "WORKFLOW" },
    { name: "Figma & Canva", category: "tools", level: 82, tag: "DESIGN" },
    { name: "ServiceNow & Microsoft Excel", category: "tools", level: 78, tag: "IT OPS" }
  ],

  softSkills: [
    "Problem-solving",
    "Teamwork",
    "Adaptability",
    "Time Management",
    "Communication",
    "Willingness to Learn"
  ],

  languages: ["English", "Cebuano (Bisaya)"],

  /**
   * Contact Information
   */
  contact: {
    address: "F. Llamas St., Tisa, Cebu City, Philippines",
    mobile: "+63 993 288 6723",
    mobileHref: "tel:+639932886723",
    email: "lenonleenatividad4@gmail.com",
    githubUrl: "https://github.com/lemoninnit",
    githubLabel: "github.com/lemoninnit",
    linkedinUrl: "https://www.linkedin.com/in/lenon-lee-natividad-128415416/",
    linkedinLabel: "linkedin.com/in/lenon-lee-natividad",
    availability:
      "Fourth-year BSIT student at CIT-U seeking an IT & Operations (IT & Programming) Internship in Cebu City. References available upon request."
  }
};
