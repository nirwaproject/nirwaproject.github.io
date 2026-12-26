// Copyright (c) 2025–2026 Teddy Wadya Indra Nirwana — Nirwa Space (Nirwa Project).
// All Rights Reserved. Unauthorized copying, scraping, or redistribution is prohibited.
// Nirwa Space — Minimalist Architectural Monograph App
// Smooth 60fps scroll choreography, interactive hero switcher, category filtering & lightbox

const FALLBACK_DATA = {
  "studio": "Nirwa Space",
  "copyright": "Copyright (c) 2025–2026 Teddy Wadya Indra Nirwana — Nirwa Space (Nirwa Project). All Rights Reserved.",
  "license": "Proprietary — All Rights Reserved. Unauthorized copying, downloading, or AI scraping prohibited.",
  "projects": [
    {
      "slug": "rumah-nusantara",
      "index": "01",
      "status": "featured",
      "category": "Competition · Residential",
      "year": "2025",
      "title": "Rumah Nusantara — BTN Housing Competition",
      "shortTitle": "Rumah Nusantara",
      "subtitle": "BTN Nusantara Housing Competition · A contemporary tropical residence rooted in Indonesian spatial warmth, natural ventilation, and affordable modular craft.",
      "summary": "A compact, breathable Indonesian residence centered around a sunlit inner garden spine. Designed to balance passive tropical cooling, warm local materiality, and affordable structural modularity.",
      "specs": "Residential · 2025 · AutoCAD / SketchUp / Enscape",
      "homeImage": "./assets/images/rumah-nusantara-entrance.jpg",
      "heroImage": "./assets/images/rumah-nusantara-elevation.jpg",
      "metadata": [
        { "label": "Typology", "value": "Residential Housing" },
        { "label": "Program", "value": "BTN Competition 2025" },
        { "label": "Strategy", "value": "Passive Tropical Cooling" },
        { "label": "Tools", "value": "AutoCAD · SketchUp · Enscape" }
      ],
      "narratives": [
        {
          "eyebrow": "01 / Context & Brief",
          "heading": "Reimagining affordable Nusantara housing for humid tropical climates.",
          "body": "Compact urban plots often sacrifice daylight and airflow. Rumah Nusantara responds by carving an internal green court that pulls cool air across the living spine while shielding the facade with deep eaves and warm timber screens."
        },
        {
          "eyebrow": "02 / Material & Tectonic Approach",
          "heading": "Honest local materials paired with a disciplined structural grid.",
          "body": "A clean modular column grid minimizes construction waste and simplifies future expansion, while textured plaster, natural timber louvers, and shaded thresholds create a calm, timeless domestic atmosphere."
        }
      ],
      "floorPlans": {
        "eyebrow": "03 / Architectural Working Drawing (DED)",
        "heading": "Technical Floor Plan",
        "meta": "SNI / ISO 128 · Scale 1:50 · 6.00 × 10.00 m Plot",
        "sheets": [
          {
            "code": "AR-01",
            "label": "Denah Lantai Dasar",
            "scale": "1 : 50",
            "elevation": "EL. ±0.00 m",
            "src": "./assets/images/rn-denah-ar01.png",
            "caption": "AR-01 — Denah Lantai Dasar Rumah Nusantara (Skala 1:50 · Grid 1–5 & A–I · Dimensi 600 × 1000 cm · Peil Elevasi & Notasi SNI)"
          }
        ]
      },
      "plates": [
        {
          "src": "./assets/images/rumah-nusantara-hero.jpg",
          "caption": "Plate 01 — Golden-Hour Street Perspective & Neighborhood Threshold"
        },
        {
          "src": "./assets/images/rumah-nusantara-entrance.jpg",
          "caption": "Plate 02 — Shaded Timber Soffit & Tactile Entry Detail"
        },
        {
          "src": "./assets/images/rumah-nusantara-aerial.jpg",
          "caption": "Plate 03 — Aerial Cluster Massing & Tropical Roof Rhythm"
        },
        {
          "src": "./assets/images/rumah-nusantara-corridor.jpg",
          "caption": "Plate 04 — Neighborhood Street Corridor & Human Scale"
        },
        {
          "src": "./assets/images/rumah-nusantara-enscape-1.png",
          "caption": "Plate 05 — Enscape Architectural Perspective Study"
        },
        {
          "src": "./assets/images/rumah-nusantara-enscape-2.png",
          "caption": "Plate 06 — Enscape Front Elevation & Material Study"
        }
      ]
    },
    {
      "slug": "modern-market",
      "index": "02",
      "status": "published",
      "category": "Public & Commercial · Studio 04",
      "year": "2026",
      "title": "Pasar Jerakah — Modern Tropical Market",
      "shortTitle": "Pasar Jerakah",
      "subtitle": "Revitalisasi Pasar Jerakah, Purwoyoso, Ngaliyan, Semarang Barat (Site 2,629 m² · KDB 60% · KLB 1.2 · KDH 30%) · Reimagining a congested Pantura–Ngaliyan junction market into a calm, luminous two-story tropical market rooted in Javanese Batik Kawung craft, separated visitor–logistics circulation, and natural cross-ventilation.",
      "summary": "A 2,629 m² contemporary tropical public market at the Pantura–Ngaliyan junction in West Semarang (KDB 60%, KLB 1.2, KDH 30%) resolving drainage, traffic bottlenecks, and cramped aisles through a Batik Kawung facade, sunlit atrium, and clear two-story zoning.",
      "specs": "Public Market · 2026 · 2,629 m² · KDB 60% · KLB 1.2 · KDH 30%",
      "homeImage": "./assets/images/pasar-jerakah-hero.jpg",
      "heroImage": "./assets/images/pasar-jerakah-hero.jpg",
      "heroCaption": "Plate 01 — Foggy Morning Street Perspective & Batik Kawung Facade (Jl. Raya Walisongo – Simpang Ngaliyan · Site 2,629 m² · Semarang, 2026)",
      "metadata": [
        { "label": "Site Area", "value": "2,629 m² (Purwoyoso, Ngaliyan, Semarang)" },
        { "label": "Regulation", "value": "KDB 60% · KLB 1.2 · KDH 30%" },
        { "label": "Program", "value": "2-Story Market · Retail, Produce, Meat & Foodcourt" },
        { "label": "Design Pillars", "value": "Batik Kawung · Adaptive Massing · Atrium Cooling" }
      ],
      "narratives": [
        {
          "eyebrow": "01 / Site Context & Existing Challenges",
          "heading": "Resolving drainage, junction congestion, and cramped market aisles.",
          "body": "Positioned directly at the busy Pantura national road and Ngaliyan collector junction in Purwoyoso, West Semarang (2,629 m² trapezoidal plot), the existing Pasar Jerakah faced three persistent urban issues: suboptimal drainage causing localized ponding around the perimeter, severe traffic bottlenecks from slowing vehicles along the junction, and inefficient interior stall layouts creating narrow alleys and unused dead corners. The revitalization reorganizes the entire plot within KDB 60%, KLB 1.2, and KDH 30% limits so commerce, pedestrians, and water infiltration coexist cleanly."
        },
        {
          "eyebrow": "02 / Design Concepts, Massing & Circulation Strategy",
          "heading": "Four design pillars shaping an adaptive, luminous market in Javanese Kawung craft.",
          "body": "Guided by four core principles — Cultural Contextuality (a perforated teak Batik Kawung secondary skin celebrating Javanese heritage), Adaptive & Responsive planning for the asymmetrical trapezoidal site, Optimal Circulation cleanly separating shopper entries from service loading docks, and Natural Daylight & Ventilation — the massing evolves from an efficient gridded Base Mass through strategic Subtract cuts (shaded terraces and a central garden atrium) into a two-story Leveling volume topped by a welcoming public foodcourt."
        }
      ],
      "kpis": [
        { "value": "2,629 m²", "title": "Trapezoidal Junction Site", "desc": "Purwoyoso, Ngaliyan, Semarang · Pantura–Ngaliyan Corridor", "accent": "#8C5A3C" },
        { "value": "60% · 1.2", "title": "KDB & KLB Regulations", "desc": "Disciplined modular market grid framed by shaded terraces", "accent": "#24201D" },
        { "value": "30% KDH", "title": "Green & Drainage Target", "desc": "Permeable plazas, Indonesian shade trees & atrium pond", "accent": "#5E7153" },
        { "value": "2 Floors", "title": "Separated Vertical Zoning", "desc": "Lt. 1 Baju, Snack, Sayur & Loading · Lt. 2 Daging & Foodcourt", "accent": "#C48438" }
      ],
      "zoningDiagram": {
        "eyebrow": "03 / Spatial Program & Massing Transformation",
        "heading": "Exploded Vertical Zoning & 3-Stage Massing",
        "meta": "Site 2,629 m² · KDB 60% · KLB 1.2 · KDH 30% · 2 Floors",
        "src": "./assets/images/pasar-jerakah-zoning-3d.png",
        "caption": "Exploded Vertical Zoning & Massing Transformation (Base Mass → Subtract → Leveling) — Pasar Jerakah, Semarang Barat",
        "layers": [
          { "title": "04 · Massing Transformation", "desc": "Base Mass (grid efficiency) → Subtract (terraces & atrium void) → Leveling (2-story Batik Kawung facade)", "color": "#24201D" },
          { "title": "03 · Lantai 2 — Meat & Foodcourt", "desc": "Hygienic two-sided Los Daging / Basah zone paired with an open public Foodcourt behind the Kawung screen", "color": "#8C5A3C" },
          { "title": "02 · Lantai 1 — Retail, Produce & Logistics", "desc": "Entrance fashion kiosks, traditional snacks, central Los Sayur around the garden atrium, and dedicated loading dock", "color": "#C48438" },
          { "title": "01 · Area Tapak (KDB 60% · KDH 30%)", "desc": "Trapezoidal plot balancing buildable footprint, organized parking, stormwater infiltration, and shaded public walkways", "color": "#5E7153" }
        ]
      },
      "floorPlans": {
        "eyebrow": "04 / Architectural Working Drawings (DED)",
        "heading": "Technical Floor Plans",
        "meta": "02 Sheets · Scale 1:100 · Grids A–I & 1–7",
        "sheets": [
          {
            "code": "AR-01",
            "label": "Denah Lantai 1",
            "scale": "1 : 100",
            "elevation": "EL. ±0.00 m",
            "src": "./assets/images/pj-denah-lt1.png",
            "caption": "AR-01 — Denah Lantai 1 Pasar Jerakah (Skala 1:100 · 41,0 × 30,0 m · Kios Pakaian, Los Kering, Los Sayur, Atrium & Loading Dock)"
          },
          {
            "code": "AR-02",
            "label": "Denah Lantai 2",
            "scale": "1 : 100",
            "elevation": "EL. +4.00 m",
            "src": "./assets/images/pj-denah-lt2.png",
            "caption": "AR-02 — Denah Lantai 2 Pasar Jerakah (Skala 1:100 · 33,0 × 30,0 m · Los Basah/Daging, Tenan Foodcourt, Void Atrium & Ramp Difabel)"
          }
        ]
      },
      "platesHeader": {
        "eyebrow": "05 / Atmospheric Visualization",
        "heading": "Foggy Morning Exteriors & Sunlit Interiors",
        "meta": "06 Selected Plates · Exterior & Interior"
      },

      "plates": [
        {
          "src": "./assets/images/pasar-jerakah-ext-entrance.jpg",
          "caption": "Plate 02 — Shaded South Pedestrian Terrace & Cantilevered Canopy (Foggy Morning)"
        },
        {
          "src": "./assets/images/pasar-jerakah-ext-west.jpg",
          "caption": "Plate 03 — West Entrance & Louvered Glass Stairwell (Simpang Jerakah)"
        },
        {
          "src": "./assets/images/pasar-jerakah-ext-east.jpg",
          "caption": "Plate 04 — East Curved Batik Kawung Screen & Accessibility Ramp"
        },
        {
          "src": "./assets/images/pasar-jerakah-int-atrium.jpg",
          "caption": "Plate 05 — Central Atrium Garden Pond, Ketapang Tree & Los Sayur (Lt. 1)"
        },
        {
          "src": "./assets/images/pasar-jerakah-int-corridor.jpg",
          "caption": "Plate 06 — Sunlit Market Corridor: Fresh Produce & Jajanan Pasar (Lt. 1)"
        },
        {
          "src": "./assets/images/pasar-jerakah-int-daging.jpg",
          "caption": "Plate 07 — Clean Modern Two-Sided Butcher Corridor / Los Daging (Lt. 2)"
        }
      ]
    },
    {
      "slug": "vertical-kampung",
      "index": "03",
      "status": "published",
      "category": "Urban Housing · SPA BLM (SAR. 5106)",
      "year": "2026",
      "title": "Kampung Vertikal Sekayu",
      "shortTitle": "Kampung Vertikal Sekayu",
      "subtitle": "Studio Perancangan Arsitektur Bangunan, Lingkungan & Manusia (SPA BLM · SAR. 5106 – 8 SKS, Gasal 2026) · Reimagining Kampung Sekayu (±150 KK on a 3,017.99 m² urban plot) into a resilient ≥26 m vertical kampung that resolves density, sanitation, stormwater, disaster mitigation, and microclimate without displacing original residents.",
      "summary": "A ±10,000 m² vertical kampung on a 3,017.99 m² Kampung Sekayu plot (KDB 80%, KLB 2.4, RTH 40%, KDH 20%, ≥26 m) preserving guyub social corridors, UMKM livelihoods, and Masjid Sekayu heritage.",
      "specs": "Urban Housing · 2026 · 3,017.99 m² · ±10,000 m² GFA · RTH 40%",
      "homeImage": "./assets/images/sekayu-hero-sw.jpg",
      "heroImage": "./assets/images/sekayu-hero-sw.jpg",
      "heroCaption": "Plate 01 — Foggy Morning Street Perspective & Kampung Sekayu Context (Jl. Sekayu Raya · Site 3,017.99 m² · Semarang, 2026)",
      "metadata": [
        { "label": "Site Area", "value": "3,017.99 m² (Perimeter 224.65 m)" },
        { "label": "Regulation", "value": "KDB 80% · KLB 2.4 · GSB 0 · KDH 20%" },
        { "label": "Program", "value": "SPA BLM (SAR. 5106) · ±10,000 m²" },
        { "label": "Height & RTH", "value": "GF + 7 Lt. + Rooftop (≥26 m) · RTH 40%" }
      ],
      "narratives": [
        {
          "eyebrow": "01 / Context & TOR Brief (SPA BLM · SAR. 5106)",
          "heading": "Resilient vertical living that keeps Sekayu’s social values intact.",
          "body": "Commissioned under MK. SPA BLM (8 SKS, Gasal 2026, Unika Soegijapranata), the brief challenges students to resolve urban kampung density, sanitation, water, disaster mitigation, and climate stress without erasing vernacular life. Situated on a 3,017.99 m² pentagonal plot (perimeter 224.65 m, elev. 4.93–6.69 m) beside Mall Paragon and historic Masjid Sekayu, Behavioral Architecture drives wide ≥2 m gallery corridors, ≥20% communal floor area, 4 UMKM kiosks + laundry (Lt. 2), and a timber Soko Guru Mushola + amphitheater + skywalk (Lt. 5)."
        },
        {
          "eyebrow": "02 / Site Regulations, Bioclimatic & Mitigation Strategy",
          "heading": "Meeting KDB 80%, KLB 2.4, KDH 20%, and RTH 40% across ≥26 m.",
          "body": "Responding to strict site parameters (2,000–4,000 m² range, GSB 0, KTB max 9 floors, ±10,000 m² GFA) and narrow organic alleys, the massing splits into two breathable towers bridged by an atrium void and skywalk. A 6.0 m Ground Floor satisfies KDH 20% ground infiltration, fire-truck clearance (8.2 × 4 m), parking, and shaded shingle-canopy retail; curved terracotta fins and zig-zag rosters cut heat and noise; while vertical planters and a 5-pergola Rooftop Garden fulfill the 40% RTH target and absorb stormwater."
        }
      ],
      "kpis": [
        { "value": "3,018 m²", "title": "Sekayu Site & Regulations", "desc": "Perimeter 224.65 m · KDB 80% · KLB 2.4 · GSB 0", "accent": "#8C5A3C" },
        { "value": "40% RTH", "title": "Green & Stormwater Target", "desc": "KDH 20% ground infiltration + Rooftop 5 pergolas & planters", "accent": "#5E7153" },
        { "value": "±10,000 m²", "title": "Vertical Massing (≥26 m)", "desc": "GF + 7 Floors + Rooftop (KTB max 9 floors) · ±150 KK", "accent": "#8C5A3C" },
        { "value": "≥20% · ≥2 m", "title": "Behavioral & Mitigation", "desc": "Gallery corridors, 2 fire cores & GF 6 m emergency access", "accent": "#24201D" }
      ],
      "zoningDiagram": {
        "eyebrow": "03 / Spatial Program & Stacking",
        "heading": "3D Vertical Zoning Axonometric",
        "meta": "GF + 7 Floors + Rooftop (≥26 m) · ±10,000 m² · RTH 40%",
        "src": "./assets/images/sekayu-zoning-3d.png",
        "caption": "3D Exploded Vertical Zoning Axonometric — Kampung Vertikal Sekayu (Site 3,017.99 m² · KDB 80% · KLB 2.4 · RTH 40%)",
        "layers": [
          { "title": "05 · Rooftop Garden (RTH 40%)", "desc": "5 Curved Pergolas · Green Core Roofs · Stormwater Retention", "color": "#5E7153" },
          { "title": "04 · Lt. 6–8 Typical Housing", "desc": "Cross-Ventilated Residential Units & ≥2 m Social Corridors", "color": "#6A6057" },
          { "title": "03 · Lt. 5 Communal & Culture", "desc": "Mushola Soko Guru Masjid Sekayu · 3-Step Amphitheater · Skywalk", "color": "#8C5A3C" },
          { "title": "02 · Lt. 2 Micro-Economy", "desc": "4 UMKM Folding-Gate Kiosks · Cooperative · Communal Laundry", "color": "#C48438" },
          { "title": "01 · Ground Floor 6.0 m (KDH 20%)", "desc": "Fire-Truck Access · Organized Parking · Shingle Canopy Retail", "color": "#24201D" }
        ]
      },
      "floorPlans": {
        "eyebrow": "04 / Architectural Working Drawings (DED)",
        "heading": "Technical Floor Plans (All Levels)",
        "meta": "05 Sheets · SNI / ISO 128 · Grids 1–11 & A–E (57 × 24 m)",
        "sheets": [
          {
            "code": "AR-01",
            "label": "Ground Floor",
            "scale": "1 : 200",
            "elevation": "EL. ±0.00 m",
            "src": "./assets/images/sekayu-denah-gf.png",
            "caption": "AR-01 — Denah Ground Floor Kampung Vertikal Sekayu (Skala 1:200 · Parkir 120 Motor, Retail & Taman Depan, Akses Damkar & Core)"
          },
          {
            "code": "AR-02",
            "label": "Lt. 2 Komunal",
            "scale": "1 : 250",
            "elevation": "EL. +6.00 m",
            "src": "./assets/images/sekayu-denah-lt2.png",
            "caption": "AR-02 — Denah Lantai 2 Komunal Ekonomi (Skala 1:250 · 4 Kios UMKM Folding Gate, Koperasi, Laundry Komunal & Food Court)"
          },
          {
            "code": "AR-03",
            "label": "Lt. Tipikal (3–4 & 6–8)",
            "scale": "1 : 250",
            "elevation": "EL. +9.50–23.00 m",
            "src": "./assets/images/sekayu-denah-tipikal.png",
            "caption": "AR-03 — Denah Lantai Tipikal Hunian (Skala 1:250 · 14 Unit Hunian 6×6 m, 2 Tangga Darurat + Smoke Lobby SNI, 14 Shaft Plumbing & Void)"
          },
          {
            "code": "AR-04",
            "label": "Lt. 5 Komunal & Budaya",
            "scale": "1 : 250",
            "elevation": "EL. +16.50 m",
            "src": "./assets/images/sekayu-denah-lt5.png",
            "caption": "AR-04 — Denah Lantai 5 Komunal & Budaya (Skala 1:250 · Mushola Soko Guru Masjid Sekayu, Ampiteater Kayu, Balai Warga & Skywalk)"
          },
          {
            "code": "AR-05",
            "label": "Rooftop Garden",
            "scale": "1 : 250",
            "elevation": "EL. +26.50 m",
            "src": "./assets/images/sekayu-denah-rooftop.png",
            "caption": "AR-05 — Denah Rooftop Garden & Utilitas (Skala 1:250 · RTH 40%, 5 Pergola Lengkung, Panel Surya PLTS, Roof Tank FRP & RWH)"
          }
        ]
      },
      "platesHeader": {
        "eyebrow": "05 / Atmospheric Visualization",
        "heading": "Exterior Fog & Golden-Hour Interiors",
        "meta": "06 Selected Plates · Exterior & Interior"
      },

      "plates": [
        {
          "src": "./assets/images/sekayu-ext-se-canopy.jpg",
          "caption": "Plate 02 — Curved Shingle Entrance Canopy & Terracotta Fins (Foggy Morning)"
        },
        {
          "src": "./assets/images/sekayu-ext-aerial-sw.jpg",
          "caption": "Plate 03 — Aerial Massing within Historic Kampung Sekayu Fabric"
        },
        {
          "src": "./assets/images/sekayu-int-mushola.jpg",
          "caption": "Plate 04 — Mushola Masjid Sekayu · Timber Soko Guru (Lt. 5 · Golden Hour)"
        },
        {
          "src": "./assets/images/sekayu-int-ampiteater.jpg",
          "caption": "Plate 05 — 3-Step Wooden Amphitheater & Terracotta Roster (Lt. 5)"
        },
        {
          "src": "./assets/images/sekayu-int-retail.jpg",
          "caption": "Plate 06 — UMKM Folding-Gate Corridor & Atrium Void (Lt. 2)"
        },
        {
          "src": "./assets/images/sekayu-int-rooftop.jpg",
          "caption": "Plate 07 — Rooftop Garden & Curved Terracotta Pergolas (Golden Hour)"
        }
      ]
    },
    {
      "slug": "gor-basket-semarang",
      "index": "04",
      "status": "published",
      "category": "Public & Sports · Struktur 5",
      "year": "2026",
      "title": "GOR Basket Semarang — Long-Span Space Frame Arena",
      "shortTitle": "GOR Basket Semarang",
      "subtitle": "Struktur dan Teknologi Bangunan Lanjut (Semester 5 · 2026, Unika Soegijapranata) · An 83.56 × 67.61 m oval long-span indoor basketball arena crowned by a sculpted double-tier steel Space Frame dome, inclined perimeter V-columns, 360° daylight clerestory, and FIBA Level 1 sprung maple court.",
      "summary": "An 83.56 × 67.61 m oval indoor basketball arena in Semarang featuring a 50 × 65 m column-free double-layer Space Frame dome, porcelain enamel roof panels, perimeter V-columns, and a FIBA Level 1 maple court.",
      "specs": "Public & Sports · 2026 · 83.56 × 67.61 m · Space Frame Dome · FIBA Level 1",
      "homeImage": "./assets/images/gor-hero-se.jpg",
      "heroImage": "./assets/images/gor-hero-se.jpg",
      "heroCaption": "Plate 01 — Misty Parkland Street Perspective & Sweeping South Space-Frame Arch (Semarang, 2026)",
      "metadata": [
        { "label": "Footprint", "value": "83.56 × 67.61 m (Oval Plan)" },
        { "label": "Roof System", "value": "Double-Layer Space Frame + Enamel Panel" },
        { "label": "Court Spec", "value": "FIBA Level 1 (28 × 15 m · Hard Maple)" },
        { "label": "Program", "value": "Struktur & Teknologi Bangunan Lanjut" }
      ],
      "narratives": [
        {
          "eyebrow": "01 / Tectonic Concept & Long-Span Strategy",
          "heading": "Sculpting a column-free oval arena through a double-tier Space Frame.",
          "body": "Designed for Struktur & Teknologi Bangunan Lanjut (Semester 5, Unika Soegijapranata), GOR Basket Semarang translates long-span structural efficiency into an expressive civic landmark. A 50 × 65 m upper double-layer steel Space Frame dome (apex EL. +16.76 m) floats above a sweeping lower arch canopy anchored by inclined tubular V-shape perimeter columns and 24 structural concrete columns (950 × 950 mm, K-350) with ball-joint supports, keeping the entire spectator bowl and court completely unobstructed."
        },
        {
          "eyebrow": "02 / Clerestory Daylight, FIBA Floor & Integrated MEP",
          "heading": "Natural light, acoustic warmth, and full-system technical coordination.",
          "body": "Between the upper dome and lower shell, a 360° glass clerestory ring filters oblique tropical daylight onto the FIBA Level 1 sprung hardwood court (22 mm solid hard maple over shock-pad battens, EN 14904 Class A4) while vertical timber slats soften reverberation behind the monolithic crimson tribun. Above, 20 suspended 400W High-Bay LED fixtures deliver 1,000–1,500 lux at EL. +12.0 m, coordinated with fire-ring sprinklers, non-looping underground plumbing, and bore-pile foundations reaching EL. -15.1 m."
        }
      ],
      "kpis": [
        { "value": "83.6 × 67.6 m", "title": "Oval Arena Footprint", "desc": "Concourse, VIP lounge, locker rooms & perimeter V-columns", "accent": "#8C5A3C" },
        { "value": "50 × 65 m", "title": "Column-Free Space Frame", "desc": "Double-layer ball-joint dome · EL. +16.76 m apex", "accent": "#24201D" },
        { "value": "28 × 15 m", "title": "FIBA Level 1 Court", "desc": "22 mm solid hard maple sprung floor · EN 14904 Class A4", "accent": "#5E7153" },
        { "value": "20× 400W", "title": "Integrated Arena MEP", "desc": "1,000–1,500 lux High-Bay · Fire Ring · Bore Pile -15.1 m", "accent": "#8C5A3C" }
      ],
      "zoningDiagram": {
        "eyebrow": "03 / Structural Tectonics & Layering",
        "heading": "3D Exploded Structural Axonometric",
        "meta": "Double-Tier Space Frame · 360° Clerestory · FIBA Bowl · Bore Pile",
        "src": "./assets/images/gor-tectonic-3d.png",
        "caption": "3D Exploded Structural & Spatial Axonometric — GOR Basket Semarang (83.56 × 67.61 m · Double-Layer Space Frame)",
        "layers": [
          { "title": "05 · Porcelain Enamel Roof Shell", "desc": "Raised inner oval dome & sweeping south arch canopy (Vitreous Enamel Steel Panel)", "color": "#6A6057" },
          { "title": "04 · Double-Layer Space Frame & Lighting", "desc": "50 × 65 m ball-joint steel truss grid + 20× 400W High-Bay LED luminaires (EL. +12.0 m)", "color": "#24201D" },
          { "title": "03 · Clerestory, Acoustic Wall & Columns", "desc": "360° daylight glazing, vertical timber slats, perimeter V-columns & 24 concrete columns", "color": "#8C5A3C" },
          { "title": "02 · Spectator Tribun, FIBA Court & Concourse", "desc": "Curved crimson monolithic seating, 28 × 15 m hard maple court, VIP lounge & cafeteria", "color": "#C48438" },
          { "title": "01 · Substructure Bore-Pile Foundation", "desc": "Reinforced concrete pedestals, tie-beams (sloof), pile caps & bore piles to EL. -15.1 m", "color": "#5E7153" }
        ]
      },
      "floorPlans": {
        "eyebrow": "04 / Architectural Working Drawing (DED)",
        "heading": "Technical Floor Plan",
        "meta": "SNI / ISO 128 · Scale 1:200 · Grids 1–8 & A–G (83.56 × 67.61 m)",
        "sheets": [
          {
            "code": "AR-01",
            "label": "Denah Lantai Dasar",
            "scale": "1 : 200",
            "elevation": "EL. ±0.00 m",
            "src": "./assets/images/gor-denah-ar01.png",
            "caption": "AR-01 — Denah Arsitektur Lantai Dasar GOR Basket Semarang (Skala 1:200 · 83,564 × 67,614 m · Lapangan FIBA, Tribun, Concourse, Jadwal Pintu & Potongan A-A/B-B)"
          }
        ]
      },
      "platesHeader": {
        "eyebrow": "05 / Atmospheric Visualization",
        "heading": "Misty Parkland Exteriors, Night Glow & Sunlit Arena",
        "meta": "06 Selected Plates · Exterior, Night & Interior"
      },

      "plates": [
        {
          "src": "./assets/images/gor-ext-arch.jpg",
          "caption": "Plate 02 — Symmetrical South Space-Frame Arch & Frameless Glass Entrance Portal"
        },
        {
          "src": "./assets/images/gor-ext-aerial.jpg",
          "caption": "Plate 03 — Aerial Bird's-Eye Massing & Landscaped Civic Sports Park"
        },
        {
          "src": "./assets/images/gor-ext-night.jpg",
          "caption": "Plate 04 — Foggy Blue-Hour Night View, Parkland Lighting & Motion Backlamp Trail"
        },
        {
          "src": "./assets/images/gor-int-panoramic.jpg",
          "caption": "Plate 05 — Panoramic Arena Bowl, Red Monolithic Tribun & Long-Span Space Frame"
        },
        {
          "src": "./assets/images/gor-int-courtside.jpg",
          "caption": "Plate 06 — Courtside Eye-Level Perspective on Sunlit FIBA Maple Floor"
        },
        {
          "src": "./assets/images/gor-int-symmetry.jpg",
          "caption": "Plate 07 — Symmetrical Mid-Court View, Twin Hydraulic Hoops & Clerestory Daylight"
        }
      ]
    }
  ]
};

let projects = [];
let activeFilter = "all";
let lightboxItems = [];
let lightboxIndex = 0;
let revealObserver = null;

const homeView = document.getElementById("home-view");
const caseStudyView = document.getElementById("case-study-view");
const header = document.getElementById("site-header");
const progressBar = document.getElementById("scroll-progress");

// Smooth rAF scroll progress + header scrolled state
let scrollTicking = false;
function updateScrollUI() {
  const y = window.scrollY;
  header.classList.toggle("scrolled", y > 16);
  const docH = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docH > 0 ? Math.min(1, Math.max(0, y / docH)) : 0;
  progressBar.style.transform = `scaleX(${pct})`;
  scrollTicking = false;
}

window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    scrollTicking = true;
    window.requestAnimationFrame(updateScrollUI);
  }
}, { passive: true });

// GPU-composited IntersectionObserver reveal system (with zero stuck-invisible guarantee)
function initRevealObserver(scope = document) {
  const nodes = scope.querySelectorAll(".reveal:not(.is-visible)");
  if (!nodes.length) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || !("IntersectionObserver" in window)) {
    nodes.forEach(n => n.classList.add("is-visible"));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
  }

  nodes.forEach(n => revealObserver.observe(n));
}

function getCategoryGroup(p) {
  const c = (p.category || "").toLowerCase();
  if (c.includes("public") || c.includes("commercial") || c.includes("market")) return "public";
  return "housing";
}

function renderHeroSwitcher() {
  const switcher = document.getElementById("hero-switcher");
  if (!switcher || !projects.length) return;

  // Default Hero preview to Project 01 so Featured Spread (02 Pasar Jerakah) right below stays visually distinct
  const defaultIdx = 0;

  switcher.innerHTML = projects.map((p, idx) => `
    <button type="button"
      class="switcher-item ${idx === defaultIdx ? "active" : ""}"
      data-switch-index="${idx}"
      role="tab"
      aria-selected="${idx === defaultIdx ? "true" : "false"}">
      <span class="switcher-left">
        <span class="switcher-idx">${p.index}</span>
        <span class="switcher-title">${p.shortTitle || p.title}</span>
      </span>
      <span class="switcher-tag">${p.year}</span>
    </button>
  `).join("");

  const applyHeroProject = (idx) => {
    const p = projects[idx];
    if (!p) return;
    const img = document.getElementById("hero-plate-img");
    const trig = document.getElementById("hero-plate-trigger");
    const capTitle = document.getElementById("hero-plate-title");
    const capYear = document.getElementById("hero-plate-year");
    const openBtn = document.getElementById("hero-open-active");

    switcher.querySelectorAll(".switcher-item").forEach((btn, i) => {
      btn.classList.toggle("active", i === idx);
      btn.setAttribute("aria-selected", i === idx ? "true" : "false");
    });

    const newSrc = p.heroImage || p.homeImage;
    const newCap = p.heroCaption || `${p.shortTitle || p.title} — ${p.category}`;
    if (img && img.getAttribute("src") !== newSrc) {
      img.classList.add("is-swapping");
      setTimeout(() => {
        img.src = newSrc;
        img.alt = p.title;
        img.classList.remove("is-swapping");
      }, 150);
    }
    if (trig) {
      trig.dataset.lightboxSrc = newSrc;
      trig.dataset.lightboxCaption = newCap;
    }
    if (capTitle) capTitle.textContent = `${p.index} — ${p.shortTitle || p.title}`;
    if (capYear) capYear.textContent = `${p.category.split("·")[0].trim()} · ${p.year}`;
    if (openBtn) openBtn.dataset.openProject = p.slug;
  };

  applyHeroProject(defaultIdx);

  switcher.querySelectorAll(".switcher-item").forEach(btn => {
    const idx = Number(btn.dataset.switchIndex);
    btn.addEventListener("mouseenter", () => applyHeroProject(idx));
    btn.addEventListener("focus", () => applyHeroProject(idx));
    btn.addEventListener("click", () => {
      const p = projects[idx];
      if (p) window.location.hash = `#project/${p.slug}`;
    });
  });
}

function renderHomeWorks() {
  const filtered = activeFilter === "all"
    ? projects
    : projects.filter(p => getCategoryGroup(p) === activeFilter);

  const countEl = document.getElementById("works-count");
  const num = String(filtered.length).padStart(2, "0");
  if (countEl) countEl.textContent = `${num} ${filtered.length === 1 ? "Study" : "Studies"}`;

  const archiveEl = document.getElementById("works-archive");
  if (!archiveEl) return;

  if (!filtered.length) {
    archiveEl.innerHTML = "";
    return;
  }

  const renderSpread = (p, reversed = false) => `
    <article class="archive-spread ${reversed ? "is-reversed" : ""} reveal">
      <div class="spread-media">
        <div class="plate-frame">
          <button class="plate-trigger" data-open-project="${p.slug}" aria-label="Open ${p.shortTitle || p.title} case study">
            <img src="${p.homeImage || p.heroImage}" alt="${p.title}" loading="lazy" />
          </button>
        </div>
        <div class="caption-action">
          <span>Plate ${p.index} &mdash; ${p.shortTitle || p.title}</span>
          <span class="caption-action-link">Read Study &rarr;</span>
        </div>
      </div>
      <div class="spread-copy">
        <div class="spread-meta-row">
          <span>${p.index} / ${p.category}</span>
          <span class="spread-year">${p.year}</span>
        </div>
        <h3>${p.title}</h3>
        <p class="spread-summary">${p.summary}</p>
        ${p.specs ? `<p class="spread-specs">${p.specs}</p>` : ""}
        <button class="editorial-link" data-open-project="${p.slug}">
          Read Case Study <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
    </article>
  `;

  const renderPairCard = (p, offset = false) => `
    <article class="pair-card ${offset ? "is-offset" : ""} reveal ${offset ? "reveal-delay-1" : ""}">
      <div class="plate-frame">
        <button class="plate-trigger" data-open-project="${p.slug}" aria-label="Open ${p.shortTitle || p.title} case study">
          <img src="${p.homeImage || p.heroImage}" alt="${p.title}" loading="lazy" />
        </button>
      </div>
      <div class="pair-body">
        <div class="spread-meta-row">
          <span>${p.index} / ${p.category}</span>
          <span class="spread-year">${p.year}</span>
        </div>
        <h3>${p.title}</h3>
        <p class="spread-summary">${p.summary}</p>
        ${p.specs ? `<p class="spread-specs">${p.specs}</p>` : ""}
        <button class="editorial-link" data-open-project="${p.slug}">
          Read Case Study <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
    </article>
  `;

  // Organic editorial pacing with zero orphan slots across 1, 2, 3, or 4+ projects
  const chunks = [];
  if (filtered.length >= 4) {
    chunks.push(renderSpread(filtered[0], false));
    chunks.push(`<div class="archive-pair">${renderPairCard(filtered[1], false)}${renderPairCard(filtered[2], true)}</div>`);
    for (let i = 3; i < filtered.length; i++) {
      chunks.push(renderSpread(filtered[i], i % 2 === 1));
    }
  } else if (filtered.length === 3) {
    chunks.push(renderSpread(filtered[0], false));
    chunks.push(`<div class="archive-pair">${renderPairCard(filtered[1], false)}${renderPairCard(filtered[2], true)}</div>`);
  } else if (filtered.length === 2) {
    chunks.push(renderSpread(filtered[0], false));
    chunks.push(renderSpread(filtered[1], true));
  } else {
    chunks.push(renderSpread(filtered[0], false));
  }

  archiveEl.innerHTML = chunks.join("");
  initRevealObserver(document.getElementById("works"));
}

function openCaseStudy(slug) {
  const idx = projects.findIndex(item => item.slug === slug);
  if (idx < 0) return showHome();
  const p = projects[idx];
  const nextP = projects[(idx + 1) % projects.length];

  caseStudyView.innerHTML = `
    <article class="case-study view-enter">
      <div class="container">
        <button class="back-btn" id="back-home-btn">&larr; Back to Selected Works</button>
        <p class="eyebrow">Project ${p.index} &middot; ${p.category} &middot; ${p.year}</p>
        <h1 class="case-title">${p.shortTitle || p.title}</h1>
        <p class="case-subtitle">${p.subtitle || p.summary}</p>

        <figure class="case-hero-img" style="margin:0;">
          <div class="plate-frame">
            <button class="plate-trigger" data-lightbox-src="${p.heroImage}" data-lightbox-caption="${p.heroCaption || (p.shortTitle + " — Primary View")}">
              <img src="${p.heroImage}" alt="${p.title}" />
            </button>
          </div>
          <figcaption class="plate-caption">
            <span>${p.heroCaption || (p.shortTitle + " — Primary View")}</span>
            <span class="plate-caption-side"><span class="plate-inspect-hint">Zoom &#8599;</span></span>
          </figcaption>
        </figure>

        <div class="meta-strip reveal">
          ${(p.metadata || []).map(m => `
            <div class="meta-cell">
              <div class="meta-label">${m.label}</div>
              <div class="meta-value">${m.value}</div>
            </div>
          `).join("")}
        </div>

        <div class="narrative-grid">
          ${(p.narratives || []).map((n, i) => `
            <div class="narrative-col reveal reveal-delay-${i + 1}">
              <p class="eyebrow">${n.eyebrow}</p>
              <h3>${n.heading}</h3>
              <p>${n.body}</p>
            </div>
          `).join("")}
        </div>

        ${p.kpis && p.kpis.length ? `
          <div class="spec-ledger reveal">
            ${p.kpis.map((k, i) => `
              <div class="spec-ledger-cell">
                <span class="spec-ledger-idx">0${i + 1} / SPEC</span>
                <div class="spec-ledger-val">${k.value}</div>
                <div class="spec-ledger-title">${k.title}</div>
                <p class="spec-ledger-desc">${k.desc}</p>
              </div>
            `).join("")}
          </div>
        ` : ""}
      </div>

      ${p.zoningDiagram ? `
        <section class="zoning-band">
          <div class="container">
            <div class="zoning-head reveal">
              <div>
                <p class="eyebrow">${p.zoningDiagram.eyebrow}</p>
                <h2>${p.zoningDiagram.heading}</h2>
              </div>
              <p class="section-meta">${p.zoningDiagram.meta}</p>
            </div>
            <div class="zoning-grid">
              <figure class="zoning-figure reveal">
                <div class="plate-frame">
                  <button class="plate-trigger" data-lightbox-src="${p.zoningDiagram.src}" data-lightbox-caption="${p.zoningDiagram.caption}">
                    <img src="${p.zoningDiagram.src}" alt="${p.zoningDiagram.caption}" loading="lazy" />
                  </button>
                </div>
                <figcaption class="plate-caption">
                  <span>${p.zoningDiagram.caption}</span>
                  <span class="plate-caption-side"><span class="plate-inspect-hint">Zoom Diagram &#8599;</span></span>
                </figcaption>
              </figure>
              <div class="zoning-legend-list reveal reveal-delay-1">
                ${(p.zoningDiagram.layers || []).map(l => `
                  <div class="zoning-legend-row">
                    <div class="zoning-layer-head">
                      <span class="zoning-swatch" style="background:${l.color};"></span>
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

      ${p.floorPlans && p.floorPlans.sheets && p.floorPlans.sheets.length ? `
        <section class="plans-band">
          <div class="container">
            <div class="plans-head reveal">
              <div>
                <p class="eyebrow">${p.floorPlans.eyebrow}</p>
                <h2>${p.floorPlans.heading}</h2>
              </div>
              <p class="section-meta">${p.floorPlans.meta}</p>
            </div>

            ${p.floorPlans.sheets.length > 1 ? `
              <div class="plan-tabs reveal" role="tablist" aria-label="Floor plan sheets">
                ${p.floorPlans.sheets.map((sh, i) => `
                  <button type="button" class="plan-tab ${i === 0 ? "active" : ""}" data-plan-idx="${i}" role="tab" aria-selected="${i === 0 ? "true" : "false"}">
                    <span class="plan-tab-code">${sh.code}</span>
                    <span class="plan-tab-label">${sh.label}</span>
                  </button>
                `).join("")}
              </div>
            ` : ""}

            <div class="plan-sheets-stage reveal">
              ${p.floorPlans.sheets.map((sh, i) => `
                <figure class="plan-sheet-card ${i === 0 ? "" : "hidden"}" data-plan-sheet="${i}">
                  <div class="plate-frame">
                    <button class="plate-trigger plan-sheet-trigger" data-lightbox-src="${sh.src}" data-lightbox-caption="${sh.caption}">
                      <img src="${sh.src}" alt="${sh.caption}" loading="lazy" draggable="false" />
                    </button>
                  </div>
                  <figcaption class="plan-sheet-meta">
                    <div class="plan-sheet-badges">
                      <span class="plan-badge-code">${sh.code}</span>
                      <span class="plan-badge-spec">SCALE ${sh.scale}</span>
                      <span class="plan-badge-spec">${sh.elevation}</span>
                    </div>
                    <p class="plan-sheet-caption">${sh.caption} &middot; <strong style="color:var(--accent);">Click to Inspect &#8599;</strong></p>
                  </figcaption>
                </figure>
              `).join("")}
            </div>
          </div>
        </section>
      ` : ""}

      <div class="container">
        ${p.platesHeader ? `
          <div class="plates-head reveal">
            <div>
              <p class="eyebrow">${p.platesHeader.eyebrow}</p>
              <h2>${p.platesHeader.heading}</h2>
            </div>
            <p class="section-meta">${p.platesHeader.meta}</p>
          </div>
        ` : ""}

        <div class="plates-grid">
          ${(p.plates || []).map((pl, i) => {
            const pattern = ["plate-wide", "plate-major", "plate-minor", "plate-wide", "plate-minor", "plate-major"];
            const cls = pattern[i % pattern.length];
            return `
              <figure class="plate-card ${cls} reveal ${i % 2 === 1 ? "reveal-delay-1" : ""}">
                <div class="plate-frame">
                  <button class="plate-trigger" data-lightbox-src="${pl.src}" data-lightbox-caption="${pl.caption}">
                    <img src="${pl.src}" alt="${pl.caption}" loading="lazy" />
                  </button>
                </div>
                <figcaption class="plate-caption">
                  <span>${pl.caption}</span>
                  <span class="plate-caption-side"><span class="plate-inspect-hint">Zoom &#8599;</span></span>
                </figcaption>
              </figure>
            `;
          }).join("")}
        </div>

        <div class="case-copyright-notice reveal">
          <strong>&copy; 2025&ndash;2026 Teddy Wadya Indra Nirwana &mdash; Nirwa Space. All Rights Reserved.</strong><br />
          All architectural designs, drawings, 3D models, diagrams, and renders for <em>${p.shortTitle || p.title}</em> are proprietary intellectual property protected under Indonesian Copyright Law (UU No. 28/2014). Unauthorized copying, downloading, or redistribution is strictly prohibited.
        </div>

        ${nextP && nextP.slug !== p.slug ? `
          <div class="next-project-band reveal">
            <div>
              <p class="eyebrow">Next Case Study &middot; ${nextP.index}</p>
              <button class="next-project-btn" data-open-project="${nextP.slug}">
                <h3>${nextP.shortTitle || nextP.title}</h3>
                <span class="next-project-arrow" aria-hidden="true">&rarr;</span>
              </button>
            </div>
            <p class="section-meta">${nextP.category} &middot; ${nextP.year}</p>
          </div>
        ` : ""}
      </div>
    </article>
  `;

  homeView.classList.add("hidden");
  caseStudyView.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "instant" });
  updateScrollUI();
  initRevealObserver(caseStudyView);

  document.getElementById("back-home-btn").addEventListener("click", () => {
    window.location.hash = "#works";
  });

  // Floor Plan sheet switcher tabs
  const planTabs = caseStudyView.querySelectorAll(".plan-tab");
  if (planTabs.length) {
    planTabs.forEach(tab => {
      tab.addEventListener("click", () => {
        const idx = tab.dataset.planIdx;
        planTabs.forEach(t => {
          const isAct = t === tab;
          t.classList.toggle("active", isAct);
          t.setAttribute("aria-selected", isAct ? "true" : "false");
        });
        caseStudyView.querySelectorAll(".plan-sheet-card").forEach(card => {
          card.classList.toggle("hidden", card.dataset.planSheet !== idx);
        });
      });
    });
  }
}

function showHome(scrollTarget) {
  caseStudyView.classList.add("hidden");
  homeView.classList.remove("hidden");
  initRevealObserver(homeView);
  updateScrollUI();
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

// Filter tabs logic
document.getElementById("filter-tabs")?.addEventListener("click", (e) => {
  const tab = e.target.closest(".filter-tab");
  if (!tab) return;
  activeFilter = tab.dataset.filter || "all";
  document.querySelectorAll(".filter-tab").forEach(btn => {
    const isAct = btn === tab;
    btn.classList.toggle("active", isAct);
    btn.setAttribute("aria-selected", isAct ? "true" : "false");
  });
  renderHomeWorks();
});

// Back to top button
document.getElementById("back-to-top")?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Lightbox logic
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lightbox-img");
const lbCap = document.getElementById("lightbox-caption");
const lbCount = document.getElementById("lightbox-counter");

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
  if (lbCount) {
    const cur = String(lightboxIndex + 1).padStart(2, "0");
    const tot = String(lightboxItems.length).padStart(2, "0");
    lbCount.textContent = `${cur} / ${tot}`;
  }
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

async function loadProjects() {
  try {
    const res = await fetch("./data/projects.json");
    if (!res.ok) throw new Error("fetch failed");
    const data = await res.json();
    projects = data.projects || FALLBACK_DATA.projects;
  } catch {
    projects = FALLBACK_DATA.projects;
  }
  renderHeroSwitcher();
  renderHomeWorks();
  initRevealObserver(document);
  handleRoute();
}

// Copyright & Asset Protection Deterrents
let toastTimer = null;
function showCopyrightToast(msg) {
  const el = document.getElementById("copyright-toast");
  if (!el) return;
  el.textContent = msg || "© Nirwa Space — Karya dilindungi hak cipta. Dilarang mengunduh atau menyalin tanpa izin tertulis.";
  el.classList.add("show");
  el.setAttribute("aria-hidden", "false");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove("show");
    el.setAttribute("aria-hidden", "true");
  }, 2600);
}

document.addEventListener("contextmenu", (e) => {
  if (e.target.closest("img, figure, .plate-trigger, .lightbox")) {
    e.preventDefault();
    showCopyrightToast();
  }
});

document.addEventListener("dragstart", (e) => {
  if (e.target.tagName === "IMG") {
    e.preventDefault();
  }
});

let captureFlashTimer = null;
function triggerCaptureDeterrent() {
  document.body.classList.add("capture-flash");
  clearTimeout(captureFlashTimer);
  captureFlashTimer = setTimeout(() => {
    document.body.classList.remove("capture-flash");
  }, 1200);
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText("© 2025–2026 Teddy Wadya Indra Nirwana — Nirwa Space (@nirwa.space). All Rights Reserved.").catch(() => {});
    }
  } catch {}
  showCopyrightToast("© Nirwa Space — Tangkapan layar & pengunduhan tanpa izin dilarang (All Rights Reserved).");
}

document.addEventListener("keydown", (e) => {
  const key = (e.key || "").toLowerCase();
  if (key === "printscreen") {
    e.preventDefault();
    triggerCaptureDeterrent();
    return;
  }
  if ((e.ctrlKey || e.metaKey) && key === "p") {
    e.preventDefault();
    showCopyrightToast("© Nirwa Space — Pencetakan & ekspor PDF dibatasi (All Rights Reserved).");
    return;
  }
  if ((e.ctrlKey || e.metaKey) && (key === "s" || key === "u")) {
    e.preventDefault();
    showCopyrightToast("© Nirwa Space — Kode & karya dilindungi hak cipta (All Rights Reserved).");
  }
});

document.addEventListener("keyup", (e) => {
  if ((e.key || "").toLowerCase() === "printscreen") {
    triggerCaptureDeterrent();
  }
});

window.addEventListener("beforeprint", () => {
  showCopyrightToast("© Nirwa Space — Gambar & denah dinonaktifkan pada mode cetak/PDF.");
});

loadProjects();
