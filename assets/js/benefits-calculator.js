/**
 * BetterVillasis Senior Citizen (RA 9994) & PWD (RA 10754)
 * Statutory 20% Discount + 12% VAT-Exemption Calculator
 * Follows BIR RR 7-2010 / RA 9994 / RA 10754 computation:
 *   - Eligible share = Gross Bill / Number of Diners
 *   - If VAT-inclusive: VAT-exempt base = Eligible share / 1.12; VAT removed = share - base
 *   - 20% Discount = base * 0.20
 *   - Net payable = (Gross Bill - Eligible share) + (base - discount)
 */
(function () {
  'use strict';

  const PHP_FMT = new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  function init() {
    const form = document.getElementById('ben-form');
    if (!form) return;

    const billInput = document.getElementById('ben-bill');
    const dinersInput = document.getElementById('ben-diners');
    const vatBtns = form.querySelectorAll('[data-ben-vat]');
    const presetBtns = form.querySelectorAll('[data-ben-preset]');

    const payableEl = document.getElementById('ben-payable');
    const savingsEl = document.getElementById('ben-savings');
    const vatRemovedEl = document.getElementById('ben-vat-removed');
    const disc20El = document.getElementById('ben-disc20');
    const shareEl = document.getElementById('ben-share');
    const noteEl = document.getElementById('ben-note');

    let vatMode = 'inclusive';

    function render() {
      const gross = Math.max(0, Number(billInput.value) || 0);
      const diners = Math.max(1, Math.min(20, Math.floor(Number(dinersInput.value) || 1)));
      const eligibleShare = gross / diners;
      const nonEligiblePart = gross - eligibleShare;

      let vatRemoved = 0;
      let discountBase = eligibleShare;
      if (vatMode === 'inclusive') {
        discountBase = eligibleShare / 1.12;
        vatRemoved = eligibleShare - discountBase;
      }

      const discount20 = discountBase * 0.2;
      const totalSavings = vatRemoved + discount20;
      const netPayable = nonEligiblePart + (discountBase - discount20);

      payableEl.textContent = PHP_FMT.format(netPayable);
      savingsEl.textContent = PHP_FMT.format(totalSavings);
      vatRemovedEl.textContent = PHP_FMT.format(vatRemoved);
      disc20El.textContent = PHP_FMT.format(discount20);
      shareEl.textContent =
        diners > 1
          ? `${PHP_FMT.format(eligibleShare)} (1 of ${diners})`
          : PHP_FMT.format(eligibleShare);

      if (vatMode === 'inclusive') {
        noteEl.textContent =
          diners > 1
            ? `Per BIR RR 7-2010 group dining rule: 12% VAT is removed and 20% discount is applied to the eligible Senior/PWD share (${PHP_FMT.format(eligibleShare)}), while the remaining ${diners - 1} diner share(s) stay at regular price.`
            : 'Per RA 9994 & RA 10754: 12% VAT is deducted first (Bill ÷ 1.12), then the 20% statutory discount is applied to the VAT-exempt selling price.';
      } else {
        noteEl.textContent =
          'For already VAT-exempt items or non-VAT establishments: the 20% statutory discount is applied directly to the eligible Senior/PWD share.';
      }
    }

    vatBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        vatMode = btn.getAttribute('data-ben-vat') || 'inclusive';
        vatBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        render();
      });
    });

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        billInput.value = btn.getAttribute('data-ben-preset') || '1120';
        render();
      });
    });

    billInput.addEventListener('input', render);
    dinersInput.addEventListener('input', render);

    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
