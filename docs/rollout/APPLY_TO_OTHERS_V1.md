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

## Item 9 — Expanded DPWH Map with Status Tagging, Scrollable List & Click Highlighting (`/` & `/budget/`)
**Goal:** Upgrade both the homepage and `/budget/` DPWH sections to an interactive split Leaflet map with verified DEO contracts, Better Sto. Tomas–style status tagging, scrollable list, and synchronized card+pin highlighting.

- **Files to Update:** `assets/js/transparency-dashboard.js`, `assets/css/ui-enhancements.css`, `budget/index.html`, `data/dpwh-projects.json`
- **Implementation Steps:**
  1. Gather verified DPWH DEO contracts for the municipality from `dpwh.gov.ph` and `bettergov.ph` (real contract IDs, titles, contract amounts, contractors, barangay/school GPS coordinates, and verified statuses).
  2. In `assets/js/transparency-dashboard.js`:
     - Add `STATUS_META` (`Completed` `#16a34a`, `Ongoing` `#eab308`, `Not Yet Started` `#ef4444`, `Verify on DPWH` `#64748b`).
     - Render status-coded SVG teardrop pins (`makeTeardropIcon(status)`), card status badges (`.dpwh-status-badge`), floating bottom-right `Status` legend (`L.control({ position: 'bottomright' })`), and popups with `Open Project on DPWH →` links and `autoPanPaddingTopLeft: [20, 60]`.
     - In `selectArea(areaId, panToMap)`: highlight the active pin (`zIndexOffset: 1000`, `opacity: 1`, `.is-highlighted`), dim non-selected pins (`opacity: 0.48`), highlight the active card (`.is-selected`), and auto-scroll the card into view when clicking a map pin.
  3. In `assets/css/ui-enhancements.css`:
     - Add `.dpwh-project-list { max-height: 400px; overflow-y: auto; padding-right: 6px; }` with thin scrollbar styling so the map never stretches vertically.
     - Add `.dpwh-teardrop-pin.is-highlighted svg { transform: scale(1.32); }`, `.dpwh-project-card.is-selected` emerald highlight, `.dpwh-status-badge`, and `.dpwh-status-legend`.
  4. In `budget/index.html`:
     - Replace the static DPWH card grid in `#dpwh-projects` with the interactive `.dpwh-split-layout` container (`#dpwh-project-list` + `#dpwh-project-map`), loading Leaflet 1.9.4 (with SRI) and `../assets/js/transparency-dashboard.js`.
  5. Sync `data/dpwh-projects.json` with the exact same verified contract list.
- **Verification:** Test both `/` and `/budget/#dpwh-projects` — scroll the project list, filter by category, click cards and pins to confirm `1.32×` pin highlight + dimmed siblings + card auto-scroll + unclipped popups.

---

## Item 10 — Release Hygiene, Cache Busting & Verification Gate (After Every Change)
**Goal:** Prevent stale Service Worker caches, broken JSON/JS, or undocumented commits.

- **Files to Update:** `sw.js`, `CHANGELOG.md`, `docs/rollout/MUNICIPALITY_ROLLOUT_LOG.md`
- **Checklist:**
  1. Bump `CACHE_VERSION` in `sw.js` after any CSS/JS/JSON/image change.
  2. Run `node scripts/verify-pr-gate.js` and confirm **PASSED** (`0` JSON/JS syntax or security errors).
  3. Document changes in `CHANGELOG.md` (`[Unreleased]`) and `docs/rollout/MUNICIPALITY_ROLLOUT_LOG.md`.
  4. Commit with Conventional Commits (`feat(...)`, `fix(...)`, `perf(...)`, `docs(...)`).
