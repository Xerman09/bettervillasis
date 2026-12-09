/**
 * Interactive Service Requirements Checklist & Printable Visit Guide
 * Automatically enhances requirement lists on /service-details/* pages with
 * localStorage progress tracking and a one-click Print Checklist toolbar.
 */
(function () {
  'use strict';

  function initServiceChecklist() {
    if (!window.location.pathname.includes('/service-details/')) return;

    const lists = Array.from(
      document.querySelectorAll('main .req-list, main .requirements-list, main .req-box ul, main .service-requirements ul')
    );
    const uniqueLists = [...new Set(lists)];
    if (uniqueLists.length === 0) return;

    const items = [];
    uniqueLists.forEach((ul) => {
      ul.querySelectorAll(':scope > li').forEach((li) => items.push(li));
    });
    if (items.length === 0) return;

    const storageKey = `bettervillasis_checklist:${window.location.pathname.replace(/\.html$/, '')}`;
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(storageKey) || '{}') || {};
    } catch (_) {
      saved = {};
    }

    // Build toolbar above first requirement block
    const anchorTarget = uniqueLists[0].closest('.req-box') || uniqueLists[0];
    const toolbar = document.createElement('div');
    toolbar.className = 'scl-toolbar';
    toolbar.setAttribute('role', 'region');
    toolbar.setAttribute('aria-label', 'Document checklist progress');

    const topRow = document.createElement('div');
    topRow.className = 'scl-top-row';

    const statusWrap = document.createElement('div');
    statusWrap.className = 'scl-status';
    const icon = document.createElement('i');
    icon.className = 'bi bi-check2-square';
    icon.setAttribute('aria-hidden', 'true');
    const statusText = document.createElement('span');
    statusText.id = 'scl-status-text';
    statusWrap.append(icon, statusText);

    const actions = document.createElement('div');
    actions.className = 'scl-actions';

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'scl-btn scl-btn--reset';
    resetBtn.textContent = 'Reset';

    const printBtn = document.createElement('button');
    printBtn.type = 'button';
    printBtn.className = 'scl-btn scl-btn--print';
    const pIcon = document.createElement('i');
    pIcon.className = 'bi bi-printer-fill';
    pIcon.setAttribute('aria-hidden', 'true');
    const pSpan = document.createElement('span');
    pSpan.textContent = 'Print Checklist';
    printBtn.append(pIcon, pSpan);
    printBtn.addEventListener('click', () => window.print());

    actions.append(resetBtn, printBtn);
    topRow.append(statusWrap, actions);

    const barTrack = document.createElement('div');
    barTrack.className = 'scl-progress-track';
    const barFill = document.createElement('div');
    barFill.className = 'scl-progress-fill';
    barTrack.appendChild(barFill);

    toolbar.append(topRow, barTrack);
    anchorTarget.parentNode.insertBefore(toolbar, anchorTarget);

    const checkboxes = [];

    function saveAndRefresh() {
      const state = {};
      let checkedCount = 0;
      checkboxes.forEach((cb, idx) => {
        if (cb.checked) {
          state[idx] = true;
          checkedCount++;
        }
        cb.closest('li').classList.toggle('scl-item--done', cb.checked);
      });
      try {
        localStorage.setItem(storageKey, JSON.stringify(state));
      } catch (_) {}

      const pct = Math.round((checkedCount / checkboxes.length) * 100);
      statusText.textContent = `${checkedCount} of ${checkboxes.length} requirements ready (${pct}%)`;
      barFill.style.width = `${pct}%`;
      resetBtn.disabled = checkedCount === 0;
    }

    items.forEach((li, idx) => {
      li.classList.add('scl-item');
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.className = 'scl-checkbox';
      cb.id = `scl-cb-${idx}`;
      cb.checked = Boolean(saved[idx]);
      cb.setAttribute('aria-label', `Mark requirement ready: ${li.textContent.trim().slice(0, 80)}`);

      // Hide decorative static check icon if present so checkbox replaces it cleanly
      const oldIcon = li.querySelector(':scope > i.bi-check-circle-fill, :scope > i.bi-check2, :scope > i.bi-check-circle');
      if (oldIcon) oldIcon.classList.add('scl-hidden-icon');

      li.insertBefore(cb, li.firstChild);
      cb.addEventListener('change', saveAndRefresh);
      li.addEventListener('click', (e) => {
        if (e.target === cb || e.target.closest('a, button')) return;
        cb.checked = !cb.checked;
        saveAndRefresh();
      });

      checkboxes.push(cb);
    });

    resetBtn.addEventListener('click', () => {
      checkboxes.forEach((cb) => {
        cb.checked = false;
      });
      saveAndRefresh();
    });

    saveAndRefresh();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initServiceChecklist);
  } else {
    initServiceChecklist();
  }
})();
