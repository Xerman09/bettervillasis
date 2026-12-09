/**
 * BetterVillasis Official Forms & National Portals Hub
 * Client-side live search and category filtering with zero external dependencies.
 */
(function () {
  'use strict';

  function init() {
    const searchInput = document.getElementById('forms-search-input');
    const filterBtns = document.querySelectorAll('[data-forms-cat]');
    const cards = Array.from(document.querySelectorAll('.forms-card'));
    const countEl = document.getElementById('forms-count');
    const emptyEl = document.getElementById('forms-empty');
    if (!cards.length) return;

    let activeCat = 'all';

    function applyFilter() {
      const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
      let visible = 0;

      cards.forEach((card) => {
        const cat = card.getAttribute('data-cat') || '';
        const text = (card.textContent || '').toLowerCase();
        const keywords = (card.getAttribute('data-keywords') || '').toLowerCase();
        const matchCat = activeCat === 'all' || cat === activeCat;
        const matchQuery = !q || text.includes(q) || keywords.includes(q);
        const show = matchCat && matchQuery;
        card.hidden = !show;
        if (show) visible += 1;
      });

      if (countEl) {
        countEl.textContent = `Showing ${visible} of ${cards.length} verified resources`;
      }
      if (emptyEl) {
        emptyEl.hidden = visible > 0;
      }
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.getAttribute('data-forms-cat') || 'all';
        filterBtns.forEach((b) => {
          const on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', String(on));
        });
        applyFilter();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', applyFilter);
    }

    applyFilter();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
