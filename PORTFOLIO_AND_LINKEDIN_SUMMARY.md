# BetterRosales.org — Portfolio & LinkedIn Showcase Kit

> **Citizen-First Civic Portal for the Municipality of Rosales, Pangasinan** (part of the [BetterGov.ph](https://docs.bettergov.ph/docs/about) open civic-tech initiative).

---

## 1. Screenshot Gallery

### Core Portal & Interactive Experiences

| Screen | Preview | Feature Highlights |
| :--- | :--- | :--- |
| **Home Portal (Desktop)** | ![Home Portal Desktop](./portfolio_assets/01-home-desktop.png) | Live PHT clock, Open-Meteo Rosales weather, PHP/USD FX rate, Rosales Presidencia hero backdrop, Service Search, and quick access links (`1440×900` PC viewport). |
| **Highlight-to-Report Popover** | ![Highlight-to-Report Popover](./portfolio_assets/19-highlight-to-report-popover.png) | Site-wide text selection floating pill (`Report Incorrect Info` / `Add Info`) that infers the active portal section and autofills `#feedback-form` across pages via `sessionStorage` + URL query fallback. |

### Municipal Services & Detail Pages

| Screen | Preview | Feature Highlights |
| :--- | :--- | :--- |
| **Services Directory** | ![Services Directory](./portfolio_assets/02-services-directory.png) | Searchable municipal services catalog grouped by citizen category and life events. |
| **Certificates & Civil Registry** | ![Certificates Category](./portfolio_assets/03-services-certificates.png) | Category view for Birth, Marriage, Death, and Civil Registry services. |
| **Service Detail (Business Permits)** | ![Business Permits Detail](./portfolio_assets/04-service-detail-business-permit.png) | Step-by-step requirements, processing offices, fees, and LGU Rosales Portal links. |

### Governance, Statistics, Legislative & Budget

| Screen | Preview | Feature Highlights |
| :--- | :--- | :--- |
| **Government Directory** | ![Government Directory](./portfolio_assets/05-government-directory.png) | Executive Branch, filterable Sangguniang Bayan (`All` / `Regular` / `Ex-Officio`), 9 Executive Department Heads with custom office emblems, and all 37 Rosales barangays with A–Z quick-jump and search. |
| **Officials Overview** | ![Officials Overview](./portfolio_assets/06-government-officials.png) | Dedicated directory of elected municipal officials and councilors. |
| **Municipal Statistics** | ![Statistics](./portfolio_assets/07-statistics.png) | Verified PSA Census 2020 (`66,711`), DILG/COMELEC (`37` barangays), MPDC (`66.39 km²`), DOF (`1st Class`), and official PSGC/BLGF/CMCI links. |
| **Legislative Tracker** | ![Legislative](./portfolio_assets/08-legislative.png) | Filterable archive of verified Municipal Ordinances (2023–2026) and Sangguniang Bayan Resolutions. |
| **Ordinance Framework** | ![Ordinance Framework](./portfolio_assets/09-ordinance-framework.png) | Categorized Municipal Ordinance index and legislative framework. |
| **Resolution Framework** | ![Resolution Framework](./portfolio_assets/10-resolution-framework.png) | Chronological Sangguniang Bayan resolutions and Provincial SP review records. |
| **Budget & Transparency** | ![Budget & Transparency](./portfolio_assets/11-budget-transparency.png) | FY 2026 (`₱394,277,410.97`) vs FY 2020 (`₱249,718,576.00`) comparison bar, statutory fund disclosures (20% DF, 5% LDRRMF, SEF, GAD), and COA/BLGF/DBM/PhilGEPS portals. |

### News, Contact, Support & Compliance Pages

| Screen | Preview | Feature Highlights |
| :--- | :--- | :--- |
| **News & Announcements** | ![News & Announcements](./portfolio_assets/12-news-announcements.png) | Official LGU Rosales Facebook embed and municipal announcements feed. |
| **Contact & Citizen Feedback** | ![Contact & Feedback](./portfolio_assets/13-contact-feedback.png) | Municipal Hall contact directory, Emergency Hotlines, and `#feedback-form` with FormSubmit AJAX + `mailto:` + copy-to-clipboard fallbacks. |
| **Frequently Asked Questions** | ![FAQ](./portfolio_assets/14-faq.png) | Expandable citizen FAQ covering permits, civil registry, taxes, and portal usage. |
| **Portal Sitemap** | ![Sitemap](./portfolio_assets/15-sitemap.png) | Complete structured navigation index of all municipal and official LGU links. |
| **Accessibility Statement** | ![Accessibility](./portfolio_assets/16-accessibility.png) | WCAG-oriented accessibility commitments, keyboard navigation, and font/contrast notes. |
| **Privacy Policy** | ![Privacy Policy](./portfolio_assets/17-privacy.png) | Data privacy notice and third-party API/embed disclosures. |
| **Terms of Use** | ![Terms of Use](./portfolio_assets/18-terms.png) | Open-source MIT / CC BY 4.0 civic portal terms and official source attribution. |

---

## 2. LinkedIn Post Variants

### Option 1: Showcase Post (Recruiters & Network)

> Built **BetterRosales.org** — a fast, trilingual civic portal for **Rosales, Pangasinan** under the **BetterGov.ph** open-government initiative! 🇵🇭🏛️
>
> Citizens shouldn't have to dig through scattered PDFs or outdated pages just to find municipal requirements, ordinances, or emergency hotlines. So we built a single, zero-cost-to-taxpayers portal featuring:
>
> ✅ **Searchable Municipal Services & 37-Barangay Directory** with A–Z quick-jump & Google Maps links
> ✅ **Trilingual Support (`EN` / `FIL` / `ILO`)** across the entire portal
> ✅ **Live Civic Widgets**: Real-time Rosales weather (Open-Meteo), PHP/USD FX rates, PHT clock & Leaflet infrastructure map
> ✅ **Verified Transparency & Legislative Archive**: FY 2026 budget disclosures (`₱394.28M`), 2023–2026 ordinances, and COA/PhilGEPS links
> ✅ **Highlight-to-Report**: Citizens can highlight *any* text on any page to flag incorrect info or suggest updates—automatically opening and autofilling the correction form!
> ✅ **Offline-Ready PWA**: Service Worker caching + strict CSP security headers
>
> Tech stack: Semantic HTML5, Modular CSS3, Vanilla ES6+, Leaflet, Playwright E2E testing, and Vercel static edge deployment.
>
> Always happy to connect with engineers and civic-tech builders working on public-interest software! 💬👇
>
> #CivicTech #WebDevelopment #OpenGovernment #BetterGovPH #JavaScript #PWA #Accessibility #FrontendEngineering

---

### Option 2: Engineering Deep Dive Post

> **Engineering Deep Dive: Shipping a Zero-Framework, Offline-Capable Trilingual Civic Portal (BetterRosales.org)** 🛠️⚙️
>
> When building **BetterRosales.org** (a civic portal for Rosales, Pangasinan), the goal was maximum reliability on low-bandwidth mobile connections with zero runtime framework overhead. Here are 4 subtle engineering problems we solved along the way:
>
> **1. Lossless Trilingual (`EN` / `FIL` / `ILO`) DOM Translation without Hydration**
> Beyond 5,550+ keyed `data-i18n` entries, dynamically rendered cards and tables needed seamless translation. We implemented a `WeakMap`-backed `phraseTranslations` engine paired with a `MutationObserver` that normalizes multi-line HTML whitespace and restores original English text nodes losslessly when toggling languages.
>
> **2. Cross-Page "Highlight-to-Report" Context Handoff**
> Selecting text anywhere on the portal renders a viewport-clamped floating popover (`.selection-report-popover`). On click, it infers the nearest semantic section (`Emergency Hotlines`, `37 Barangays`, `Transparency`, etc.) and hands off `{ type, section, quote, url }` to `#feedback-form` via `sessionStorage` with a `URLSearchParams` fallback—or scrolls directly if already on `/contact/`.
>
> **3. Service Worker Cache + Vercel `cleanUrls` Routing Trap**
> Enabling `"cleanUrls": true` in `vercel.json` caused cross-page redirects to `/contact/index.html?...` to return `404 NOT_FOUND`. Worse, browsers with an active Service Worker (`sw.js` precaching `/assets/js/main.js`) kept serving the stale redirect! Fix: switched HTTP/HTTPS navigation to `contact/`, added `/(.*)/index.html` → `/$1/` rewrites in `vercel.json`, and bumped `CACHE_VERSION` (`v10` → `v11`) so clients atomically purge stale precaches.
>
> **4. Defense-in-Depth Static Security**
> Replaced `innerHTML` string interpolation in legislative/feedback renderers with DOM `createElement` + `textContent`, enforced `rel="noopener noreferrer"` across external links, and shipped matching CSP + `X-Frame-Options` + `nosniff` policies in both `_headers` and `vercel.json`.
>
> Verified with automated headless Microsoft Edge E2E tests (`playwright-core`) across desktop (`1440×900`) and mobile (`390×844`) viewports.
>
> #SoftwareEngineering #WebPerformance #ServiceWorker #PWA #CyberSecurity #Playwright #CivicTech

---

## 3. Web Portfolio Case Study

### Executive Summary
**BetterRosales.org** is an open-source civic information portal designed for the citizens of **Rosales, Pangasinan**. Built as part of the **BetterGov.ph** initiative, it unifies municipal services, elected officials, 37 barangays, legislative ordinances/resolutions, fiscal transparency disclosures, and emergency hotlines into an accessible, trilingual (`English`, `Filipino`, `Ilocano`) web application.

### Problem & Solution
- **Problem**: Municipal service requirements, emergency numbers, and transparency records are frequently fragmented across multiple portals and social media posts, making them hard to search on mobile devices or verify for accuracy.
- **Solution**: A fast, static-first PWA with zero backend maintenance cost (`Cost to the People of Rosales = ₱0`), live public-API civic widgets (Open-Meteo weather, Open ER-API forex, Leaflet mapping), strict factual data verification (`AGENTS.md` non-fabrication policy), and a built-in **Highlight-to-Report** crowdsourced accuracy workflow.

### Tech Stack & Architecture
- **Frontend**: Semantic HTML5, Modular CSS3 (`style.css`, `ui-enhancements.css`, `responsive.css`), Vanilla ES6+ JavaScript
- **Mapping & Data**: Leaflet.js, OpenStreetMap, Open-Meteo API, Open Exchange Rate API, local JSON datasets (`data/ordinances.json`, `data/services.json`)
- **Offline & Security**: Service Worker (`sw.js` v11), Web App Manifest (`manifest.webmanifest`), Content Security Policy (`vercel.json` & `_headers`)
- **Build & QA**: Node.js zero-dependency static packager (`scripts/vercel-build.js`), Playwright (`playwright-core` + Microsoft Edge) E2E verification

```mermaid
flowchart LR
    Citizen["Citizen Browser (Desktop / Mobile)"] --> SW["Service Worker (sw.js v11)"]
    SW -->|Static Assets & Offline Shell| Edge["Vercel Edge CDN (cleanUrls + CSP)"]
    Citizen -->|Highlight Text| Popover["Highlight-to-Report (main.js)"]
    Popover -->|sessionStorage + Query| Form["#feedback-form (feedback-form.js)"]
    Form -->|AJAX / mailto| LGU["volunteer@betterrosales.org"]
    Citizen -->|Live Widgets| APIs["Open-Meteo / Open ER-API / OSM"]
    Edge -->|Build Output dist/| Builder["scripts/vercel-build.js"]
```

### Key Engineering Challenges & Solutions

| Challenge | Root Cause | Solution Implemented |
| :--- | :--- | :--- |
| **Stale client redirects causing 404s on Vercel** | `vercel.json` (`"cleanUrls": true`) rejected `/contact/index.html`, while `sw.js` (`v10`) served cached `main.js`. | Updated `main.js` to route HTTP/HTTPS to `contact/`, added `/(.*)/index.html` rewrites in `vercel.json`, and bumped `sw.js` to `v11`. |
| **Partial translations in dynamic UI** | Sections without `data-i18n` attributes or with multi-line HTML whitespace stayed in English when switching to `FIL` or `ILO`. | Built a `WeakMap`-backed `phraseTranslations` + `MutationObserver` fallback in `translations.js` with whitespace normalization. |
| **DOM XSS risk in dynamic tables** | Rendering JSON ordinances, resolutions, and feedback summaries via `innerHTML`. | Refactored `ordinances.js`, `resolutions.js`, and `feedback-form.js` to construct elements via `document.createElement` and `textContent`. |
| **Vercel build failing on `react-app` root** | Vercel project Root Directory differed from repo root and attempted `devDependencies` install. | Added `installCommand: "echo skip"` and dual-path `scripts/vercel-build.js` resolution in `vercel.json`. |
