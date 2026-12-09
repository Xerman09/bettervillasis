/**
 * BetterVillasis "Explore by Barangay" Interactive Google Street Map Explorer
 * Clean two-column layout: left card with barangay dropdown & destination list,
 * right card with full-height live Google Street Map / Satellite view.
 */
(function () {
  'use strict';

  async function init() {
    const root = document.getElementById('explore-by-barangay');
    const selectEl = document.getElementById('brgy-select');
    const iframe = document.getElementById('brgy-gmap-iframe');
    if (!root || !selectEl || !iframe) return;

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

    const bannerEl = document.getElementById('brgy-exp-banner');
    const countKickerEl = document.getElementById('brgy-exp-kicker');
    const titleEl = document.getElementById('brgy-exp-name');
    const catEl = document.getElementById('brgy-dest-cat');
    const locEl = document.getElementById('brgy-dest-loc');
    const destTitleEl = document.getElementById('brgy-dest-title');
    const destDescEl = document.getElementById('brgy-dest-desc');
    const destLinkEl = document.getElementById('brgy-dest-link');
    const listEl = document.getElementById('brgy-dest-list');
    const modeBtns = root.querySelectorAll('[data-gmap-type]');

    let mapType = 'm';
    let currentQuery = 'Villasis, Pangasinan';
    let currentZoom = 13;

    function updateGoogleMap(query, zoom) {
      currentQuery = query;
      currentZoom = zoom;
      const q = encodeURIComponent(query);
      iframe.src = `https://maps.google.com/maps?q=${q}&t=${mapType}&z=${zoom}&ie=UTF8&iwloc=&output=embed`;
      iframe.title = `Google Street Map — ${query}`;
    }

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        mapType = btn.dataset.gmapType || 'm';
        modeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        updateGoogleMap(currentQuery, currentZoom);
      });
    });

    function selectDestination(brgy, idx) {
      const list = brgy.destinations || [];
      const dest = list[idx] || list[0];
      if (!dest) return;

      catEl.textContent = dest.category || 'Barangay';
      locEl.textContent = `BRGY. ${brgy.name.toUpperCase()}, VILLASIS, PANGASINAN`;
      destTitleEl.textContent = dest.name;
      destDescEl.textContent =
        dest.subtitle || `Verified facility in Barangay ${brgy.name}, Villasis, Pangasinan.`;

      const destQuery = `${dest.name}, Villasis, Pangasinan`;
      destLinkEl.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destQuery)}`;

      listEl.querySelectorAll('.brgy-dest-row').forEach((row, i) => {
        row.classList.toggle('is-active', i === idx);
      });

      if (idx > 0) {
        updateGoogleMap(destQuery, 16);
      }
    }

    function selectBarangay(brgy, focusMap) {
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

      selectDestination(brgy, 0);

      if (focusMap) {
        const query = /^Zone /i.test(brgy.name)
          ? `Villasis Municipal Hall, ${brgy.name}, Villasis, Pangasinan`
          : `Barangay ${brgy.name}, Villasis, Pangasinan`;
        updateGoogleMap(query, 15);
      }
    }

    // Populate clean dropdown inside left card
    selectEl.textContent = '';
    const allOpt = document.createElement('option');
    allOpt.value = '__all__';
    allOpt.textContent = 'All of Villasis, Pangasinan (21 Barangays)';
    selectEl.appendChild(allOpt);

    barangays.forEach((b) => {
      const opt = document.createElement('option');
      opt.value = b.id;
      opt.textContent = `Barangay ${b.name}`;
      selectEl.appendChild(opt);
    });

    selectEl.addEventListener('change', () => {
      if (selectEl.value === '__all__') {
        const def = barangays.find((b) => /^Zone I\b/i.test(b.name)) || barangays[0];
        selectBarangay(def, false);
        updateGoogleMap('Villasis, Pangasinan', 13);
        return;
      }
      const chosen = barangays.find((b) => b.id === selectEl.value);
      if (chosen) selectBarangay(chosen, true);
    });

    const defaultBrgy = barangays.find((b) => /^Zone I\b/i.test(b.name)) || barangays[0];
    selectBarangay(defaultBrgy, false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
