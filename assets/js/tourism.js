/**
 * BetterVillasis.org — Tourism Directory
 * Renders the 6-category Browse by Category grid and filterable 3-column
 * Villasis, Pangasinan places & landmarks directory from data/tourism.json.
 */
(function () {
  'use strict';

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function initTourism() {
    const catGrid = document.getElementById('tourism-category-grid');
    const placesGrid = document.getElementById('tourism-places-grid');
    const filterTabs = document.getElementById('tourism-filter-tabs');
    const searchInput = document.getElementById('tourism-search-input');
    const activeHeading = document.getElementById('tourism-places-heading');
    const activeSub = document.getElementById('tourism-places-subtitle');

    if (!catGrid || !placesGrid) return;

    let data = null;
    let activeCategory = 'all';
    let query = '';

    const params = new URLSearchParams(window.location.search);
    if (params.get('category')) {
      activeCategory = params.get('category');
    }

    function renderCategories() {
      catGrid.innerHTML = data.categories.map((cat) => {
        const count = data.places.filter((p) => p.category === cat.id).length;
        const isActive = activeCategory === cat.id;
        return (
          `<button type="button" class="tour-cat-card ${isActive ? 'is-active' : ''}" data-cat="${escapeHtml(cat.id)}" style="--tour-accent:${escapeHtml(cat.color)};--tour-bg:${escapeHtml(cat.bg)};">` +
            `<div class="tour-cat-icon"><i class="bi ${escapeHtml(cat.icon)}" aria-hidden="true"></i></div>` +
            `<h3 class="tour-cat-title">${escapeHtml(cat.title)}</h3>` +
            `<p class="tour-cat-desc">${escapeHtml(cat.subtitle)}</p>` +
            `<span class="tour-cat-count">${count} verified spot${count === 1 ? '' : 's'} <i class="bi bi-arrow-right" aria-hidden="true"></i></span>` +
          `</button>`
        );
      }).join('');

      catGrid.querySelectorAll('.tour-cat-card').forEach((btn) => {
        btn.addEventListener('click', () => {
          const catId = btn.getAttribute('data-cat');
          activeCategory = activeCategory === catId ? 'all' : catId;
          syncState();
          const section = document.getElementById('tourism-places-section');
          if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
    }

    function renderFilterTabs() {
      if (!filterTabs) return;
      const tabs = [{ id: 'all', title: 'All Categories' }].concat(
        data.categories.map((c) => ({ id: c.id, title: c.title }))
      );
      filterTabs.innerHTML = tabs.map((t) => (
        `<button type="button" class="tour-filter-pill ${activeCategory === t.id ? 'is-active' : ''}" data-cat="${escapeHtml(t.id)}">${escapeHtml(t.title)}</button>`
      )).join('');

      filterTabs.querySelectorAll('.tour-filter-pill').forEach((pill) => {
        pill.addEventListener('click', () => {
          activeCategory = pill.getAttribute('data-cat');
          syncState();
        });
      });
    }

    function renderPlaces() {
      const catMeta = data.categories.find((c) => c.id === activeCategory);
      if (activeHeading) {
        activeHeading.textContent = catMeta ? catMeta.title : 'All Places in Villasis';
      }
      if (activeSub) {
        activeSub.textContent = catMeta
          ? catMeta.subtitle
          : 'Verified resorts, dining spots, lodging, heritage landmarks, retail hubs, and recreation in Villasis, Pangasinan.';
      }

      const q = query.trim().toLowerCase();
      const filtered = data.places.filter((p) => {
        const matchesCat = activeCategory === 'all' || p.category === activeCategory;
        if (!matchesCat) return false;
        if (!q) return true;
        return (
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.barangay.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q)
        );
      });

      if (filtered.length === 0) {
        placesGrid.innerHTML = (
          `<div class="tour-empty-state">` +
            `<i class="bi bi-compass" aria-hidden="true"></i>` +
            `<p>No matching Villasis spots found. Try clearing your filter or search query.</p>` +
          `</div>`
        );
        return;
      }

      placesGrid.innerHTML = filtered.map((p) => {
        const catInfo = data.categories.find((c) => c.id === p.category) || { icon: 'bi-geo-alt-fill', color: '#146c43', bg: '#eff6ff' };
        const mediaHtml = p.image
          ? `<img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" class="tour-place-img" loading="lazy" decoding="async" />`
          : `<div class="tour-place-fallback" style="--tour-accent:${escapeHtml(catInfo.color)};--tour-bg:${escapeHtml(catInfo.bg)};">` +
              `<i class="bi ${escapeHtml(catInfo.icon)}" aria-hidden="true"></i>` +
              `<span>${escapeHtml(p.barangay)}</span>` +
            `</div>`;

        const detailHref = `place.html?id=${encodeURIComponent(p.id)}`;

        return (
          `<article class="tour-place-card" style="--tour-accent:${escapeHtml(catInfo.color)};">` +
            `<a href="${detailHref}" class="tour-place-media-link" aria-label="View details for ${escapeHtml(p.name)}">` +
              `<div class="tour-place-media">${mediaHtml}</div>` +
            `</a>` +
            `<div class="tour-place-body">` +
              `<h3 class="tour-place-title"><a href="${detailHref}" class="tour-place-title-link">${escapeHtml(p.name)}</a></h3>` +
              `<p class="tour-place-desc">${escapeHtml(p.description)}</p>` +
              `<div class="tour-place-badges">` +
                `<span class="tour-badge-cat" style="--tour-accent:${escapeHtml(catInfo.color)};--tour-bg:${escapeHtml(catInfo.bg)};">${escapeHtml(p.categoryLabel)}</span>` +
                `<span class="tour-badge-brgy"><i class="bi bi-geo-alt" aria-hidden="true"></i> ${escapeHtml(p.barangay)}</span>` +
              `</div>` +
              `<div class="tour-place-links">` +
                `<a href="${detailHref}" class="tour-detail-link">` +
                  `<span>View Details</span> <i class="bi bi-arrow-right" aria-hidden="true"></i>` +
                `</a>` +
                `<a href="${escapeHtml(p.mapsUrl)}" target="_blank" rel="noopener noreferrer" class="tour-maps-link">` +
                  `<span>View on Maps</span> <i class="bi bi-box-arrow-up-right" aria-hidden="true"></i>` +
                `</a>` +
              `</div>` +
            `</div>` +
          `</article>`
        );
      }).join('');
    }

    function syncState() {
      renderCategories();
      renderFilterTabs();
      renderPlaces();
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        query = e.target.value || '';
        renderPlaces();
      });
    }

    fetch('../data/tourism.json')
      .then((res) => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then((json) => {
        data = json;
        syncState();
      })
      .catch(() => {
        placesGrid.innerHTML = '<div class="tour-empty-state"><p>Unable to load Villasis tourism directory right now.</p></div>';
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTourism);
  } else {
    initTourism();
  }
})();
