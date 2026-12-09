/**
 * BetterVillasis Typhoon, Flood & Emergency Preparedness Hub
 * - PAGASA TCWS / Rainfall Warning tabs
 * - Interactive 72-Hour Family Go-Bag Checklist with localStorage persistence & print
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'bettervillasis_gobag_v1';

  function loadChecked() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  }

  function saveChecked(arr) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
    } catch {
      // ignore storage errors
    }
  }

  function initTabs() {
    const btns = document.querySelectorAll('[data-emg-tab]');
    const tcwsPane = document.getElementById('emg-pane-tcws');
    const rainPane = document.getElementById('emg-pane-rain');
    if (!btns.length || !tcwsPane || !rainPane) return;

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-emg-tab') || 'tcws';
        btns.forEach((b) => {
          const on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-selected', String(on));
        });
        tcwsPane.hidden = target !== 'tcws';
        rainPane.hidden = target !== 'rain';
      });
    });
  }

  function initGoBag() {
    const checkboxes = Array.from(document.querySelectorAll('.gobag-checkbox'));
    const countEl = document.getElementById('gobag-count');
    const barEl = document.getElementById('gobag-bar');
    const resetBtn = document.getElementById('gobag-reset');
    const printBtn = document.getElementById('gobag-print');
    if (!checkboxes.length) return;

    const saved = new Set(loadChecked());

    function render() {
      let done = 0;
      const checkedIds = [];
      checkboxes.forEach((cb) => {
        const row = cb.closest('.gobag-item');
        if (cb.checked) {
          done += 1;
          checkedIds.push(cb.value);
          if (row) row.classList.add('is-done');
        } else if (row) {
          row.classList.remove('is-done');
        }
      });

      const pct = Math.round((done / checkboxes.length) * 100);
      if (countEl) countEl.textContent = `${done} of ${checkboxes.length} essentials packed`;
      if (barEl) barEl.style.width = `${pct}%`;
      if (resetBtn) resetBtn.disabled = done === 0;
      saveChecked(checkedIds);
    }

    checkboxes.forEach((cb) => {
      if (saved.has(cb.value)) cb.checked = true;
      cb.addEventListener('change', render);
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        checkboxes.forEach((cb) => {
          cb.checked = false;
        });
        render();
      });
    }

    if (printBtn) {
      printBtn.addEventListener('click', () => window.print());
    }

    render();
  }

  function init() {
    initTabs();
    initGoBag();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
