# Apply to Others — v1 Feature & Rollout Playbook

Reusable **v1** civic portal improvements first built and verified on **BetterVillasis.org** (`Municipality of Villasis, Pangasinan`) and ready to replicate across other **BetterLGU Pangasinan** portals (e.g., BetterRosales, BetterUrdaneta, etc.).

---

## 1. GIS Explorer — Category Pill & Search Live Map Pin Filtering

### Problem Solved
Previously, clicking a category filter pill (`Barangay`, `Municipal Gov`, `Health / Clinic`, `Schools`, `Landmarks`) or typing in `Search records...` only filtered the left sidebar list while leaving all Leaflet markers visible on the map.

### Files to Update
- `assets/js/gis-explorer.js`
- `sw.js` (bump `CACHE_VERSION`)

### Implementation Pattern
1. Add `syncMapPins(filtered, fitMap)` inside `init()` in `assets/js/gis-explorer.js`:
   - Build `visibleIds = new Set(filtered.map((r) => r.id))`.
   - Sync each `catLayers[cat]` visibility on `map` and its corresponding `[data-gis-layer="<cat>"]` checkbox when `activeCat` changes (`activeCat === 'all' || cat === activeCat`).
   - Loop through `records` and add/remove each `marker` (`markersById.get(rec.id)`) in its category layer based on `visibleIds.has(rec.id)` so **both** category pills and live search queries filter map pins.
   - Close any open popup if its record is filtered out (`activeId && !visibleIds.has(activeId)`).
   - When `fitMap === true` (category pill click):
     - If `activeCat === 'all'` and search is empty → fit `boundaryLayer.getBounds()` (or `data.center` / `data.zoom`).
     - If `filtered.length === 1` → `map.flyTo([lat, lon], 15, { duration: 0.5 })`.
     - If `filtered.length > 1` → `map.fitBounds(L.latLngBounds(...), { padding: [48, 48], maxZoom: 15, animate: true })`.
2. Wire pill clicks to `renderList(true)` and search input to `searchEl.addEventListener('input', () => renderList(false))` so typing filters pins live without jarring camera jumps.
3. Update the fallback center coordinate in `#gis-reset-btn` to the target municipality's center (`data.center || [lat, lon]`).

### Verification Checklist
- [ ] Click `Municipal Gov`, `Health / Clinic`, `Schools`, `Landmarks`, and `Barangay` pills — only matching pins remain visible on the map and the map frames them smoothly.
- [ ] Click `All` — all pins return and the map resets to the full municipal boundary.
- [ ] Type a partial name in `Search records...` — both the list and visible map pins narrow live.
- [ ] Open `Map layers` tab — category checkboxes reflect the active pill and can still be toggled manually.

---

## 2. GIS Explorer — Official Boundary & Verified POI Population (`data/<municipality>-gis.json`)

- **Municipal Boundary (`boundary`)**: Always use the **official PSA / NAMRIA ADM3 municipal boundary** (`faeldon/philippines-json-maps` → `latest/geojson/provdists/medres/municities-provdist-<PROV_PSGC>.0.01.json`) rather than rough community-drawn OSM municipal relations, which can clip off border barangays and schools. Verify `0` pins fall outside the boundary polygon.
- **Schools (`category: "school"`)**: Query OpenStreetMap Overpass (`amenity~"school|college|university"`) filtered strictly inside the municipality's official boundary polygon, cross-checked against DepEd SDO & CHED masterlists, and mirror the full directory in `services/education.html`.
- **Health / Clinics (`category: "health"`)**: Verify the Municipal Health Office / RHU (DOH facility code & PhilHealth packages), local hospitals, and medical/diagnostic clinics via OSM/Nominatim/Mapcarta; audit `services/health.html` to ensure zero leftover template hospitals remain.
- **Landmarks & Transport (`category: "landmark"`)**: Populate civic plazas, public markets, trading posts, churches, auditoriums, bridges, resorts, and commercial centers with verified OSM/Nominatim/Plus-Code coordinates matching `data/tourism.json`.

---

## 3. Companion v1 Upgrades to Replicate

| Feature | Key Files | What to Adapt per Municipality |
| :--- | :--- | :--- |
| **Interactive Barangay SVG Map (`#explore-by-barangay`)** | `data/<municipality>-barangays-map.json`, `assets/js/barangay-explorer.js` | Generate exact SVG polygons from official PSA/NAMRIA ADM4 GeoJSON (`faeldon/philippines-json-maps`, `bgysubmuns-municity-<PSGC>.0.01.json`). |
| **Dedicated `404.html` & Fast Dual-Stack Dev Server** | `404.html`, `serve.py`, `package.json` | Serve custom `403`/`404`/`500` pages via `serve.py` `send_error()`, bind dual-stack IPv6+IPv4 (`DualStackServer(ThreadingHTTPServer)` with `IPV6_V6ONLY = 0`), and override `address_string()` to return `self.client_address[0]` (eliminating Windows 2s `::1` fallback and reverse-DNS stalls). |
| **Keyless GIS Map Tiles (OSM HTTP/2 + Esri Light Gray)** | `assets/js/gis-explorer.js` | Use `https://tile.openstreetmap.org/{z}/{x}/{y}.png` (Street — single-host HTTP/2 for rich Philippine barangay/road detail) and Esri `Canvas/World_Light_Gray_Base` (Light — avoids `basemaps.cartocdn.com` `API KEY REQUIRED` watermarks). |
| **Municipality-Aligned Civic Geometric Logo** | `scripts/generate_<municipality>_logo.js` | Create an original civic geometric mark reflecting local heritage (never replicate the official LGU seal), embed font-independent `<path>` wordmark outlines, and regenerate all 8 SVG/ICO targets. |
| **DPWH Status-Coded Map & Teardrop Pins** | `assets/js/transparency-dashboard.js`, `assets/css/ui-enhancements.css` | Populate verified DEO contracts with `status` (`Completed`, `Ongoing`, `Not Yet Started`, `Verify on DPWH`), status-coded SVG teardrop pins (`makeTeardropIcon`), card status pills, floating Status Legend, and direct `dpwh.gov.ph` links. |
