#!/usr/bin/env node
/**
 * Synchronizes the canonical production origin, LGU Villasis keyword-targeted
 * titles/descriptions, Open Graph/Twitter URLs, Schema.org JSON-LD, robots.txt,
 * and sitemap.xml across all HTML pages.
 *
 * Usage:
 *   node scripts/sync-seo-domain.js [https://bettervillasis.org]
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const TARGET_ORIGIN = (process.argv[2] || 'https://bettervillasis.org').replace(/\/+$/, '');
const OG_IMAGE = `${TARGET_ORIGIN}/assets/images/banners/opengraph.png`;

const NON_INDEXABLE = new Set([
  '403.html',
  '404.html',
  '500.html',
  'offline.html',
  'admin/news-editor.html',
]);

const HIGH_INTENT_META = {
  'index.html': {
    title: 'LGU Villasis, Pangasinan — Services & Portal | BetterVillasis',
    description:
      'LGU Villasis, Pangasinan civic portal—access 50+ municipal services, 21 barangays, ordinances, FY 2026 budget transparency, and 24/7 emergency hotlines.',
  },
  'services/index.html': {
    title: 'LGU Villasis Services Directory | BetterVillasis',
    description:
      'Search 50+ LGU Villasis municipal services in Pangasinan—birth, marriage, and death certificates, business permits, real property tax, and MSWDO programs.',
  },
  'government/index.html': {
    title: 'LGU Villasis Officials & 21 Barangays | BetterVillasis',
    description:
      'LGU Villasis, Pangasinan government directory: Mayor Libradita G. Abrenica, Vice Mayor Cheryll Z. Tan, Sangguniang Bayan, department heads, and 21 barangays.',
  },
  'government/officials.html': {
    title: 'Elected Officials — LGU Villasis | BetterVillasis',
    description:
      'Meet the elected officials of LGU Villasis, Pangasinan, led by Mayor Libradita G. Abrenica, Vice Mayor Cheryll Z. Tan, and the Sangguniang Bayan council.',
  },
  'budget/index.html': {
    title: 'LGU Villasis Budget & Transparency | BetterVillasis',
    description:
      'Explore LGU Villasis FY 2026 municipal budget appropriations, statutory funds, COA audit disclosures, and DPWH infrastructure records in Pangasinan.',
  },
  'legislative/index.html': {
    title: 'LGU Villasis Ordinances & Resolutions | BetterVillasis',
    description:
      'Browse municipal ordinances, Sangguniang Bayan resolutions, and legislative records enacted by LGU Villasis, Pangasinan (2023–2026).',
  },
  'legislative/ordinance-framework.html': {
    title: 'Municipal Ordinances — LGU Villasis | BetterVillasis',
    description:
      'Search verified Municipal Ordinances enacted by the Sangguniang Bayan of LGU Villasis, Pangasinan from 2023 to 2026.',
  },
  'legislative/resolution-framework.html': {
    title: 'SB Resolutions — LGU Villasis | BetterVillasis',
    description:
      'Review Sangguniang Bayan resolutions of LGU Villasis, Pangasinan, including annual investment plan approvals and municipal council measures.',
  },
  'statistics/index.html': {
    title: 'Villasis, Pangasinan Statistics & Data | BetterVillasis',
    description:
      'Verified LGU Villasis, Pangasinan statistics: 65,086 residents (PSA 2024), 21 barangays, 75.83 km² land area, 1st Class income, and DTI CMCI data.',
  },
  'news/index.html': {
    title: 'LGU Villasis News & Announcements | BetterVillasis',
    description:
      'Latest municipal advisories, public announcements, community updates, and official social feeds for LGU Villasis, Pangasinan.',
  },
  'contact/index.html': {
    title: 'LGU Villasis Contact & Hotlines | BetterVillasis',
    description:
      'Contact LGU Villasis Municipal Hall at (075) 632-2152. Access 24/7 emergency hotlines for Police, BFP Fire, MDRRMO, RHU, office hours, and feedback.',
  },
  'faq/index.html': {
    title: 'LGU Villasis Services FAQ | BetterVillasis',
    description:
      'Frequently asked questions on LGU Villasis municipal hall hours, civil registry certificates, business permits, property tax, and senior citizen IDs.',
  },
};

function decodeEntities(str) {
  return (str || '')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function escapeAttr(str) {
  return decodeEntities(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function walk(dir, list = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', '.git', 'dist', 'react-app', 'portfolio_assets'].includes(e.name)) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, list);
    else if (e.name.endsWith('.html')) list.push(full);
  }
  return list;
}

function getCanonicalUrl(rel) {
  if (rel === 'index.html') return `${TARGET_ORIGIN}/`;
  if (rel.endsWith('/index.html')) {
    return `${TARGET_ORIGIN}/${rel.slice(0, -'index.html'.length)}`;
  }
  return `${TARGET_ORIGIN}/${rel.replace(/\.html$/, '')}`;
}

function getGitLastMod(rel) {
  try {
    const out = execSync(`git log -1 --format=%cs -- "${rel}"`, {
      cwd: ROOT,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(out)) return out;
  } catch (_) {}
  return new Date().toISOString().slice(0, 10);
}

function getSitemapMeta(rel) {
  if (rel === 'index.html') return { priority: '1.0', changefreq: 'daily' };
  if (rel === 'services/index.html') return { priority: '0.9', changefreq: 'weekly' };
  if (
    ['government/index.html', 'statistics/index.html', 'budget/index.html', 'news/index.html'].includes(rel)
  ) {
    return { priority: '0.8', changefreq: rel === 'news/index.html' ? 'weekly' : 'monthly' };
  }
  if (
    [
      'services/certificates.html',
      'services/business.html',
      'services/tax-payments.html',
      'services/social-services.html',
      'services/health.html',
    ].includes(rel)
  ) {
    return { priority: '0.8', changefreq: 'monthly' };
  }
  if (
    rel.startsWith('services/') ||
    rel.startsWith('government/') ||
    rel.startsWith('legislative/') ||
    rel === 'contact/index.html' ||
    rel === 'faq/index.html'
  ) {
    return { priority: '0.7', changefreq: rel === 'faq/index.html' ? 'weekly' : 'monthly' };
  }
  if (rel.startsWith('service-details/')) return { priority: '0.6', changefreq: 'monthly' };
  if (['accessibility/index.html', 'sitemap/index.html'].includes(rel)) {
    return { priority: '0.5', changefreq: 'monthly' };
  }
  return { priority: '0.4', changefreq: 'yearly' };
}

const sitemapEntries = [];
let updatedFiles = 0;

for (const fullPath of walk(ROOT).sort()) {
  const rel = path.relative(ROOT, fullPath).replace(/\\/g, '/');
  let html = fs.readFileSync(fullPath, 'utf8');

  // Ensure accessible aria-label on logo-container link so link crawlers/auditors see zero unnamed links
  html = html.replace(
    /(<div class="logo-container">\s*<a\s+href="[^"]+")(\s*>)/g,
    '$1 aria-label="BetterVillasis — LGU Villasis Civic Portal Home"$2'
  );

  // Rewrite <head> origin references (bettervillasis.org or previous vercel origin -> TARGET_ORIGIN)
  html = html.replace(/<head>([\s\S]*?)<\/head>/i, (headBlock) => {
    let h = headBlock.replace(
      /https:\/\/(?:bettervillasis\.org|bettervillasis\.vercel\.app)/g,
      TARGET_ORIGIN
    );

    const ov = HIGH_INTENT_META[rel];
    if (ov) {
      const ogAlt = `${ov.title.replace(/\s*\|\s*BetterVillasis(?:\.org)?$/i, '')} — BetterVillasis`;
      h = h
        .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeAttr(ov.title)}</title>`)
        .replace(
          /<meta name="description" content="[\s\S]*?" \/>/i,
          `<meta name="description" content="${escapeAttr(ov.description)}" />`
        )
        .replace(
          /<meta property="og:title" content="[\s\S]*?" \/>/i,
          `<meta property="og:title" content="${escapeAttr(ov.title)}" />`
        )
        .replace(
          /<meta property="og:description" content="[\s\S]*?" \/>/i,
          `<meta property="og:description" content="${escapeAttr(ov.description)}" />`
        )
        .replace(
          /<meta property="og:image:alt" content="[\s\S]*?" \/>/i,
          `<meta property="og:image:alt" content="${escapeAttr(ogAlt)}" />`
        )
        .replace(
          /<meta name="twitter:title" content="[\s\S]*?" \/>/i,
          `<meta name="twitter:title" content="${escapeAttr(ov.title)}" />`
        )
        .replace(
          /<meta name="twitter:description" content="[\s\S]*?" \/>/i,
          `<meta name="twitter:description" content="${escapeAttr(ov.description)}" />`
        )
        .replace(
          /<meta name="twitter:image:alt" content="[\s\S]*?" \/>/i,
          `<meta name="twitter:image:alt" content="${escapeAttr(ogAlt)}" />`
        );
    }

    if (!NON_INDEXABLE.has(rel)) {
      h = h.replace(
        /<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/i,
        (full, jsonText) => {
          try {
            const obj = JSON.parse(jsonText);
            for (const node of obj['@graph'] || []) {
              if (node['@type'] === 'GovernmentOrganization' && node['@id']?.endsWith('#organization')) {
                node.alternateName = [
                  'LGU Villasis',
                  'Villasis LGU',
                  'Municipality of Villasis',
                  'Bayan ng Villasis',
                  'Villasis Municipal Hall',
                ];
                node.image = OG_IMAGE;
              }
              if (ov && ['WebPage', 'CollectionPage', 'ContactPage', 'FAQPage'].includes(node['@type'])) {
                node.name = ov.title;
                node.description = ov.description;
              }
            }
            const pretty = JSON.stringify(obj, null, 2)
              .split('\n')
              .map((l) => '      ' + l)
              .join('\n');
            return `<script type="application/ld+json">\n${pretty}\n    </script>`;
          } catch {
            return full;
          }
        }
      );
    }

    return h;
  });

  fs.writeFileSync(fullPath, html, 'utf8');
  updatedFiles++;

  if (!NON_INDEXABLE.has(rel)) {
    const sm = getSitemapMeta(rel);
    sitemapEntries.push({
      loc: getCanonicalUrl(rel),
      lastmod: getGitLastMod(rel),
      changefreq: sm.changefreq,
      priority: sm.priority,
    });
  }
}

sitemapEntries.sort((a, b) => {
  if (a.loc === `${TARGET_ORIGIN}/`) return -1;
  if (b.loc === `${TARGET_ORIGIN}/`) return 1;
  const pa = parseFloat(a.priority);
  const pb = parseFloat(b.priority);
  if (pb !== pa) return pb - pa;
  return a.loc.localeCompare(b.loc);
});

const xmlLines = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
];
for (const entry of sitemapEntries) {
  xmlLines.push(
    '  <url>',
    `    <loc>${entry.loc}</loc>`,
    `    <lastmod>${entry.lastmod}</lastmod>`,
    `    <changefreq>${entry.changefreq}</changefreq>`,
    `    <priority>${entry.priority}</priority>`,
    '  </url>'
  );
}
xmlLines.push('</urlset>', '');
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), xmlLines.join('\n'), 'utf8');

const robotsTxt = [
  '# BetterVillasis — Robots.txt',
  '# Citizen-first civic portal for LGU Villasis, Pangasinan',
  '',
  'User-agent: *',
  'Allow: /',
  'Disallow: /admin/',
  'Disallow: /offline.html',
  'Disallow: /403.html',
  'Disallow: /404.html',
  'Disallow: /500.html',
  '',
  `Sitemap: ${TARGET_ORIGIN}/sitemap.xml`,
  '',
].join('\n');
fs.writeFileSync(path.join(ROOT, 'robots.txt'), robotsTxt, 'utf8');

console.log(`Synced ${updatedFiles} HTML files, sitemap.xml (${sitemapEntries.length} URLs), and robots.txt to ${TARGET_ORIGIN}`);
