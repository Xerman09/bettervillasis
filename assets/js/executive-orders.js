/**
 * BetterVillasis Executive Orders Renderer (legislative/index.html)
 * Safely renders verified Office of the Municipal Mayor Executive Orders using textContent.
 */
(function () {
  'use strict';

  function formatDate(iso) {
    const d = new Date(`${iso}T00:00:00`);
    if (Number.isNaN(d.getTime())) return iso || '';
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  }

  async function init() {
    const listEl = document.getElementById('eo-list');
    if (!listEl) return;

    try {
      const res = await fetch('../data/executive-orders.json');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const items = Array.isArray(data.executiveOrders) ? data.executiveOrders : [];
      listEl.textContent = '';

      items.forEach((eo) => {
        const card = document.createElement('article');
        card.className = 'forms-card';

        const top = document.createElement('div');
        top.className = 'forms-card-top';

        const badge = document.createElement('span');
        badge.className = 'forms-cat-badge forms-cat-badge--civil';
        badge.textContent = eo.eoNo || 'Executive Order';

        const dateSpan = document.createElement('span');
        dateSpan.className = 'forms-type-tag';
        dateSpan.textContent = formatDate(eo.issuedDate || '');

        top.append(badge, dateSpan);

        const h3 = document.createElement('h3');
        h3.textContent = eo.title || '';

        const meta = document.createElement('p');
        meta.style.marginBottom = '0';
        meta.textContent = [eo.issuedBy, eo.source].filter(Boolean).join(' · ');

        card.append(top, h3, meta);
        listEl.appendChild(card);
      });
    } catch {
      listEl.textContent = 'Unable to load executive orders right now.';
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
