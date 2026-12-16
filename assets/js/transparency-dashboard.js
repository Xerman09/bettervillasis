/**
 * Transparency Dashboard Interactive Module
 * Powers the DPWH Pangasinan 3rd District Engineering Office interactive Leaflet map
 * with status-coded teardrop pins, status badges, and floating Status Legend across
 * Villasis, Pangasinan (5th Congressional District of Pangasinan).
 */
(function () {
  'use strict';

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

  function initDpwhMap() {
    const mapEl = document.getElementById('dpwh-project-map');
    const listEl = document.getElementById('dpwh-project-list');
    if (!mapEl) return;

    const areas = [
      {
        id: 'dpwh-25ai0072',
        name: 'Construction of Road, Villasis, Pangasinan (Contract 25AI0072 · ₱32,818,783.49)',
        category: 'Roadways',
        status: 'Ongoing',
        location: 'Villasis Corridor · DPWH Pangasinan 3rd DEO',
        coords: [15.9065, 120.5810],
        url: 'https://www.dpwh.gov.ph/dpwh/search/node/25AI0072'
      },
      {
        id: 'dpwh-25ai0074',
        name: 'Rehabilitation / Improvement of Roads along Villasis (Contract 25AI0074)',
        category: 'Roadways',
        status: 'Ongoing',
        location: 'Poblacion – MacArthur Hwy · Jojean Construction',
        coords: [15.9035, 120.5872],
        url: 'https://www.dpwh.gov.ph/dpwh/search/node/25AI0074'
      },
      {
        id: 'dpwh-25ai0122',
        name: 'Construction of Multi-Purpose Building, Brgy. San Nicolas (Contract 25AI0122 · ₱7,201,504.72)',
        category: 'Buildings',
        status: 'Not Yet Started',
        location: 'Brgy. San Nicolas, Villasis · Z-5 Construction, Inc.',
        coords: [15.911537, 120.586244],
        url: 'https://www.dpwh.gov.ph/dpwh/search/node/25AI0122'
      },
      {
        id: 'dpwh-25ai0190',
        name: 'Construction of 2-Storey 6-Classroom School Building, Unzad ES (Contract 25AI0190)',
        category: 'Buildings',
        status: 'Ongoing',
        location: 'Unzad Elementary School, Brgy. Unzad · DPWH 3rd DEO',
        coords: [15.917980, 120.539984],
        url: 'https://www.dpwh.gov.ph/dpwh/search/node/25AI0190'
      },
      {
        id: 'dpwh-24ai0078',
        name: 'Improvement of Road, Villasis, Pangasinan (Contract 24AI0078 · ₱19,305,948.43)',
        category: 'Roadways',
        status: 'Completed',
        location: 'Poblacion, Villasis · Z-5 Construction, Inc.',
        coords: [15.9015, 120.5883],
        url: 'https://www.dpwh.gov.ph/dpwh/search/node/24AI0078'
      },
      {
        id: 'dpwh-24ai0051',
        name: 'Construction of Multi-Purpose Building (Senior Citizen), Poblacion (Contract 24AI0051 · ₱14,828,355)',
        category: 'Buildings',
        status: 'Ongoing',
        location: 'Poblacion Zone I, Villasis · Jojean Construction',
        coords: [15.9019, 120.5878],
        url: 'https://www.dpwh.gov.ph/dpwh/search/node/24AI0051'
      },
      {
        id: 'dpwh-24ai0212',
        name: 'Construction of Multi-Purpose Building, Lipay Elementary School (Contract 24AI0212 · ₱4,891,765.23)',
        category: 'Buildings',
        status: 'Completed',
        location: 'Brgy. Lipay, Villasis · R.A. Matias Construction',
        coords: [15.900177, 120.605364],
        url: 'https://www.dpwh.gov.ph/dpwh/search/node/24AI0212'
      },
      {
        id: 'dpwh-24ai0220',
        name: 'Construction of Multi-Purpose Building, Amamperez Agro-Industrial HS (Contract 24AI0220 · ₱4,892,023.20)',
        category: 'Buildings',
        status: 'Completed',
        location: 'Brgy. Amamperez, Villasis · R.A. Matias Construction',
        coords: [15.870994, 120.537678],
        url: 'https://www.dpwh.gov.ph/dpwh/search/node/24AI0220'
      },
      {
        id: 'dpwh-24ai0163',
        name: 'Concreting of Brgy. La Paz Farm-to-Market Road (Contract 24AI0163)',
        category: 'Roadways',
        status: 'Verify on DPWH',
        location: 'Brgy. La Paz, Villasis · DPWH Pangasinan 3rd DEO',
        coords: [15.928253, 120.516708],
        url: 'https://www.dpwh.gov.ph/dpwh/search/node/24AI0163'
      },
      {
        id: 'dpwh-24ai0162',
        name: 'Concreting of Brgy. Labit Farm-to-Market Road (Contract 24AI0162)',
        category: 'Roadways',
        status: 'Verify on DPWH',
        location: 'Brgy. Labit, Villasis · DPWH Pangasinan 3rd DEO',
        coords: [15.930221, 120.542320],
        url: 'https://www.dpwh.gov.ph/dpwh/search/node/24AI0162'
      },
      {
        id: 'dpwh-22ai0017',
        name: 'Construction of Multi-Purpose Building / Evacuation Center, Brgy. Labit (Contract 22AI0017 · ₱5,877,649.97)',
        category: 'Buildings',
        status: 'Completed',
        location: 'Brgy. Labit, Villasis · R.F. Flores Construction',
        coords: [15.929689, 120.537674],
        url: 'https://www.dpwh.gov.ph/dpwh/search/node/22AI0017'
      },
      {
        id: 'dpwh-21ai0023',
        name: 'Construction of Road, Brgy. La Paz, Villasis (Contract 21AI0023 · ₱4,873,640.00)',
        category: 'Roadways',
        status: 'Completed',
        location: 'Brgy. La Paz, Villasis · Z-5 Construction, Inc.',
        coords: [15.929227, 120.510353],
        url: 'https://www.dpwh.gov.ph/dpwh/search/node/21AI0023'
      },
      {
        id: 'dpwh-19ai0339',
        name: 'Construction of 2-Storey School Building, Puelay Elementary School (Contract 19AI0339 · ₱22,953,130.55)',
        category: 'Buildings',
        status: 'Completed',
        location: 'Brgy. Puelay, Villasis · AMP 723 Construction Corp.',
        coords: [15.891333, 120.593224],
        url: 'https://www.dpwh.gov.ph/dpwh/search/node/19AI0339'
      },
      {
        id: 'bldg-barangobong',
        name: 'Construction of Multi-Purpose Building, Brgy. Barangobong (₱7,500,000)',
        category: 'Buildings',
        status: 'Verify on DPWH',
        location: 'Brgy. Barangobong, Villasis · DPWH Pangasinan 3rd DEO',
        coords: [15.881656, 120.562026],
        url: 'https://www.dpwh.gov.ph/dpwh/search/node/Barangobong%20Villasis'
      },
      {
        id: 'flood-agno-puelay',
        name: 'Agno River Basin Earthdike & Flood Mitigation Works (Villasis–Alcala Section)',
        category: 'Flood Control',
        status: 'Verify on DPWH',
        location: 'Brgy. Puelay / Agno River Corridor · DPWH 3rd DEO',
        coords: [15.8878, 120.5885],
        url: 'https://www.dpwh.gov.ph/dpwh/search/node/Agno%20River%20Villasis'
      },
      {
        id: 'flood-agno-caramutan',
        name: 'Agno River Basin Flood Control & Revetment Works (Villasis–Asingan Section)',
        category: 'Flood Control',
        status: 'Verify on DPWH',
        location: 'Brgy. Caramutan / Lipay Corridor · DPWH 3rd DEO',
        coords: [15.9085, 120.6105],
        url: 'https://www.dpwh.gov.ph/dpwh/search/node/Villasis%20Flood%20Control'
      }
    ];

    let map = null;
    let layerGroup = null;
    const markersById = {};
    let activeId = areas[0].id;

    if (typeof L !== 'undefined') {
      mapEl.innerHTML = '';
      map = L.map(mapEl, {
        center: [15.9015, 120.5883],
        zoom: 13,
        scrollWheelZoom: false
      });

      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19
      }).addTo(map);

      layerGroup = L.layerGroup().addTo(map);

      // Floating Status Legend control (bottom-right)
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
    }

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

      // Highlight the active pin on the map & softly dim non-selected pins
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

    function renderAreas(categoryFilter) {
      const filtered =
        categoryFilter === 'all'
          ? areas
          : areas.filter((a) => a.category === categoryFilter);

      if (filtered.length && !filtered.some((a) => a.id === activeId)) {
        activeId = filtered[0].id;
      }

      if (listEl) {
        listEl.innerHTML = filtered
          .map((a) => {
            const selectedCls = a.id === activeId ? ' is-selected' : '';
            const sm = STATUS_META[a.status] || STATUS_META['Verify on DPWH'];
            return `
              <button type="button" class="dpwh-project-card${selectedCls}" data-project-id="${a.id}" role="listitem">
                <div class="dpwh-proj-top">
                  <span class="dpwh-proj-cat">${a.category}</span>
                  <span class="dpwh-status-badge" style="background:${sm.bg};color:${sm.text};">
                    <span class="dpwh-status-dot" style="background:${sm.color};"></span>${a.status}
                  </span>
                </div>
                <div class="dpwh-proj-name">${a.name}</div>
                <div class="dpwh-proj-bottom">
                  <span class="dpwh-proj-loc"><i class="bi bi-geo-alt" aria-hidden="true"></i>${a.location}</span>
                </div>
              </button>
            `;
          })
          .join('');

        listEl.querySelectorAll('.dpwh-project-card').forEach((card) => {
          card.addEventListener('click', () => {
            selectArea(card.dataset.projectId, true);
          });
        });
      }

      if (map && layerGroup) {
        layerGroup.clearLayers();
        Object.keys(markersById).forEach((k) => delete markersById[k]);

        filtered.forEach((a) => {
          const sm = STATUS_META[a.status] || STATUS_META['Verify on DPWH'];
          const marker = L.marker(a.coords, { icon: makeTeardropIcon(a.status) }).addTo(layerGroup);

          marker.bindPopup(
            `<div style="min-width:215px;font-family:inherit;">
              <div style="margin-bottom:6px;">
                <span style="display:inline-flex;align-items:center;gap:5px;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:700;background:${sm.bg};color:${sm.text};">
                  <span style="width:7px;height:7px;border-radius:50%;background:${sm.color};display:inline-block;"></span>${a.status}
                </span>
              </div>
              <strong style="display:block;margin-bottom:4px;color:#0f172a;">${a.name}</strong>
              <div style="font-size:12px;color:#475569;margin-bottom:6px;">${a.category} · ${a.location}</div>
              <a href="${a.url}" target="_blank" rel="noopener noreferrer" style="font-size:11.5px;font-weight:700;color:#146c43;text-decoration:none;">Open Project on DPWH &rarr;</a>
            </div>`,
            { autoPanPaddingTopLeft: [20, 60], autoPanPaddingBottomRight: [20, 20] }
          );

          marker.on('click', () => selectArea(a.id, false));
          markersById[a.id] = marker;
        });

        selectArea(activeId, false);

        if (filtered.length > 1) {
          const bounds = L.latLngBounds(filtered.map((a) => a.coords));
          map.fitBounds(bounds, { padding: [36, 36], maxZoom: 14 });
        } else if (filtered.length === 1) {
          map.setView(filtered[0].coords, 15);
        }
      }
    }

    renderAreas('all');

    document.querySelectorAll('[data-dpwh-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.dataset.dpwhFilter;
        document.querySelectorAll('[data-dpwh-filter]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        renderAreas(cat);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initDpwhMap();
  });
})();
