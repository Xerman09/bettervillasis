/**
 * BetterVillasis First-Visit Human Verification Gate ("I am not a robot")
 * Lightweight, accessible, zero-dependency anti-bot check that:
 *   - Runs once per browser session (persisted in sessionStorage)
 *   - Skips search-engine crawlers (Googlebot, Bingbot, etc.) so SEO indexing is unaffected
 *   - Combines a hidden honeypot, minimum interaction timing, and a quick 1-click
 *     "I am not a robot" + simple math check
 */
(function () {
  'use strict';

  const SESSION_KEY = 'bettervillasis_human_verified';
  const CRAWLER_RE = /bot|crawler|spider|crawling|lighthouse|pagespeed|slurp|mediapartners/i;

  function isCrawler() {
    try {
      return CRAWLER_RE.test(navigator.userAgent || '');
    } catch {
      return false;
    }
  }

  function isVerified() {
    try {
      return sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      return false;
    }
  }

  function markVerified() {
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }
  }

  function initGate() {
    if (isCrawler() || isVerified()) return;
    if (document.getElementById('hc-gate-overlay')) return;

    const a = Math.floor(Math.random() * 5) + 2; // 2..6
    const b = Math.floor(Math.random() * 5) + 1; // 1..5
    const expected = a + b;
    const mountedAt = Date.now();

    const overlay = document.createElement('div');
    overlay.id = 'hc-gate-overlay';
    overlay.className = 'hc-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'hc-title');

    overlay.innerHTML =
      '<div class="hc-card">' +
      '<div class="hc-head">' +
      '<span class="hc-shield"><i class="bi bi-shield-lock-fill" aria-hidden="true"></i></span>' +
      '<div>' +
      '<span class="hc-kicker">BetterVillasis.org Security</span>' +
      '<h2 id="hc-title">Verify you are human</h2>' +
      '</div>' +
      '</div>' +
      '<p class="hc-desc">Before entering the BetterVillasis civic portal, please complete this quick check to help protect municipal resources from automated bots.</p>' +
      '<form id="hc-form" class="hc-form" novalidate>' +
      '<input type="text" id="hc-hp" name="website" tabindex="-1" autocomplete="off" class="hc-hp" aria-hidden="true" />' +
      '<label class="hc-robot-box">' +
      '<input type="checkbox" id="hc-checkbox" class="hc-checkbox" />' +
      '<span class="hc-robot-text">I am not a robot</span>' +
      '<span class="hc-robot-badge"><i class="bi bi-shield-check" aria-hidden="true"></i> Protected</span>' +
      '</label>' +
      '<div class="hc-math-row">' +
      `<label for="hc-math-input" class="hc-math-lbl">Quick check: What is <strong>${a} + ${b}</strong>?</label>` +
      '<input type="number" id="hc-math-input" class="hc-math-input" inputmode="numeric" placeholder="?" autocomplete="off" required />' +
      '</div>' +
      '<div id="hc-error" class="hc-error" role="alert" hidden></div>' +
      '<button type="submit" id="hc-submit" class="hc-submit">' +
      '<i class="bi bi-check-circle-fill" aria-hidden="true"></i> Continue to BetterVillasis' +
      '</button>' +
      '</form>' +
      '<p class="hc-foot"><i class="bi bi-lock-fill" aria-hidden="true"></i> Official Civic Portal · Villasis, Pangasinan</p>' +
      '</div>';

    document.body.appendChild(overlay);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const form = document.getElementById('hc-form');
    const hpEl = document.getElementById('hc-hp');
    const cbEl = document.getElementById('hc-checkbox');
    const mathEl = document.getElementById('hc-math-input');
    const errEl = document.getElementById('hc-error');

    function showErr(msg) {
      errEl.textContent = msg;
      errEl.hidden = false;
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      errEl.hidden = true;

      if (hpEl && hpEl.value) {
        showErr('Automated submission blocked.');
        return;
      }
      if (Date.now() - mountedAt < 350) {
        showErr('Please wait a moment and try again.');
        return;
      }
      if (!cbEl.checked) {
        showErr('Please check "I am not a robot" first.');
        cbEl.focus();
        return;
      }
      if (Number(mathEl.value.trim()) !== expected) {
        showErr(`Please enter the correct answer for ${a} + ${b}.`);
        mathEl.focus();
        return;
      }

      markVerified();
      document.body.style.overflow = prevOverflow;
      overlay.remove();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGate);
  } else {
    initGate();
  }
})();
