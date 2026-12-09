/**
 * BetterVillasis Google News Headlines Grid
 * Renders verified Villasis, Pangasinan news headlines from data/news-headlines.json
 * with source badges, dates, and external links (safe textContent DOM creation).
 */
(function () {
  'use strict';

  function getRootPrefix() {
    const scriptEl = document.querySelector('script[src*="assets/js/main.js"]');
    const src = scriptEl ? scriptEl.getAttribute('src') : '';
    const match = src ? src.match(/^((?:\.\.\/)+)/) : null;
    return match ? match[1] : '';
  }

  function formatDate(iso) {
    if (!iso) return '';
    const d = new Date(`${iso}T00:00:00`);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  async function init() {
    const grid = document.getElementById('gnews-grid');
    if (!grid) return;

    const root = getRootPrefix();
    const limit = Number(grid.getAttribute('data-limit')) || 6;

    try {
      const res = await fetch(`${root}data/news-headlines.json`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const items = (Array.isArray(data.headlines) ? data.headlines : []).slice(0, limit);

      grid.textContent = '';
      items.forEach((item) => {
        const card = document.createElement('a');
        card.className = 'gnews-card';
        card.href = item.url;
        card.target = '_blank';
        card.rel = 'noopener noreferrer';

        const badge = document.createElement('span');
        badge.className = 'gnews-source';
        badge.textContent = (item.source || 'News').toUpperCase();

        const title = document.createElement('h3');
        title.className = 'gnews-title';
        title.textContent = item.title || '';

        const date = document.createElement('span');
        date.className = 'gnews-date';
        date.textContent = formatDate(item.pubDate);

        card.append(badge, title, date);
        grid.appendChild(card);
      });
    } catch {
      grid.textContent = 'Unable to load Villasis news headlines right now.';
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
