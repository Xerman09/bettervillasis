/**
 * BetterVillasis.org — Tourist Spot Detail Page
 * Loads a single verified Villasis destination from data/tourism.json
 * based on ?id=<place-id> and displays full overview, highlights, access guide,
 * Google Maps link, and related destinations in the same category.
 */
(function () {
  'use strict';

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderNotFound(container) {
    container.innerHTML = (
      `<div class="tour-detail-notfound">` +
        `<i class="bi bi-geo-alt" aria-hidden="true"></i>` +
        `<h1>Destination Not Found</h1>` +
        `<p>We couldn't find the requested Villasis destination. Browse all verified spots in our Tourism Directory.</p>` +
        `<a href="./" class="quiz-btn-cta"><i class="bi bi-arrow-left" aria-hidden="true"></i> Back to Tourism Directory</a>` +
      `</div>`
    );
  }

  function initPlaceDetail() {
    const container = document.getElementById('tourism-place-detail');
    const crumbEl = document.getElementById('tour-detail-crumb');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const id = (params.get('id') || '').trim();

    fetch('../data/tourism.json')
      .then((res) => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then((data) => {
        const place = (data.places || []).find((p) => p.id === id);
        if (!place) {
          renderNotFound(container);
          return;
        }

        const catInfo = (data.categories || []).find((c) => c.id === place.category) || {
          icon: 'bi-geo-alt-fill',
          color: '#146c43',
          bg: '#eff6ff',
          title: place.categoryLabel
        };

        document.title = `${place.name} | Villasis Tourism — BetterVillasis.org`;
        if (crumbEl) crumbEl.textContent = place.name;

        const mediaHtml = place.image
          ? `<img src="${escapeHtml(place.image)}" alt="${escapeHtml(place.name)}" class="tour-detail-img" decoding="async" />`
          : `<div class="tour-detail-fallback" style="--tour-accent:${escapeHtml(catInfo.color)};--tour-bg:${escapeHtml(catInfo.bg)};">` +
              `<i class="bi ${escapeHtml(catInfo.icon)}" aria-hidden="true"></i>` +
              `<span>${escapeHtml(place.name)} &middot; ${escapeHtml(place.barangay)}</span>` +
            `</div>`;

        const highlightsHtml = (place.highlights || []).map((h) => (
          `<li><i class="bi bi-check-circle-fill" aria-hidden="true"></i> <span>${escapeHtml(h)}</span></li>`
        )).join('');

        const related = (data.places || [])
          .filter((p) => p.category === place.category && p.id !== place.id)
          .slice(0, 3);

        const relatedHtml = related.length
          ? `<section class="tour-detail-related" aria-labelledby="tour-related-heading">` +
              `<h2 id="tour-related-heading">More in ${escapeHtml(catInfo.title)}</h2>` +
              `<div class="tour-places-grid">` +
                related.map((r) => {
                  const rMedia = r.image
                    ? `<img src="${escapeHtml(r.image)}" alt="${escapeHtml(r.name)}" class="tour-place-img" loading="lazy" decoding="async" />`
                    : `<div class="tour-place-fallback" style="--tour-accent:${escapeHtml(catInfo.color)};--tour-bg:${escapeHtml(catInfo.bg)};">` +
                        `<i class="bi ${escapeHtml(catInfo.icon)}" aria-hidden="true"></i>` +
                        `<span>${escapeHtml(r.barangay)}</span>` +
                      `</div>`;
                  return (
                    `<article class="tour-place-card" style="--tour-accent:${escapeHtml(catInfo.color)};">` +
                      `<a href="place.html?id=${encodeURIComponent(r.id)}" class="tour-place-media-link" aria-label="View details for ${escapeHtml(r.name)}">` +
                        `<div class="tour-place-media">${rMedia}</div>` +
                      `</a>` +
                      `<div class="tour-place-body">` +
                        `<h3 class="tour-place-title"><a href="place.html?id=${encodeURIComponent(r.id)}" class="tour-place-title-link">${escapeHtml(r.name)}</a></h3>` +
                        `<p class="tour-place-desc">${escapeHtml(r.description)}</p>` +
                        `<div class="tour-place-badges">` +
                          `<span class="tour-badge-brgy"><i class="bi bi-geo-alt" aria-hidden="true"></i> ${escapeHtml(r.barangay)}</span>` +
                        `</div>` +
                      `</div>` +
                    `</article>`
                  );
                }).join('') +
              `</div>` +
            `</section>`
          : '';

        container.innerHTML = (
          `<div class="tour-detail-topbar">` +
            `<a href="./?category=${encodeURIComponent(place.category)}" class="tour-back-link">` +
              `<i class="bi bi-arrow-left" aria-hidden="true"></i> Back to ${escapeHtml(catInfo.title)}` +
            `</a>` +
          `</div>` +
          `<article class="tour-detail-article">` +
            `<header class="tour-detail-header">` +
              `<div class="tour-place-badges">` +
                `<span class="tour-badge-cat" style="--tour-accent:${escapeHtml(catInfo.color)};--tour-bg:${escapeHtml(catInfo.bg)};">` +
                  `<i class="bi ${escapeHtml(catInfo.icon)}" aria-hidden="true"></i> ${escapeHtml(place.categoryLabel)}` +
                `</span>` +
                `<span class="tour-badge-brgy"><i class="bi bi-geo-alt" aria-hidden="true"></i> ${escapeHtml(place.barangay)}</span>` +
              `</div>` +
              `<h1 class="tour-detail-title">${escapeHtml(place.name)}</h1>` +
              `<p class="tour-detail-lead">${escapeHtml(place.description)}</p>` +
            `</header>` +
            `<div class="tour-detail-grid">` +
              `<div class="tour-detail-primary">` +
                `<div class="tour-detail-media">${mediaHtml}</div>` +
                `<section class="tour-detail-card">` +
                  `<h2><i class="bi bi-info-circle" aria-hidden="true"></i> About This Destination</h2>` +
                  `<p>${escapeHtml(place.details || place.description)}</p>` +
                `</section>` +
                (highlightsHtml
                  ? `<section class="tour-detail-card">` +
                      `<h2><i class="bi bi-stars" aria-hidden="true"></i> Highlights &amp; What to Expect</h2>` +
                      `<ul class="tour-highlights-list">${highlightsHtml}</ul>` +
                    `</section>`
                  : '') +
              `</div>` +
              `<aside class="tour-detail-sidebar">` +
                `<div class="tour-detail-card tour-visitor-card">` +
                  `<h2><i class="bi bi-signpost-split" aria-hidden="true"></i> Visitor Guide</h2>` +
                  `<dl class="tour-visitor-dl">` +
                    `<dt>Location</dt>` +
                    `<dd>${escapeHtml(place.barangay)}, Villasis, Pangasinan</dd>` +
                    `<dt>Category</dt>` +
                    `<dd>${escapeHtml(place.categoryLabel)}</dd>` +
                    `<dt>Getting There</dt>` +
                    `<dd>${escapeHtml(place.gettingThere || 'Accessible via MacArthur Highway and local Villasis roads.')}</dd>` +
                    `<dt>Reference Source</dt>` +
                    `<dd>${escapeHtml(place.source || 'BetterVillasis Verified Municipal Directory')}</dd>` +
                  `</dl>` +
                  `<a href="${escapeHtml(place.mapsUrl)}" target="_blank" rel="noopener noreferrer" class="quiz-btn-cta tour-detail-maps-btn">` +
                    `<i class="bi bi-geo-alt-fill" aria-hidden="true"></i> Open in Google Maps` +
                  `</a>` +
                `</div>` +
              `</aside>` +
            `</div>` +
          `</article>` +
          relatedHtml
        );
      })
      .catch(() => {
        renderNotFound(container);
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPlaceDetail);
  } else {
    initPlaceDetail();
  }
})();
