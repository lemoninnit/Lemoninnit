/**
 * ============================================================================
 * PORTFOLIO APPLICATION LOGIC (Vanilla ES6+ JavaScript)
 * ============================================================================
 */
(function () {
  "use strict";

  const CONFIG = window.PORTFOLIO_CONFIG;
  if (!CONFIG) return;

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* --------------------------------------------------------------------------
     1. Fast Non-Blocking P3R Loading Curtain
     -------------------------------------------------------------------------- */
  function initLoader() {
    const loader = document.getElementById("p3r-loader");
    const fill = document.getElementById("loader-fill");
    const percent = document.getElementById("loader-percent");
    if (!loader || !fill || !percent) return;

    if (prefersReducedMotion) {
      loader.classList.add("is-hidden");
      return;
    }

    let progress = 0;
    const step = () => {
      progress = Math.min(100, progress + Math.floor(Math.random() * 24) + 18);
      fill.style.width = `${progress}%`;
      percent.textContent = `${progress}%`;

      if (progress < 100) {
        window.setTimeout(step, 70);
      } else {
        window.setTimeout(() => loader.classList.add("is-hidden"), 180);
      }
    };

    step();
  }

  /* --------------------------------------------------------------------------
     2. Toast Notification Helper
     -------------------------------------------------------------------------- */
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("hud-toast");
    const text = document.getElementById("hud-toast-text");
    if (!toast || !text) return;

    text.textContent = message;
    toast.hidden = false;

    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.hidden = true;
    }, 3600);
  }

  /* --------------------------------------------------------------------------
     3. Theme Toggle (Dark Hour / Daylight) + LocalStorage Persistence
     -------------------------------------------------------------------------- */
  function initTheme() {
    const root = document.documentElement;
    const btn = document.getElementById("theme-toggle");
    const icon = document.getElementById("theme-icon");
    const label = document.getElementById("theme-label");
    const themeMeta = document.querySelector('meta[name="theme-color"]');

    const applyTheme = (theme) => {
      root.setAttribute("data-theme", theme);
      const isLight = theme === "light";
      if (btn) btn.setAttribute("aria-pressed", String(isLight));
      if (icon) icon.textContent = isLight ? "☀" : "☾";
      if (label) label.textContent = isLight ? "DAYLIGHT" : "DARK HOUR";
      if (themeMeta) themeMeta.setAttribute("content", isLight ? "#eef6ff" : "#030c1f");
    };

    applyTheme(root.getAttribute("data-theme") === "light" ? "light" : "dark");

    if (btn) {
      btn.addEventListener("click", () => {
        const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
        applyTheme(next);
        try {
          localStorage.setItem("portfolio-theme", next);
        } catch (e) {
          /* Ignore storage errors in private browsing */
        }
        showToast(next === "dark" ? "Switched to Dark Hour mode" : "Switched to Daylight mode");
      });
    }
  }

  /* --------------------------------------------------------------------------
     4. Hydrate Profile, Projects, Skills & Contact from PORTFOLIO_CONFIG
     -------------------------------------------------------------------------- */
  function hydrateProfile() {
    const p = CONFIG.profile;
    document.title = `${p.fullName} | Portfolio`;

    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    };

    setText("nav-brand-name", (p.brandName || p.firstName).toUpperCase());
    setText("hero-status", p.status);
    setText("hero-role", p.role);
    setText("hero-first-name", p.firstName.toUpperCase());
    setText("hero-last-name", p.lastName.toUpperCase());
    setText("hero-tagline", p.tagline);
    setText("hero-location", p.location);
    setText("footer-name", p.fullName);
    setText("footer-year", String(new Date().getFullYear()));

    const avatar = document.getElementById("hero-avatar");
    if (avatar) {
      avatar.src = p.avatar;
      avatar.alt = `${p.fullName} profile picture`;
    }

    const bioContainer = document.getElementById("hero-bio");
    if (bioContainer) {
      bioContainer.innerHTML = "";
      p.bio.forEach((paragraph) => {
        const pEl = document.createElement("p");
        pEl.textContent = paragraph;
        bioContainer.appendChild(pEl);
      });
    }

    const highlightsContainer = document.getElementById("hero-highlights");
    if (highlightsContainer) {
      highlightsContainer.innerHTML = "";
      p.highlights.forEach((item) => {
        const chip = document.createElement("div");
        chip.className = "highlight-chip";

        const lbl = document.createElement("span");
        lbl.className = "highlight-label";
        lbl.textContent = item.label;

        const val = document.createElement("span");
        val.className = "highlight-value";
        val.textContent = item.value;

        chip.append(lbl, val);
        highlightsContainer.appendChild(chip);
      });
    }
  }

  function hydrateContactInfo() {
    const c = CONFIG.contact;
    const avail = document.getElementById("contact-availability");
    const emailLink = document.getElementById("contact-email-link");
    const emailText = document.getElementById("contact-email-text");
    const mobileLink = document.getElementById("contact-mobile-link");
    const mobileText = document.getElementById("contact-mobile-text");
    const addressText = document.getElementById("contact-address-text");
    const githubLink = document.getElementById("contact-github-link");
    const githubText = document.getElementById("contact-github-text");
    const linkedinLink = document.getElementById("contact-linkedin-link");
    const linkedinText = document.getElementById("contact-linkedin-text");

    if (avail) avail.textContent = c.availability;
    if (emailLink) emailLink.href = `mailto:${c.email}`;
    if (emailText) emailText.textContent = c.email;
    if (mobileLink && c.mobileHref) mobileLink.href = c.mobileHref;
    if (mobileText && c.mobile) mobileText.textContent = c.mobile;
    if (addressText && c.address) addressText.textContent = c.address;
    if (githubLink) githubLink.href = c.githubUrl;
    if (githubText && c.githubLabel) githubText.textContent = `${c.githubLabel} ↗`;
    if (linkedinLink) linkedinLink.href = c.linkedinUrl;
    if (linkedinText && c.linkedinLabel) linkedinText.textContent = `${c.linkedinLabel} ↗`;
  }

  function hydrateDossier() {
    const expList = document.getElementById("experience-list");
    if (expList && Array.isArray(CONFIG.experience)) {
      expList.innerHTML = "";
      CONFIG.experience.forEach((item) => {
        const block = document.createElement("div");
        block.className = "timeline-item";

        const period = document.createElement("span");
        period.className = "timeline-period";
        period.textContent = item.period;

        const heading = document.createElement("div");
        heading.className = "timeline-heading";
        heading.textContent = item.role;

        const sub = document.createElement("div");
        sub.className = "timeline-sub";
        sub.textContent = item.org;

        const ul = document.createElement("ul");
        ul.className = "timeline-bullets";
        item.bullets.forEach((b) => {
          const li = document.createElement("li");
          li.textContent = b;
          ul.appendChild(li);
        });

        block.append(period, heading, sub, ul);
        expList.appendChild(block);
      });
    }

    const eduList = document.getElementById("education-list");
    if (eduList && Array.isArray(CONFIG.education)) {
      eduList.innerHTML = "";
      CONFIG.education.forEach((item) => {
        const block = document.createElement("div");
        block.className = "timeline-item";

        const period = document.createElement("span");
        period.className = "timeline-period";
        period.textContent = item.period;

        const heading = document.createElement("div");
        heading.className = "timeline-heading";
        heading.textContent = item.degree;

        const sub = document.createElement("div");
        sub.className = "timeline-sub";
        sub.textContent = `${item.school} · ${item.detail}`;

        block.append(period, heading, sub);
        eduList.appendChild(block);
      });
    }

    const certList = document.getElementById("certifications-list");
    if (certList && Array.isArray(CONFIG.certifications)) {
      certList.innerHTML = "";
      CONFIG.certifications.forEach((cert) => {
        const row = document.createElement("div");
        row.className = "cert-item";

        const left = document.createElement("div");
        const title = document.createElement("div");
        title.className = "cert-title";
        title.textContent = cert.title;

        const issuer = document.createElement("div");
        issuer.className = "cert-issuer";
        issuer.textContent = cert.issuer;
        left.append(title, issuer);

        const date = document.createElement("span");
        date.className = "cert-date";
        date.textContent = cert.date;

        row.append(left, date);
        certList.appendChild(row);
      });
    }

    const renderTagList = (id, items) => {
      const container = document.getElementById(id);
      if (!container || !Array.isArray(items)) return;
      container.innerHTML = "";
      items.forEach((text) => {
        const tag = document.createElement("span");
        tag.className = "tech-tag";
        tag.textContent = text;
        container.appendChild(tag);
      });
    };

    renderTagList("soft-skills-list", CONFIG.softSkills);
    renderTagList("languages-list", CONFIG.languages);
  }

  /* --------------------------------------------------------------------------
     5. Projects Grid & Detail Modal
     -------------------------------------------------------------------------- */
  function openProjectModal(project) {
    const modal = document.getElementById("project-modal");
    if (!modal) return;

    document.getElementById("modal-rank").textContent = `${project.rank} // ${project.arcana}`;
    document.getElementById("modal-title").textContent = project.title;
    document.getElementById("modal-desc").textContent = project.fullDesc || project.shortDesc;

    const noticeEl = document.getElementById("modal-notice");
    if (noticeEl) {
      if (project.notice) {
        noticeEl.textContent = `Note: ${project.notice}`;
        noticeEl.hidden = false;
      } else {
        noticeEl.hidden = true;
      }
    }

    const img = document.getElementById("modal-image");
    img.src = project.image;
    img.alt = `${project.title} preview`;

    const techWrap = document.getElementById("modal-tech");
    techWrap.innerHTML = "";
    project.tech.forEach((tech) => {
      const span = document.createElement("span");
      span.className = "tech-tag";
      span.textContent = tech;
      techWrap.appendChild(span);
    });

    const foot = document.getElementById("modal-foot");
    if (foot) {
      foot.innerHTML = "";
      const liveLinks = Array.isArray(project.liveLinks) ? project.liveLinks : [];
      liveLinks.forEach((link) => {
        const a = document.createElement("a");
        a.className = "btn btn-primary btn-sm";
        a.href = link.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = `${link.label} ↗`;
        foot.appendChild(a);
      });

      if (project.repoUrl) {
        const repo = document.createElement("a");
        repo.className = "btn btn-secondary btn-sm";
        repo.href = project.repoUrl;
        repo.target = "_blank";
        repo.rel = "noopener noreferrer";
        repo.textContent = "GITHUB ↗";
        foot.appendChild(repo);
      }
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("modal-close")?.focus();
  }

  function closeProjectModal() {
    const modal = document.getElementById("project-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    grid.innerHTML = "";
    CONFIG.projects.forEach((project) => {
      const card = document.createElement("article");
      card.className = "project-card";
      card.setAttribute("data-reveal", "");

      // Media
      const media = document.createElement("div");
      media.className = "project-media";

      const img = document.createElement("img");
      img.src = project.image;
      img.alt = `${project.title} preview`;
      img.loading = "lazy";

      const ribbon = document.createElement("span");
      ribbon.className = "project-rank-ribbon";
      ribbon.textContent = project.rank;

      media.append(img, ribbon);

      // Body
      const body = document.createElement("div");
      body.className = "project-body";

      const arcana = document.createElement("span");
      arcana.className = "project-arcana";
      arcana.textContent = project.arcana;

      const title = document.createElement("h3");
      title.className = "project-title";
      title.textContent = project.title;

      const desc = document.createElement("p");
      desc.className = "project-desc";
      desc.textContent = project.shortDesc;

      const tags = document.createElement("div");
      tags.className = "tech-tags";
      project.tech.forEach((t) => {
        const tag = document.createElement("span");
        tag.className = "tech-tag";
        tag.textContent = t;
        tags.appendChild(tag);
      });

      const actions = document.createElement("div");
      actions.className = "project-actions";

      const inspectBtn = document.createElement("button");
      inspectBtn.type = "button";
      inspectBtn.className = "project-link-btn primary";
      inspectBtn.textContent = "DETAILS";
      inspectBtn.addEventListener("click", () => openProjectModal(project));
      actions.appendChild(inspectBtn);

      const liveLinks = Array.isArray(project.liveLinks) ? project.liveLinks : [];
      liveLinks.forEach((link) => {
        const liveA = document.createElement("a");
        liveA.className = "project-link-btn";
        liveA.href = link.url;
        liveA.target = "_blank";
        liveA.rel = "noopener noreferrer";
        liveA.textContent = `${link.label} ↗`;
        actions.appendChild(liveA);
      });

      if (project.repoUrl && liveLinks.length < 2) {
        const repoLink = document.createElement("a");
        repoLink.className = "project-link-btn";
        repoLink.href = project.repoUrl;
        repoLink.target = "_blank";
        repoLink.rel = "noopener noreferrer";
        repoLink.textContent = "GITHUB ↗";
        actions.appendChild(repoLink);
      }

      body.append(arcana, title, desc);
      if (project.notice) {
        const notice = document.createElement("p");
        notice.className = "project-notice";
        notice.textContent = project.notice;
        body.appendChild(notice);
      }
      body.append(tags, actions);
      card.append(media, body);
      grid.appendChild(card);
    });

    // Modal close events
    document.getElementById("modal-close")?.addEventListener("click", closeProjectModal);
    document.getElementById("project-modal")?.addEventListener("click", (e) => {
      if (e.target.id === "project-modal") closeProjectModal();
    });
  }

  /* --------------------------------------------------------------------------
     6. Bonus: Dynamic GitHub Repositories via GitHub REST API
     -------------------------------------------------------------------------- */
  function initGitHubRepos() {
    const grid = document.getElementById("github-repos-grid");
    const statusText = document.getElementById("github-status-text");
    const form = document.getElementById("github-lookup-form");
    const input = document.getElementById("github-username-input");
    if (!grid || !statusText || !form || !input) return;

    async function fetchRepos(username) {
      const cleanUser = username.trim();
      if (!cleanUser) {
        renderEmptyPrompt();
        return;
      }

      statusText.textContent = `Fetching public repositories for @${cleanUser}...`;
      grid.innerHTML = `<div class="github-empty-state"><span>Loading repositories from GitHub API...</span></div>`;

      try {
        const url = `https://api.github.com/users/${encodeURIComponent(cleanUser)}/repos?sort=updated&per_page=${CONFIG.github.maxRepos}`;
        const res = await fetch(url, {
          headers: { Accept: "application/vnd.github+json" }
        });

        if (res.status === 404) {
          throw new Error(`GitHub user "@${cleanUser}" was not found.`);
        }
        if (res.status === 403) {
          throw new Error("GitHub API rate limit reached. Please try again in a few minutes.");
        }
        if (!res.ok) {
          throw new Error(`Unable to fetch repos (HTTP ${res.status}).`);
        }

        const repos = await res.json();
        grid.innerHTML = "";

        if (!Array.isArray(repos) || repos.length === 0) {
          statusText.textContent = `No public repositories found for @${cleanUser}.`;
          grid.innerHTML = `<div class="github-empty-state"><span>No public repositories found for @${cleanUser}.</span></div>`;
          return;
        }

        statusText.textContent = `Showing ${repos.length} recently updated public repositories for @${cleanUser}.`;

        repos.forEach((repo) => {
          const card = document.createElement("a");
          card.className = "repo-card";
          card.href = repo.html_url;
          card.target = "_blank";
          card.rel = "noopener noreferrer";

          const name = document.createElement("div");
          name.className = "repo-name";
          name.textContent = `${repo.name} ↗`;

          const desc = document.createElement("p");
          desc.className = "repo-desc";
          desc.textContent = repo.description || "No description provided.";

          const meta = document.createElement("div");
          meta.className = "repo-meta";

          const lang = document.createElement("span");
          lang.textContent = repo.language || "Repository";

          const stats = document.createElement("span");
          stats.textContent = `★ ${repo.stargazers_count}  ·  ⑂ ${repo.forks_count}`;

          meta.append(lang, stats);
          card.append(name, desc, meta);
          grid.appendChild(card);
        });
      } catch (err) {
        statusText.textContent = "Could not load GitHub repositories.";
        grid.innerHTML = "";
        const box = document.createElement("div");
        box.className = "github-empty-state";
        const msg = document.createElement("span");
        msg.textContent = err.message || "Network error while contacting GitHub API.";
        box.appendChild(msg);
        grid.appendChild(box);
      }
    }

    function renderEmptyPrompt() {
      statusText.textContent =
        "Set your GitHub username in js/config.js, or enter any GitHub handle above to test the live API.";
      grid.innerHTML = "";

      const box = document.createElement("div");
      box.className = "github-empty-state";

      const msg = document.createElement("span");
      msg.textContent = "Ready for your GitHub username — or preview live API data right now.";

      const demoBtn = document.createElement("button");
      demoBtn.type = "button";
      demoBtn.className = "btn btn-secondary btn-sm";
      demoBtn.textContent = `PREVIEW @${CONFIG.github.fallbackUsername.toUpperCase()}`;
      demoBtn.addEventListener("click", () => {
        input.value = CONFIG.github.fallbackUsername;
        fetchRepos(CONFIG.github.fallbackUsername);
      });

      box.append(msg, demoBtn);
      grid.appendChild(box);
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      fetchRepos(input.value);
    });

    if (CONFIG.github.username) {
      input.value = CONFIG.github.username;
      fetchRepos(CONFIG.github.username);
    } else {
      renderEmptyPrompt();
    }
  }

  /* --------------------------------------------------------------------------
     7. Skills Section with Category Filters & Animated Bars
     -------------------------------------------------------------------------- */
  function initSkills() {
    const grid = document.getElementById("skills-grid");
    const tabs = document.querySelectorAll(".skill-tab");
    if (!grid) return;

    function renderSkills(filter = "all") {
      grid.innerHTML = "";
      const list =
        filter === "all"
          ? CONFIG.skills
          : CONFIG.skills.filter((s) => s.category === filter);

      list.forEach((skill) => {
        const row = document.createElement("div");
        row.className = "skill-row";

        const head = document.createElement("div");
        head.className = "skill-row-head";

        const name = document.createElement("span");
        name.className = "skill-name";
        name.textContent = skill.name;

        const meta = document.createElement("span");
        meta.className = "skill-meta";

        const tag = document.createElement("span");
        tag.className = "skill-tag";
        tag.textContent = skill.tag;

        const pct = document.createElement("span");
        pct.textContent = `${skill.level}%`;

        meta.append(tag, pct);
        head.append(name, meta);

        const track = document.createElement("div");
        track.className = "skill-track";

        const fill = document.createElement("div");
        fill.className = "skill-fill";
        fill.dataset.level = String(skill.level);

        track.appendChild(fill);
        row.append(head, track);
        grid.appendChild(row);
      });

      // Animate widths on next frame
      requestAnimationFrame(() => {
        grid.querySelectorAll(".skill-fill").forEach((el) => {
          el.style.width = `${el.dataset.level}%`;
        });
      });
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        renderSkills(tab.dataset.filter || "all");
      });
    });

    renderSkills("all");
  }

  /* --------------------------------------------------------------------------
     8. Contact Form Validation & Success Alert (Required)
     -------------------------------------------------------------------------- */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    const nameInput = document.getElementById("contact-name");
    const emailInput = document.getElementById("contact-email");
    const msgInput = document.getElementById("contact-message");
    const charCount = document.getElementById("message-char-count");
    const successAlert = document.getElementById("form-success-alert");
    const successDetail = document.getElementById("form-success-detail");
    const dismissBtn = document.getElementById("dismiss-alert-btn");
    if (!form) return;

    const setError = (inputEl, errorId, message) => {
      const errEl = document.getElementById(errorId);
      if (errEl) errEl.textContent = message;
      inputEl.classList.toggle("is-invalid", Boolean(message));
    };

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    msgInput.addEventListener("input", () => {
      if (charCount) charCount.textContent = `${msgInput.value.length} / 500`;
    });

    dismissBtn?.addEventListener("click", () => {
      if (successAlert) successAlert.hidden = true;
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = msgInput.value.trim();
      let valid = true;

      if (name.length < 2) {
        setError(nameInput, "error-name", "Please enter your name (at least 2 characters).");
        valid = false;
      } else {
        setError(nameInput, "error-name", "");
      }

      if (!emailRegex.test(email)) {
        setError(emailInput, "error-email", "Please enter a valid email address.");
        valid = false;
      } else {
        setError(emailInput, "error-email", "");
      }

      if (message.length < 10) {
        setError(msgInput, "error-message", "Please write a message of at least 10 characters.");
        valid = false;
      } else {
        setError(msgInput, "error-message", "");
      }

      if (!valid) {
        showToast("Please fix the highlighted fields.");
        return;
      }

      if (successDetail) {
        successDetail.textContent = `Thanks, ${name}! Your message has been received and logged cleanly.`;
      }
      if (successAlert) {
        successAlert.hidden = false;
        successAlert.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "nearest" });
      }

      form.reset();
      if (charCount) charCount.textContent = "0 / 500";
      showToast("Message sent successfully!");
    });
  }

  /* --------------------------------------------------------------------------
     9. Navigation, Mobile Drawer, Watermark & Scroll Reveal
     -------------------------------------------------------------------------- */
  function initNavigationAndReveal() {
    const menuBtn = document.getElementById("mobile-menu-btn");
    const drawer = document.getElementById("mobile-drawer");
    const navLinks = document.querySelectorAll(".nav-link");
    const watermark = document.getElementById("section-watermark");

    const toggleDrawer = (open) => {
      if (!menuBtn || !drawer) return;
      menuBtn.setAttribute("aria-expanded", String(open));
      drawer.hidden = !open;
    };

    menuBtn?.addEventListener("click", () => {
      const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
      toggleDrawer(!isOpen);
    });

    document.querySelectorAll(".mobile-nav-link").forEach((link) => {
      link.addEventListener("click", () => toggleDrawer(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeProjectModal();
        toggleDrawer(false);
      }
    });

    // Active section tracking
    const sections = document.querySelectorAll("section[id]");
    if ("IntersectionObserver" in window && sections.length) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.dataset.section === id);
            });
            if (watermark && entry.target.dataset.watermark) {
              watermark.textContent = entry.target.dataset.watermark;
            }
          });
        },
        { rootMargin: "-35% 0px -50% 0px", threshold: 0 }
      );

      sections.forEach((sec) => sectionObserver.observe(sec));
    }

    // Scroll reveal animations
    const revealEls = document.querySelectorAll("[data-reveal]");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* --------------------------------------------------------------------------
     10. Lightweight Ambient P3R Shards Canvas Background
     -------------------------------------------------------------------------- */
  function initAmbientCanvas() {
    const canvas = document.getElementById("p3r-bg-canvas");
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = null;

    const shardCount = 16;
    const shards = Array.from({ length: shardCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: 16 + Math.random() * 44,
      speedY: 0.00018 + Math.random() * 0.00035,
      speedX: (Math.random() - 0.5) * 0.00016,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.006,
      alpha: 0.05 + Math.random() * 0.11
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      const rgb = isLight ? "0, 120, 255" : "0, 229, 255";

      shards.forEach((s) => {
        s.y -= s.speedY;
        s.x += s.speedX;
        s.angle += s.spin;

        if (s.y < -0.12) {
          s.y = 1.12;
          s.x = Math.random();
        }
        if (s.x < -0.1) s.x = 1.1;
        if (s.x > 1.1) s.x = -0.1;

        ctx.save();
        ctx.translate(s.x * width, s.y * height);
        ctx.rotate(s.angle);
        ctx.beginPath();
        ctx.moveTo(0, -s.size);
        ctx.lineTo(s.size * 0.52, s.size * 0.25);
        ctx.lineTo(-s.size * 0.36, s.size * 0.65);
        ctx.closePath();
        ctx.fillStyle = `rgba(${rgb}, ${s.alpha})`;
        ctx.fill();
        ctx.restore();
      });

      rafId = window.requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        draw();
      }
    });

    draw();
  }

  /* --------------------------------------------------------------------------
     Bootstrap
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initLoader();
    initTheme();
    hydrateProfile();
    hydrateContactInfo();
    hydrateDossier();
    renderProjects();
    initGitHubRepos();
    initSkills();
    initContactForm();
    initNavigationAndReveal();
    initAmbientCanvas();
  });
})();
