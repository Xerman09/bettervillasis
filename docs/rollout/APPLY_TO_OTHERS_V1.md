# BetterGov / BetterLGU — Itemized v1 Revision & Replication Plan

A complete, step-by-step **10-item revision plan** compiled from all verified upgrades built on **BetterVillasis.org** (`Municipality of Villasis, Pangasinan`) so you can replicate them cleanly across other **BetterGov / BetterLGU** municipality portals (e.g., BetterRosales, Better Sto. Tomas, BetterUrdaneta, etc.).

---

## Item 1 — Municipality-Aligned Original Civic Logo & Multi-Res Favicons
**Goal:** Replace generic emblem shapes with a distinctive, original civic geometric mark reflecting the target municipality's heritage (never replicating or tracing the official LGU seal).

- **Files to Update:**
  - `scripts/generate_<municipality>_logo.js`
  - `assets/images/logo/` (`*-logo.svg`, `*-logo-white.svg`, `favicon.svg`, `favicon.ico`)
  - `react-app/public/assets/images/logo/` (matching 4 files)
- **Implementation Steps:**
  1. Design an original geometric emblem in the `viewBox="0 0 421.6 151.7"` emblem zone (`x: 10..158`, `y: 10..142`) using the municipality's civic palette + signature heritage motif.
  2. Embed font-independent `<path>` outlines for the municipality wordmark inside the generator script so SVGs never fall back to system `<text>` fonts when `opentype.js` is absent.
  3. Apply two-tone wordmark contrast on the standard logo (`Better` dark, `<Municipality>` primary civic color, `.org` accent) and crisp white opacity layers on the `-white.svg` variant.
  4. Update `buildFaviconSvg()` and `renderIconBmp()` (`16×16`, `32×32`, `48×48`) to match the new emblem.
  5. Run `node scripts/generate_<municipality>_logo.js` to regenerate all 8 targets.
- **Verification:** Check header logo, dark footer `-white.svg`, and browser tab favicon after hard refresh.

---

## Item 2 — Fast Dual-Stack Local Dev Server & Dedicated Error Pages (`404.html`)
**Goal:** Eliminate ~2s/request Windows `localhost` IPv6 fallback and reverse-DNS stalls (~29× speedup) and serve custom branded `404` / `403` / `500` pages locally.

- **Files to Update:** `serve.py`, `404.html`, `package.json`
- **Implementation Steps:**
  1. In `serve.py`, subclass `ThreadingHTTPServer` as `DualStackServer` with `address_family = socket.AF_INET6` and `socket.setsockopt(socket.IPPROTO_IPV6, socket.IPV6_V6ONLY, 0)` (falling back to `ThreadingHTTPServer(('', port), ...)` if IPv6 is unavailable).
  2. Override `address_string(self)` in `CleanURLHandler` to return `self.client_address[0]` (skips slow `socket.getfqdn()` lookups on Windows).
  3. Override `send_error(self, code, ...)` to serve `404.html`, `403.html`, and `500.html` when present.
  4. Ensure `404.html` uses root-relative asset and navigation paths (`/assets/...`, `/services/`, `/`) so it renders properly at any nested URL depth.
  5. Assign a dedicated local port in `package.json` (`dev` / `serve`) to avoid Service Worker cache collisions between sibling portals on port `8000`.
- **Verification:** Load 4 local assets via `http://localhost:<PORT>` (<300ms total) and visit `/non-existent-page` to confirm custom `404.html`.

---

## Item 3 — Official PSA / NAMRIA Boundaries (Zero Pins Outside Border)
**Goal:** Ensure both the GIS Explorer outline and the clickable Barangay SVG map match official PSA/NAMRIA boundaries so border barangays and schools never render outside the municipal border.

- **Files to Update:** `data/<municipality>-gis.json`, `data/<municipality>-barangays-map.json`
- **Implementation Steps:**
  1. Fetch the **official PSA / NAMRIA ADM3 municipal polygon** from `faeldon/philippines-json-maps` (`master` → `latest/geojson/provdists/medres/municities-provdist-<PROV_PSGC>.0.01.json`) and set it as `boundary` in `data/<municipality>-gis.json` (do NOT use rough community-drawn OSM municipal boundaries).
  2. Fetch the **official PSA / NAMRIA ADM4 barangay polygons** (`latest/geojson/municities/medres/bgysubmuns-municity-<MUNI_PSGC>.0.01.json`) to generate the clickable SVG paths and barangay centroids in `data/<municipality>-barangays-map.json` and `data/<municipality>-gis.json`.
  3. Run a point-in-polygon verification script across all GIS records and confirm **`0` pins fall outside the official boundary**. (For border bridges, pin the target municipality's approach.)
- **Verification:** Visually inspect the GIS Explorer map and confirm every pin sits cleanly inside the green municipal outline.

---

## Item 4 — Complete Verified GIS Explorer POIs & Sector Directory Audits
**Goal:** Replace minimal starter pins (e.g., `1` school, `1` clinic, `2` landmarks) with complete, verified local records and audit sector pages for leftover template data.

- **Files to Update:** `data/<municipality>-gis.json`, `services/education.html`, `services/health.html`
- **Implementation Steps:**
  1. **Schools (`category: "school"`)**:
     - Query OpenStreetMap Overpass (`amenity~"school|college|university"`) filtered inside the official boundary polygon, plus Nominatim for any remaining DepEd schools.
     - Cross-check against **DepEd SDO** district masterlists and **CHED** records.
     - Populate all verified schools with exact GPS coordinates in `data/<municipality>-gis.json` and publish the categorized directory (Elementary Districts, Public Secondary, Private Basic Ed, Colleges/Tech-Voc) in `services/education.html`.
  2. **Health / Clinics (`category: "health"`)**:
     - Verify the Municipal Health Office / RHU (DOH facility code & PhilHealth packages), local hospitals, and medical/diagnostic clinics via OSM/Nominatim/DOH/PhilHealth.
     - **Audit `services/health.html`** to remove any inherited template hospitals from other towns and replace them with verified local hospitals, clinics, and accurate KPI stats.
  3. **Landmarks & Transport (`category: "landmark"`)**:
     - Populate verified public markets, trading posts, town plazas, auditoriums, churches, bridges, resorts, and commercial hubs with OSM/Nominatim/Plus-Code coordinates aligned with `data/tourism.json`.
- **Verification:** Confirm `All`, `Schools`, `Health / Clinic`, and `Landmarks` pill counts in GIS Explorer match verified records and zero template town names remain on `/services/education` or `/services/health`.

---

## Item 5 — GIS Explorer Live Pin Filtering & Keyless Map Basemaps
**Goal:** Make clicking category filter pills or typing in the search bar filter the actual Leaflet map pins live, and prevent `API KEY REQUIRED` basemap watermarks.

- **Files to Update:** `assets/js/gis-explorer.js`
- **Implementation Steps:**
  1. Add `syncMapPins(filtered, fitMap)` inside `init()`:
     - Build `visibleIds = new Set(filtered.map((r) => r.id))`.
     - Sync `catLayers[cat]` visibility on `map` and the corresponding `[data-gis-layer="<cat>"]` checkboxes (`activeCat === 'all' || cat === activeCat`).
     - Add/remove individual markers (`markersById.get(rec.id)`) in their layer based on `visibleIds.has(rec.id)`.
     - Close any open popup whose record is hidden (`activeId && !visibleIds.has(activeId)`).
     - When `fitMap === true` (category pill click), fit bounds to visible pins (`padding: [48, 48], maxZoom: 15`) or reset to `boundaryLayer.getBounds()` on `All`.
  2. Wire category pills to `renderList(true)` and search input to `searchEl.addEventListener('input', () => renderList(false))` (avoids camera jumps while typing).
  3. Use keyless basemaps:
     - **Street (default):** `https://tile.openstreetmap.org/{z}/{x}/{y}.png` (official single-host HTTP/2 URL)
     - **Light (toggle):** `https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}`
     - **Never use `basemaps.cartocdn.com`** (now returns `API KEY REQUIRED` watermarks).
- **Verification:** Click each category pill and type in search — verify only matching pins show on the map and both Street & Light basemaps load with zero watermarks.

---

## Item 6 — Real Landmark Photographs & Removal of Placeholder Cards
**Goal:** Replace SVG landmark placeholders with real local photography (one atomic commit per image) and remove unverified/placeholder cards.

- **Files to Update:** `assets/images/landmarks/*`, `index.html`, `about/index.html`, `data/tourism.json`, `data/<municipality>-barangays-map.json`
- **Implementation Steps:**
  1. Save each verified local photo under `assets/images/landmarks/<slug>.png` (or `.jpg`).
  2. Update `<img>` `src` attributes in `index.html`, `about/index.html`, `data/tourism.json`, and `data/<municipality>-barangays-map.json` — **one atomic Git commit per image**.
  3. Remove any placeholder landmark cards without real photos and update the homepage `.landmarks-filter-bar` pill counts (`All (N)`, etc.) to match.
- **Verification:** Check the Landmarks section on `/` and `/about/` to confirm all photos load crisply and filter tabs match exact card counts.

---

## Item 7 — Executive Leadership Portraits & Non-Overlapping Card Layout
**Goal:** Display clean studio portraits of the Mayor and Vice Mayor without text overlapping faces or dark scrims turning white photo backgrounds into muddy gray boxes.

- **Files to Update:** `assets/images/officials/*`, `index.html`, `government/index.html`, `data/officials.json`, `assets/css/ui-enhancements.css`
- **Implementation Steps:**
  1. Save clean, cropped portraits of the Mayor and Vice Mayor under `assets/images/officials/` (crop out any poster text/decorations and clean studio corners; commit one official per commit).
  2. Update image paths in `index.html`, `government/index.html`, and `data/officials.json`.
  3. In `assets/css/ui-enhancements.css`, style `.leader-bg-img--portrait-right` as a framed right-aligned portrait (`top: 26px; right: 26px; width: 148px; height: 172px; border-radius: 14px; border: 2px solid rgba(255,255,255,0.22); z-index: 3;` — scaling to `96×112px` at `<=600px`).
  4. Add `padding-right: 172px` (`114px` on mobile) to `.leader-meta` and set `.home-leader-card--bg .leader-meta { max-width: 100%; }` at `<=960px` so names never collide with portraits.
- **Verification:** Inspect Leadership cards on `/` and `/government/` on desktop and mobile widths.

---

## Item 8 — Complete Multilingual (`EN / FIL / ILO`) Translation Audit
**Goal:** Ensure every municipality-specific English string (navbar, Mayors Timeline, stats, services, transparency, GIS/Barangay labels, landmarks, DPWH statuses, and PWA install toast) translates cleanly in Filipino and Ilocano.

- **Files to Update:** `assets/js/translations.js`
- **Implementation Steps:**
  1. Run an HTML text-node audit against `index.html` to list every visible string outside `[data-i18n]` that is missing from `TranslationEngine.phraseTranslations.fil` and `.ilo`.
  2. Add accurate Filipino (`fil`) and Ilocano (`ilo`) translations for:
     - Navbar & dropdowns (`About`, `Tourism`, etc.)
     - Mayors Timeline badges & biographies (`2 Consecutive Terms`, `Incumbent`, etc.)
     - Municipality intro, stats, Services, Transparency, GIS/Barangay Explorer, Landmarks, News, Leadership, Emergency Hotlines, Volunteer banner
     - DPWH status labels (`Not Yet Started`, `Verify on DPWH`) and PWA install toast (`Save offline emergency hotlines...`, `Install`, `Not now`)
  3. Search `translations.js` for any stale numbers from the template town (e.g., `'21 Barangays': '37 Barangay'`) and fix them.
- **Verification:** Toggle **EN → FIL → ILO** on `/` and inspect navbar, Mayors Timeline, DPWH cards, Leadership cards, and PWA install toast.

---

## Item 9 — Expanded DPWH Infrastructure Map with Status Tagging, Scrollable List, Click Highlighting & `/budget/` Sync
**Goal:** Upgrade both the homepage (`/`) and `/budget/#dpwh-projects` DPWH sections into a unified, interactive 16+ project split Leaflet map with Better Sto. Tomas–style status tagging, scrollable list, and synchronized card + map pin highlighting.

Break this into **4 atomic sub-tasks (1 commit each)** when replicating to another BetterGov municipality:

---

### Sub-Task 9.1 — Populate All Verified DPWH Projects + Status Tagging, Teardrop Pins & Floating Legend
**Target Commit:** `feat(dpwh): expand <Municipality> DPWH map with verified projects and status tagging`
**Files:** `assets/js/transparency-dashboard.js`, `assets/css/ui-enhancements.css`, `sw.js`

1. **Gather Verified Contracts (No Fabricated Data):**
   - Search `dpwh.gov.ph` and `bettergov.ph` for the municipality's **DPWH District Engineering Office (DEO)** contract series (e.g., `25AI*`, `24AI*`, `23AI*`, `22AI*`, `21AI*`, `19AI*` for Pangasinan 3rd DEO).
   - For each project, record:
     - `id`: slug (`dpwh-<contractId>`)
     - `name`: Official contract name + Contract ID + verified award amount (e.g., `Construction of Road, <Town> (Contract 25AI0072 · ₱32,818,783.49)`)
     - `category`: `'Roadways' | 'Buildings' | 'Flood Control'`
     - `status`: `'Completed' | 'Ongoing' | 'Not Yet Started' | 'Verify on DPWH'`
     - `location`: Barangay / School / Corridor + Contractor or DEO
     - `coords`: `[lat, lon]` (verified barangay/school GPS from OSM or PSA/NAMRIA)
     - `url`: `https://www.dpwh.gov.ph/dpwh/search/node/<CONTRACT_ID>`
2. **Add `STATUS_META` and `makeTeardropIcon(status)` in `assets/js/transparency-dashboard.js`:**
   ```js
   const STATUS_META = {
     'Completed': { color: '#16a34a', bg: '#dcfce7', text: '#166534' },
     'Ongoing': { color: '#eab308', bg: '#fef9c3', text: '#854d0e' },
     'Not Yet Started': { color: '#ef4444', bg: '#fee2e2', text: '#991b1b' },
     'Verify on DPWH': { color: '#64748b', bg: '#f1f5f9', text: '#334155' }
   };

   function makeTeardropIcon(status) {
     const meta = STATUS_META[status] || STATUS_META['Verify on DPWH'];
     const svg =
       '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="36" viewBox="0 0 28 36">' +
       '<path d="M14 1C6.8 1 1 6.8 1 14c0 9.6 13 21 13 21s13-11.4 13-21C27 6.8 21.2 1 14 1z" fill="' + meta.color + '" stroke="#ffffff" stroke-width="2"/>' +
       '<circle cx="14" cy="14" r="5" fill="#ffffff"/>' +
       '</svg>';
     return L.divIcon({
       className: 'dpwh-teardrop-pin',
       html: svg,
       iconSize: [28, 36],
       iconAnchor: [14, 35],
       popupAnchor: [0, -32]
     });
   }
   ```
3. **Add Floating Bottom-Right Status Legend on the Leaflet Map:**
   ```js
   const legend = L.control({ position: 'bottomright' });
   legend.onAdd = function () {
     const div = L.DomUtil.create('div', 'dpwh-status-legend');
     div.innerHTML =
       '<div class="dpwh-legend-title">Status</div>' +
       '<div class="dpwh-legend-row"><span class="dpwh-legend-dot" style="background:#16a34a;"></span>Completed</div>' +
       '<div class="dpwh-legend-row"><span class="dpwh-legend-dot" style="background:#eab308;"></span>Ongoing</div>' +
       '<div class="dpwh-legend-row"><span class="dpwh-legend-dot" style="background:#ef4444;"></span>Not Yet Started</div>' +
       '<div class="dpwh-legend-row"><span class="dpwh-legend-dot" style="background:#64748b;"></span>Verify on DPWH</div>';
     return div;
   };
   legend.addTo(map);
   ```
4. **Render Status Badge in Each Card & Popup:**
   - Inside `.dpwh-proj-top`, render `<span class="dpwh-status-badge" style="background:${sm.bg};color:${sm.text};"><span class="dpwh-status-dot" style="background:${sm.color};"></span>${a.status}</span>`.
   - Replace `L.circleMarker(...)` with `L.marker(a.coords, { icon: makeTeardropIcon(a.status) })`.
   - Include the status badge + `<a href="${a.url}" target="_blank" rel="noopener noreferrer">Open Project on DPWH &rarr;</a>` in every marker popup.
5. **Add Status & Legend CSS in `assets/css/ui-enhancements.css`:**
   - Add `.dpwh-teardrop-pin`, `.dpwh-status-badge`, `.dpwh-status-dot`, `.dpwh-status-legend`, `.dpwh-legend-title`, `.dpwh-legend-row`, `.dpwh-legend-dot`.

---

### Sub-Task 9.2 — Make the DPWH Project List Scrollable & Translate Status Labels
**Target Commit:** `fix(dpwh): make DPWH project list scrollable and translate remaining status badges`
**Files:** `assets/css/ui-enhancements.css`, `assets/js/translations.js`, `sw.js`

1. **Constrain `.dpwh-project-list` Height so the Map Never Stretches Vertically:**
   ```css
   .dpwh-project-list {
     display: flex;
     flex-direction: column;
     gap: 8px;
     max-height: 400px;
     overflow-y: auto;
     padding-right: 6px;
     scrollbar-width: thin;
     scrollbar-color: #cbd5e1 transparent;
   }
   .dpwh-project-list::-webkit-scrollbar { width: 6px; }
   .dpwh-project-list::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 999px; }
   .dpwh-project-list::-webkit-scrollbar-track { background: transparent; }
   ```
2. **Add Missing Status Badge Translations in `assets/js/translations.js`:**
   - In `TranslationEngine.phraseTranslations.fil`:
     - `"Not Yet Started": "Hindi Pa Nagsisimula"`
     - `"Verify on DPWH": "Suriin sa DPWH"`
   - In `TranslationEngine.phraseTranslations.ilo`:
     - `"Not Yet Started": "Saan Pay a Nangrugi"`
     - `"Verify on DPWH": "Kitaen iti DPWH"`
3. **Verify:** The left project list scrolls smoothly inside a compact ~400px box, keeping the target municipality centered on the right Leaflet map.

---

### Sub-Task 9.3 — Highlight Selected Project Card & Active Map Pin on Click
**Target Commit:** `feat(dpwh): highlight selected project card and active map pin on click`
**Files:** `assets/js/transparency-dashboard.js`, `assets/css/ui-enhancements.css`, `sw.js`

1. **Upgrade `selectArea(areaId, panToMap)` in `assets/js/transparency-dashboard.js`:**
   ```js
   function selectArea(areaId, panToMap) {
     activeId = areaId;
     if (listEl) {
       listEl.querySelectorAll('.dpwh-project-card').forEach((card) => {
         const isMatch = card.dataset.projectId === areaId;
         card.classList.toggle('is-selected', isMatch);
         if (isMatch && !panToMap) {
           card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
         }
       });
     }
     Object.entries(markersById).forEach(([id, m]) => {
       const isSelected = id === areaId;
       m.setZIndexOffset(isSelected ? 1000 : 0);
       m.setOpacity(isSelected ? 1 : 0.48);
       const el = m.getElement();
       if (el) el.classList.toggle('is-highlighted', isSelected);
     });
     const marker = markersById[areaId];
     if (panToMap && map && marker) {
       map.setView(marker.getLatLng(), 15, { animate: true });
       marker.openPopup();
     }
   }
   ```
2. **Prevent Top-Edge Popup Clipping & Initialize Default Highlight:**
   - Pass `{ autoPanPaddingTopLeft: [20, 60], autoPanPaddingBottomRight: [20, 20] }` as the second argument to `marker.bindPopup(...)`.
   - Call `selectArea(activeId, false)` right after creating the markers inside `renderAreas()` so the active pin is immediately highlighted on load and after category filtering.
3. **Add Highlight Styles in `assets/css/ui-enhancements.css`:**
   ```css
   .dpwh-teardrop-pin svg {
     transition: transform 0.2s ease;
     transform-origin: center bottom;
   }
   .dpwh-teardrop-pin.is-highlighted {
     filter: drop-shadow(0 0 8px rgba(20, 108, 67, 0.65)) drop-shadow(0 4px 10px rgba(15, 23, 42, 0.35));
   }
   .dpwh-teardrop-pin.is-highlighted svg {
     transform: scale(1.32);
   }
   .dpwh-project-card.is-selected {
     background: #ecfdf5 !important;
     border-color: #146c43 !important;
     border-left: 4px solid #146c43 !important;
     box-shadow: 0 4px 14px rgba(20, 108, 67, 0.14) !important;
   }
   ```
   *(Swap `#146c43` / `#ecfdf5` / `rgba(20, 108, 67, ...)` to the target municipality's primary civic color.)*

---

### Sub-Task 9.4 — Sync the Interactive DPWH Map & Dataset to `/budget/#dpwh-projects`
**Target Commit:** `feat(budget): upgrade DPWH section to interactive 16-project map with status tagging`
**Files:** `budget/index.html`, `data/dpwh-projects.json`, `sw.js`

1. **Load Leaflet 1.9.4 (with SRI hashes) in `budget/index.html`:**
   - In `<head>`: `<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha384-sHL9NAb7lN7rfvG5lfHpm643Xkcjzp4jFvuavGOndn6pjVqS6ny56CAt3nsEVT4H" crossorigin="anonymous" />`
   - Before `</body>`: `<script defer src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" integrity="sha384-cxOPjt7s7Iz04uaHJceBmS+qpjv2JkIHNVcuOrM+YHwZOmJGBXI00mdUXEq65HTH" crossorigin="anonymous"></script>` and `<script defer src="../assets/js/transparency-dashboard.js"></script>`.
2. **Replace the Static DPWH Grid in `budget/index.html` (`#dpwh-projects`):**
   - Replace `.budget-dpwh-grid` with the exact `.td-pane--dpwh-split` / `.dpwh-split-layout` markup containing `[data-dpwh-filter]` category buttons, `<div id="dpwh-project-list" class="dpwh-project-list">`, and `<div id="dpwh-project-map" class="dpwh-map-box dpwh-map-box--premium">`.
   - Because `transparency-dashboard.js` binds to `#dpwh-project-map` and `#dpwh-project-list`, both `/` and `/budget/` stay 100% in sync from one JS module.
3. **Sync `data/dpwh-projects.json`:**
   - Mirror every verified contract (`contractId`, `title`, `category`, `status`, `amount`, `location`, `lat`, `lon`, `url`) in `data/dpwh-projects.json`.
4. **Verification Checklist for Item 9:**
   - [ ] Both `/` and `/budget/#dpwh-projects` render all verified projects with status badges and teardrop pins.
   - [ ] `.dpwh-project-list` scrolls cleanly without elongating the map.
   - [ ] Clicking a card pans/zooms to its pin, scales the pin `1.32×`, dims sibling pins, highlights the card, and opens an unclipped popup with a working `dpwh.gov.ph` link.
   - [ ] Clicking a map pin highlights and auto-scrolls the matching card into view.
   - [ ] Switching **EN / FIL / ILO** translates all status badges (`Completed`, `Ongoing`, `Not Yet Started`, `Verify on DPWH`).

---

## Item 10 — Release Hygiene, Cache Busting & Verification Gate (After Every Change)
**Goal:** Prevent stale Service Worker caches, broken JSON/JS, or undocumented commits.

- **Files to Update:** `sw.js`, `CHANGELOG.md`, `docs/rollout/MUNICIPALITY_ROLLOUT_LOG.md`
- **Checklist:**
  1. Bump `CACHE_VERSION` in `sw.js` after any CSS/JS/JSON/image change.
  2. Run `node scripts/verify-pr-gate.js` and confirm **PASSED** (`0` JSON/JS syntax or security errors).
  3. Document changes in `CHANGELOG.md` (`[Unreleased]`) and `docs/rollout/MUNICIPALITY_ROLLOUT_LOG.md`.
  4. Commit with Conventional Commits (`feat(...)`, `fix(...)`, `perf(...)`, `docs(...)`).
