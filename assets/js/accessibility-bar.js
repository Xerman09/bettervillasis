/**
 * BetterVillasis Site-Wide Accessibility Toolbar
 * Provides persistent Text Size scaling (A- / A / A+ / A++) and High-Contrast Mode
 * across all portal pages for senior citizens and low-vision residents.
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'bettervillasis_a11y_v1';
  const SCALES = [
    { id: 'sm', label: 'A−', pct: 94 },
    { id: 'md', label: 'A', pct: 100 },
    { id: 'lg', label: 'A+', pct: 112 },
    { id: 'xl', label: 'A++', pct: 122 },
  ];

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return {
        scale: SCALES.some((s) => s.id === parsed.scale) ? parsed.scale : 'md',
        contrast: Boolean(parsed.contrast),
      };
    } catch {
      return { scale: 'md', contrast: false };
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }

  function applyState(state) {
    const found = SCALES.find((s) => s.id === state.scale) || SCALES[1];
    document.documentElement.style.fontSize = found.pct === 100 ? '' : `${found.pct}%`;
    document.documentElement.classList.toggle('a11y-high-contrast', Boolean(state.contrast));
  }

  function mountUI(state) {
    if (document.getElementById('a11y-widget')) return;

    const wrap = document.createElement('div');
    wrap.id = 'a11y-widget';
    wrap.className = 'a11y-widget';
    wrap.innerHTML =
      '<button type="button" id="a11y-fab" class="a11y-fab" aria-label="Accessibility options" aria-expanded="false" aria-controls="a11y-panel" title="Accessibility: Text size & contrast">' +
      '<i class="bi bi-universal-access" aria-hidden="true"></i>' +
      '<span class="a11y-fab-lbl">Display</span>' +
      '</button>' +
      '<div id="a11y-panel" class="a11y-panel" role="dialog" aria-label="Display & accessibility settings" hidden>' +
      '<div class="a11y-panel-head">' +
      '<strong><i class="bi bi-universal-access-circle" aria-hidden="true"></i> Accessibility</strong>' +
      '<button type="button" id="a11y-close" class="a11y-close" aria-label="Close accessibility settings"><i class="bi bi-x-lg" aria-hidden="true"></i></button>' +
      '</div>' +
      '<div class="a11y-group">' +
      '<span class="a11y-group-lbl">Text Size</span>' +
      '<div class="a11y-scale-row" role="group" aria-label="Text size">' +
      SCALES.map(
        (s) =>
          `<button type="button" class="a11y-scale-btn" data-a11y-scale="${s.id}" aria-pressed="${state.scale === s.id}">${s.label}</button>`
      ).join('') +
      '</div>' +
      '</div>' +
      '<div class="a11y-group">' +
      '<button type="button" id="a11y-contrast-btn" class="a11y-toggle-btn" aria-pressed="' +
      String(state.contrast) +
      '">' +
      '<i class="bi bi-circle-half" aria-hidden="true"></i> High-Contrast Mode' +
      '</button>' +
      '</div>' +
      '<button type="button" id="a11y-reset-btn" class="a11y-reset-btn">Reset to Default</button>' +
      '</div>';

    document.body.appendChild(wrap);

    const fab = document.getElementById('a11y-fab');
    const panel = document.getElementById('a11y-panel');
    const closeBtn = document.getElementById('a11y-close');
    const scaleBtns = wrap.querySelectorAll('[data-a11y-scale]');
    const contrastBtn = document.getElementById('a11y-contrast-btn');
    const resetBtn = document.getElementById('a11y-reset-btn');

    function syncUI() {
      scaleBtns.forEach((b) => {
        const on = b.getAttribute('data-a11y-scale') === state.scale;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      contrastBtn.classList.toggle('is-active', state.contrast);
      contrastBtn.setAttribute('aria-pressed', String(state.contrast));
    }

    function setOpen(open) {
      panel.hidden = !open;
      fab.setAttribute('aria-expanded', String(open));
    }

    fab.addEventListener('click', () => setOpen(panel.hidden));
    closeBtn.addEventListener('click', () => setOpen(false));

    scaleBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.scale = btn.getAttribute('data-a11y-scale') || 'md';
        applyState(state);
        saveState(state);
        syncUI();
      });
    });

    contrastBtn.addEventListener('click', () => {
      state.contrast = !state.contrast;
      applyState(state);
      saveState(state);
      syncUI();
    });

    resetBtn.addEventListener('click', () => {
      state.scale = 'md';
      state.contrast = false;
      applyState(state);
      saveState(state);
      syncUI();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !panel.hidden) {
        setOpen(false);
        fab.focus();
      }
    });

    document.addEventListener('mousedown', (e) => {
      if (!panel.hidden && !wrap.contains(e.target)) {
        setOpen(false);
      }
    });

    syncUI();
  }

  const initialState = loadState();
  applyState(initialState);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => mountUI(initialState));
  } else {
    mountUI(initialState);
  }
})();
