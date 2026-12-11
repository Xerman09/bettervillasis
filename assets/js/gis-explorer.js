/**
 * BetterVillasis Municipal Geospatial Directory ("Explore Villasis, Pangasinan")
 * Interactive Leaflet GIS Explorer with verified OpenStreetMap boundary & POIs,
 * live search, category filters, layer toggles, map legend, and Google Maps directions.
 */
(function () {
  'use strict';

  const CAT_META = {
    municipal_gov: { label: 'Municipal Gov', color: '#146c43', icon: 'bi-bank2' },
    barangay: { label: 'Barangay', color: '#0e7490', icon: 'bi-geo-alt-fill' },
    health: { label: 'Health / Clinic', color: '#059669', icon: 'bi-hospital-fill' },
    school: { label: 'Schools', color: '#d97706', icon: 'bi-mortarboard-fill' },
    landmark: { label: 'Landmarks', color: '#dc2626', icon: 'bi-pin-map-fill' },
  };

  function makePinIcon(cat) {
    const meta = CAT_META[cat] || CAT_META.landmark;
    return L.divIcon({
      className: 'gis-pin-wrap',
      html: `<span class="gis-pin" style="background:${meta.color};"><i class="bi ${meta.icon}" aria-hidden="true"></i></span>`,
      iconSize: [30, 30],
      iconAnchor: [15, 15],
      popupAnchor: [0, -14],
    });
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  async function init() {
    const root = document.getElementById('gis-directory');
    if (!root) return;
    if (typeof L === 'undefined') {
      window.addEventListener('load', () => {
        if (typeof L !== 'undefined' && !root.dataset.gisInit) init();
      }, { once: true });
      return;
    }
    if (root.dataset.gisInit) return;
    root.dataset.gisInit = '1';

    let data;
    try {
      const res = await fetch('data/villasis-gis.json');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      data = await res.json();
    } catch {
      return;
    }

    const records = Array.isArray(data.records) ? data.records : [];
    const stage = document.getElementById('gis-stage');
    const mapEl = document.getElementById('gis-map');
    const listEl = document.getElementById('gis-list');
    const countEl = document.getElementById('gis-count');
    const searchEl = document.getElementById('gis-search');
    const pillsEl = document.getElementById('gis-pills');
    const panelEl = document.getElementById('gis-panel');
    const collapseBtn = document.getElementById('gis-collapse-btn');
    const tabBtns = root.querySelectorAll('[data-gis-tab]');
    const explorePane = document.getElementById('gis-pane-explore');
    const layersPane = document.getElementById('gis-pane-layers');
    const legendBtn = document.getElementById('gis-legend-btn');
    const legendCard = document.getElementById('gis-legend-card');
    const fullBtns = root.querySelectorAll('[data-gis-fullscreen]');

    const map = L.map(mapEl, {
      center: data.center || [15.9015, 120.5883],
      zoom: data.zoom || 13,
      zoomControl: false,
      scrollWheelZoom: false,
    });

    const streetLayer = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
      {
        maxZoom: 19,
        attribution: 'Tiles &copy; Esri &mdash; Source: Esri, HERE, Garmin, OpenStreetMap contributors',
      }
    ).addTo(map);

    const lightLayer = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
      {
        maxZoom: 16,
        attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ',
      }
    );

    L.control.scale({ imperial: false, position: 'bottomleft' }).addTo(map);

    // Municipal boundary polygon
    let boundaryLayer = null;
    if (data.boundary) {
      boundaryLayer = L.geoJSON(data.boundary, {
        style: {
          color: '#146c43',
          weight: 2.5,
          opacity: 0.9,
          fillColor: '#146c43',
          fillOpacity: 0.06,
        },
      }).addTo(map);
    }

    // Category layer groups
    const catLayers = {};
    Object.keys(CAT_META).forEach((cat) => {
      catLayers[cat] = L.layerGroup().addTo(map);
    });

    const markersById = new Map();

    records.forEach((rec) => {
      const meta = CAT_META[rec.category] || CAT_META.landmark;
      const marker = L.marker([rec.lat, rec.lon], { icon: makePinIcon(rec.category) });
      const dirUrl = `https://www.google.com/maps/dir/?api=1&destination=${rec.lat},${rec.lon}`;
      marker.bindPopup(
        `<div class="gis-popup">
          <span class="gis-popup-badge" style="background:${meta.color};">${escapeHtml(rec.categoryLabel)}</span>
          <h4>${escapeHtml(rec.name)}</h4>
          <p>${escapeHtml(rec.subtitle)}</p>
          <div class="gis-popup-coords">${rec.lat.toFixed(5)}°N, ${rec.lon.toFixed(5)}°E</div>
          <a href="${dirUrl}" target="_blank" rel="noopener noreferrer" class="gis-popup-dir">
            <i class="bi bi-sign-turn-right-fill" aria-hidden="true"></i> Get Directions
          </a>
        </div>`,
        { maxWidth: 280 }
      );
      marker.on('click', () => highlightItem(rec.id));
      marker.addTo(catLayers[rec.category] || catLayers.landmark);
      markersById.set(rec.id, marker);
    });

    let activeCat = 'all';
    let activeId = null;

    function highlightItem(id) {
      activeId = id;
      listEl.querySelectorAll('.gis-item').forEach((el) => {
        el.classList.toggle('is-active', el.getAttribute('data-id') === id);
      });
    }

    function focusRecord(rec) {
      highlightItem(rec.id);
      const layer = catLayers[rec.category];
      if (layer && !map.hasLayer(layer)) map.addLayer(layer);
      const marker = markersById.get(rec.id);
      map.flyTo([rec.lat, rec.lon], 16, { duration: 0.6 });
      if (marker) {
        setTimeout(() => marker.openPopup(), 350);
      }
    }

    function syncMapPins(filtered, fitMap) {
      const visibleIds = new Set(filtered.map((r) => r.id));

      // Keep layer visibility & checkboxes in sync when a category pill is selected
      Object.keys(catLayers).forEach((cat) => {
        const layer = catLayers[cat];
        const shouldShow = activeCat === 'all' || cat === activeCat;
        if (shouldShow && !map.hasLayer(layer)) map.addLayer(layer);
        else if (!shouldShow && map.hasLayer(layer)) map.removeLayer(layer);

        const cb = root.querySelector(`[data-gis-layer="${cat}"]`);
        if (cb) cb.checked = shouldShow;
      });

      // Add/remove individual markers inside each category layer to match active filter + search
      records.forEach((rec) => {
        const layer = catLayers[rec.category] || catLayers.landmark;
        const marker = markersById.get(rec.id);
        if (!marker) return;
        if (visibleIds.has(rec.id)) {
          if (!layer.hasLayer(marker)) layer.addLayer(marker);
        } else {
          if (layer.hasLayer(marker)) layer.removeLayer(marker);
        }
      });

      if (activeId && !visibleIds.has(activeId)) {
        map.closePopup();
      }

      if (fitMap) {
        if (activeCat === 'all' && !(searchEl.value || '').trim()) {
          if (boundaryLayer) {
            map.fitBounds(boundaryLayer.getBounds(), { padding: [20, 20] });
          } else {
            map.setView(data.center || [15.9015, 120.5883], data.zoom || 13);
          }
        } else if (filtered.length === 1) {
          map.flyTo([filtered[0].lat, filtered[0].lon], 15, { duration: 0.5 });
        } else if (filtered.length > 1) {
          const bounds = L.latLngBounds(filtered.map((r) => [r.lat, r.lon]));
          map.fitBounds(bounds, { padding: [48, 48], maxZoom: 15, animate: true });
        }
      }
    }

    function renderPills() {
      const counts = records.reduce((acc, r) => {
        acc[r.category] = (acc[r.category] || 0) + 1;
        return acc;
      }, {});
      const items = [
        { id: 'all', label: `All (${records.length})` },
        { id: 'barangay', label: `Barangay (${counts.barangay || 0})` },
        { id: 'municipal_gov', label: `Municipal Gov (${counts.municipal_gov || 0})` },
        { id: 'health', label: `Health / Clinic (${counts.health || 0})` },
        { id: 'school', label: `Schools (${counts.school || 0})` },
        { id: 'landmark', label: `Landmarks (${counts.landmark || 0})` },
      ];
      pillsEl.innerHTML = items
        .map(
          (p) =>
            `<button type="button" class="gis-pill${p.id === activeCat ? ' is-active' : ''}" data-gis-cat="${p.id}">${p.label}</button>`
        )
        .join('');

      pillsEl.querySelectorAll('[data-gis-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeCat = btn.getAttribute('data-gis-cat') || 'all';
          renderPills();
          renderList(true);
        });
      });
    }

    function renderList(fitMap) {
      const q = (searchEl.value || '').trim().toLowerCase();
      const filtered = records.filter((r) => {
        const matchCat = activeCat === 'all' || r.category === activeCat;
        const matchQ =
          !q ||
          r.name.toLowerCase().includes(q) ||
          r.subtitle.toLowerCase().includes(q) ||
          r.categoryLabel.toLowerCase().includes(q);
        return matchCat && matchQ;
      });

      syncMapPins(filtered, Boolean(fitMap));

      countEl.textContent = `${filtered.length} record${filtered.length === 1 ? '' : 's'}`;
      listEl.textContent = '';

      if (!filtered.length) {
        const empty = document.createElement('div');
        empty.className = 'gis-empty';
        empty.textContent = 'No matching locations found.';
        listEl.appendChild(empty);
        return;
      }

      filtered.forEach((rec) => {
        const meta = CAT_META[rec.category] || CAT_META.landmark;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `gis-item${rec.id === activeId ? ' is-active' : ''}`;
        btn.setAttribute('data-id', rec.id);
        btn.innerHTML =
          `<span class="gis-item-ico" style="color:${meta.color};background:${meta.color}14;border-color:${meta.color}33;"><i class="bi ${meta.icon}" aria-hidden="true"></i></span>` +
          '<span class="gis-item-text">' +
          `<strong>${escapeHtml(rec.name)}</strong>` +
          `<span>${escapeHtml(rec.categoryLabel)} · ${escapeHtml(rec.subtitle)}</span>` +
          '</span>' +
          '<i class="bi bi-chevron-right gis-item-arrow" aria-hidden="true"></i>';
        btn.addEventListener('click', () => focusRecord(rec));
        listEl.appendChild(btn);
      });
    }

    // Tabs: Explore / Map layers
    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-gis-tab');
        tabBtns.forEach((b) => {
          const on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-selected', String(on));
        });
        explorePane.hidden = target !== 'explore';
        layersPane.hidden = target !== 'layers';
      });
    });

    // Layer checkboxes
    root.querySelectorAll('[data-gis-layer]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const key = cb.getAttribute('data-gis-layer');
        const targetLayer = key === 'boundary' ? boundaryLayer : catLayers[key];
        if (!targetLayer) return;
        if (cb.checked) map.addLayer(targetLayer);
        else map.removeLayer(targetLayer);
      });
    });

    // Base map switch
    root.querySelectorAll('input[name="gis-basemap"]').forEach((radio) => {
      radio.addEventListener('change', () => {
        if (radio.value === 'light') {
          map.removeLayer(streetLayer);
          map.addLayer(lightLayer);
        } else {
          map.removeLayer(lightLayer);
          map.addLayer(streetLayer);
        }
      });
    });

    // Map controls
    document.getElementById('gis-zoom-in').addEventListener('click', () => map.zoomIn());
    document.getElementById('gis-zoom-out').addEventListener('click', () => map.zoomOut());
    document.getElementById('gis-reset-btn').addEventListener('click', () => {
      if (boundaryLayer) {
        map.fitBounds(boundaryLayer.getBounds(), { padding: [24, 24] });
      } else {
        map.setView(data.center || [15.9015, 120.5883], data.zoom || 13);
      }
      map.closePopup();
    });

    // Legend toggle
    legendBtn.addEventListener('click', () => {
      const show = legendCard.hidden;
      legendCard.hidden = !show;
      legendBtn.setAttribute('aria-expanded', String(show));
    });

    // Collapse panel
    collapseBtn.addEventListener('click', () => {
      const collapsed = panelEl.classList.toggle('is-collapsed');
      collapseBtn.setAttribute('aria-expanded', String(!collapsed));
    });

    // Fullscreen toggle
    function toggleFullscreen() {
      const on = stage.classList.toggle('is-fullscreen');
      document.body.classList.toggle('gis-fs-lock', on);
      setTimeout(() => map.invalidateSize(), 200);
    }
    fullBtns.forEach((b) => b.addEventListener('click', toggleFullscreen));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && stage.classList.contains('is-fullscreen')) {
        toggleFullscreen();
      }
    });

    searchEl.addEventListener('input', () => renderList(false));
    renderPills();
    renderList(false);

    if (boundaryLayer) {
      map.fitBounds(boundaryLayer.getBounds(), { padding: [20, 20] });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
