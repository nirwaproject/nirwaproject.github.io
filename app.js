// Nirwa Space — Warm Monograph Portfolio App
// Reads data/projects.json (with inline fallback for direct file:// previews)

const FALLBACK_DATA = {
  studio: "Nirwa Space",
  projects: [
    {
      slug: "rumah-nusantara",
      index: "01",
      status: "featured",
      category: "Competition · Residential",
      year: "2025",
      title: "Rumah Nusantara — BTN Housing Competition",
      shortTitle: "Rumah Nusantara",
      subtitle: "BTN Nusantara Housing Competition · A contemporary tropical residence rooted in Indonesian spatial warmth, natural ventilation, and affordable modular craft.",
      summary: "A compact, breathable Indonesian residence centered around a sunlit inner garden spine. Designed to balance passive tropical cooling, warm local materiality, and affordable structural modularity.",
      specs: "Residential · 2025 · AutoCAD / SketchUp / Enscape",
      homeImage: "./assets/images/rumah-nusantara-entrance.jpg",
      heroImage: "./assets/images/rumah-nusantara-elevation.jpg",
      metadata: [
        { label: "Typology", value: "Residential Housing" },
        { label: "Program", value: "BTN Competition 2025" },
        { label: "Strategy", value: "Passive Tropical Cooling" },
        { label: "Tools", value: "AutoCAD · SketchUp · Enscape" }
      ],
      narratives: [
        {
          eyebrow: "01 / Context & Brief",
          heading: "Reimagining affordable Nusantara housing for humid tropical climates.",
          body: "Compact urban plots often sacrifice daylight and airflow. Rumah Nusantara responds by carving an internal green court that pulls cool air across the living spine while shielding the facade with deep eaves and warm timber screens."
        },
        {
          eyebrow: "02 / Material & Tectonic Approach",
          heading: "Honest local materials paired with a disciplined structural grid.",
          body: "A clean modular column grid minimizes construction waste and simplifies future expansion, while textured plaster, natural timber louvers, and shaded thresholds create a calm, timeless domestic atmosphere."
        }
      ],
      plates: [
        { src: "./assets/images/rumah-nusantara-hero.jpg", caption: "Plate 01 — Golden-Hour Street Perspective & Neighborhood Threshold" },
        { src: "./assets/images/rumah-nusantara-entrance.jpg", caption: "Plate 02 — Shaded Timber Soffit & Tactile Entry Detail" },
        { src: "./assets/images/rumah-nusantara-aerial.jpg", caption: "Plate 03 — Aerial Cluster Massing & Tropical Roof Rhythm" },
        { src: "./assets/images/rumah-nusantara-corridor.jpg", caption: "Plate 04 — Neighborhood Street Corridor & Human Scale" },
        { src: "./assets/images/rumah-nusantara-enscape-1.png", caption: "Plate 05 — Enscape Architectural Perspective Study" },
        { src: "./assets/images/rumah-nusantara-enscape-2.png", caption: "Plate 06 — Enscape Front Elevation & Material Study" }
      ]
    },
    {
      slug: "modern-market",
      index: "02",
      status: "upcoming",
      category: "Public & Commercial · Upcoming",
      year: "2025",
      title: "Modern Market",
      summary: "A contemporary tropical market reimagining Indonesia’s traditional communal trading culture through shaded public plazas, natural cross-ventilation, and a clear structural rhythm."
    },
    {
      slug: "vertical-kampung",
      index: "03",
      status: "upcoming",
      category: "Urban Housing · Upcoming",
      year: "2025",
      title: "Vertical Kampung",
      summary: "A high-density vertical living concept that preserves the warmth, shared corridors, and social fabric of Indonesian kampung life within a breathable, climate-responsive stack."
    }
  ]
};

let projects = [];
let lightboxItems = [];
let lightboxIndex = 0;

const homeView = document.getElementById("home-view");
const caseStudyView = document.getElementById("case-study-view");
const header = document.querySelector(".site-header");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 12);
});

async function loadProjects() {
  try {
    const res = await fetch("./data/projects.json");
    if (!res.ok) throw new Error("fetch failed");
    const data = await res.json();
    projects = data.projects || FALLBACK_DATA.projects;
  } catch {
    projects = FALLBACK_DATA.projects;
  }
  renderHomeWorks();
  handleRoute();
}

function renderHomeWorks() {
  const featured = projects.find(p => p.status === "featured") || projects[0];
  const others = projects.filter(p => p.slug !== featured.slug);

  const featuredEl = document.getElementById("featured-project");
  featuredEl.innerHTML = `
    <article class="featured-spread">
      <div class="featured-text">
        <p class="eyebrow">Selected Work ${featured.index} · ${featured.category}</p>
        <h3>${featured.title}</h3>
        <p class="summary">${featured.summary}</p>
        <p class="specs">${featured.specs}</p>
        <button class="editorial-link" data-open-project="${featured.slug}">
          Read Case Study <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
      <div class="featured-media">
        <button class="plate-trigger" data-open-project="${featured.slug}" aria-label="Open ${featured.shortTitle} case study">
          <img src="${featured.homeImage}" alt="${featured.title}" />
        </button>
      </div>
    </article>
  `;

  const moreEl = document.getElementById("more-projects");
  moreEl.innerHTML = others.map(p => `
    <article class="work-card">
      <div class="work-card-thumb">
        ${p.homeImage ? `<img src="${p.homeImage}" alt="${p.title}" />` : `<span>In Progress · Archive Slot ${p.index}</span>`}
      </div>
      <div class="work-card-meta">
        <span>${p.index} / ${p.category}</span>
        <span>${p.year}</span>
      </div>
      <h3>${p.title}</h3>
      <p>${p.summary}</p>
    </article>
  `).join("");
}

function openCaseStudy(slug) {
  const p = projects.find(item => item.slug === slug);
  if (!p) return showHome();

  caseStudyView.innerHTML = `
    <article class="case-study">
      <div class="container">
        <button class="back-btn" id="back-home-btn">&larr; Back to Selected Works</button>
        <h1 class="case-title">${p.shortTitle || p.title}</h1>
        <p class="case-subtitle">${p.subtitle || p.summary}</p>

        <figure class="case-hero-img" style="margin:0;">
          <button class="plate-trigger" data-lightbox-src="${p.heroImage}" data-lightbox-caption="${p.shortTitle} — Primary Elevation">
            <img src="${p.heroImage}" alt="${p.title} Elevation" />
          </button>
        </figure>

        <div class="meta-strip">
          ${(p.metadata || []).map(m => `
            <div class="meta-cell">
              <div class="meta-label">${m.label}</div>
              <div class="meta-value">${m.value}</div>
            </div>
          `).join("")}
        </div>

        <div class="narrative-grid">
          ${(p.narratives || []).map(n => `
            <div class="narrative-col">
              <p class="eyebrow">${n.eyebrow}</p>
              <h3>${n.heading}</h3>
              <p>${n.body}</p>
            </div>
          `).join("")}
        </div>

        <div class="plates-grid">
          ${(p.plates || []).map(pl => `
            <figure class="plate-card">
              <button class="plate-trigger" data-lightbox-src="${pl.src}" data-lightbox-caption="${pl.caption}">
                <img src="${pl.src}" alt="${pl.caption}" loading="lazy" />
              </button>
              <figcaption class="plate-caption"><span>${pl.caption}</span></figcaption>
            </figure>
          `).join("")}
        </div>
      </div>
    </article>
  `;

  homeView.classList.add("hidden");
  caseStudyView.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "instant" });

  document.getElementById("back-home-btn").addEventListener("click", () => {
    window.location.hash = "#works";
  });
}

function showHome(scrollTarget) {
  caseStudyView.classList.add("hidden");
  homeView.classList.remove("hidden");
  if (scrollTarget) {
    const el = document.querySelector(scrollTarget);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function handleRoute() {
  const hash = window.location.hash || "";
  if (hash.startsWith("#project/")) {
    const slug = hash.replace("#project/", "");
    openCaseStudy(slug);
  } else {
    const target = ["#works", "#about", "#contact", "#home"].includes(hash) ? hash : null;
    showHome(target);
  }
}

window.addEventListener("hashchange", handleRoute);

// Lightbox logic
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lightbox-img");
const lbCap = document.getElementById("lightbox-caption");

function openLightbox(src, caption) {
  const triggers = [...document.querySelectorAll("[data-lightbox-src]")].filter(el => el.offsetParent !== null);
  lightboxItems = triggers.map(el => ({ src: el.dataset.lightboxSrc, caption: el.dataset.lightboxCaption || "" }));
  lightboxIndex = Math.max(0, lightboxItems.findIndex(i => i.src === src));
  updateLightbox();
  lightbox.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function updateLightbox() {
  const item = lightboxItems[lightboxIndex];
  if (!item) return;
  lbImg.src = item.src;
  lbImg.alt = item.caption;
  lbCap.textContent = item.caption;
}

function closeLightbox() {
  lightbox.classList.add("hidden");
  document.body.style.overflow = "";
}

document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
document.getElementById("lightbox-prev").addEventListener("click", () => {
  lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
  updateLightbox();
});
document.getElementById("lightbox-next").addEventListener("click", () => {
  lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
  updateLightbox();
});
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (lightbox.classList.contains("hidden")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") document.getElementById("lightbox-prev").click();
  if (e.key === "ArrowRight") document.getElementById("lightbox-next").click();
});

// Delegated click handler for project links & lightbox triggers
document.addEventListener("click", (e) => {
  const openBtn = e.target.closest("[data-open-project]");
  if (openBtn) {
    window.location.hash = `#project/${openBtn.dataset.openProject}`;
    return;
  }
  const lbBtn = e.target.closest("[data-lightbox-src]");
  if (lbBtn) {
    openLightbox(lbBtn.dataset.lightboxSrc, lbBtn.dataset.lightboxCaption);
  }
});

loadProjects();
