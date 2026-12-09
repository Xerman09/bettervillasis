/**
 * BetterVillasis "Explore by Barangay" Interactive 21-Barangay Official SVG Map
 * Renders official PSA / NAMRIA ADM4 barangay boundary polygons from
 * data/villasis-barangays-map.json and links each barangay to its verified
 * local landmarks, schools, health stations, and Google Maps directions.
 */
(function () {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  async function init() {
    const root = document.getElementById('explore-by-barangay');
    const svg = document.getElementById('brgy-svg-map');
    if (!root || !svg) return;

    let data;
    try {
      const res = await fetch('data/villasis-barangays-map.json');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      data = await res.json();
    } catch {
      return;
    }

    const barangays = Array.isArray(data.barangays) ? data.barangays : [];
    if (!barangays.length) return;

    svg.setAttribute('viewBox', data.viewBox || '0 0 620 520');
    svg.textContent = '';

    const bannerEl = document.getElementById('brgy-exp-banner');
    const countKickerEl = document.getElementById('brgy-exp-kicker');
    const titleEl = document.getElementById('brgy-exp-name');
    const catEl = document.getElementById('brgy-dest-cat');
    const locEl = document.getElementById('brgy-dest-loc');
    const destTitleEl = document.getElementById('brgy-dest-title');
    const destDescEl = document.getElementById('brgy-dest-desc');
    const destLinkEl = document.getElementById('brgy-dest-link');
    const listEl = document.getElementById('brgy-dest-list');
    const tooltipEl = document.getElementById('brgy-map-tooltip');

    const cellNodes = new Map();
    const labelNodes = new Map();
    const activeBrgy =
      barangays.find((b) => /^Zone I\b/i.test(b.name)) ||
      barangays[0];

    function selectDestination(brgy, idx) {
      const list = brgy.destinations || [];
      const dest = list[idx] || list[0];
      if (!dest) return;

      catEl.textContent = dest.category || 'Barangay';
      locEl.textContent = `BRGY. ${brgy.name.toUpperCase()}, VILLASIS · ${Number(dest.lat).toFixed(4)}°N, ${Number(dest.lon).toFixed(4)}°E`;
      destTitleEl.textContent = dest.name;
      destDescEl.textContent =
        dest.subtitle || `Verified facility in Barangay ${brgy.name}, Villasis, Pangasinan.`;
      destLinkEl.href = `https://www.google.com/maps/dir/?api=1&destination=${dest.lat},${dest.lon}`;

      listEl.querySelectorAll('.brgy-dest-row').forEach((row, i) => {
        row.classList.toggle('is-active', i === idx);
      });
    }

    function selectBarangay(brgy) {
      if (!brgy) return;
      const dests = brgy.destinations || [];

      countKickerEl.textContent = `${dests.length} DESTINATION${dests.length === 1 ? '' : 'S'}`;
      titleEl.textContent = brgy.name.toUpperCase();

      if (brgy.image) {
        bannerEl.style.backgroundImage = `linear-gradient(180deg, rgba(8,42,25,0.28) 0%, rgba(8,42,25,0.82) 100%), url("${brgy.image}")`;
      } else {
        bannerEl.style.backgroundImage =
          'linear-gradient(135deg, #082a19 0%, #146c43 65%, #0b3d24 100%)';
      }

      listEl.textContent = '';
      dests.forEach((d, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `brgy-dest-row${idx === 0 ? ' is-active' : ''}`;
        const span = document.createElement('span');
        span.textContent = d.name;
        const dot = document.createElement('span');
        dot.className = 'brgy-dest-dot';
        btn.append(span, dot);
        btn.addEventListener('click', () => selectDestination(brgy, idx));
        listEl.appendChild(btn);
      });

      cellNodes.forEach((g, id) => {
        g.classList.toggle('is-active', id === brgy.id);
      });
      labelNodes.forEach((lbl, id) => {
        lbl.style.fill = id === brgy.id ? '#ffffff' : '#334155';
      });

      selectDestination(brgy, 0);
    }

    const cellsGroup = document.createElementNS(SVG_NS, 'g');
    svg.appendChild(cellsGroup);

    const labelsGroup = document.createElementNS(SVG_NS, 'g');
    labelsGroup.setAttribute('class', 'brgy-svg-labels');

    barangays.forEach((b) => {
      if (!b.path) return;
      const g = document.createElementNS(SVG_NS, 'g');
      g.setAttribute('class', 'brgy-svg-cell');
      g.setAttribute('data-brgy-id', b.id);
      g.setAttribute('tabindex', '0');
      g.setAttribute('role', 'button');
      g.setAttribute(
        'aria-label',
        `Barangay ${b.name} (${(b.destinations || []).length} destinations)`
      );

      const pathEl = document.createElementNS(SVG_NS, 'path');
      pathEl.setAttribute('d', b.path);
      g.appendChild(pathEl);

      const label = document.createElementNS(SVG_NS, 'text');
      label.setAttribute('x', String(b.cx));
      label.setAttribute('y', String(b.cy));
      label.setAttribute('text-anchor', 'middle');
      label.setAttribute('dominant-baseline', 'central');
      label.setAttribute(
        'class',
        /^Zone (I|II|III|IV|V)\b/i.test(b.name)
          ? 'brgy-svg-label brgy-svg-label--dense'
          : 'brgy-svg-label'
      );
      label.textContent = (b.shortLabel || b.name).toUpperCase();
      labelsGroup.appendChild(label);
      labelNodes.set(b.id, label);

      const showTip = () => {
        if (!tooltipEl) return;
        tooltipEl.textContent = `${b.name} (${(b.destinations || []).length})`;
        tooltipEl.hidden = false;
      };
      const hideTip = () => {
        if (tooltipEl) tooltipEl.hidden = true;
      };

      g.addEventListener('mouseenter', showTip);
      g.addEventListener('mouseleave', hideTip);
      g.addEventListener('click', () => selectBarangay(b));
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectBarangay(b);
        }
      });

      cellsGroup.appendChild(g);
      cellNodes.set(b.id, g);
    });

    svg.appendChild(labelsGroup);
    selectBarangay(activeBrgy);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
