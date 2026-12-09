/**
 * BetterVillasis "What Do I Need?" Guided Citizen Service Finder
 * Maps common Villasis, Pangasinan citizen goals directly to verified offices at
 * Villasis Municipal Hall (Mon-Fri 8:00 AM - 5:00 PM, (075) 632-2152), checklists, and tools.
 */
(function () {
  'use strict';

  const GOALS = [
    {
      id: 'civil',
      icon: 'bi-file-earmark-text-fill',
      label: 'Birth, Marriage or Death Certificate',
      office: 'Local Civil Registry Office (LCRO)',
      where: 'Villasis Municipal Hall, Zone I, Poblacion · Mon–Fri 8:00 AM – 5:00 PM · (075) 632-2152',
      summary:
        'Request local civil registry copies, marriage licenses, or late registration at Villasis LCRO, or order PSA-authenticated copies online via PSAHelpline.',
      links: [
        { text: 'Birth Certificate Checklist', href: '../service-details/birth-certificate.html', primary: true },
        { text: 'Marriage Checklist', href: '../service-details/marriage-certificate.html' },
        { text: 'PSA Online Portal', href: 'forms.html' },
      ],
    },
    {
      id: 'business',
      icon: 'bi-shop-window',
      label: 'Open or Renew a Business',
      office: 'Business Permits & Licensing Office (BPLO)',
      where: 'Villasis Municipal Hall, Zone I, Poblacion · Mon–Fri 8:00 AM – 5:00 PM · (075) 632-2152',
      summary:
        'Secure your Barangay Clearance and DTI/SEC registration first, estimate your Local Business Tax bracket (RA 7160 Sec. 143), then file at Villasis BPLO.',
      links: [
        { text: 'BPLO Permit Checklist', href: '../service-details/business-permits-licensing.html', primary: true },
        { text: 'Business Tax Estimator', href: 'business-tax-estimator.html' },
        { text: 'DTI & BIR Portals', href: 'forms.html' },
      ],
    },
    {
      id: 'tax',
      icon: 'bi-cash-coin',
      label: 'Pay Amilyar (RPT) or Get a Cedula',
      office: "Municipal Assessor & Treasurer's Offices (MTO)",
      where: 'Villasis Municipal Hall, Zone I, Poblacion · Mon–Fri 8:00 AM – 5:00 PM · (075) 632-2152',
      summary:
        'Estimate your annual or quarterly Real Property Tax (Amilyar) and Individual/Corporate Community Tax Certificate (Cedula) before heading to MTO.',
      links: [
        { text: 'RPT & Cedula Estimator', href: 'rpt-estimator.html', primary: true },
        { text: "Treasurer's Office", href: '../service-details/municipal-treasurer.html' },
        { text: "Assessor's Office", href: '../service-details/municipal-assessor.html' },
      ],
    },
    {
      id: 'social',
      icon: 'bi-people-fill',
      label: 'Senior, PWD, Solo Parent ID or Aid',
      office: 'Municipal Social Welfare & Development Office (MSWDO)',
      where: 'Villasis Municipal Hall, Zone I, Poblacion · Mon–Fri 8:00 AM – 5:00 PM · (075) 632-2152',
      summary:
        'Apply for Senior Citizen (OSCA), PWD (PDAO), or Solo Parent IDs, request AICS medical/burial assistance, or calculate your 20% + VAT-exempt discount.',
      links: [
        { text: '20% Discount Calculator & Benefits', href: 'benefits-guide.html', primary: true },
        { text: 'MSWDO Checklists', href: '../service-details/mswdo-services.html' },
        { text: 'Social Services', href: 'social-services.html' },
      ],
    },
    {
      id: 'emergency',
      icon: 'bi-cloud-lightning-rain-fill',
      label: 'Typhoon, Flood or Emergency Help',
      office: 'Villasis MDRRMO · PNP · BFP · RHU',
      where: '24/7 Dispatch · Hall (075) 632-2152 · PNP (075) 632-7566 · BFP (075) 632-2105 · 911',
      summary:
        'Check official PAGASA wind & rainfall warnings, Agno River flood portals, pack your 72-Hour Go-Bag, and dial verified Villasis emergency & utility hotlines.',
      links: [
        { text: 'Villasis Emergency Hub', href: 'emergency-guide.html', primary: true },
        { text: 'Offline Emergency Card', href: '../offline.html' },
        { text: 'Public Safety', href: 'public-safety.html' },
      ],
    },
    {
      id: 'building',
      icon: 'bi-building-fill-gear',
      label: 'Building Permit or Zoning Clearance',
      office: 'Municipal Engineering (MEO) & Planning (MPDO)',
      where: 'Villasis Municipal Hall, Zone I, Poblacion · Mon–Fri 8:00 AM – 5:00 PM · (075) 632-2152',
      summary:
        'Secure locational/zoning clearance from MPDO first, then submit architectural/structural plans to MEO (Engr. Jonathan B. Ramos) for your building permit.',
      links: [
        { text: 'MEO Building Permit Guide', href: '../service-details/municipal-engineering.html', primary: true },
        { text: 'MPDO Zoning Guide', href: '../service-details/municipal-planning.html' },
      ],
    },
    {
      id: 'agri',
      icon: 'bi-tree-fill',
      label: 'RSBSA Farmer & Agriculture Support',
      office: 'Municipal Agriculture Office (MAO)',
      where: 'Villasis Municipal Hall, Zone I, Poblacion · Mon–Fri 8:00 AM – 5:00 PM · (075) 632-2152',
      summary:
        'Register in RSBSA, request certified seeds/fertilizer subsidies, or coordinate livestock and crop insurance across Villasis agricultural barangays.',
      links: [
        { text: 'MAO Requirements Checklist', href: '../service-details/municipal-agriculture.html', primary: true },
        { text: 'Agriculture Services', href: 'agriculture.html' },
      ],
    },
  ];

  function init() {
    const root = document.getElementById('villasis-service-wizard');
    if (!root) return;

    root.className = 'wiz-box';
    root.innerHTML =
      '<div class="wiz-head">' +
      '<div>' +
      '<span class="wiz-eyebrow"><i class="bi bi-signpost-split-fill" aria-hidden="true"></i> Quick Service Finder</span>' +
      '<h2>What do you need in Villasis today?</h2>' +
      '</div>' +
      '<span class="wiz-sub">Select a goal to jump straight to the right Villasis Municipal Hall office, checklist, or tool.</span>' +
      '</div>' +
      '<div class="wiz-pills" role="tablist" aria-label="Citizen service goals">' +
      GOALS.map(
        (g, idx) =>
          `<button type="button" role="tab" class="wiz-pill${idx === 0 ? ' is-active' : ''}" data-wiz-id="${g.id}" aria-selected="${idx === 0}"><i class="bi ${g.icon}" aria-hidden="true"></i> <span>${g.label}</span></button>`
      ).join('') +
      '</div>' +
      '<div class="wiz-result" id="wiz-result" aria-live="polite"></div>';

    const resultEl = document.getElementById('wiz-result');
    const pills = root.querySelectorAll('.wiz-pill');

    function renderGoal(id) {
      const g = GOALS.find((x) => x.id === id) || GOALS[0];
      resultEl.innerHTML =
        '<div class="wiz-res-meta">' +
        `<div class="wiz-res-office"><i class="bi bi-building-check" aria-hidden="true"></i> <strong>${g.office}</strong></div>` +
        `<div class="wiz-res-where">${g.where}</div>` +
        `<p class="wiz-res-desc">${g.summary}</p>` +
        '</div>' +
        '<div class="wiz-res-actions">' +
        g.links
          .map(
            (l) =>
              `<a href="${l.href}" class="forms-btn ${l.primary ? 'forms-btn--primary' : 'forms-btn--ghost'}">${l.text} <i class="bi bi-arrow-right" aria-hidden="true"></i></a>`
          )
          .join('') +
        '</div>';
    }

    pills.forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-wiz-id');
        pills.forEach((b) => {
          const on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-selected', String(on));
        });
        renderGoal(id);
      });
    });

    renderGoal(GOALS[0].id);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
