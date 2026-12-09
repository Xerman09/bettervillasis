/**
 * BetterVillasis Global Site-Wide Search Modal (Ctrl+K)
 * Searches Pages, Services, 17 Municipal Offices, 13 Elected Officials,
 * Verified Emergency Hotlines, 21 Barangays, and Municipal Ordinances.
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

  const STATIC_ITEMS = [
    // Core Pages
    { cat: 'pages', title: 'Home — LGU Villasis Civic Portal', sub: 'Services, transparency, weather, landmarks & hotlines', url: '' },
    { cat: 'pages', title: 'About Villasis, Pangasinan', sub: 'History (March 4, 1748), Vegetable Bowl, 21 barangays & landmarks', url: 'about/' },
    { cat: 'pages', title: 'Tourism in Villasis, Pangasinan', sub: 'Villasis Bagsakan Market, Talong Festival, St. Anthony Abbot Parish & Agno River', url: 'tourism/' },
    { cat: 'pages', title: 'Villasis Heritage Quiz', sub: 'Interactive civic quiz on Villasis history, barangays & landmarks', url: 'quiz/' },
    { cat: 'pages', title: 'Services Directory (Municipal Services)', sub: 'Search certificates, permits, tax, MSWDO & health guides', url: 'services/' },
    { cat: 'pages', title: 'Business Tax Estimator (RA 7160)', sub: 'Estimate annual & quarterly Local Business Tax brackets', url: 'services/business-tax-estimator.html' },
    { cat: 'pages', title: 'Real Property Tax (Amilyar) & Cedula Estimator', sub: 'Estimate annual/quarterly RPT & Community Tax Certificate fees', url: 'services/rpt-estimator.html' },
    { cat: 'pages', title: 'Official Forms & National Portals Hub', sub: 'Verified PSA, DTI BNRS, BIR, PhilHealth, Pag-IBIG, SSS & FOI links', url: 'services/forms.html' },
    { cat: 'pages', title: 'Villasis Typhoon, Flood & Emergency Hub', sub: 'Agno River flood alerts, PAGASA signals, Go-Bag checklist & 24/7 hotlines', url: 'services/emergency-guide.html' },
    { cat: 'pages', title: 'Senior Citizen, PWD & Solo Parent Benefits Calculator', sub: 'RA 9994 / RA 10754 20% discount + 12% VAT exemption & Villasis MSWDO IDs', url: 'services/benefits-guide.html' },
    { cat: 'pages', title: 'Explore Villasis, Pangasinan — GIS Map Directory', sub: 'Interactive map of 21 barangays, municipal hall, schools, RHU & landmarks', url: '#gis-directory' },
    { cat: 'pages', title: 'Government Structure & Officials', sub: 'Executive Branch, Sangguniang Bayan, 17 Offices & 21 Barangays', url: 'government/' },
    { cat: 'pages', title: 'Budget & Financial Transparency', sub: 'CY 2026 Budget (₱383.24M), 2024 BLGF Outturn, COA & DPWH 3rd DEO records', url: 'budget/' },
    { cat: 'pages', title: 'Municipal Ordinances & Resolutions', sub: 'Verified Sangguniang Bayan ordinances & Pangasinan SP review resolutions', url: 'legislative/' },
    { cat: 'pages', title: 'Municipal Statistics & Demographics', sub: 'PSA 2024 Census (65,086), 21 barangays, 75.83 km², 1st Class', url: 'statistics/' },
    { cat: 'pages', title: 'Contact, Office Hours & Citizen Feedback', sub: 'Villasis Municipal Hall (Mon–Fri 8AM–5PM), (075) 632-2152 & feedback form', url: 'contact/' },
    { cat: 'pages', title: 'Frequently Asked Questions (FAQ)', sub: 'Common questions on permits, civil registry & senior IDs', url: 'faq/' },
    { cat: 'pages', title: 'News & Official LGU Announcements', sub: 'Official LGU Villasis updates and advisories', url: 'news/' },

    // Elected Officials (2025–2028)
    { cat: 'officials', title: 'Hon. Libradita "Dita" G. Abrenica', sub: 'Municipal Mayor · Executive Branch, Villasis Municipal Hall', url: 'government/#executive' },
    { cat: 'officials', title: 'Hon. Cheryll Z. Tan', sub: 'Municipal Vice Mayor · Presiding Officer, Sangguniang Bayan (6th Term)', url: 'government/#executive' },
    { cat: 'officials', title: 'Hon. Ramon N. Guico Jr.', sub: '5th Congressional District Representative · Pangasinan', url: 'government/#executive' },
    { cat: 'officials', title: 'Hon. Paz S. Rafanan', sub: 'Sangguniang Bayan Member · Seat 01 (27,488 votes)', url: 'government/#sangguniang-bayan' },
    { cat: 'officials', title: 'Hon. Nicumar Leo "Nico" D. Blanco', sub: 'Sangguniang Bayan Member · Seat 02 (25,516 votes)', url: 'government/#sangguniang-bayan' },
    { cat: 'officials', title: 'Hon. Domingo R. Rafanan', sub: 'Sangguniang Bayan Member · Seat 03 (23,710 votes)', url: 'government/#sangguniang-bayan' },
    { cat: 'officials', title: 'Hon. Nydia V. Cacapit', sub: 'Sangguniang Bayan Member · Seat 04 (23,569 votes)', url: 'government/#sangguniang-bayan' },
    { cat: 'officials', title: 'Hon. Judith M. Morden', sub: 'Sangguniang Bayan Member · Seat 05 (22,953 votes)', url: 'government/#sangguniang-bayan' },
    { cat: 'officials', title: 'Hon. Chrisanto Asenafe "Chris" D. Balila', sub: 'Sangguniang Bayan Member · Seat 06 (21,728 votes)', url: 'government/#sangguniang-bayan' },
    { cat: 'officials', title: 'Hon. Rolando "Rolly" B. Morden', sub: 'Sangguniang Bayan Member · Seat 07 (20,775 votes)', url: 'government/#sangguniang-bayan' },
    { cat: 'officials', title: 'Hon. Jamille R. Sison', sub: 'Sangguniang Bayan Member · Seat 08 (20,690 votes)', url: 'government/#sangguniang-bayan' },
    { cat: 'officials', title: 'ABC President (Ex-Officio)', sub: 'Liga ng mga Barangay · Seat 09, Sangguniang Bayan', url: 'government/#sangguniang-bayan' },
    { cat: 'officials', title: 'SK Federation President (Ex-Officio)', sub: 'Sangguniang Kabataan · Seat 10, Sangguniang Bayan', url: 'government/#sangguniang-bayan' },

    // 17 Municipal Offices
    { cat: 'offices', title: "Office of the Municipal Mayor", sub: 'Executive supervision & citizen assistance · (075) 632-2152', url: 'government/#offices' },
    { cat: 'offices', title: "Office of the Vice Mayor & SB Secretariat", sub: 'Legislative records, ordinances & resolutions · (075) 632-2152', url: 'legislative/' },
    { cat: 'offices', title: 'Municipal Planning & Development Office (MPDC)', sub: 'Zoning clearances, CLUP & development planning', url: 'service-details/municipal-planning.html' },
    { cat: 'offices', title: 'Municipal Budget Office (MBO)', sub: 'Annual budget preparation & barangay budget review', url: 'service-details/municipal-budget.html' },
    { cat: 'offices', title: 'Municipal Accounting Office (MACCO)', sub: 'Financial statements, pre-audit & COA compliance', url: 'service-details/municipal-accounting.html' },
    { cat: 'offices', title: "Municipal Treasurer's Office (MTO)", sub: 'Real property tax, business tax & cedula payments · (075) 632-2152', url: 'service-details/municipal-treasurer.html' },
    { cat: 'offices', title: "Municipal Assessor's Office", sub: 'Real property appraisal & tax declarations', url: 'service-details/municipal-assessor.html' },
    { cat: 'offices', title: 'Municipal Engineering Office (MEO)', sub: 'Building permits & municipal public works', url: 'service-details/municipal-engineering.html' },
    { cat: 'offices', title: 'Municipal Social Welfare & Development Office (MSWDO)', sub: 'AICS, Senior Citizen ID, PWD & Solo Parent services', url: 'service-details/mswdo-services.html' },
    { cat: 'offices', title: 'Municipal Health Office / Villasis RHU', sub: 'Primary care, immunization & sanitation · (075) 632-2099', url: 'services/health.html' },
    { cat: 'offices', title: 'Municipal Agriculture Office (MAO)', sub: 'RSBSA farmer registration, seeds & vegetable farming support', url: 'service-details/municipal-agriculture.html' },
    { cat: 'offices', title: 'Municipal Civil Registrar (MCR / LCRO)', sub: 'Birth, marriage & death certificates and corrections', url: 'service-details/municipal-civil-registrar.html' },
    { cat: 'offices', title: 'Business Permits & Licensing Office (BPLO)', sub: 'New business permits, renewals & clearances · (075) 632-2152', url: 'service-details/business-permits-licensing.html' },
    { cat: 'offices', title: 'Municipal Disaster Risk Reduction & Management Office (MDRRMO)', sub: 'Agno River flood monitoring & emergency response · 911', url: 'services/emergency-guide.html' },
    { cat: 'offices', title: 'Municipal Environment & Natural Resources Office (MENRO)', sub: 'Solid waste management & environmental compliance', url: 'services/environment.html' },
    { cat: 'offices', title: 'Public Employment Service Office (PESO)', sub: 'Job placement, local recruitment & livelihood facilitation', url: 'government/#offices' },
    { cat: 'offices', title: 'Villasis Bagsakan & Public Market Management Office', sub: 'Market operations & stall clearances (Mun. Ord. 168-050922)', url: 'service-details/seedo-public-market.html' },

    // Verified Emergency & Utility Hotlines
    { cat: 'hotlines', title: 'PNP Villasis Police Station — (075) 632-7566', sub: '24/7 Police Dispatch & Peace and Order', url: 'tel:0756327566', badge: 'Call' },
    { cat: 'hotlines', title: 'BFP Villasis Fire Station — (075) 632-2105', sub: 'Fire Suppression & Rescue Operations', url: 'tel:0756322105', badge: 'Call' },
    { cat: 'hotlines', title: 'Villasis Rural Health Unit (RHU) — (075) 632-2099', sub: 'Municipal Health Office & Primary Medical Care', url: 'tel:0756322099', badge: 'Call' },
    { cat: 'hotlines', title: "Mayor's Office / Villasis Municipal Hall — (075) 632-2152", sub: 'Zone I, Poblacion · Mon–Fri 8:00 AM – 5:00 PM', url: 'tel:0756322152', badge: 'Call' },
    { cat: 'hotlines', title: 'PANELCO III Electric Cooperative', sub: 'Power Supply & Outage Advisories for Villasis', url: 'https://panelcoiii.com/', badge: 'Portal' },
    { cat: 'hotlines', title: 'National Emergency Hotline — 911', sub: 'Nationwide 24/7 Emergency Dispatch', url: 'tel:911', badge: 'Call 911' },
  ];

  const BARANGAYS = [
    'Amamperez', 'Bacag', 'Barangobong', 'Barraca', 'Capulaan', 'Caramutan',
    'La Paz', 'Labit', 'Lipay', 'Lomboy', 'Piaz (Poblacion)', 'Puelay',
    'San Blas', 'San Nicolas', 'Tombod', 'Unzad',
    'Zone I (Poblacion)', 'Zone II (Poblacion)', 'Zone III (Poblacion)',
    'Zone IV (Poblacion)', 'Zone V (Poblacion)',
  ];

  BARANGAYS.forEach((b) => {
    STATIC_ITEMS.push({
      cat: 'barangays',
      title: `Barangay ${b}`,
      sub: 'Villasis, Pangasinan 2427 · PSGC 0105547000',
      url: 'government/#barangays',
    });
  });

  const CAT_LABELS = {
    all: 'All',
    services: 'Services',
    offices: 'Offices',
    officials: 'Officials',
    hotlines: 'Hotlines',
    barangays: 'Barangays',
    ordinances: 'Ordinances',
    pages: 'Pages',
  };

  const CAT_ICONS = {
    pages: 'bi-compass',
    services: 'bi-file-earmark-check',
    offices: 'bi-building',
    officials: 'bi-person-badge',
    hotlines: 'bi-telephone-outbound-fill',
    barangays: 'bi-geo-alt-fill',
    ordinances: 'bi-journal-text',
  };

  let allItems = [...STATIC_ITEMS];
  let dynamicLoaded = false;
  let modalEl = null;
  let inputEl = null;
  let resultsEl = null;
  let countEl = null;
  let activeCat = 'all';
  let activeIndex = -1;

  async function loadDynamicData() {
    if (dynamicLoaded) return;
    dynamicLoaded = true;
    try {
      const [svcRes, ordRes, resRes, eoRes] = await Promise.allSettled([
        fetch(resolveUrl('data/services.json')),
        fetch(resolveUrl('data/ordinances.json')),
        fetch(resolveUrl('data/resolutions.json')),
        fetch(resolveUrl('data/executive-orders.json')),
      ]);
      if (svcRes.status === 'fulfilled' && svcRes.value.ok) {
        const data = await svcRes.value.json();
        const list = Array.isArray(data) ? data : data.services || [];
        list.forEach((s) => {
          if (!s.title) return;
          allItems.push({
            cat: 'services',
            title: s.title,
            sub: [s.office || s.category, s.description].filter(Boolean).join(' · ').slice(0, 110),
            keywords: (s.keywords || []).join(' '),
            url: s.url || 'services/',
          });
        });
      }
      if (ordRes.status === 'fulfilled' && ordRes.value.ok) {
        const data = await ordRes.value.json();
        const list = Array.isArray(data) ? data : data.ordinances || [];
        list.forEach((o) => {
          const num = o.ordinanceNo || o.number || '';
          const title = o.title || '';
          if (!num && !title) return;
          allItems.push({
            cat: 'ordinances',
            title: num ? `Ordinance ${num}` : title,
            sub: title.slice(0, 110),
            keywords: `${o.category || ''} ${o.year || ''}`,
            url: 'legislative/ordinance-framework.html',
          });
        });
      }
      if (resRes.status === 'fulfilled' && resRes.value.ok) {
        const data = await resRes.value.json();
        const list = Array.isArray(data) ? data : data.resolutions || [];
        list.forEach((r) => {
          const num = r.resolutionNo || '';
          const title = r.title || '';
          if (!num && !title) return;
          allItems.push({
            cat: 'ordinances',
            title: num ? `Resolution ${num}` : title,
            sub: title.slice(0, 110),
            keywords: `resolution ${r.sessionDate || ''}`,
            url: 'legislative/resolution-framework.html',
          });
        });
      }
      if (eoRes.status === 'fulfilled' && eoRes.value.ok) {
        const data = await eoRes.value.json();
        const list = Array.isArray(data) ? data : data.executiveOrders || [];
        list.forEach((eo) => {
          const num = eo.eoNo || '';
          const title = eo.title || '';
          if (!num && !title) return;
          allItems.push({
            cat: 'ordinances',
            title: num || title,
            sub: title.slice(0, 110),
            keywords: `executive order mayor abrenica ${eo.issuedDate || ''}`,
            url: 'legislative/#executive-orders',
          });
        });
      }
      renderResults();
    } catch (_) {
      // Static directory remains fully searchable offline
    }
  }

  function scoreItem(item, q) {
    if (!q) return 1;
    const title = (item.title || '').toLowerCase();
    const sub = (item.sub || '').toLowerCase();
    const kw = (item.keywords || '').toLowerCase();
    if (title.startsWith(q)) return 100;
    if (title.includes(q)) return 70;
    if (sub.includes(q) || kw.includes(q)) return 40;
    const terms = q.split(/\s+/).filter(Boolean);
    if (terms.length > 1 && terms.every((t) => title.includes(t) || sub.includes(t) || kw.includes(t))) {
      return 30;
    }
    return 0;
  }

  function renderResults() {
    if (!resultsEl || !inputEl) return;
    const q = inputEl.value.trim().toLowerCase();
    const matches = allItems
      .filter((it) => activeCat === 'all' || it.cat === activeCat)
      .map((it) => ({ item: it, score: scoreItem(it, q) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, q ? 20 : 10);

    resultsEl.textContent = '';
    activeIndex = -1;

    if (countEl) {
      countEl.textContent = q
        ? `${matches.length} result${matches.length === 1 ? '' : 's'} for "${inputEl.value.trim()}"`
        : 'Quick access — type to search services, officials, offices, barangays, or hotlines';
    }

    if (matches.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'gs-empty';
      const icon = document.createElement('i');
      icon.className = 'bi bi-search';
      icon.setAttribute('aria-hidden', 'true');
      const p = document.createElement('p');
      p.textContent = 'No matching pages, services, officials, or hotlines found.';
      empty.append(icon, p);
      resultsEl.appendChild(empty);
      return;
    }

    matches.forEach(({ item }, idx) => {
      const a = document.createElement('a');
      a.className = 'gs-result-item';
      a.href = resolveUrl(item.url);
      a.setAttribute('role', 'option');
      a.dataset.gsIdx = String(idx);

      const iconWrap = document.createElement('span');
      iconWrap.className = `gs-result-icon gs-result-icon--${item.cat}`;
      iconWrap.setAttribute('aria-hidden', 'true');
      const iEl = document.createElement('i');
      iEl.className = `bi ${CAT_ICONS[item.cat] || 'bi-file-text'}`;
      iconWrap.appendChild(iEl);

      const body = document.createElement('span');
      body.className = 'gs-result-body';
      const titleEl = document.createElement('span');
      titleEl.className = 'gs-result-title';
      titleEl.textContent = item.title;
      const subEl = document.createElement('span');
      subEl.className = 'gs-result-sub';
      subEl.textContent = item.sub || '';
      body.append(titleEl, subEl);

      const badge = document.createElement('span');
      badge.className = 'gs-result-badge';
      badge.textContent = item.badge || CAT_LABELS[item.cat] || item.cat;

      a.append(iconWrap, body, badge);
      a.addEventListener('click', () => closeModal());
      resultsEl.appendChild(a);
    });
  }

  function updateHighlight() {
    const opts = resultsEl ? Array.from(resultsEl.querySelectorAll('.gs-result-item')) : [];
    opts.forEach((el, i) => el.classList.toggle('is-selected', i === activeIndex));
    if (activeIndex >= 0 && opts[activeIndex]) {
      opts[activeIndex].scrollIntoView({ block: 'nearest' });
    }
  }

  function ensureModal() {
    if (modalEl) return modalEl;
    modalEl = document.createElement('div');
    modalEl.id = 'global-search-modal';
    modalEl.className = 'gs-overlay';
    modalEl.setAttribute('role', 'dialog');
    modalEl.setAttribute('aria-modal', 'true');
    modalEl.setAttribute('aria-label', 'Search BetterVillasis');
    modalEl.hidden = true;

    const dialog = document.createElement('div');
    dialog.className = 'gs-dialog';

    const header = document.createElement('div');
    header.className = 'gs-header';
    const searchIcon = document.createElement('i');
    searchIcon.className = 'bi bi-search gs-input-icon';
    searchIcon.setAttribute('aria-hidden', 'true');

    inputEl = document.createElement('input');
    inputEl.type = 'search';
    inputEl.className = 'gs-input';
    inputEl.placeholder = 'Search pages, officials, offices, barangays, hotlines...';
    inputEl.setAttribute('aria-label', 'Search pages, officials, offices, barangays, and hotlines');
    inputEl.autocomplete = 'off';

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'gs-close-btn';
    closeBtn.setAttribute('aria-label', 'Close search');
    closeBtn.textContent = 'ESC';
    closeBtn.addEventListener('click', closeModal);

    header.append(searchIcon, inputEl, closeBtn);

    const filterRow = document.createElement('div');
    filterRow.className = 'gs-filters';
    filterRow.setAttribute('role', 'tablist');
    ['all', 'services', 'offices', 'officials', 'hotlines', 'barangays', 'ordinances'].forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `gs-filter-pill${cat === 'all' ? ' is-active' : ''}`;
      btn.dataset.gsCat = cat;
      btn.textContent = CAT_LABELS[cat];
      btn.addEventListener('click', () => {
        activeCat = cat;
        filterRow.querySelectorAll('.gs-filter-pill').forEach((b) => b.classList.toggle('is-active', b === btn));
        renderResults();
        inputEl.focus();
      });
      filterRow.appendChild(btn);
    });

    countEl = document.createElement('div');
    countEl.className = 'gs-meta';

    resultsEl = document.createElement('div');
    resultsEl.className = 'gs-results';
    resultsEl.setAttribute('role', 'listbox');

    const footer = document.createElement('div');
    footer.className = 'gs-footer';
    footer.textContent = 'Use ↑ ↓ to navigate · Enter to open · Esc to close';

    dialog.append(header, filterRow, countEl, resultsEl, footer);
    modalEl.appendChild(dialog);
    document.body.appendChild(modalEl);

    modalEl.addEventListener('click', (e) => {
      if (e.target === modalEl) closeModal();
    });

    inputEl.addEventListener('input', renderResults);
    inputEl.addEventListener('keydown', (e) => {
      const opts = Array.from(resultsEl.querySelectorAll('.gs-result-item'));
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeIndex = Math.min(activeIndex + 1, opts.length - 1);
        updateHighlight();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeIndex = Math.max(activeIndex - 1, 0);
        updateHighlight();
      } else if (e.key === 'Enter') {
        const target = opts[activeIndex >= 0 ? activeIndex : 0];
        if (target) {
          e.preventDefault();
          target.click();
        }
      } else if (e.key === 'Escape') {
        closeModal();
      }
    });

    return modalEl;
  }

  function openModal() {
    ensureModal();
    loadDynamicData();
    modalEl.hidden = false;
    document.body.style.overflow = 'hidden';
    renderResults();
    setTimeout(() => inputEl && inputEl.focus(), 20);
  }

  function closeModal() {
    if (!modalEl) return;
    modalEl.hidden = true;
    document.body.style.overflow = '';
  }

  function injectHeaderTrigger() {
    const actions = document.querySelector('.header-actions');
    if (!actions || actions.querySelector('.gs-trigger-btn')) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'gs-trigger-btn';
    btn.setAttribute('aria-label', 'Open site-wide search (Ctrl+K)');
    btn.setAttribute('aria-haspopup', 'dialog');

    const icon = document.createElement('i');
    icon.className = 'bi bi-search';
    icon.setAttribute('aria-hidden', 'true');
    const label = document.createElement('span');
    label.className = 'gs-trigger-label';
    label.textContent = 'Search';
    const kbd = document.createElement('kbd');
    kbd.className = 'gs-trigger-kbd';
    kbd.textContent = 'Ctrl K';

    btn.append(icon, label, kbd);
    btn.addEventListener('click', openModal);
    actions.insertBefore(btn, actions.firstChild);
  }

  function initGlobalSearch() {
    injectHeaderTrigger();
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (modalEl && !modalEl.hidden) closeModal();
        else openModal();
      } else if (e.key === 'Escape' && modalEl && !modalEl.hidden) {
        closeModal();
      }
    });
  }

  window.BetterVillasisGlobalSearch = { open: openModal, close: closeModal };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGlobalSearch);
  } else {
    initGlobalSearch();
  }
})();
