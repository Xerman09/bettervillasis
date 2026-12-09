/**
 * BetterVillasis Live Weather & Typhoon Radar (Windy.com)
 * Supports:
 *   1. Dedicated Windy Radar panel on services/emergency-guide.html (#windy-radar-iframe)
 *   2. Street Map / Live Typhoon Radar switcher inside index.html (.map-card)
 * Centered on Villasis, Pangasinan (15.8942°N, 120.6334°E).
 */
(function () {
  'use strict';

  const LAT = 15.8942;
  const LON = 120.6334;

  function buildWindyUrl(overlay, zoom) {
    const ov = encodeURIComponent(overlay || 'wind');
    const z = Number(zoom) || 8;
    return (
      `https://embed.windy.com/embed.html?type=map&location=coordinates` +
      `&metricRain=mm&metricTemp=%C2%B0C&metricWind=km%2Fh` +
      `&zoom=${z}&overlay=${ov}&product=ecmwf&level=surface` +
      `&lat=${LAT}&lon=${LON}&detailLat=${LAT}&detailLon=${LON}&marker=true`
    );
  }

  function initDedicatedRadar() {
    const iframe = document.getElementById('windy-radar-iframe');
    if (!iframe) return;
    const btns = document.querySelectorAll('[data-windy-overlay]');
    const extLink = document.getElementById('windy-open-full');

    function setOverlay(ov) {
      iframe.src = buildWindyUrl(ov, 8);
      if (extLink) {
        extLink.href = `https://www.windy.com/${LAT}/${LON}?${encodeURIComponent(ov)},${LAT},${LON},8`;
      }
      btns.forEach((b) => {
        const on = b.getAttribute('data-windy-overlay') === ov;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
    }

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        setOverlay(btn.getAttribute('data-windy-overlay') || 'wind');
      });
    });

    setOverlay('wind');
  }

  function initHomeSwitcher() {
    const switcher = document.getElementById('wx-map-switcher');
    const streetBox = document.getElementById('map-container');
    const windyBox = document.getElementById('windy-home-box');
    const windyFrame = document.getElementById('windy-home-iframe');
    const attrText = document.getElementById('wx-map-attr-text');
    if (!switcher || !streetBox || !windyBox || !windyFrame) return;

    const modeBtns = switcher.querySelectorAll('[data-wx-mode]');
    const overlayBtns = windyBox.querySelectorAll('[data-windy-home-ov]');
    let currentOverlay = 'wind';

    function setMode(mode) {
      const isWindy = mode === 'windy';
      streetBox.hidden = isWindy;
      windyBox.hidden = !isWindy;
      if (isWindy && !windyFrame.getAttribute('src')) {
        windyFrame.src = buildWindyUrl(currentOverlay, 8);
      }
      if (attrText) {
        attrText.textContent = isWindy
          ? 'Live Wind & Typhoon Radar (Windy / ECMWF) · Villasis 15.8942°N, 120.6334°E'
          : 'Villasis Municipal Hall, Pangasinan 2441';
      }
      modeBtns.forEach((b) => {
        const on = b.getAttribute('data-wx-mode') === mode;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
    }

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => setMode(btn.getAttribute('data-wx-mode') || 'street'));
    });

    overlayBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentOverlay = btn.getAttribute('data-windy-home-ov') || 'wind';
        windyFrame.src = buildWindyUrl(currentOverlay, 8);
        overlayBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      });
    });
  }

  function init() {
    initDedicatedRadar();
    initHomeSwitcher();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
