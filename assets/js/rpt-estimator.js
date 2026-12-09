/**
 * BetterVillasis Real Property Tax (Amilyar) & Cedula Estimator
 * Statutory formulas per Republic Act No. 7160 (Local Government Code of 1991):
 *   - Real Property Tax: Sec. 218 (Assessment Levels), Sec. 233(a) (1% Basic RPT max),
 *     Sec. 235 (1% SEF), Sec. 250–251 (Quarterly installments & prompt-payment cap).
 *   - Community Tax Certificate (Cedula): Sec. 157 (Individual), Sec. 158 (Corporation),
 *     Sec. 161 (February deadline).
 * Reference estimate only; official assessments are issued by the Villasis Municipal
 * Assessor's Office and Municipal Treasurer's Office (MTO).
 */
(function () {
  'use strict';

  const PHP_FMT = new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const RPT_CLASSES = {
    residential: {
      label: 'Residential Land',
      level: 0.2,
      basis: 'RA 7160, Sec. 218(a), 233(a) & 235',
      note: 'Statutory maximum 20% assessment level for residential land, multiplied by 1% Basic RPT + 1% Special Education Fund (2% combined).',
    },
    agricultural: {
      label: 'Agricultural Land',
      level: 0.4,
      basis: 'RA 7160, Sec. 218(a), 233(a) & 235',
      note: 'Statutory maximum 40% assessment level for agricultural land, multiplied by 1% Basic RPT + 1% SEF (2% combined).',
    },
    commercial: {
      label: 'Commercial / Industrial / Mineral Land',
      level: 0.5,
      basis: 'RA 7160, Sec. 218(a), 233(a) & 235',
      note: 'Statutory maximum 50% assessment level for commercial, industrial, or mineral land, multiplied by 1% Basic RPT + 1% SEF (2% combined).',
    },
    timberland: {
      label: 'Timberland',
      level: 0.2,
      basis: 'RA 7160, Sec. 218(a), 233(a) & 235',
      note: 'Statutory maximum 20% assessment level for timberland, multiplied by 1% Basic RPT + 1% SEF (2% combined).',
    },
  };

  function computeRpt(classKey, fmv, applyPromptDiscount) {
    const cls = RPT_CLASSES[classKey] || RPT_CLASSES.residential;
    const marketValue = Math.max(0, Number(fmv) || 0);
    const assessedValue = marketValue * cls.level;
    const basicRpt = assessedValue * 0.01;
    const sef = assessedValue * 0.01;
    const annualGross = basicRpt + sef;
    const discount = applyPromptDiscount ? annualGross * 0.1 : 0;
    const annualPayable = annualGross - discount;
    const quarterly = annualGross / 4;
    return {
      cls,
      marketValue,
      assessedValue,
      basicRpt,
      sef,
      annualGross,
      discount,
      annualPayable,
      quarterly,
    };
  }

  function computeCedula(taxpayerType, grossIncome) {
    const income = Math.max(0, Number(grossIncome) || 0);
    if (taxpayerType === 'corporation') {
      const basic = 500;
      const additional = Math.min(Math.floor(income / 5000) * 2, 10000);
      return {
        basic,
        additional,
        total: basic + additional,
        basis: 'RA 7160, Sec. 158 (Juridical Entities)',
        note: '₱500.00 basic community tax plus ₱2.00 for every ₱5,000 of assessed real property value and/or gross receipts in the Philippines, capped at ₱10,000 additional tax.',
      };
    }
    const basic = 5;
    const additional = Math.min(Math.floor(income / 1000) * 1, 5000);
    return {
      basic,
      additional,
      total: basic + additional,
      basis: 'RA 7160, Sec. 157 (Individuals)',
      note: '₱5.00 basic community tax plus ₱1.00 for every ₱1,000 of annual gross earnings or property income in the Philippines, capped at ₱5,000 additional tax.',
    };
  }

  function init() {
    const form = document.getElementById('rpt-form');
    if (!form) return;

    const tabBtns = form.querySelectorAll('[data-rpt-tab]');
    const rptPane = document.getElementById('rpt-pane');
    const cedulaPane = document.getElementById('cedula-pane');

    // RPT controls
    const classSel = document.getElementById('rpt-class');
    const fmvInput = document.getElementById('rpt-fmv');
    const promptCheck = document.getElementById('rpt-prompt-discount');
    const rptPresetBtns = form.querySelectorAll('[data-rpt-preset]');

    // Cedula controls
    const cedulaTypeBtns = form.querySelectorAll('[data-cedula-type]');
    const incomeInput = document.getElementById('cedula-income');
    const cedulaPresetBtns = form.querySelectorAll('[data-cedula-preset]');

    // Result panel elements
    const kickerEl = document.getElementById('rpt-res-kicker');
    const mainAmountEl = document.getElementById('rpt-res-main');
    const tile1Lbl = document.getElementById('rpt-tile1-lbl');
    const tile1Val = document.getElementById('rpt-tile1-val');
    const tile2Lbl = document.getElementById('rpt-tile2-lbl');
    const tile2Val = document.getElementById('rpt-tile2-val');
    const tile3Lbl = document.getElementById('rpt-tile3-lbl');
    const tile3Val = document.getElementById('rpt-tile3-val');
    const tile4Lbl = document.getElementById('rpt-tile4-lbl');
    const tile4Val = document.getElementById('rpt-tile4-val');
    const legalBasisEl = document.getElementById('rpt-legal-basis');
    const legalNoteEl = document.getElementById('rpt-legal-note');
    const deadlineTitleEl = document.getElementById('rpt-deadline-title');
    const deadlineNoteEl = document.getElementById('rpt-deadline-note');

    let activeTab = 'rpt';
    let cedulaType = 'individual';

    function render() {
      if (activeTab === 'rpt') {
        const res = computeRpt(classSel.value, fmvInput.value, promptCheck.checked);
        kickerEl.textContent = promptCheck.checked
          ? 'Estimated Annual RPT (with 10% Prompt Discount Cap)'
          : 'Estimated Annual Real Property Tax (Amilyar)';
        mainAmountEl.textContent = PHP_FMT.format(res.annualPayable);

        tile1Lbl.textContent = `Assessed Value (${Math.round(res.cls.level * 100)}%)`;
        tile1Val.textContent = PHP_FMT.format(res.assessedValue);

        tile2Lbl.textContent = 'Basic RPT (1%) + SEF (1%)';
        tile2Val.textContent = `${PHP_FMT.format(res.basicRpt)} + ${PHP_FMT.format(res.sef)}`;

        tile3Lbl.textContent = 'Quarterly Installment (÷ 4)';
        tile3Val.textContent = PHP_FMT.format(res.quarterly);

        tile4Lbl.textContent = promptCheck.checked ? 'Illustrative 10% Discount' : 'Combined Rate on AV';
        tile4Val.textContent = promptCheck.checked ? `−${PHP_FMT.format(res.discount)}` : '2.00% (max)';

        legalBasisEl.textContent = res.cls.basis;
        legalNoteEl.textContent = res.cls.note;

        deadlineTitleEl.textContent = 'RPT Payment Deadlines (RA 7160, Sec. 250–251)';
        deadlineNoteEl.textContent =
          'Payable annually or in 4 equal quarterly installments on or before March 31, June 30, September 30, and December 31 at the Municipal Treasurer’s Office. Prompt/advance payment discounts are subject to the Provincial Revenue Code of Pangasinan.';
      } else {
        const res = computeCedula(cedulaType, incomeInput.value);
        kickerEl.textContent =
          cedulaType === 'corporation'
            ? 'Estimated Corporate Community Tax (Cedula)'
            : 'Estimated Individual Community Tax (Cedula)';
        mainAmountEl.textContent = PHP_FMT.format(res.total);

        tile1Lbl.textContent = 'Basic Community Tax';
        tile1Val.textContent = PHP_FMT.format(res.basic);

        tile2Lbl.textContent = 'Additional Tax (Income-Based)';
        tile2Val.textContent = PHP_FMT.format(res.additional);

        tile3Lbl.textContent = 'Statutory Additional Cap';
        tile3Val.textContent = cedulaType === 'corporation' ? '₱10,000.00' : '₱5,000.00';

        tile4Lbl.textContent = 'Taxpayer Classification';
        tile4Val.textContent = cedulaType === 'corporation' ? 'Corporation' : 'Individual';

        legalBasisEl.textContent = res.basis;
        legalNoteEl.textContent = res.note;

        deadlineTitleEl.textContent = 'Cedula Filing Deadline (RA 7160, Sec. 161)';
        deadlineNoteEl.textContent =
          'Community Tax Certificates are issued at the Villasis Municipal Treasurer’s Office or your Barangay Hall and are payable on or before the last day of February each year without interest penalty.';
      }
    }

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.getAttribute('data-rpt-tab') || 'rpt';
        tabBtns.forEach((b) => {
          const on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-selected', String(on));
        });
        rptPane.hidden = activeTab !== 'rpt';
        cedulaPane.hidden = activeTab !== 'cedula';
        render();
      });
    });

    cedulaTypeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        cedulaType = btn.getAttribute('data-cedula-type') || 'individual';
        cedulaTypeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        render();
      });
    });

    rptPresetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        fmvInput.value = btn.getAttribute('data-rpt-preset') || '1000000';
        render();
      });
    });

    cedulaPresetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        incomeInput.value = btn.getAttribute('data-cedula-preset') || '240000';
        render();
      });
    });

    classSel.addEventListener('change', render);
    fmvInput.addEventListener('input', render);
    promptCheck.addEventListener('change', render);
    incomeInput.addEventListener('input', render);

    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
