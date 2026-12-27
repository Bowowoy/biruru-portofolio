/* ==========================================================================
   SMIRAP-INSPIRED GRAPHIC DESIGN PORTFOLIO — APPLICATION & STUDIO ENGINE
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "studio_portfolio_config_v1";
  const CONFIG_HASH_KEY = "studio_portfolio_config_hash_v1";

  const THEME_PRESETS = {
    "gallery-white": {
      preset: "gallery-white",
      bgColor: "#FFFFFF",
      surfaceColor: "#F6F6F4",
      textColor: "#111111",
      mutedColor: "#666666",
      accentColor: "#E0472E",
      borderColor: "#E6E6E2",
      overlayBg: "rgba(15, 15, 15, 0.86)",
      overlayText: "#FFFFFF"
    },
    "warm-archive": {
      preset: "warm-archive",
      bgColor: "#F6F1E7",
      surfaceColor: "#ECE5D7",
      textColor: "#1D1B18",
      mutedColor: "#6B6257",
      accentColor: "#C84B31",
      borderColor: "#DED5C5",
      overlayBg: "rgba(29, 27, 24, 0.88)",
      overlayText: "#F6F1E7"
    },
    "obsidian-dark": {
      preset: "obsidian-dark",
      bgColor: "#111214",
      surfaceColor: "#1C1E22",
      textColor: "#F5F5F2",
      mutedColor: "#A0A3AA",
      accentColor: "#C9F23D",
      borderColor: "#2A2D33",
      overlayBg: "rgba(10, 10, 12, 0.88)",
      overlayText: "#F5F5F2"
    },
    "electric-studio": {
      preset: "electric-studio",
      bgColor: "#F4F4F1",
      surfaceColor: "#E9E9E3",
      textColor: "#0F172A",
      mutedColor: "#576071",
      accentColor: "#1847B7",
      borderColor: "#DCDCD4",
      overlayBg: "rgba(24, 71, 183, 0.90)",
      overlayText: "#FFFFFF"
    }
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function hashString(str) {
    let hash = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      hash ^= str.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193);
    }
    return (hash >>> 0).toString(16);
  }

  function getBaseConfigHash() {
    try {
      return hashString(JSON.stringify(window.DEFAULT_PORTFOLIO_CONFIG || {}));
    } catch {
      return "0";
    }
  }

  const baseConfigHash = getBaseConfigHash();

  function loadConfig() {
    const base = deepClone(window.DEFAULT_PORTFOLIO_CONFIG);
    // Saat Customizer dinonaktifkan, selalu gunakan config.js sebagai sumber utama
    if (base.site && base.site.showCustomizer === false) {
      return base;
    }
    try {
      const savedHash = localStorage.getItem(CONFIG_HASH_KEY);
      // Jika config.js berubah (atau data lama belum punya hash), reset cache lokal agar tersinkron otomatis
      if (savedHash !== baseConfigHash) {
        localStorage.removeItem(STORAGE_KEY);
        localStorage.setItem(CONFIG_HASH_KEY, baseConfigHash);
        return base;
      }
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...base,
          ...parsed,
          site: {
            ...base.site,
            ...(parsed.site || {}),
            showCustomizer: base.site.showCustomizer
          },
          theme: { ...base.theme, ...(parsed.theme || {}) },
          about: { ...base.about, ...(parsed.about || {}) },
          categories: Array.isArray(parsed.categories) ? parsed.categories : base.categories,
          projects: Array.isArray(parsed.projects) ? parsed.projects : base.projects
        };
      }
    } catch (err) {
      console.warn("Failed to read saved config, using defaults.", err);
    }
    return base;
  }

  let config = loadConfig();
  let activeCategory = "All";
  let currentProjectIndex = -1;
  let editingProjectId = null;

  function saveConfig() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
      localStorage.setItem(CONFIG_HASH_KEY, baseConfigHash);
    } catch (err) {
      showToast("Storage penuh — gunakan URL gambar atau kurangi ukuran upload.");
    }
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ==========================================================================
     THEME APPLICATION
     ========================================================================== */
  function applyTheme() {
    const t = config.theme;
    const root = document.documentElement;
    root.style.setProperty("--bg", t.bgColor);
    root.style.setProperty("--surface", t.surfaceColor);
    root.style.setProperty("--text", t.textColor);
    root.style.setProperty("--muted", t.mutedColor);
    root.style.setProperty("--accent", t.accentColor);
    root.style.setProperty("--border", t.borderColor);
    root.style.setProperty("--overlay-bg", t.overlayBg);
    root.style.setProperty("--overlay-text", t.overlayText);
    root.style.setProperty("--font-heading", `'${t.fontHeading}', sans-serif`);
    root.style.setProperty("--font-body", `'${t.fontBody}', sans-serif`);
    root.style.setProperty("--grid-cols", String(t.gridColumns));
    root.style.setProperty("--grid-gap", `${t.gridGap}px`);
    root.style.setProperty("--card-radius", `${t.cardRadius}px`);
    root.style.setProperty("--card-aspect", t.cardAspect);

    document.body.classList.toggle("captions-always", t.showCaptions === "always");

    document.querySelectorAll(".preset-card").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.preset === t.preset);
    });
  }

  /* ==========================================================================
     RENDER SITE CONTENT
     ========================================================================== */
  function renderSite() {
    const s = config.site;
    document.title = `${s.brandName} — Packaging, Streetwear & Social Media Portfolio`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && s.tagline) {
      metaDesc.setAttribute("content", s.tagline);
    }
    document.getElementById("brandNameText").textContent = s.brandName;
    document.getElementById("brandRoleText").textContent = s.role;
    document.getElementById("availabilityText").textContent = s.availability;
    document.getElementById("heroGreeting").textContent = s.greeting;
    document.getElementById("heroTagline").textContent = s.tagline;
    document.getElementById("heroCtaLabel").textContent = s.ctaLabel;
    document.getElementById("heroEmailBtn").href = `mailto:${s.email}`;
    document.getElementById("footerCopy").textContent = s.copyright;

    document.getElementById("contactEmailDisplay").textContent = s.email;
    document.getElementById("contactLocationDisplay").textContent = s.location;
    document.getElementById("contactStatusDisplay").textContent = s.availability;

    const customizerEnabled = s.showCustomizer !== false && s.showCustomizer !== "false";
    const openStudioBtn = document.getElementById("openStudioBtn");
    if (openStudioBtn) {
      openStudioBtn.hidden = !customizerEnabled;
      openStudioBtn.disabled = !customizerEnabled;
      openStudioBtn.setAttribute("aria-hidden", String(!customizerEnabled));
      openStudioBtn.style.display = customizerEnabled ? "" : "none";
    }
    if (studioDrawer && studioBackdrop) {
      studioDrawer.hidden = !customizerEnabled;
      studioBackdrop.hidden = !customizerEnabled;
      studioDrawer.style.display = customizerEnabled ? "" : "none";
      studioBackdrop.style.display = customizerEnabled ? "" : "none";
      if (!customizerEnabled) {
        studioDrawer.classList.remove("open");
        studioBackdrop.classList.remove("open");
      }
    }

    const socialsWrap = document.getElementById("heroSocials");
    socialsWrap.innerHTML = (s.socials || [])
      .filter((item) => item.label && item.url)
      .map(
        (item) =>
          `<a class="social-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener">${escapeHtml(item.label)}</a>`
      )
      .join("");
  }

  function renderAbout() {
    const a = config.about;
    document.getElementById("aboutHeadline").textContent = a.headline;
    document.getElementById("aboutBio").innerHTML = (a.bio || [])
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");

    document.getElementById("servicesList").innerHTML = (a.services || [])
      .map(
        (svc, i) => `
        <div class="service-item">
          <div class="service-num">0${i + 1}</div>
          <h3>${escapeHtml(svc.title)}</h3>
          <p>${escapeHtml(svc.desc)}</p>
        </div>`
      )
      .join("");

    document.getElementById("clientsList").innerHTML = (a.clients || [])
      .map((c) => `<span>${escapeHtml(c)}</span>`)
      .join("");
  }

  function getFilteredProjects() {
    if (activeCategory === "All") return config.projects;
    return config.projects.filter((p) => p.category === activeCategory);
  }

  function renderFilters() {
    const tabsEl = document.getElementById("filterTabs");
    const countEl = document.getElementById("filterCount");
    const cats = config.categories;
    tabsEl.innerHTML = cats
      .map((cat) => {
        const count =
          cat === "All"
            ? config.projects.length
            : config.projects.filter((p) => p.category === cat).length;
        return `<button class="filter-btn ${activeCategory === cat ? "active" : ""}" data-cat="${escapeHtml(cat)}" type="button">${escapeHtml(cat)} <span style="opacity:0.55; font-size:0.78em;">(${count})</span></button>`;
      })
      .join("");

    const shown = getFilteredProjects().length;
    countEl.textContent = `${shown} project${shown === 1 ? "" : "s"}`;

    tabsEl.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.cat;
        renderFilters();
        renderGrid();
      });
    });
  }

  function renderGrid() {
    const grid = document.getElementById("portfolioGrid");
    const list = getFilteredProjects();

    if (list.length === 0) {
      const msg =
        config.site.showCustomizer === false
          ? "Belum ada proyek di kategori ini."
          : "Belum ada proyek di kategori ini. Buka panel <strong>Customize → Projects</strong> untuk menambah karya baru.";
      grid.innerHTML = `<div class="empty-state">${msg}</div>`;
      return;
    }

    grid.innerHTML = list
      .map((project, idx) => {
        const delay = Math.min(idx * 45, 360);
        return `
          <article class="project-card" tabindex="0" role="button" aria-label="View project ${escapeHtml(project.title)}" data-id="${escapeHtml(project.id)}" style="animation-delay:${delay}ms;">
            <div class="project-media">
              <img src="${escapeHtml(project.cover)}" alt="${escapeHtml(project.title)} — ${escapeHtml(project.category)}" loading="lazy" />
              <div class="project-overlay">
                <div class="overlay-top">
                  <span>${escapeHtml(project.category)}</span>
                  <span>${escapeHtml(project.year)}</span>
                </div>
                <div class="overlay-bottom">
                  <h3 class="overlay-title">${escapeHtml(project.title)}</h3>
                  <p class="overlay-desc">${escapeHtml(project.shortDesc)}</p>
                  <span class="overlay-cta">View Case Study →</span>
                </div>
              </div>
            </div>
            <div class="project-caption-below">
              <span class="caption-title">${escapeHtml(project.title)}</span>
              <span class="caption-meta">${escapeHtml(project.category)} • ${escapeHtml(project.year)}</span>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll(".project-card").forEach((card) => {
      const open = () => openCaseStudyById(card.dataset.id);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function renderAll() {
    applyTheme();
    renderSite();
    renderAbout();
    renderFilters();
    renderGrid();
  }

  /* ==========================================================================
     NAVIGATION VIEWS
     ========================================================================== */
  function switchView(viewName) {
    document.getElementById("workView").classList.toggle("active", viewName === "work");
    document.getElementById("aboutView").classList.toggle("active", viewName === "about");
    document.getElementById("navWorkBtn").classList.toggle("active", viewName === "work");
    document.getElementById("navAboutBtn").classList.toggle("active", viewName === "about");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ==========================================================================
     CASE STUDY MODAL & LIGHTBOX
     ========================================================================== */
  const caseModal = document.getElementById("caseModal");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");

  function openCaseStudyById(id) {
    const idx = config.projects.findIndex((p) => p.id === id);
    if (idx === -1) return;
    currentProjectIndex = idx;
    populateCaseStudy(idx);
    caseModal.classList.add("open");
    caseModal.scrollTop = 0;
    document.body.style.overflow = "hidden";
  }

  function closeCaseStudy() {
    caseModal.classList.remove("open");
    document.body.style.overflow = "";
  }

  function populateCaseStudy(idx) {
    const total = config.projects.length;
    const p = config.projects[idx];
    const prevIdx = (idx - 1 + total) % total;
    const nextIdx = (idx + 1) % total;

    document.getElementById("caseCategory").textContent = p.category;
    document.getElementById("caseTitle").textContent = p.title;
    document.getElementById("caseStory").textContent = p.fullStory || p.shortDesc;
    document.getElementById("caseClient").textContent = p.client || "Personal Project";
    document.getElementById("caseYear").textContent = p.year || "2026";

    document.getElementById("caseDeliverables").innerHTML = (p.deliverables || [])
      .map((d) => `<span class="tag-chip">${escapeHtml(d)}</span>`)
      .join("");

    document.getElementById("casePalette").innerHTML = (p.palette || [])
      .map(
        (hex) =>
          `<span class="swatch-dot" style="background:${escapeHtml(hex)};" title="${escapeHtml(hex)}"></span>`
      )
      .join("");

    const extWrap = document.getElementById("caseExternalWrap");
    const extLink = document.getElementById("caseExternalLink");
    if (p.externalUrl) {
      extWrap.style.display = "block";
      extLink.href = p.externalUrl;
    } else {
      extWrap.style.display = "none";
    }

    const images = p.gallery && p.gallery.length ? p.gallery : [p.cover];
    const galleryEl = document.getElementById("caseGallery");
    galleryEl.innerHTML = images
      .map(
        (src) =>
          `<img class="case-gallery-img" src="${escapeHtml(src)}" alt="${escapeHtml(p.title)}" />`
      )
      .join("");

    galleryEl.querySelectorAll(".case-gallery-img").forEach((img) => {
      img.addEventListener("click", () => {
        lightboxImg.src = img.src;
        lightbox.classList.add("open");
      });
    });

    document.getElementById("casePrevTitle").textContent = config.projects[prevIdx].title;
    document.getElementById("caseNextTitle").textContent = config.projects[nextIdx].title;
  }

  function stepProject(delta) {
    if (!config.projects.length) return;
    currentProjectIndex = (currentProjectIndex + delta + config.projects.length) % config.projects.length;
    populateCaseStudy(currentProjectIndex);
    caseModal.scrollTop = 0;
  }

  /* ==========================================================================
     STUDIO CUSTOMIZER DRAWER
     ========================================================================== */
  const studioDrawer = document.getElementById("studioDrawer");
  const studioBackdrop = document.getElementById("studioBackdrop");

  function openStudio() {
    if (config.site.showCustomizer === false) return;
    syncStudioInputs();
    renderProjectManager();
    studioDrawer.classList.add("open");
    studioBackdrop.classList.add("open");
  }

  function closeStudio() {
    studioDrawer.classList.remove("open");
    studioBackdrop.classList.remove("open");
  }

  function syncStudioInputs() {
    const s = config.site;
    const t = config.theme;
    const a = config.about;

    document.getElementById("stBrandName").value = s.brandName;
    document.getElementById("stRole").value = s.role;
    document.getElementById("stGreeting").value = s.greeting;
    document.getElementById("stTagline").value = s.tagline;
    document.getElementById("stEmail").value = s.email;
    document.getElementById("stLocation").value = s.location;
    document.getElementById("stAvailability").value = s.availability;
    document.getElementById("stCtaLabel").value = s.ctaLabel;
    document.getElementById("stCopyright").value = s.copyright;

    document.getElementById("stAboutHeadline").value = a.headline;
    document.getElementById("stAboutBio").value = (a.bio || []).join("\n\n");
    document.getElementById("stClients").value = (a.clients || []).join(", ");

    document.getElementById("stBgColor").value = t.bgColor;
    document.getElementById("stTextColor").value = t.textColor;
    document.getElementById("stAccentColor").value = t.accentColor;
    document.getElementById("stSurfaceColor").value = t.surfaceColor;
    document.getElementById("stFontHeading").value = t.fontHeading;
    document.getElementById("stFontBody").value = t.fontBody;
    document.getElementById("stGridCols").value = String(t.gridColumns);
    document.getElementById("stGridGap").value = String(t.gridGap);
    document.getElementById("stGridGapVal").textContent = `${t.gridGap}px`;
    document.getElementById("stCardRadius").value = String(t.cardRadius);
    document.getElementById("stCardRadiusVal").textContent = `${t.cardRadius}px`;
    document.getElementById("stCardAspect").value = t.cardAspect;
    document.getElementById("stShowCaptions").value = t.showCaptions;

    renderSocialsEditor();
  }

  function renderSocialsEditor() {
    const wrap = document.getElementById("stSocialsEditor");
    wrap.innerHTML = (config.site.socials || [])
      .map(
        (soc, idx) => `
        <div style="display:grid; grid-template-columns:100px 1fr; gap:8px;">
          <input class="field-input" data-soc-idx="${idx}" data-soc-key="label" value="${escapeHtml(soc.label)}" placeholder="Label" />
          <input class="field-input" data-soc-idx="${idx}" data-soc-key="url" value="${escapeHtml(soc.url)}" placeholder="https://..." />
        </div>`
      )
      .join("");

    wrap.querySelectorAll("input").forEach((input) => {
      input.addEventListener("input", () => {
        const i = Number(input.dataset.socIdx);
        const k = input.dataset.socKey;
        config.site.socials[i][k] = input.value;
        saveConfig();
        renderSite();
      });
    });
  }

  function bindBrandInputs() {
    const mapSite = {
      stBrandName: "brandName",
      stRole: "role",
      stGreeting: "greeting",
      stTagline: "tagline",
      stEmail: "email",
      stLocation: "location",
      stAvailability: "availability",
      stCtaLabel: "ctaLabel",
      stCopyright: "copyright"
    };

    Object.entries(mapSite).forEach(([elId, key]) => {
      document.getElementById(elId).addEventListener("input", (e) => {
        config.site[key] = e.target.value;
        saveConfig();
        renderSite();
      });
    });

    document.getElementById("stAboutHeadline").addEventListener("input", (e) => {
      config.about.headline = e.target.value;
      saveConfig();
      renderAbout();
    });

    document.getElementById("stAboutBio").addEventListener("input", (e) => {
      config.about.bio = e.target.value
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean);
      saveConfig();
      renderAbout();
    });

    document.getElementById("stClients").addEventListener("input", (e) => {
      config.about.clients = e.target.value
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean);
      saveConfig();
      renderAbout();
    });
  }

  function bindStyleInputs() {
    document.querySelectorAll(".preset-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        const preset = THEME_PRESETS[btn.dataset.preset];
        if (!preset) return;
        config.theme = { ...config.theme, ...preset };
        saveConfig();
        applyTheme();
        syncStudioInputs();
        showToast(`Tema diubah ke ${btn.textContent.trim()}`);
      });
    });

    const colorMap = {
      stBgColor: "bgColor",
      stTextColor: "textColor",
      stAccentColor: "accentColor",
      stSurfaceColor: "surfaceColor"
    };
    Object.entries(colorMap).forEach(([elId, key]) => {
      document.getElementById(elId).addEventListener("input", (e) => {
        config.theme[key] = e.target.value;
        config.theme.preset = "custom";
        saveConfig();
        applyTheme();
      });
    });

    document.getElementById("stFontHeading").addEventListener("change", (e) => {
      config.theme.fontHeading = e.target.value;
      saveConfig();
      applyTheme();
    });
    document.getElementById("stFontBody").addEventListener("change", (e) => {
      config.theme.fontBody = e.target.value;
      saveConfig();
      applyTheme();
    });
    document.getElementById("stGridCols").addEventListener("change", (e) => {
      config.theme.gridColumns = Number(e.target.value);
      saveConfig();
      applyTheme();
    });
    document.getElementById("stGridGap").addEventListener("input", (e) => {
      config.theme.gridGap = Number(e.target.value);
      document.getElementById("stGridGapVal").textContent = `${e.target.value}px`;
      saveConfig();
      applyTheme();
    });
    document.getElementById("stCardRadius").addEventListener("input", (e) => {
      config.theme.cardRadius = Number(e.target.value);
      document.getElementById("stCardRadiusVal").textContent = `${e.target.value}px`;
      saveConfig();
      applyTheme();
    });
    document.getElementById("stCardAspect").addEventListener("change", (e) => {
      config.theme.cardAspect = e.target.value;
      saveConfig();
      applyTheme();
    });
    document.getElementById("stShowCaptions").addEventListener("change", (e) => {
      config.theme.showCaptions = e.target.value;
      saveConfig();
      applyTheme();
    });
  }

  /* ==========================================================================
     PROJECT MANAGER (CRUD + Upload Local Image)
     ========================================================================== */
  function renderProjectManager() {
    document.getElementById("pmCount").textContent = String(config.projects.length);
    const listEl = document.getElementById("pmList");

    listEl.innerHTML = config.projects
      .map(
        (p, idx) => `
        <div class="pm-item">
          <img class="pm-thumb" src="${escapeHtml(p.cover)}" alt="" />
          <div class="pm-info">
            <div class="pm-title">${escapeHtml(p.title)}</div>
            <div class="pm-sub">${escapeHtml(p.category)} • ${escapeHtml(p.year)}</div>
          </div>
          <div class="pm-actions">
            <button class="pm-icon-btn" data-act="up" data-idx="${idx}" title="Move Up" type="button">↑</button>
            <button class="pm-icon-btn" data-act="down" data-idx="${idx}" title="Move Down" type="button">↓</button>
            <button class="pm-icon-btn" data-act="edit" data-id="${escapeHtml(p.id)}" title="Edit" type="button">✎</button>
            <button class="pm-icon-btn del" data-act="del" data-id="${escapeHtml(p.id)}" title="Delete" type="button">×</button>
          </div>
        </div>`
      )
      .join("");

    listEl.querySelectorAll(".pm-icon-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = btn.dataset.act;
        if (act === "up" || act === "down") {
          const i = Number(btn.dataset.idx);
          const swap = act === "up" ? i - 1 : i + 1;
          if (swap < 0 || swap >= config.projects.length) return;
          const tmp = config.projects[i];
          config.projects[i] = config.projects[swap];
          config.projects[swap] = tmp;
          saveConfig();
          renderProjectManager();
          renderGrid();
        } else if (act === "edit") {
          openProjectEditor(btn.dataset.id);
        } else if (act === "del") {
          if (confirm("Hapus proyek ini dari portofolio?")) {
            config.projects = config.projects.filter((p) => p.id !== btn.dataset.id);
            if (editingProjectId === btn.dataset.id) closeProjectEditor();
            saveConfig();
            renderProjectManager();
            renderFilters();
            renderGrid();
            showToast("Proyek dihapus");
          }
        }
      });
    });
  }

  function closeProjectEditor() {
    editingProjectId = null;
    const box = document.getElementById("projectEditorContainer");
    box.style.display = "none";
    box.innerHTML = "";
  }

  function openProjectEditor(id) {
    const isNew = !id;
    const project = isNew
      ? {
          id: "project-" + Date.now(),
          title: "New Design Project",
          category: config.categories.find((c) => c !== "All") || "Packaging Design",
          year: "2026",
          client: "Brand Name",
          shortDesc: "Deskripsi singkat proyek yang muncul saat hover.",
          fullStory: "Ceritakan konsep, tantangan desain, dan solusi visual proyek ini.",
          deliverables: ["Art Direction", "Print Ready"],
          palette: ["#111111", "#E0472E", "#F2B705", "#FFFFFF"],
          cover: "assets/pkg-coffee-roast.jpg",
          gallery: ["assets/pkg-coffee-roast.jpg"],
          externalUrl: ""
        }
      : deepClone(config.projects.find((p) => p.id === id));

    editingProjectId = project.id;
    const box = document.getElementById("projectEditorContainer");
    box.style.display = "block";

    const catOptions = config.categories
      .filter((c) => c !== "All")
      .map(
        (c) => `<option value="${escapeHtml(c)}" ${project.category === c ? "selected" : ""}>${escapeHtml(c)}</option>`
      )
      .join("");

    box.innerHTML = `
      <div class="project-editor-box">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong style="font-size:0.86rem;">${isNew ? "Tambah Proyek Baru" : "Edit Proyek"}</strong>
          <button type="button" id="peCancelTop" style="font-size:0.8rem; color:#666;">Batal</button>
        </div>
        <div class="field-group">
          <label>Judul Proyek</label>
          <input class="field-input" id="peTitle" value="${escapeHtml(project.title)}" />
        </div>
        <div style="display:grid; grid-template-columns:1fr 90px; gap:8px;">
          <div class="field-group">
            <label>Kategori</label>
            <select class="field-select" id="peCategory">${catOptions}</select>
          </div>
          <div class="field-group">
            <label>Tahun</label>
            <input class="field-input" id="peYear" value="${escapeHtml(project.year)}" />
          </div>
        </div>
        <div class="field-group">
          <label>Client</label>
          <input class="field-input" id="peClient" value="${escapeHtml(project.client)}" />
        </div>
        <div class="field-group">
          <label>Gambar Cover (URL atau Upload File)</label>
          <div class="upload-row">
            <input class="field-input" id="peCover" value="${escapeHtml(project.cover)}" placeholder="assets/... atau https://..." />
            <label class="upload-label">
              Upload
              <input type="file" id="peCoverFile" accept="image/*" style="display:none;" />
            </label>
          </div>
        </div>
        <div class="field-group">
          <label>Deskripsi Singkat (Overlay Hover)</label>
          <textarea class="field-textarea" id="peShort" style="min-height:60px;">${escapeHtml(project.shortDesc)}</textarea>
        </div>
        <div class="field-group">
          <label>Cerita Lengkap (Case Study)</label>
          <textarea class="field-textarea" id="peStory" style="min-height:84px;">${escapeHtml(project.fullStory)}</textarea>
        </div>
        <div class="field-group">
          <label>Deliverables (pisahkan koma)</label>
          <input class="field-input" id="peDeliverables" value="${escapeHtml((project.deliverables || []).join(", "))}" />
        </div>
        <div class="field-group">
          <label>Color Palette (hex, pisahkan koma)</label>
          <input class="field-input" id="pePalette" value="${escapeHtml((project.palette || []).join(", "))}" />
        </div>
        <div class="field-group">
          <label>Galeri Tambahan (1 URL per baris)</label>
          <textarea class="field-textarea" id="peGallery" style="min-height:60px;">${escapeHtml((project.gallery || []).join("\n"))}</textarea>
        </div>
        <div class="field-group">
          <label>Link Eksternal (opsional)</label>
          <input class="field-input" id="peExternal" value="${escapeHtml(project.externalUrl || "")}" placeholder="https://behance.net/..." />
        </div>
        <div style="display:flex; gap:8px;">
          <button class="btn-primary" id="peSaveBtn" type="button" style="flex:1;">Simpan Proyek</button>
          <button class="btn-secondary" id="peCancelBtn" type="button">Batal</button>
        </div>
      </div>
    `;

    document.getElementById("peCancelTop").addEventListener("click", closeProjectEditor);
    document.getElementById("peCancelBtn").addEventListener("click", closeProjectEditor);

    document.getElementById("peCoverFile").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        document.getElementById("peCover").value = reader.result;
        showToast("Gambar cover siap disimpan!");
      };
      reader.readAsDataURL(file);
    });

    document.getElementById("peSaveBtn").addEventListener("click", () => {
      const coverVal = document.getElementById("peCover").value.trim() || "assets/pkg-coffee-roast.jpg";
      const galleryLines = document
        .getElementById("peGallery")
        .value.split("\n")
        .map((s) => s.trim())
        .filter(Boolean);

      const updated = {
        ...project,
        title: document.getElementById("peTitle").value.trim() || "Untitled Project",
        category: document.getElementById("peCategory").value,
        year: document.getElementById("peYear").value.trim() || "2026",
        client: document.getElementById("peClient").value.trim(),
        cover: coverVal,
        shortDesc: document.getElementById("peShort").value.trim(),
        fullStory: document.getElementById("peStory").value.trim(),
        deliverables: document
          .getElementById("peDeliverables")
          .value.split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        palette: document
          .getElementById("pePalette")
          .value.split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        gallery: galleryLines.length ? galleryLines : [coverVal],
        externalUrl: document.getElementById("peExternal").value.trim()
      };

      if (isNew) {
        config.projects.unshift(updated);
      } else {
        const i = config.projects.findIndex((p) => p.id === project.id);
        if (i !== -1) config.projects[i] = updated;
      }

      saveConfig();
      closeProjectEditor();
      renderProjectManager();
      renderFilters();
      renderGrid();
      showToast(isNew ? "Proyek baru ditambahkan!" : "Proyek diperbarui!");
    });
  }

  /* ==========================================================================
     EXPORT / IMPORT / RESET
     ========================================================================== */
  function bindDataActions() {
    document.getElementById("exportJsonBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(config, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "portfolio-config.json";
      a.click();
      URL.revokeObjectURL(url);
      showToast("Backup portfolio-config.json diunduh!");
    });

    document.getElementById("copyConfigJsBtn").addEventListener("click", async () => {
      const code = `window.DEFAULT_PORTFOLIO_CONFIG = ${JSON.stringify(config, null, 2)};\n`;
      try {
        await navigator.clipboard.writeText(code);
        showToast("Kode config.js berhasil disalin!");
      } catch {
        showToast("Gagal menyalin otomatis. Gunakan tombol Download JSON.");
      }
    });

    document.getElementById("importJsonInput").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          config = parsed;
          saveConfig();
          renderAll();
          syncStudioInputs();
          renderProjectManager();
          showToast("Konfigurasi berhasil di-import!");
        } catch {
          showToast("File JSON tidak valid.");
        }
      };
      reader.readAsText(file);
    });

    document.getElementById("resetConfigBtn").addEventListener("click", () => {
      if (confirm("Reset seluruh teks, tema, dan proyek kembali ke desain default?")) {
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem(CONFIG_HASH_KEY);
        config = deepClone(window.DEFAULT_PORTFOLIO_CONFIG);
        activeCategory = "All";
        closeProjectEditor();
        renderAll();
        syncStudioInputs();
        renderProjectManager();
        showToast("Portofolio di-reset ke default.");
      }
    });
  }

  /* ==========================================================================
     INIT & EVENT LISTENERS
     ========================================================================== */
  function init() {
    renderAll();

    // Navigation
    document.getElementById("brandLink").addEventListener("click", (e) => {
      e.preventDefault();
      switchView("work");
    });
    document.getElementById("navWorkBtn").addEventListener("click", () => switchView("work"));
    document.getElementById("navAboutBtn").addEventListener("click", () => switchView("about"));

    // Back to top
    document.getElementById("backToTopBtn").addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Copy email
    document.getElementById("copyEmailBtn").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(config.site.email);
        showToast("Email disalin ke clipboard!");
      } catch {
        showToast(config.site.email);
      }
    });

    // Contact form
    document.getElementById("contactForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("cfName").value.trim();
      const service = document.getElementById("cfService").value;
      const msg = document.getElementById("cfMessage").value.trim();
      showToast(`Terima kasih ${name}! Brief untuk ${service} siap dikirim.`);
      const subject = encodeURIComponent(`Project Inquiry: ${service} — ${name}`);
      const body = encodeURIComponent(`${msg}\n\n— ${name}`);
      const mailtoLink = document.createElement("a");
      mailtoLink.href = `mailto:${config.site.email}?subject=${subject}&body=${body}`;
      mailtoLink.click();
      e.target.reset();
    });

    // Case Study modal controls
    document.getElementById("caseCloseBtn").addEventListener("click", closeCaseStudy);
    document.getElementById("casePrevBtn").addEventListener("click", () => stepProject(-1));
    document.getElementById("caseNextBtn").addEventListener("click", () => stepProject(1));
    document.getElementById("casePrevFooter").addEventListener("click", () => stepProject(-1));
    document.getElementById("caseNextFooter").addEventListener("click", () => stepProject(1));

    // Lightbox
    lightbox.addEventListener("click", () => lightbox.classList.remove("open"));

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (lightbox.classList.contains("open")) {
          lightbox.classList.remove("open");
        } else if (caseModal.classList.contains("open")) {
          closeCaseStudy();
        } else if (studioDrawer.classList.contains("open")) {
          closeStudio();
        }
      } else if (caseModal.classList.contains("open")) {
        if (e.key === "ArrowLeft") stepProject(-1);
        if (e.key === "ArrowRight") stepProject(1);
      }
    });

    // Studio Drawer open/close
    document.getElementById("openStudioBtn").addEventListener("click", openStudio);
    document.getElementById("closeStudioBtn").addEventListener("click", closeStudio);
    studioBackdrop.addEventListener("click", closeStudio);

    // Studio tabs
    document.querySelectorAll(".studio-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".studio-tab").forEach((t) => t.classList.remove("active"));
        document.querySelectorAll(".studio-panel").forEach((p) => p.classList.remove("active"));
        tab.classList.add("active");
        document.getElementById(`panel-${tab.dataset.tab}`).classList.add("active");
      });
    });

    // Add project button
    document.getElementById("addNewProjectBtn").addEventListener("click", () => openProjectEditor(null));

    bindBrandInputs();
    bindStyleInputs();
    bindDataActions();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
