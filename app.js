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
      status: "published",
      category: "Public & Commercial · Studio 04",
      year: "2026",
      title: "Pasar Jerakah — Modern Tropical Market",
      shortTitle: "Pasar Jerakah",
      subtitle: "Revitalisasi Pasar Jerakah, Purwoyoso, Ngaliyan, Semarang Barat (Site 2,629 m² · KDB 60% · KLB 1.2 · KDH 30%) · Reimagining a congested Pantura–Ngaliyan junction market into a calm, luminous two-story tropical market rooted in Javanese Batik Kawung craft, separated visitor–logistics circulation, and natural cross-ventilation.",
      summary: "A 2,629 m² contemporary tropical public market at the Pantura–Ngaliyan junction in West Semarang (KDB 60%, KLB 1.2, KDH 30%) resolving drainage, traffic bottlenecks, and cramped aisles through a Batik Kawung facade, sunlit atrium, and clear two-story zoning.",
      specs: "Public Market · 2026 · 2,629 m² · KDB 60% · KLB 1.2 · KDH 30%",
      homeImage: "./assets/images/pasar-jerakah-hero.jpg",
      heroImage: "./assets/images/pasar-jerakah-hero.jpg",
      heroCaption: "Plate 01 — Foggy Morning Street Perspective & Batik Kawung Facade (Jl. Raya Walisongo – Simpang Ngaliyan · Site 2,629 m² · Semarang, 2026)",
      metadata: [
        { label: "Site Area", value: "2,629 m² (Purwoyoso, Ngaliyan, Semarang)" },
        { label: "Regulation", value: "KDB 60% · KLB 1.2 · KDH 30%" },
        { label: "Program", value: "2-Story Market · Retail, Produce, Meat & Foodcourt" },
        { label: "Design Pillars", value: "Batik Kawung · Adaptive Massing · Atrium Cooling" }
      ],
      narratives: [
        {
          eyebrow: "01 / Site Context & Existing Challenges",
          heading: "Resolving drainage, junction congestion, and cramped market aisles.",
          body: "Positioned directly at the busy Pantura national road and Ngaliyan collector junction in Purwoyoso, West Semarang (2,629 m² trapezoidal plot), the existing Pasar Jerakah faced three persistent urban issues: suboptimal drainage causing localized ponding around the perimeter, severe traffic bottlenecks from slowing vehicles along the junction, and inefficient interior stall layouts creating narrow alleys and unused dead corners. The revitalization reorganizes the entire plot within KDB 60%, KLB 1.2, and KDH 30% limits so commerce, pedestrians, and water infiltration coexist cleanly."
        },
        {
          eyebrow: "02 / Design Concepts, Massing & Circulation Strategy",
          heading: "Four design pillars shaping an adaptive, luminous market in Javanese Kawung craft.",
          body: "Guided by four core principles — Cultural Contextuality (a perforated teak Batik Kawung secondary skin celebrating Javanese heritage), Adaptive & Responsive planning for the asymmetrical trapezoidal site, Optimal Circulation cleanly separating shopper entries from service loading docks, and Natural Daylight & Ventilation — the massing evolves from an efficient gridded Base Mass through strategic Subtract cuts (shaded terraces and a central garden atrium) into a two-story Leveling volume topped by a welcoming public foodcourt."
        }
      ],
      kpis: [
        { value: "2,629 m²", title: "Trapezoidal Junction Site", desc: "Purwoyoso, Ngaliyan, Semarang · Pantura–Ngaliyan Corridor", accent: "#8C5A3C" },
        { value: "60% · 1.2", title: "KDB & KLB Regulations", desc: "Disciplined modular market grid framed by shaded terraces", accent: "#24201D" },
        { value: "30% KDH", title: "Green & Drainage Target", desc: "Permeable plazas, Indonesian shade trees & atrium pond", accent: "#5E7153" },
        { value: "2 Floors", title: "Separated Vertical Zoning", desc: "Lt. 1 Baju, Snack, Sayur & Loading · Lt. 2 Daging & Foodcourt", accent: "#C48438" }
      ],
      zoningDiagram: {
        eyebrow: "03 / Spatial Program & Massing Transformation",
        heading: "Exploded Vertical Zoning & 3-Stage Massing",
        meta: "Site 2,629 m² · KDB 60% · KLB 1.2 · KDH 30% · 2 Floors",
        src: "./assets/images/pasar-jerakah-zoning-massing.svg",
        caption: "Exploded Vertical Zoning & Massing Transformation (Base Mass → Subtract → Leveling) — Pasar Jerakah, Semarang Barat",
        layers: [
          { title: "04 · Massing Transformation", desc: "Base Mass (grid efficiency) → Subtract (terraces & atrium void) → Leveling (2-story Batik Kawung facade)", color: "#24201D" },
          { title: "03 · Lantai 2 — Meat & Foodcourt", desc: "Hygienic two-sided Los Daging / Basah zone paired with an open public Foodcourt behind the Kawung screen", color: "#8C5A3C" },
          { title: "02 · Lantai 1 — Retail, Produce & Logistics", desc: "Entrance fashion kiosks, traditional snacks, central Los Sayur around the garden atrium, and dedicated loading dock", color: "#C48438" },
          { title: "01 · Area Tapak (KDB 60% · KDH 30%)", desc: "Trapezoidal plot balancing buildable footprint, organized parking, stormwater infiltration, and shaded public walkways", color: "#5E7153" }
        ]
      },
      platesHeader: {
        eyebrow: "04 / Atmospheric Visualization",
        heading: "Foggy Morning Exteriors & Sunlit Interiors",
        meta: "06 Selected Plates · Exterior & Interior"
      },
      plates: [
        { src: "./assets/images/pasar-jerakah-ext-entrance.jpg", caption: "Plate 02 — Shaded South Pedestrian Terrace & Cantilevered Canopy (Foggy Morning)" },
        { src: "./assets/images/pasar-jerakah-ext-west.jpg", caption: "Plate 03 — West Entrance & Louvered Glass Stairwell (Simpang Jerakah)" },
        { src: "./assets/images/pasar-jerakah-ext-east.jpg", caption: "Plate 04 — East Curved Batik Kawung Screen & Accessibility Ramp" },
        { src: "./assets/images/pasar-jerakah-int-atrium.jpg", caption: "Plate 05 — Central Atrium Garden Pond, Ketapang Tree & Los Sayur (Lt. 1)" },
        { src: "./assets/images/pasar-jerakah-int-corridor.jpg", caption: "Plate 06 — Sunlit Market Corridor: Fresh Produce & Jajanan Pasar (Lt. 1)" },
        { src: "./assets/images/pasar-jerakah-int-daging.jpg", caption: "Plate 07 — Clean Modern Two-Sided Butcher Corridor / Los Daging (Lt. 2)" }
      ]
    },
    {
      slug: "vertical-kampung",
      index: "03",
      status: "published",
      category: "Urban Housing · SPA BLM (SAR. 5106)",
      year: "2026",
      title: "Kampung Vertikal Sekayu",
      shortTitle: "Kampung Vertikal Sekayu",
      subtitle: "Studio Perancangan Arsitektur Bangunan, Lingkungan & Manusia (SPA BLM · SAR. 5106 – 8 SKS, Gasal 2026) · Reimagining Kampung Sekayu (±150 KK on a 3,017.99 m² urban plot) into a resilient ≥26 m vertical kampung that resolves density, sanitation, stormwater, disaster mitigation, and microclimate without displacing original residents.",
      summary: "A ±10,000 m² vertical kampung on a 3,017.99 m² Kampung Sekayu plot (KDB 80%, KLB 2.4, RTH 40%, KDH 20%, ≥26 m) preserving guyub social corridors, UMKM livelihoods, and Masjid Sekayu heritage.",
      specs: "Urban Housing · 2026 · 3,017.99 m² · ±10,000 m² GFA · RTH 40%",
      homeImage: "./assets/images/sekayu-hero-sw.jpg",
      heroImage: "./assets/images/sekayu-hero-sw.jpg",
      heroCaption: "Plate 01 — Foggy Morning Street Perspective & Kampung Sekayu Context (Jl. Sekayu Raya · Site 3,017.99 m² · Semarang, 2026)",
      metadata: [
        { label: "Site Area", value: "3,017.99 m² (Perimeter 224.65 m)" },
        { label: "Regulation", value: "KDB 80% · KLB 2.4 · GSB 0 · KDH 20%" },
        { label: "Program", value: "SPA BLM (SAR. 5106) · ±10,000 m²" },
        { label: "Height & RTH", value: "GF + 7 Lt. + Rooftop (≥26 m) · RTH 40%" }
      ],
      narratives: [
        {
          eyebrow: "01 / Context & TOR Brief (SPA BLM · SAR. 5106)",
          heading: "Resilient vertical living that keeps Sekayu’s social values intact.",
          body: "Commissioned under MK. SPA BLM (8 SKS, Gasal 2026, Unika Soegijapranata), the brief challenges students to resolve urban kampung density, sanitation, water, disaster mitigation, and climate stress without erasing vernacular life. Situated on a 3,017.99 m² pentagonal plot (perimeter 224.65 m, elev. 4.93–6.69 m) beside Mall Paragon and historic Masjid Sekayu, Behavioral Architecture drives wide ≥2 m gallery corridors, ≥20% communal floor area, 4 UMKM kiosks + laundry (Lt. 2), and a timber Soko Guru Mushola + amphitheater + skywalk (Lt. 5)."
        },
        {
          eyebrow: "02 / Site Regulations, Bioclimatic & Mitigation Strategy",
          heading: "Meeting KDB 80%, KLB 2.4, KDH 20%, and RTH 40% across ≥26 m.",
          body: "Responding to strict site parameters (2,000–4,000 m² range, GSB 0, KTB max 9 floors, ±10,000 m² GFA) and narrow organic alleys, the massing splits into two breathable towers bridged by an atrium void and skywalk. A 6.0 m Ground Floor satisfies KDH 20% ground infiltration, fire-truck clearance (8.2 × 4 m), parking, and shaded shingle-canopy retail; curved terracotta fins and zig-zag rosters cut heat and noise; while vertical planters and a 5-pergola Rooftop Garden fulfill the 40% RTH target and absorb stormwater."
        }
      ],
      kpis: [
        { value: "3,018 m²", title: "Sekayu Site & Regulations", desc: "Perimeter 224.65 m · KDB 80% · KLB 2.4 · GSB 0", accent: "#8C5A3C" },
        { value: "40% RTH", title: "Green & Stormwater Target", desc: "KDH 20% ground infiltration + Rooftop 5 pergolas & planters", accent: "#5E7153" },
        { value: "±10,000 m²", title: "Vertical Massing (≥26 m)", desc: "GF + 7 Floors + Rooftop (KTB max 9 floors) · ±150 KK", accent: "#8C5A3C" },
        { value: "≥20% · ≥2 m", title: "Behavioral & Mitigation", desc: "Gallery corridors, 2 fire cores & GF 6 m emergency access", accent: "#24201D" }
      ],
      zoningDiagram: {
        eyebrow: "03 / Spatial Program & Stacking",
        heading: "3D Vertical Zoning Axonometric",
        meta: "GF + 7 Floors + Rooftop (≥26 m) · ±10,000 m² · RTH 40%",
        src: "./assets/images/sekayu-zoning-3d.png",
        caption: "3D Exploded Vertical Zoning Axonometric — Kampung Vertikal Sekayu (Site 3,017.99 m² · KDB 80% · KLB 2.4 · RTH 40%)",
        layers: [
          { title: "05 · Rooftop Garden (RTH 40%)", desc: "5 Curved Pergolas · Green Core Roofs · Stormwater Retention", color: "#5E7153" },
          { title: "04 · Lt. 6–8 Typical Housing", desc: "Cross-Ventilated Residential Units & ≥2 m Social Corridors", color: "#6A6057" },
          { title: "03 · Lt. 5 Communal & Culture", desc: "Mushola Soko Guru Masjid Sekayu · 3-Step Amphitheater · Skywalk", color: "#8C5A3C" },
          { title: "02 · Lt. 2 Micro-Economy", desc: "4 UMKM Folding-Gate Kiosks · Cooperative · Communal Laundry", color: "#C48438" },
          { title: "01 · Ground Floor 6.0 m (KDH 20%)", desc: "Fire-Truck Access · Organized Parking · Shingle Canopy Retail", color: "#24201D" }
        ]
      },
      platesHeader: {
        eyebrow: "04 / Atmospheric Visualization",
        heading: "Exterior Fog & Golden-Hour Interiors",
        meta: "06 Selected Plates · Exterior & Interior"
      },
      plates: [
        { src: "./assets/images/sekayu-ext-se-canopy.jpg", caption: "Plate 02 — Curved Shingle Entrance Canopy & Terracotta Fins (Foggy Morning)" },
        { src: "./assets/images/sekayu-ext-aerial-sw.jpg", caption: "Plate 03 — Aerial Massing within Historic Kampung Sekayu Fabric" },
        { src: "./assets/images/sekayu-int-mushola.jpg", caption: "Plate 04 — Mushola Masjid Sekayu · Timber Soko Guru (Lt. 5 · Golden Hour)" },
        { src: "./assets/images/sekayu-int-ampiteater.jpg", caption: "Plate 05 — 3-Step Wooden Amphitheater & Terracotta Roster (Lt. 5)" },
        { src: "./assets/images/sekayu-int-retail.jpg", caption: "Plate 06 — UMKM Folding-Gate Corridor & Atrium Void (Lt. 2)" },
        { src: "./assets/images/sekayu-int-rooftop.jpg", caption: "Plate 07 — Rooftop Garden & Curved Terracotta Pergolas (Golden Hour)" }
      ]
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
  moreEl.innerHTML = others.map(p => {
    const isClickable = p.status !== "upcoming" && p.heroImage;
    return `
      <article class="work-card ${isClickable ? "work-card-clickable" : ""}">
        <div class="work-card-thumb">
          ${p.homeImage
            ? (isClickable
                ? `<button class="plate-trigger" data-open-project="${p.slug}" aria-label="Open ${p.shortTitle || p.title} case study"><img src="${p.homeImage}" alt="${p.title}" /></button>`
                : `<img src="${p.homeImage}" alt="${p.title}" />`)
            : `<span>In Progress · Archive Slot ${p.index}</span>`}
        </div>
        <div class="work-card-meta">
          <span>${p.index} / ${p.category}</span>
          <span>${p.year}</span>
        </div>
        <h3>${p.title}</h3>
        <p>${p.summary}</p>
        ${isClickable ? `<button class="editorial-link work-card-cta" data-open-project="${p.slug}">Read Case Study <span aria-hidden="true">&rarr;</span></button>` : ""}
      </article>
    `;
  }).join("");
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
          <button class="plate-trigger" data-lightbox-src="${p.heroImage}" data-lightbox-caption="${p.heroCaption || (p.shortTitle + " — Primary Elevation")}">
            <img src="${p.heroImage}" alt="${p.title}" />
          </button>
          ${p.heroCaption ? `<figcaption class="plate-caption"><span>${p.heroCaption}</span></figcaption>` : ""}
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

        ${p.kpis && p.kpis.length ? `
          <div class="kpi-strip">
            ${p.kpis.map(k => `
              <div class="kpi-card">
                <span class="kpi-accent" style="background:${k.accent || "var(--accent-terracotta)"};"></span>
                <div class="kpi-value">${k.value}</div>
                <div class="kpi-title">${k.title}</div>
                <p class="kpi-desc">${k.desc}</p>
              </div>
            `).join("")}
          </div>
        ` : ""}
      </div>

      ${p.zoningDiagram ? `
        <section class="zoning-band">
          <div class="container">
            <div class="zoning-head">
              <div>
                <p class="eyebrow">${p.zoningDiagram.eyebrow}</p>
                <h2>${p.zoningDiagram.heading}</h2>
              </div>
              <p class="section-meta">${p.zoningDiagram.meta}</p>
            </div>
            <div class="zoning-grid">
              <figure class="zoning-figure">
                <button class="plate-trigger" data-lightbox-src="${p.zoningDiagram.src}" data-lightbox-caption="${p.zoningDiagram.caption}">
                  <img src="${p.zoningDiagram.src}" alt="${p.zoningDiagram.caption}" />
                </button>
              </figure>
              <div class="zoning-legend">
                ${(p.zoningDiagram.layers || []).map(l => `
                  <div class="zoning-layer-card">
                    <div class="zoning-layer-head">
                      <span class="zoning-dot" style="background:${l.color};"></span>
                      <span class="zoning-layer-title">${l.title}</span>
                    </div>
                    <p>${l.desc}</p>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        </section>
      ` : ""}

      <div class="container">
        ${p.platesHeader ? `
          <div class="plates-head">
            <div>
              <p class="eyebrow">${p.platesHeader.eyebrow}</p>
              <h2>${p.platesHeader.heading}</h2>
            </div>
            <p class="section-meta">${p.platesHeader.meta}</p>
          </div>
        ` : ""}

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
