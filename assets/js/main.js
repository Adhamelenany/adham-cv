/* ============================================
   MAIN.JS — التطبيق الرئيسي
   ============================================ */

(function () {
  "use strict";

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", init);

  function init() {
    I18nManager.init();
    initTheme();
    initNav();
    initLangToggle();
    initThemeToggle();
    initCursor();
    initLoader();
    initFooter();
    renderPage();

    document.addEventListener("i18n:changed", renderPage);
  }

  /* ---------- Theme ---------- */
  function initTheme() {
    const saved = localStorage.getItem("cv-theme");
    if (saved) document.documentElement.setAttribute("data-theme", saved);
  }

  function initThemeToggle() {
    const toggle = document.getElementById("themeToggle");
    if (!toggle) return;
    toggle.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme");
      const next = cur === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("cv-theme", next);
    });
  }

  /* ---------- Language toggle ---------- */
  function initLangToggle() {
    const toggle = document.getElementById("langToggle");
    if (!toggle) return;
    toggle.addEventListener("click", () => I18nManager.toggle());
  }

  /* ---------- Navigation ---------- */
  function initNav() {
    const burger = document.getElementById("navBurger");
    const links = document.getElementById("navLinks");
    if (!burger || !links) return;

    burger.addEventListener("click", () => {
      burger.classList.toggle("active");
      links.classList.toggle("active");
    });

    links.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        burger.classList.remove("active");
        links.classList.remove("active");
      });
    });

    const nav = document.getElementById("nav");
    let lastScroll = 0;
    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      if (y > 50) nav.style.borderBottomColor = "var(--border-accent)";
      else nav.style.borderBottomColor = "var(--border)";
      lastScroll = y;
    });
  }

  /* ---------- Custom cursor ---------- */
  function initCursor() {
    const dot = document.getElementById("cursorDot");
    const ring = document.getElementById("cursorRing");
    if (!dot || !ring) return;
    if (window.matchMedia("(max-width: 768px)").matches) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      requestAnimationFrame(animateRing);
    }
    animateRing();

    document.querySelectorAll("a, button, .project-card, .chip, .hud-frame").forEach((el) => {
      el.addEventListener("mouseenter", () => ring.classList.add("hovering"));
      el.addEventListener("mouseleave", () => ring.classList.remove("hovering"));
    });
  }

  /* ---------- Loader ---------- */
  function initLoader() {
    const loader = document.getElementById("loader");
    const text = document.getElementById("loaderText");
    if (!loader) return;

    const msgs = {
      ar: ["> تهيئة النظام...", "> تحميل البيانات...", "> جاهز."],
      en: ["> initializing...", "> loading data...", "> ready."]
    };
    const lang = I18nManager.current;
    const seq = msgs[lang] || msgs.ar;
    let i = 0;
    const interval = setInterval(() => {
      if (text) text.textContent = seq[i];
      i++;
      if (i >= seq.length) clearInterval(interval);
    }, 400);

    setTimeout(() => {
      loader.classList.add("hidden");
      setTimeout(() => loader.remove(), 600);
    }, 1500);
  }

  /* ---------- Footer (year + social) ---------- */
  function initFooter() {
    const year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();

    renderSocialLinks("footerSocial");
  }

  function renderSocialLinks(containerId) {
    const c = document.getElementById(containerId);
    if (!c) return;
    c.innerHTML = "";
    CV_DATA.social.forEach((s) => {
      const a = document.createElement("a");
      a.href = s.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.className = "social-link";
      a.setAttribute("aria-label", s.name);
      a.innerHTML = getSocialIcon(s.icon);
      c.appendChild(a);
    });
  }

  function getSocialIcon(name) {
    const icons = {
      linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>',
      instagram: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8A1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5a5 5 0 0 1-5 5a5 5 0 0 1-5-5a5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3a3 3 0 0 0 3 3a3 3 0 0 0 3-3a3 3 0 0 0-3-3z"/></svg>',
      whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91c0-2.65-1.03-5.14-2.9-7.01c-1.87-1.88-4.36-2.91-7.01-2.91m0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18l-3.12.82l.83-3.04l-.2-.31a8.264 8.264 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24c2.2 0 4.27.86 5.82 2.42a8.183 8.183 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23m4.52-6.16c-.25-.12-1.47-.72-1.69-.81c-.23-.08-.39-.12-.56.12c-.17.25-.64.81-.78.97c-.14.17-.29.19-.54.06c-.25-.12-1.02-.38-1.94-1.2c-.72-.64-1.2-1.43-1.34-1.68c-.14-.25-.02-.38.11-.51c.11-.11.25-.29.37-.43c.12-.14.17-.25.25-.41c.08-.17.04-.31-.02-.43c-.06-.12-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31c-.23.25-.87.85-.87 2.07c0 1.22.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74c.59.26 1.05.41 1.41.52c.59.19 1.13.16 1.56.1c.48-.07 1.47-.6 1.68-1.18c.21-.58.21-1.07.14-1.18c-.06-.11-.22-.17-.47-.29"/></svg>'
    };
    return icons[name] || "";
  }

  /* ---------- Page router (render based on body content) ---------- */
  function renderPage() {
    const page = document.body.dataset.page || getPageFromUrl();
    renderHero();
    renderAboutPreview();
    renderAboutPage();
    renderSkillsPreview();
    renderSkillsPage();
    renderExperiencePage();
    renderProjectsPage();
    renderEducationPage();
    renderContactPage();
    renderTools();
    renderLanguages();
  }

  function getPageFromUrl() {
    const path = window.location.pathname.split("/").pop() || "index.html";
    return path.replace(".html", "");
  }

  function renderHero() {
    const nameEl = document.getElementById("heroName");
    if (!nameEl) return;
    const name = I18nManager.current === "ar" ? CV_DATA.profile.shortName.ar : CV_DATA.profile.shortName.en;
    nameEl.textContent = name.toUpperCase();
    nameEl.setAttribute("data-text", name.toUpperCase());

    const stats = document.getElementById("heroStats");
    if (stats) {
      stats.innerHTML = "";
      CV_DATA.stats.forEach((s) => {
        const block = document.createElement("div");
        block.className = "stat-block";
        block.innerHTML = `
          <div class="stat-number" data-target="${s.value}" data-suffix="${s.suffix}">0${s.suffix}</div>
          <div class="stat-label">${I18nManager.pick(s.label)}</div>
        `;
        stats.appendChild(block);
      });
      setTimeout(animateCounters, 600);
    }

    startTyped();
  }

  function startTyped() {
    const el = document.getElementById("typedText");
    if (!el) return;
    const roles = I18nManager.pick(CV_DATA.profile.roles);
    if (!Array.isArray(roles) || !roles.length) return;

    let roleIdx = 0, charIdx = 0, isDeleting = false;

    function tick() {
      const current = roles[roleIdx];
      if (isDeleting) {
        el.textContent = current.substring(0, charIdx--);
        if (charIdx < 0) {
          isDeleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          charIdx = 0;
          setTimeout(tick, 300);
          return;
        }
        setTimeout(tick, 40);
      } else {
        el.textContent = current.substring(0, charIdx++);
        if (charIdx > current.length) {
          isDeleting = true;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 80);
      }
    }
    tick();
  }

  function animateCounters() {
    document.querySelectorAll(".stat-number[data-target]").forEach((el) => {
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || "";
      const duration = 1500;
      const start = performance.now();

      function step(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target + suffix;
      }
      requestAnimationFrame(step);
    });
  }

  function renderAboutPreview() {
    const bio = document.getElementById("aboutBioPreview");
    if (!bio) return;
    const paragraphs = I18nManager.pick(CV_DATA.about.paragraphs);
    bio.textContent = Array.isArray(paragraphs) ? paragraphs[0] : "";

    renderHighlights("aboutHighlights");
  }

  function renderAboutPage() {
    const fullBio = document.getElementById("aboutFullBio");
    if (!fullBio) return;
    const paragraphs = I18nManager.pick(CV_DATA.about.paragraphs);
    fullBio.innerHTML = "";
    if (Array.isArray(paragraphs)) {
      paragraphs.forEach((p) => {
        const para = document.createElement("p");
        para.textContent = p;
        para.style.marginBottom = "var(--space-md)";
        para.style.color = "var(--text-secondary)";
        fullBio.appendChild(para);
      });
    }

    const name = document.getElementById("aboutName");
    if (name) name.textContent = I18nManager.pick(CV_DATA.profile.name);

    const title = document.getElementById("aboutTitle");
    if (title) title.textContent = I18nManager.pick(CV_DATA.profile.title);

    const loc = document.getElementById("aboutLocation");
    if (loc) loc.textContent = I18nManager.pick(CV_DATA.profile.location);

    const langs = document.getElementById("aboutLanguages");
    if (langs) langs.textContent = CV_DATA.languages.map((l) => I18nManager.pick(l.name)).join("، ");
  }

  function renderHighlights(containerId) {
    const c = document.getElementById(containerId);
    if (!c) return;
    c.innerHTML = "";
    CV_DATA.about.highlights.forEach((h) => {
      const div = document.createElement("div");
      div.className = "hud-frame";
      div.setAttribute("data-aos", "fade-up");
      div.innerHTML = `
        <h3 style="font-size: 1rem; margin-bottom: var(--space-sm); color: var(--accent);">${I18nManager.pick(h.title)}</h3>
        <p style="font-size: 0.85rem; color: var(--text-muted);">${I18nManager.pick(h.desc)}</p>
      `;
      c.appendChild(div);
    });
  }

  function renderSkillsPreview() {
    const grid = document.getElementById("skillsPreview");
    if (!grid) return;
    grid.innerHTML = "";
    CV_DATA.skills.slice(0, 3).forEach((s) => {
      const div = document.createElement("div");
      div.className = "hud-frame";
      div.innerHTML = `<h3 style="font-size: 0.95rem; margin-bottom: var(--space-sm);">${I18nManager.pick(s.name)}</h3>
        <div class="skill-track"><div class="skill-fill" style="width: ${s.level}%;"></div></div>`;
      grid.appendChild(div);
    });
  }

  function renderSkillsPage() {
    const filters = document.getElementById("skillFilters");
    if (filters) {
      filters.innerHTML = "";
      CV_DATA.skillCategories.forEach((c, i) => {
        const chip = document.createElement("button");
        chip.className = "chip" + (i === 0 ? " active" : "");
        chip.textContent = I18nManager.pick(c.label);
        chip.dataset.cat = c.id;
        chip.addEventListener("click", () => {
          filters.querySelectorAll(".chip").forEach((x) => x.classList.remove("active"));
          chip.classList.add("active");
          filterSkills(c.id);
        });
        filters.appendChild(chip);
      });
    }
    renderSkillsGrid("all");
  }

  function renderSkillsGrid(cat) {
    const grid = document.getElementById("skillsGrid");
    if (!grid) return;
    grid.innerHTML = "";
    const list = cat === "all" ? CV_DATA.skills : CV_DATA.skills.filter((s) => s.category === cat);
    list.forEach((s) => {
      const div = document.createElement("div");
      div.className = "hud-frame";
      div.setAttribute("data-aos", "fade-up");
      div.innerHTML = `
        <div class="skill-header">
          <span class="skill-name">${I18nManager.pick(s.name)}</span>
          <span class="skill-percent">${s.level}%</span>
        </div>
        <div class="skill-track"><div class="skill-fill" style="width: 0%;" data-target="${s.level}"></div></div>
      `;
      grid.appendChild(div);
    });
    setTimeout(() => {
      grid.querySelectorAll(".skill-fill").forEach((f) => {
        f.style.width = f.dataset.target + "%";
      });
    }, 100);
  }

  function filterSkills(cat) { renderSkillsGrid(cat); }

  function renderExperiencePage() {
    const tl = document.getElementById("experienceTimeline");
    if (!tl) return;
    tl.innerHTML = "";
    CV_DATA.experience.forEach((e) => {
      const item = document.createElement("div");
      item.className = "timeline-item";
      item.setAttribute("data-aos", "fade-up");
      const ach = I18nManager.pick(e.achievements);
      const achHtml = Array.isArray(ach) && ach.length
        ? `<ul style="margin-top: var(--space-sm); padding-inline-start: var(--space-md);">${ach.map((a) => `<li style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 4px; list-style: '→ ';">→ ${a}</li>`).join("")}</ul>`
        : "";
      item.innerHTML = `
        <div class="timeline-date">${I18nManager.pick(e.date)}</div>
        <h3 class="timeline-title">${I18nManager.pick(e.title)}</h3>
        <p class="timeline-subtitle">${I18nManager.pick(e.org)}</p>
        <p class="timeline-desc">${I18nManager.pick(e.desc)}</p>
        ${achHtml}
      `;
      tl.appendChild(item);
    });

    const tg = document.getElementById("trainingGrid");
    if (tg) {
      tg.innerHTML = "";
      CV_DATA.training.forEach((t) => {
        const div = document.createElement("div");
        div.className = "hud-frame";
        div.setAttribute("data-aos", "fade-up");
        div.innerHTML = `
          <p class="terminal-tag">${I18nManager.pick(t.provider)}</p>
          <h3 style="margin: var(--space-sm) 0; font-size: 1rem;">${I18nManager.pick(t.title)}</h3>
          <p style="color: var(--text-muted); font-size: 0.85rem;">${I18nManager.pick(t.desc)}</p>
        `;
        tg.appendChild(div);
      });
    }
  }

  function renderProjectsPage() {
    const filters = document.getElementById("projectFilters");
    if (filters) {
      filters.innerHTML = "";
      CV_DATA.projectCategories.forEach((c, i) => {
        const chip = document.createElement("button");
        chip.className = "chip" + (i === 0 ? " active" : "");
        chip.textContent = I18nManager.pick(c.label);
        chip.dataset.cat = c.id;
        chip.addEventListener("click", () => {
          filters.querySelectorAll(".chip").forEach((x) => x.classList.remove("active"));
          chip.classList.add("active");
          renderProjectsGrid(c.id);
        });
        filters.appendChild(chip);
      });
    }
    renderProjectsGrid("all");
  }

  function renderProjectsGrid(cat) {
    const grid = document.getElementById("projectsGrid");
    if (!grid) return;
    grid.innerHTML = "";
    const list = cat === "all" ? CV_DATA.projects : CV_DATA.projects.filter((p) => p.category === cat);
    list.forEach((p, idx) => {
      const card = document.createElement("div");
      card.className = "project-card";
      card.setAttribute("data-aos", "fade-up");
      card.innerHTML = `
        <div class="project-image"></div>
        <div class="project-content">
          <h3 class="project-title">${I18nManager.pick(p.title)}</h3>
          <p class="project-desc">${I18nManager.pick(p.desc)}</p>
          <div class="project-tech">${p.tech.map((t) => `<span class="tech-tag">${t}</span>`).join("")}</div>
        </div>
      `;
      card.addEventListener("click", () => openProjectModal(p));
      initTilt(card);
      grid.appendChild(card);
    });
  }

  function initTilt(el) {
    if (window.matchMedia("(max-width: 768px)").matches) return;
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const cx = r.width / 2, cy = r.height / 2;
      const rx = ((y - cy) / cy) * -8;
      const ry = ((x - cx) / cx) * 8;
      el.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  }

  function openProjectModal(p) {
    const modal = document.getElementById("projectModal");
    const body = document.getElementById("modalBody");
    const close = document.getElementById("modalClose");
    if (!modal || !body) return;

    body.innerHTML = `
      <p class="terminal-tag" style="margin-bottom: var(--space-md);">${I18nManager.pick(CV_DATA.projectCategories.find((c) => c.id === p.category)?.label) || ""}</p>
      <h2 style="margin-bottom: var(--space-md);">${I18nManager.pick(p.title)}</h2>
      <p style="color: var(--text-secondary); margin-bottom: var(--space-lg);">${I18nManager.pick(p.desc)}</p>
      <div class="project-tech" style="margin-bottom: var(--space-lg);">${p.tech.map((t) => `<span class="tech-tag">${t}</span>`).join("")}</div>
      <div style="display: flex; gap: var(--space-md); flex-wrap: wrap;">
        ${p.demo !== "#" ? `<a href="${p.demo}" target="_blank" rel="noopener" class="btn btn-primary">${I18nManager.current === "ar" ? "عرض مباشر" : "Live Demo"}</a>` : ""}
        ${p.repo !== "#" ? `<a href="${p.repo}" target="_blank" rel="noopener" class="btn btn-outline">${I18nManager.current === "ar" ? "المصدر" : "Source"}</a>` : ""}
      </div>
    `;
    modal.classList.add("active");

    const closeFn = () => modal.classList.remove("active");
    close.addEventListener("click", closeFn, { once: true });
    modal.addEventListener("click", (e) => { if (e.target === modal) closeFn(); }, { once: true });
    document.addEventListener("keydown", function esc(e) {
      if (e.key === "Escape") { closeFn(); document.removeEventListener("keydown", esc); }
    });
  }

  function renderEducationPage() {
    const tl = document.getElementById("educationTimeline");
    if (!tl) return;
    tl.innerHTML = "";
    CV_DATA.education.forEach((e) => {
      const item = document.createElement("div");
      item.className = "timeline-item";
      item.setAttribute("data-aos", "fade-up");
      item.innerHTML = `
        <div class="timeline-date">${I18nManager.pick(e.date)}</div>
        <h3 class="timeline-title">${I18nManager.pick(e.degree)}</h3>
        <p class="timeline-subtitle">${I18nManager.pick(e.school)}</p>
        <p class="timeline-desc">${I18nManager.pick(e.desc)}</p>
      `;
      tl.appendChild(item);
    });
  }

  function renderContactPage() {
    const info = document.getElementById("contactInfo");
    if (info) {
      info.innerHTML = "";
      const phones = [CV_DATA.profile.phone1, CV_DATA.profile.phone2];
      phones.forEach((p) => {
        if (!p) return;
        const row = document.createElement("div");
        row.style.cssText = "display: flex; justify-content: space-between; align-items: center; padding: var(--space-sm) 0; border-bottom: 1px solid var(--border);";
        row.innerHTML = `
          <span style="color: var(--text-muted); font-family: var(--font-display); font-size: 0.85rem;">WhatsApp</span>
          <a href="https://wa.me/${p.replace(/[^0-9]/g, "")}" target="_blank" rel="noopener" style="color: var(--accent);">${p}</a>
        `;
        info.appendChild(row);
      });
      const locRow = document.createElement("div");
      locRow.style.cssText = "display: flex; justify-content: space-between; padding: var(--space-sm) 0;";
      locRow.innerHTML = `
        <span style="color: var(--text-muted); font-family: var(--font-display); font-size: 0.85rem;">${I18nManager.t("about.location")}</span>
        <span>${I18nManager.pick(CV_DATA.profile.location)}</span>
      `;
      info.appendChild(locRow);
    }

    const social = document.getElementById("contactSocial");
    if (social) {
      social.innerHTML = "";
      CV_DATA.social.forEach((s) => {
        const a = document.createElement("a");
        a.href = s.url;
        a.target = "_blank";
        a.rel = "noopener";
        a.className = "hud-frame";
        a.style.cssText = "display: flex; align-items: center; gap: var(--space-sm); text-decoration: none;";
        a.innerHTML = `
          <span style="color: var(--accent); width: 24px; height: 24px; display: inline-flex; align-items: center; justify-content: center;">${getSocialIcon(s.icon)}</span>
          <div>
            <div style="font-family: var(--font-display); font-size: 0.8rem; color: var(--text-primary);">${s.name}</div>
            <div style="font-size: 0.7rem; color: var(--text-muted);">${s.handle}</div>
          </div>
        `;
        social.appendChild(a);
      });
    }

    initContactForm();
  }

  function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const status = document.getElementById("formStatus");
      const formId = CV_DATA.contact.formspreeId;

      if (!formId || formId === "YOUR_FORM_ID") {
        if (status) {
          status.textContent = I18nManager.current === "ar"
            ? "لتفعيل النموذج، أضف Formspree ID في data.js — أو راسلني مباشرة على WhatsApp"
            : "To enable form, add Formspree ID in data.js — or reach me on WhatsApp";
          status.style.color = "var(--accent)";
        }
        return;
      }

      try {
        const res = await fetch(`https://formspree.io/f/${formId}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify({
            name: document.getElementById("formName").value,
            email: document.getElementById("formEmail").value,
            message: document.getElementById("formMessage").value
          })
        });
        if (res.ok) {
          status.textContent = I18nManager.t("contact.success");
          status.style.color = "var(--accent)";
          form.reset();
        } else {
          status.textContent = I18nManager.t("contact.error");
          status.style.color = "#ff5555";
        }
      } catch {
        status.textContent = I18nManager.t("contact.error");
        status.style.color = "#ff5555";
      }
    });
  }

  function renderTools() {
    const grid = document.getElementById("toolsGrid");
    if (!grid) return;
    grid.innerHTML = "";
    CV_DATA.tools.forEach((t) => {
      const div = document.createElement("div");
      div.className = "hud-frame";
      div.setAttribute("data-aos", "zoom-in");
      div.style.textAlign = "center";
      div.style.padding = "var(--space-md)";
      div.innerHTML = `<div style="font-family: var(--font-display); font-size: 0.8rem; color: var(--text-secondary);">${t}</div>`;
      grid.appendChild(div);
    });
  }

  function renderLanguages() {
    const grid = document.getElementById("languagesGrid");
    if (!grid) return;
    grid.innerHTML = "";
    CV_DATA.languages.forEach((l) => {
      const div = document.createElement("div");
      div.className = "hud-frame";
      div.innerHTML = `
        <div class="skill-header">
          <span class="skill-name">${I18nManager.pick(l.name)}</span>
          <span class="skill-percent">${l.percent}%</span>
        </div>
        <p style="color: var(--text-muted); font-size: 0.8rem; margin-bottom: var(--space-sm);">${I18nManager.pick(l.level)}</p>
        <div class="skill-track"><div class="skill-fill" style="width: ${l.percent}%;"></div></div>
      `;
      grid.appendChild(div);
    });
  }
})();
