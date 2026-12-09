/**
 * LGU Villasis Local Business Tax Estimator (RA 7160, Section 143 Statutory Ceilings)
 * Computes estimated maximum annual & quarterly Local Business Tax for 1st-class
 * municipalities under the Local Government Code of 1991.
 * Note: Final assessments are issued by the Villasis Municipal Treasurer's Office (MTO).
 */
(function () {
  'use strict';

  const PHP_FMT = new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  // RA 7160 Sec. 143(a) Manufacturers, Assemblers, Repackers, Processors
  const MANUFACTURER_BRACKETS = [
    [10000, 165], [15000, 220], [20000, 302], [30000, 440], [40000, 660],
    [50000, 825], [75000, 1320], [100000, 1650], [150000, 2200], [200000, 2750],
    [300000, 3850], [500000, 5500], [750000, 8000], [1000000, 10000],
    [2000000, 13750], [3000000, 16500], [4000000, 19800], [5000000, 23100],
    [6500000, 24375],
  ];

  // RA 7160 Sec. 143(b) Wholesalers, Distributors, Dealers
  const WHOLESALER_BRACKETS = [
    [1000, 18], [2000, 33], [3000, 50], [4000, 72], [5000, 100], [6000, 121],
    [7000, 143], [8000, 165], [10000, 187], [15000, 220], [20000, 275],
    [30000, 330], [40000, 440], [50000, 660], [75000, 990], [100000, 1320],
    [150000, 1870], [200000, 2420], [300000, 3300], [500000, 4400],
    [750000, 6600], [1000000, 8800], [2000000, 10000],
  ];

  // RA 7160 Sec. 143(e) Contractors & Independent Service Providers
  const CONTRACTOR_BRACKETS = [
    [5000, 27.5], [10000, 61.6], [15000, 104.5], [20000, 165], [30000, 275],
    [40000, 385], [50000, 550], [75000, 880], [100000, 1320], [150000, 1980],
    [200000, 2640], [250000, 3630], [300000, 4620], [400000, 6160],
    [500000, 8250], [750000, 9250], [1000000, 10250], [2000000, 11500],
  ];

  function lookupGraduated(gross, brackets, overThresholdRate) {
    for (const [maxGross, fixedTax] of brackets) {
      if (gross < maxGross) return fixedTax;
    }
    return gross * overThresholdRate;
  }

  function calculateLBT(category, gross, appType) {
    if (appType === 'new') {
      return {
        annual: 0,
        quarterly: 0,
        basis: 'RA 7160, Sec. 143 & Sec. 145 (Newly Started Business)',
        note: 'Newly started businesses generally pay Mayor’s Permit, Barangay Clearance, Sanitary, Zoning, and Fire Safety regulatory fees in Year 1. Local Business Tax based on gross sales applies upon annual renewal in the following year (except printing/publication/franchises under Sec. 136–137).',
      };
    }

    const g = Math.max(0, Number(gross) || 0);
    if (g === 0) {
      return {
        annual: 0,
        quarterly: 0,
        basis: 'Enter preceding calendar year gross sales / receipts',
        note: 'Provide your preceding-year gross sales or receipts to compute the statutory Local Business Tax ceiling.',
      };
    }

    if (category === 'retailer') {
      if (g <= 30000) {
        return {
          annual: g * 0.01,
          quarterly: (g * 0.01) / 4,
          basis: 'RA 7160, Sec. 152(a) — Barangay Tax Jurisdiction (≤ ₱30,000)',
          note: 'In municipalities, retailers with gross annual sales of ₱30,000 or less are taxed exclusively by the Barangay (not exceeding 1% of gross sales).',
        };
      }
      const tax = g <= 400000 ? g * 0.02 : 400000 * 0.02 + (g - 400000) * 0.01;
      return {
        annual: tax,
        quarterly: tax / 4,
        basis: 'RA 7160, Sec. 143(d) — Retailers (2% up to ₱400k; 1% in excess)',
        note: 'Applies to retail stores, sari-sari stores (> ₱30,000), pharmacies, and general merchandise retailers.',
      };
    }

    if (category === 'essential_retail') {
      const base = g <= 400000 ? g * 0.02 : 400000 * 0.02 + (g - 400000) * 0.01;
      const tax = base * 0.5;
      return {
        annual: tax,
        quarterly: tax / 4,
        basis: 'RA 7160, Sec. 143(c) — Essential Commodities Retail (50% of Sec. 143(d))',
        note: 'Applies to rice, corn, wheat, flour, cooking oil, salt, laundry soap, poultry/fish, agricultural inputs, and essential medicines.',
      };
    }

    if (category === 'manufacturer') {
      const tax = lookupGraduated(g, MANUFACTURER_BRACKETS, 0.00375);
      return {
        annual: tax,
        quarterly: tax / 4,
        basis: 'RA 7160, Sec. 143(a) — Manufacturers & Processors (Graduated; 0.375% at ₱6.5M+)',
        note: 'Applies to manufacturers, assemblers, repackers, processors, brewers, distillers, and compounders.',
      };
    }

    if (category === 'wholesaler') {
      const tax = lookupGraduated(g, WHOLESALER_BRACKETS, 0.005);
      return {
        annual: tax,
        quarterly: tax / 4,
        basis: 'RA 7160, Sec. 143(b) — Wholesalers & Distributors (Graduated; 0.50% at ₱2M+)',
        note: 'Applies to wholesalers, distributors, or dealers in any article of commerce.',
      };
    }

    if (category === 'essential_wholesale') {
      const tax = lookupGraduated(g, WHOLESALER_BRACKETS, 0.005) * 0.5;
      return {
        annual: tax,
        quarterly: tax / 4,
        basis: 'RA 7160, Sec. 143(c) — Essential Commodities Wholesale (50% of Sec. 143(b))',
        note: 'Half of the statutory wholesaler rate for rice, corn, agricultural inputs, poultry/fish, and basic commodities.',
      };
    }

    if (category === 'contractor') {
      const tax = lookupGraduated(g, CONTRACTOR_BRACKETS, 0.005);
      return {
        annual: tax,
        quarterly: tax / 4,
        basis: 'RA 7160, Sec. 143(e) — Contractors & Services (Graduated; 0.50% at ₱2M+)',
        note: 'Applies to construction contractors, repair shops, salons, clinics, logistics, and service establishments.',
      };
    }

    if (category === 'bank_financial') {
      const tax = g * 0.005;
      return {
        annual: tax,
        quarterly: tax / 4,
        basis: 'RA 7160, Sec. 143(f) — Banks & Financial Institutions (0.50% of gross receipts)',
        note: 'Based on gross receipts of the preceding calendar year from interest, commissions, discounts, and lending operations.',
      };
    }

    return { annual: 0, quarterly: 0, basis: '', note: '' };
  }

  function initEstimator() {
    const form = document.getElementById('bte-form');
    if (!form) return;

    const typeButtons = form.querySelectorAll('[data-bte-type]');
    const catSelect = document.getElementById('bte-category');
    const grossInput = document.getElementById('bte-gross');
    const grossField = document.getElementById('bte-gross-field');
    const presetButtons = form.querySelectorAll('[data-bte-preset]');

    const annualEl = document.getElementById('bte-annual');
    const quarterlyEl = document.getElementById('bte-quarterly');
    const rateEl = document.getElementById('bte-effective-rate');
    const basisEl = document.getElementById('bte-legal-basis');
    const noteEl = document.getElementById('bte-note');

    let appType = 'renewal';

    function update() {
      const gross = parseFloat(grossInput.value) || 0;
      if (grossField) grossField.style.opacity = appType === 'new' ? '0.55' : '1';
      if (grossInput) grossInput.disabled = appType === 'new';

      const res = calculateLBT(catSelect.value, gross, appType);
      if (annualEl) annualEl.textContent = appType === 'new' ? 'Regulatory Fees Only' : PHP_FMT.format(res.annual);
      if (quarterlyEl) quarterlyEl.textContent = appType === 'new' ? 'Assessed by BPLO/MTO' : PHP_FMT.format(res.quarterly);
      if (rateEl) {
        const eff = appType === 'new' || gross <= 0 ? '—' : `${((res.annual / gross) * 100).toFixed(2)}%`;
        rateEl.textContent = eff;
      }
      if (basisEl) basisEl.textContent = res.basis;
      if (noteEl) noteEl.textContent = res.note;
    }

    typeButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        appType = btn.dataset.bteType;
        typeButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
        update();
      });
    });

    presetButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (appType === 'new') {
          appType = 'renewal';
          typeButtons.forEach((b) => b.classList.toggle('is-active', b.dataset.bteType === 'renewal'));
        }
        grossInput.value = btn.dataset.btePreset;
        update();
      });
    });

    catSelect.addEventListener('change', update);
    grossInput.addEventListener('input', update);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      update();
    });

    update();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initEstimator);
  } else {
    initEstimator();
  }
})();
