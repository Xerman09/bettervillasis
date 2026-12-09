/**
 * BetterRosales Global Site-Wide Search Modal (Ctrl+K)
 * Searches Pages, Services, Municipal Offices, Elected Officials,
 * Verified Emergency Hotlines, 37 Barangays, and Municipal Ordinances.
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
    { cat: 'pages', title: 'Home — LGU Rosales Civic Portal', sub: 'Services, transparency, weather, landmarks & hotlines', url: '' },
    { cat: 'pages', title: 'About Rosales, Pangasinan', sub: 'History (1852), geography, F. Sionil José, 37 barangays & landmarks', url: 'about/' },
    { cat: 'pages', title: 'Tourism in Rosales, Pangasinan', sub: 'Resorts, Carmen tupig & dining, lodging, heritage sites & recreation', url: 'tourism/' },
    { cat: 'pages', title: 'Rosales Heritage Quiz', sub: 'Interactive 10-question quiz on Rosales history, F. Sionil José & landmarks', url: 'quiz/' },
    { cat: 'pages', title: 'Services Directory (50+ Municipal Services)', sub: 'Search certificates, permits, tax, MSWDO & health guides', url: 'services/' },
    { cat: 'pages', title: 'Business Tax Estimator (RA 7160)', sub: 'Estimate annual & quarterly Local Business Tax brackets', url: 'services/business-tax-estimator.html' },
    { cat: 'pages', title: 'Real Property Tax (Amilyar) & Cedula Estimator', sub: 'Estimate annual/quarterly RPT & Community Tax Certificate fees', url: 'services/rpt-estimator.html' },
    { cat: 'pages', title: 'Official Forms & National Portals Hub', sub: 'Verified PSA, DTI BNRS, BIR, PhilHealth, Pag-IBIG, SSS & FOI links', url: 'services/forms.html' },
    { cat: 'pages', title: 'Rosales Typhoon, Flood & Emergency Hub', sub: 'Agno River flood alerts, PAGASA signals, Go-Bag checklist & 24/7 hotlines', url: 'services/emergency-guide.html' },
    { cat: 'pages', title: 'Senior Citizen, PWD & Solo Parent Benefits Calculator', sub: 'RA 9994 / RA 10754 20% discount + 12% VAT exemption & Rosales MSWDO IDs', url: 'services/benefits-guide.html' },
    { cat: 'pages', title: 'Explore Rosales, Pangasinan — GIS Map Directory', sub: 'Interactive map of 117 barangays, halls, schools, clinics & landmarks', url: '#gis-directory' },
    { cat: 'pages', title: 'Explore by Barangay (37 Barangays Map)', sub: 'Click any Rosales barangay polygon to explore local landmarks & facilities', url: '#explore-by-barangay' },
    { cat: 'pages', title: 'Government Structure & Officials', sub: 'Executive Branch, Sangguniang Bayan, 17 Offices & 37 Barangays', url: 'government/' },
    { cat: 'pages', title: 'Budget & Financial Transparency', sub: 'FY 2026 appropriations (₱394.28M), COA & DPWH records', url: 'budget/' },
    { cat: 'pages', title: 'Municipal Ordinances & Resolutions', sub: 'Verified 2023–2026 Sangguniang Bayan legislation', url: 'legislative/' },
    { cat: 'pages', title: 'Municipal Statistics & Demographics', sub: 'PSA 2020 Census (66,711), 37 barangays, 66.39 km², 1st Class', url: 'statistics/' },
    { cat: 'pages', title: 'Contact, Office Hours & Citizen Feedback', sub: 'The Presidencia (Mon–Fri 8AM–5PM), hotlines & correction form', url: 'contact/' },
    { cat: 'pages', title: 'Frequently Asked Questions (FAQ)', sub: 'Common questions on permits, civil registry & senior IDs', url: 'faq/' },
    { cat: 'pages', title: 'News & Official LGU Announcements', sub: 'Live official LGU Rosales updates and advisories', url: 'news/' },

    // Elected Officials
    { cat: 'officials', title: 'Hon. William S. Cezar', sub: 'Municipal Mayor · Executive Branch, The Presidencia', url: 'government/#executive' },
    { cat: 'officials', title: 'Hon. John Isaac Kho', sub: 'Municipal Vice Mayor · Presiding Officer, Sangguniang Bayan', url: 'government/#executive' },
    { cat: 'officials', title: 'Hon. Patrick V. Revita', sub: 'Sangguniang Bayan Member (Regular Councilor)', url: 'government/#sangguniang-bayan' },
    { cat: 'officials', title: 'Hon. Anafeil Marie C. Cruiz-Lauraya', sub: 'Sangguniang Bayan Member (Regular Councilor)', url: 'government/#sangguniang-bayan' },
    { cat: 'officials', title: 'Hon. Emwil P. Monje', sub: 'Sangguniang Bayan Member (Regular Councilor)', url: 'government/#sangguniang-bayan' },
    { cat: 'officials', title: 'Hon. Alvin P. Bince', sub: 'Sangguniang Bayan Member (Regular Councilor)', url: 'government/#sangguniang-bayan' },
    { cat: 'officials', title: 'Hon. Christopher Conrad C. Coloma', sub: 'Sangguniang Bayan Member (Regular Councilor)', url: 'government/#sangguniang-bayan' },
    { cat: 'officials', title: 'Hon. Enrique U. Consue Jr.', sub: 'Sangguniang Bayan Member (Regular Councilor)', url: 'government/#sangguniang-bayan' },
    { cat: 'officials', title: 'Hon. Romulo E. Tagalicud', sub: 'Sangguniang Bayan Member (Regular Councilor)', url: 'government/#sangguniang-bayan' },
    { cat: 'officials', title: 'Hon. Joselito A. Cariño', sub: 'Sangguniang Bayan Member (Regular Councilor)', url: 'government/#sangguniang-bayan' },
    { cat: 'officials', title: 'Hon. Crisanto S. Coloma Jr.', sub: 'ABC President · Ex-Officio SB Member', url: 'government/#sangguniang-bayan' },
    { cat: 'officials', title: 'Hon. Rossa Mirah D. Ganotice', sub: 'SK Federation President · Ex-Officio SB Member', url: 'government/#sangguniang-bayan' },

    // 17 Municipal Offices
    { cat: 'offices', title: 'Public Employment Service Office (PESO)', sub: 'Mr. Roel Sabado · Job placement & local recruitment', url: 'government/#offices' },
    { cat: 'offices', title: 'Municipal Engineering Office (MEO)', sub: 'Engr. Jonathan B. Ramos · Building permits & public works', url: 'service-details/municipal-engineering.html' },
    { cat: 'offices', title: 'Municipal Disaster Risk Reduction & Management Office (MDRRMO)', sub: 'Emergency response & rescue · (075) 582-4920 / 911', url: 'government/#offices' },
    { cat: 'offices', title: 'Municipal Health Office (MHO / RHU)', sub: 'Primary care, immunization & sanitation · (075) 582-7114', url: 'services/health.html' },
    { cat: 'offices', title: 'Municipal Planning & Development Office (MPDO)', sub: 'Zoning clearances, CLUP & development planning', url: 'service-details/municipal-planning.html' },
    { cat: 'offices', title: 'Local Civil Registry Office (LCRO)', sub: 'Birth, marriage & death certificates and corrections', url: 'service-details/municipal-civil-registrar.html' },
    { cat: 'offices', title: 'Municipal Social Welfare & Development Office (MSWDO)', sub: 'AICS, Senior Citizen ID, PWD & Solo Parent services', url: 'service-details/mswdo-services.html' },
    { cat: 'offices', title: "Municipal Assessor's Office", sub: 'Real property appraisal & tax declarations', url: 'service-details/municipal-assessor.html' },
    { cat: 'offices', title: "Municipal Treasurer's Office (MTO)", sub: 'Real property tax, business tax & cedula payments', url: 'service-details/municipal-treasurer.html' },
    { cat: 'offices', title: 'Business Permits & Licensing Office (BPLO)', sub: 'New business permits, BPLS renewals & tricycle franchises', url: 'service-details/business-permits-licensing.html' },
    { cat: 'offices', title: 'Municipal Budget Office (MBO)', sub: 'Annual budget preparation & barangay budget review', url: 'service-details/municipal-budget.html' },
    { cat: 'offices', title: 'Municipal Accounting Office (MACCO)', sub: 'Financial statements, pre-audit & COA compliance', url: 'service-details/municipal-accounting.html' },
    { cat: 'offices', title: 'Human Resource Management Office (HRMO)', sub: 'Civil service recruitment & personnel records', url: 'service-details/human-resource-management.html' },
    { cat: 'offices', title: 'Municipal Agriculture Office (MAO)', sub: 'RSBSA farmer registration, seeds & livestock support', url: 'service-details/municipal-agriculture.html' },
    { cat: 'offices', title: 'Municipal General Services Office (MGSO)', sub: 'Public facility bookings, supplies & asset custody', url: 'service-details/municipal-general-services.html' },
    { cat: 'offices', title: 'Rosales Public Market Office', sub: 'Stall clearances, vendor permits & cash tickets', url: 'service-details/seedo-public-market.html' },
    { cat: 'offices', title: 'Rosales Slaughterhouse Office', sub: 'Meat inspection & slaughterhouse clearances', url: 'service-details/seedo-slaughterhouse.html' },

    // Verified Emergency & Utility Hotlines
    { cat: 'hotlines', title: 'PNP Rosales Police Station — 0998-598-5140', sub: '24/7 Police Dispatch · Landline: (075) 632-1332', url: 'tel:09985985140', badge: 'Call' },
    { cat: 'hotlines', title: 'BFP Rosales Fire Station — (075) 582-0995', sub: 'Fire & Rescue · Mobile: 0917-187-1611 (Zone IV)', url: 'tel:0755820995', badge: 'Call' },
    { cat: 'hotlines', title: 'Rosales Municipal Hall Trunkline — (075) 582-4920', sub: 'The Presidencia · Mon–Fri 8:00 AM – 5:00 PM', url: 'tel:0755824920', badge: 'Call' },
    { cat: 'hotlines', title: 'CFERMTC Regional Hospital — (075) 529-6863', sub: 'DOH Level III Trauma Center · Brgy. Carmay East', url: 'tel:0755296863', badge: 'Call' },
    { cat: 'hotlines', title: 'Rosales Rural Health Unit (RHU) — (075) 582-7114', sub: 'Municipal Health Office & Primary Care', url: 'tel:0755827114', badge: 'Call' },
    { cat: 'hotlines', title: 'PDRRMO Pangasinan — 0918-934-5754', sub: '24/7 Provincial Disaster Response & Rescue', url: 'tel:09189345754', badge: 'Call' },
    { cat: 'hotlines', title: 'Rosales Water District (ROSALWD) — (075) 582-2642', sub: 'Water Supply · Technical: (075) 632-1632', url: 'tel:0755822642', badge: 'Call' },
    { cat: 'hotlines', title: 'PANELCO III Tomana Substation — 0943-700-9419', sub: 'Power Outages · Carmen Substation: 0968-702-6826', url: 'tel:09437009419', badge: 'Call' },
    { cat: 'hotlines', title: 'National Emergency Hotline — 911', sub: 'Nationwide 24/7 Emergency Dispatch', url: 'tel:911', badge: 'Call 911' },
  ];

  const BARANGAYS = [
    'Acop', 'Bakit-Bakit', 'Balincanaway', 'Cabalaoangan Norte', 'Cabalaoangan Sur',
    'Calanutan (Don Felix Coloma)', 'Camangaan', 'Capitan Tomas', 'Carmay East', 'Carmay West',
    'Carmen East', 'Carmen West', 'Casanicolasan', 'Coliling', 'Don Antonio Village',
    'Guiling', 'Palakipak', 'Pangaoan', 'Rabago', 'Rizal', 'Salvacion', 'San Angel',
    'San Antonio', 'San Bartolome', 'San Isidro', 'San Luis', 'San Pedro East',
    'San Pedro West', 'San Vicente', 'Station District', 'Tumana East', 'Tumana West',
    'Zone I (Poblacion)', 'Zone II (Poblacion)', 'Zone III (Poblacion)',
    'Zone IV (Poblacion)', 'Zone V (Poblacion)',
  ];

  BARANGAYS.forEach((b) => {
    STATIC_ITEMS.push({
      cat: 'barangays',
      title: `Barangay ${b}`,
      sub: 'Rosales, Pangasinan 2441 · Official DILG Sub-Unit',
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
            keywords: `executive order mayor cezar ${eo.issuedDate || ''}`,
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
    modalEl.setAttribute('aria-label', 'Search BetterRosales');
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

  window.BetterRosalesGlobalSearch = { open: openModal, close: closeModal };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGlobalSearch);
  } else {
    initGlobalSearch();
  }
})();
