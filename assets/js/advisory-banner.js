/**
 * BetterVillasis Top-of-Site Collapsible Civic Advisory Banner
 * Loads verified municipal & provincial advisories from data/advisories.json,
 * renders a high-contrast expandable bar above the hotline bar, and remembers
 * per-advisory dismissal in localStorage.
 */
(function () {
  'use strict';

  function getRootPrefix() {
    const scriptEl = document.querySelector('script[src*="assets/js/main.js"]');
    const src = scriptEl ? scriptEl.getAttribute('src') : '';
    const match = src ? src.match(/^((?:\.\.\/)+)/) : null;
    return match ? match[1] : '';
  }

  const ROOT = getRootPrefix();
  const resolveUrl = (rel) => {
    if (!rel) return ROOT || './';
    if (/^(?:https?:|tel:|mailto:|#)/i.test(rel)) return rel;
    return ROOT + rel.replace(/^\/+/, '');
  };

  function isDismissed(id) {
    try {
      return localStorage.getItem(`bettervillasis_advisory_dismissed:${id}`) === '1';
    } catch {
      return false;
    }
  }

  function markDismissed(id) {
    try {
      localStorage.setItem(`bettervillasis_advisory_dismissed:${id}`, '1');
    } catch {
      // ignore storage errors
    }
  }

  async function init() {
    if (document.getElementById('villasis-advisory-banner')) return;

    let item = null;
    try {
      const res = await fetch(resolveUrl('data/advisories.json'));
      if (!res.ok) return;
      const data = await res.json();
      const WARNING_LEVELS = new Set(['warning', 'danger', 'alert', 'critical']);
      const list = Array.isArray(data.advisories) ? data.advisories : [];
      item = list.find(
        (a) =>
          a &&
          a.active === true &&
          WARNING_LEVELS.has(String(a.level || '').toLowerCase()) &&
          !isDismissed(a.id)
      );
    } catch {
      return;
    }
    if (!item) return;

    const banner = document.createElement('section');
    banner.id = 'villasis-advisory-banner';
    banner.className = `adv-banner adv-banner--${item.level || 'warning'}`;
    banner.setAttribute('aria-label', 'Municipal Civic Advisory');

    const inner = document.createElement('div');
    inner.className = 'container adv-inner';

    // Top row: icon + badge + title + Show more toggle + close button
    const head = document.createElement('div');
    head.className = 'adv-head';

    const left = document.createElement('div');
    left.className = 'adv-head-left';

    const icon = document.createElement('i');
    icon.className = 'bi bi-exclamation-triangle-fill adv-icon';
    icon.setAttribute('aria-hidden', 'true');

    const badge = document.createElement('span');
    badge.className = 'adv-badge';
    badge.textContent = item.badge || 'ADVISORY';

    const title = document.createElement('strong');
    title.className = 'adv-title';
    title.textContent = item.title || '';

    left.append(icon, badge, title);

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'adv-toggle';
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.innerHTML = 'Show more <i class="bi bi-chevron-down" aria-hidden="true"></i>';

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'adv-close';
    closeBtn.setAttribute('aria-label', 'Dismiss advisory');
    closeBtn.innerHTML = '<i class="bi bi-x-lg" aria-hidden="true"></i>';

    const controls = document.createElement('div');
    controls.className = 'adv-controls';
    controls.append(toggleBtn, closeBtn);

    head.append(left, controls);

    // Collapsible details body
    const body = document.createElement('div');
    body.className = 'adv-body';
    body.hidden = true;

    if (item.summary) {
      const p = document.createElement('p');
      p.className = 'adv-summary';
      p.textContent = item.summary;
      body.appendChild(p);
    }

    function appendBulletGroup(heading, items) {
      if (!Array.isArray(items) || !items.length) return;
      const h = document.createElement('div');
      h.className = 'adv-subhead';
      h.textContent = heading;
      const ul = document.createElement('ul');
      ul.className = 'adv-list';
      items.forEach((txt) => {
        const li = document.createElement('li');
        li.textContent = txt;
        ul.appendChild(li);
      });
      body.append(h, ul);
    }

    appendBulletGroup('Latest update:', item.updates);
    appendBulletGroup('Guidance for Villasis residents:', item.guidance);

    const foot = document.createElement('div');
    foot.className = 'adv-foot';

    const srcWrap = document.createElement('span');
    srcWrap.append('Source: ');
    if (item.sourceUrl) {
      const a = document.createElement('a');
      a.href = item.sourceUrl;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = item.sourceLabel || item.sourceUrl;
      srcWrap.appendChild(a);
    } else {
      srcWrap.append(item.sourceLabel || 'LGU Villasis');
    }
    if (item.updatedAt) {
      srcWrap.append(` · Last updated: ${item.updatedAt}`);
    }
    foot.appendChild(srcWrap);

    if (item.actionUrl && item.actionLabel) {
      const act = document.createElement('a');
      act.href = resolveUrl(item.actionUrl);
      act.className = 'adv-action-link';
      act.textContent = item.actionLabel;
      const arr = document.createElement('i');
      arr.className = 'bi bi-arrow-right';
      arr.setAttribute('aria-hidden', 'true');
      act.append(' ', arr);
      foot.appendChild(act);
    }

    body.appendChild(foot);
    inner.append(head, body);
    banner.appendChild(inner);

    toggleBtn.addEventListener('click', () => {
      const expanded = body.hidden;
      body.hidden = !expanded;
      toggleBtn.setAttribute('aria-expanded', String(expanded));
      toggleBtn.innerHTML = expanded
        ? 'Show less <i class="bi bi-chevron-up" aria-hidden="true"></i>'
        : 'Show more <i class="bi bi-chevron-down" aria-hidden="true"></i>';
    });

    closeBtn.addEventListener('click', () => {
      markDismissed(item.id);
      banner.remove();
    });

    const hotlineBar = document.querySelector('.hotline-bar');
    if (hotlineBar && hotlineBar.parentNode) {
      hotlineBar.parentNode.insertBefore(banner, hotlineBar);
    } else {
      document.body.insertBefore(banner, document.body.firstChild);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
