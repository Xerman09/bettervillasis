/**
 * BetterVillasis.org Original Civic Geometric Logo & Favicon Generator
 * Generates original Villasis-aligned SVG logos (standard & white variants),
 * vector favicon.svg, and multi-resolution favicon.ico (16x16, 32x32, 48x48)
 * in both assets/images/logo/ and react-app/public/assets/images/logo/.
 *
 * Civic emblem concept (Villasis, Pangasinan — Vegetable Bowl & Talong Capital):
 * - Bold geometric "V" monogram formed by twin terraced agricultural leaf wings
 *   in Civic Emerald (#146c43) and Deep Forest (#0b3d24)
 * - 7-ray rising civic sun in Harvest Gold (#f2c91d) symbolizing transparency & progress
 * - Stylized geometric Talong (eggplant) harvest bud in Villasis Plum (#6d285f)
 *   cradled at the heart of the "V", honoring the iconic Talong Festival
 * Never replicates or traces the official Municipality of Villasis LGU seal.
 */
'use strict';

const fs = require('fs');
const path = require('path');

let opentype = null;
try {
  opentype = require('opentype.js');
} catch (_) {
  const siblingMod = path.resolve(__dirname, '..', '..', '..', 'bettervillasis', 'node_modules', 'opentype.js');
  if (fs.existsSync(siblingMod)) {
    opentype = require(siblingMod);
  }
}

const FONT_PATH = 'C:/Windows/Fonts/GOTHICB.TTF';

function buildWordPaths(word, size, tracking, startX, baselineY) {
  if (!opentype || !fs.existsSync(FONT_PATH)) {
    return null;
  }
  const font = opentype.parse(fs.readFileSync(FONT_PATH).buffer);
  let x = startX;
  const paths = [];
  for (let i = 0; i < word.length; i++) {
    const ch = word[i];
    const glyph = font.charToGlyph(ch);
    const p = glyph.getPath(x, baselineY, size);
    paths.push(p.toPathData(1));
    const kerning = i < word.length - 1 ? font.getKerningValue(glyph, font.charToGlyph(word[i + 1])) : 0;
    x += (glyph.advanceWidth + kerning + tracking) * (size / font.unitsPerEm);
  }
  return paths;
}

const villasisPaths = buildWordPaths('Villasis', 66, -24, 196.2, 117.5);

// Self-contained vector outlines for "Villasis" (Century Gothic Bold geometry)
// Ensures crisp, font-independent SVG rendering on every OS/browser when opentype.js is absent.
const villasisStaticPaths = [
  'M210.1 117.2L193.8 71.2L202.8 71.2L214.4 103.9L226.1 71.2L235.1 71.2L218.6 117.2Z',
  'M243.2 69.2Q245.4 69.2 247 70.8Q248.6 72.5 248.6 74.8Q248.6 77 247 78.7Q245.4 80.3 243.2 80.3Q240.9 80.3 239.3 78.6Q237.7 77 237.7 74.6Q237.7 72.4 239.3 70.8Q240.9 69.2 243.2 69.2ZM238.9 117.2L238.9 83.2L247.4 83.2L247.4 117.2Z',
  'M252.8 117.2L252.8 70.1L261.4 70.1L261.4 117.2Z',
  'M266.8 117.2L266.8 70.1L275.3 70.1L275.3 117.2Z',
  'M306.8 87L306.8 83.2L315.3 83.2L315.3 117.2L306.8 117.2L306.8 113.6Q304.3 116 301.7 117Q299.2 118.1 296.3 118.1Q289.7 118.1 284.9 113Q280.1 107.9 280.1 100.3Q280.1 92.4 284.7 87.4Q289.4 82.3 296 82.3Q299.1 82.3 301.8 83.5Q304.5 84.6 306.8 87ZM297.8 90.2Q293.8 90.2 291.2 93Q288.6 95.8 288.6 100.2Q288.6 104.6 291.2 107.4Q293.9 110.3 297.8 110.3Q301.9 110.3 304.5 107.5Q307.2 104.7 307.2 100.1Q307.2 95.7 304.5 93Q301.9 90.2 297.8 90.2Z',
  'M343.3 88L338 93.2Q334.8 90 332.2 90Q330.7 90 329.9 90.7Q329.1 91.3 329.1 92.2Q329.1 92.9 329.6 93.4Q330.1 94 332.2 95L335.3 96.6Q340.2 99 342.1 101.5Q343.9 104.1 343.9 107.5Q343.9 112 340.6 115Q337.3 118.1 331.7 118.1Q324.2 118.1 319.8 112.3L325 106.5Q326.5 108.3 328.6 109.4Q330.6 110.5 332.1 110.5Q333.8 110.5 334.9 109.6Q335.9 108.8 335.9 107.8Q335.9 105.8 332.2 103.9L329.3 102.5Q321 98.3 321 92.1Q321 88 324.1 85.2Q327.3 82.3 332.1 82.3Q335.4 82.3 338.3 83.8Q341.3 85.2 343.3 88Z',
  'M352.6 69.2Q354.8 69.2 356.4 70.8Q358 72.5 358 74.8Q358 77 356.4 78.7Q354.9 80.3 352.6 80.3Q350.4 80.3 348.7 78.6Q347.1 77 347.1 74.6Q347.1 72.4 348.7 70.8Q350.3 69.2 352.6 69.2ZM348.3 117.2L348.3 83.2L356.9 83.2L356.9 117.2Z',
  'M384 88L378.7 93.2Q375.5 90 372.9 90Q371.4 90 370.6 90.7Q369.8 91.3 369.8 92.2Q369.8 92.9 370.3 93.4Q370.8 94 372.9 95L376 96.6Q380.9 99 382.8 101.5Q384.6 104.1 384.6 107.5Q384.6 112 381.3 115Q377.9 118.1 372.4 118.1Q364.9 118.1 360.5 112.3L365.7 106.5Q367.2 108.3 369.2 109.4Q371.3 110.5 372.8 110.5Q374.5 110.5 375.5 109.6Q376.6 108.8 376.6 107.8Q376.6 105.8 372.9 103.9L370 102.5Q361.7 98.3 361.7 92.1Q361.7 88 364.8 85.2Q367.9 82.3 372.8 82.3Q376.1 82.3 379 83.8Q381.9 85.2 384 88Z'
];

// "Better" vector paths
const betterPaths = [
  'M198,56.4V5.9h20.4c4.2,0,7.7,1.3,10.5,3.8,2.8,2.5,4.3,5.7,4.3,9.5s-.6,4.8-1.9,6.7c-1.3,1.9-3,3.3-5.2,4.3v.2c2.6.8,4.7,2.2,6.4,4.3,1.6,2.1,2.5,4.5,2.5,7.3,0,4-1.5,7.4-4.4,10.2-2.9,2.8-6.6,4.1-11,4.1h-21.5ZM207.4,48.6h10.7c2,0,3.8-.7,5.2-2.1,1.4-1.4,2.2-3.1,2.2-5.1s-.7-3.8-2.2-5.1c-1.5-1.3-3.3-2-5.4-2h-13.3v-7h12.3c2.1,0,3.8-.7,5.1-2,1.3-1.3,2-2.9,2-4.7s-.7-3.4-2-4.7c-1.3-1.3-2.9-1.9-4.9-1.9h-9.8v34.7Z',
  'M258.3,57.6c-5.6,0-10.1-1.8-13.5-5.4-3.4-3.6-5.2-8.2-5.2-13.9s1.7-10.1,5.2-13.8c3.4-3.6,7.9-5.5,13.3-5.5s9.5,1.6,12.9,4.8c3.3,3.2,5,7.3,5,12.3v3.9h-31.6v-5.3h22.7c-.1-2.4-1-4.4-2.6-5.9-1.6-1.6-3.7-2.3-6.3-2.3s-5.2,1-6.9,3.1c-1.7,2.1-2.6,4.9-2.6,8.4s1,6.7,3,8.9c2,2.2,4.6,3.3,7.7,3.3s2.7-.2,3.8-.6c1.1-.4,2.1-.9,2.9-1.6.9-.7,1.9-1.8,3-3.3l6,4.1c-1.6,2.4-3.1,4.1-4.7,5.2-1.6,1.1-3.3,2-5.2,2.6-1.9.6-4.2.9-6.9.9Z',
  'M279.7,27.6v-7.3h10.5v7.3h-10.5ZM297,57.6c-3.6,0-6.4-1-8.5-3-2.1-2-3.1-4.9-3.1-8.6V10.3h9.3v34.2c0,1.8.4,3.2,1.1,4.1.8.9,1.9,1.3,3.4,1.3s.9,0,1.4-.1c.5,0,1.4-.4,2.9-.9v7.5c-1.7.5-2.9.8-3.7.9-.8.1-1.7.2-2.8.2ZM290.1,27.6v-7.3h24.4v7.3h-24.4ZM321.1,57.6c-3.6,0-6.4-1-8.5-3-2.1-2-3.1-4.9-3.1-8.6V10.3h9.3v34.2c0,1.8.4,3.2,1.1,4.1.8.9,1.9,1.3,3.4,1.3s.9,0,1.4-.1c.5,0,1.4-.4,2.9-.9v7.5c-1.7.5-2.9.8-3.7.9-.8.1-1.7.2-2.8.2ZM314.6,27.6v-7.3h12.9v7.3h-12.9Z',
  'M350.9,57.6c-5.6,0-10.1-1.8-13.5-5.4-3.4-3.6-5.2-8.2-5.2-13.9s1.7-10.1,5.2-13.8c3.4-3.6,7.9-5.5,13.3-5.5s9.5,1.6,12.9,4.8c3.3,3.2,5,7.3,5,12.3v3.9h-31.6v-5.3h22.7c-.1-2.4-1-4.4-2.6-5.9-1.6-1.6-3.7-2.3-6.3-2.3s-5.2,1-6.9,3.1c-1.7,2.1-2.6,4.9-2.6,8.4s1,6.7,3,8.9c2,2.2,4.6,3.3,7.7,3.3s2.7-.2,3.8-.6c1.1-.4,2.1-.9,2.9-1.6.9-.7,1.9-1.8,3-3.3l6,4.1c-1.6,2.4-3.1,4.1-4.7,5.2-1.6,1.1-3.3,2-5.2,2.6-1.9.6-4.2.9-6.9.9Z',
  'M375,56.4V20.3h8.9v6.8l-1.1-1.2h1.3c.7-2,2-3.6,3.9-4.9,1.9-1.3,4-1.9,6.1-1.9s1.3,0,2,.2c.7.1,1.6.3,2.7.7v8.9c-1.5-.5-2.6-.9-3.5-1-.8-.2-1.6-.2-2.3-.2-2.5,0-4.6.9-6.2,2.8-1.6,1.8-2.5,4.2-2.5,7v19.1h-9.3Z'
];

// ".org" vector paths
const orgPaths = [
  'M364.2,139c-.8,0-1.4-.3-1.9-.8s-.8-1.2-.8-1.9.3-1.4.8-1.9,1.2-.8,1.9-.8,1.4.3,1.9.8.8,1.2.8,1.9-.3,1.4-.8,1.9-1.2.8-1.9.8Z',
  'M378,139.3c-2.5,0-4.6-.8-6.3-2.5-1.6-1.6-2.5-3.7-2.5-6.2s.8-4.6,2.5-6.3,3.7-2.4,6.3-2.4,4.6.8,6.3,2.4c1.7,1.6,2.5,3.7,2.5,6.2s-.8,4.6-2.5,6.2c-1.7,1.6-3.7,2.5-6.3,2.5ZM378,135.7c1.3,0,2.4-.5,3.3-1.4.9-1,1.3-2.2,1.3-3.7s-.4-2.7-1.3-3.7c-.9-.9-2-1.4-3.3-1.4s-2.4.5-3.3,1.4c-.9.9-1.3,2.2-1.3,3.7s.4,2.7,1.3,3.7c.9,1,2,1.4,3.3,1.4Z',
  'M389.7,138.7v-16.3h4v3.1l-.5-.5h.6c.3-.9.9-1.6,1.7-2.2.9-.6,1.8-.9,2.8-.9s.6,0,.9,0c.3,0,.7.2,1.2.3v4c-.7-.2-1.2-.4-1.6-.5-.4,0-.7-.1-1-.1-1.1,0-2.1.4-2.8,1.3-.7.8-1.1,1.9-1.1,3.1v8.6h-4.2Z',
  'M409.7,146.2c-1.1,0-2.1-.1-3.1-.4-.9-.3-1.7-.7-2.5-1.2-.7-.5-1.5-1.5-2.3-2.8l3.3-1.7c.6.9,1,1.5,1.4,1.8.4.3.9.6,1.4.7.5.2,1.1.2,1.6.2,1.5,0,2.6-.4,3.4-1.3.8-.8,1.2-2,1.2-3.5v-1.7h0c-.6.8-1.3,1.4-2.2,1.9-.9.4-1.9.7-3,.7-2.2,0-4-.8-5.4-2.3-1.4-1.5-2.1-3.6-2.1-6.2s.7-4.6,2.2-6.2c1.5-1.6,3.3-2.3,5.5-2.3s2.1.2,3,.7c.9.4,1.7,1.1,2.2,1.9h1l-1,1v-3h4v15.4c0,2.7-.8,4.7-2.3,6.1-1.5,1.4-3.6,2.1-6.3,2.1ZM409.8,135.4c1.3,0,2.3-.5,3.2-1.4.8-.9,1.2-2.1,1.2-3.7s-.4-2.7-1.2-3.6c-.8-.9-1.9-1.4-3.2-1.4s-2.3.5-3.2,1.3c-.8.9-1.3,2.1-1.3,3.6s.4,2.8,1.3,3.7c.8.9,1.9,1.3,3.2,1.3Z'
];

// Original BetterVillasis Civic Geometric Mark (centered at cx=82, cy=74)
// Geometric "V" monogram formed by terraced agricultural leaf wings (#146c43 & #0b3d24),
// 7-ray rising civic sun (#f2c91d), and stylized geometric Talong harvest bud (#6d285f).
const CX = 82;
const SUN_CY = 54;
const SUN_R = 18;

function buildSunRays(cx, cy) {
  const raySpecs = [
    { deg: -156, innerR: 22.5, outerR: 36, halfWidthDeg: 4.2 },
    { deg: -134, innerR: 22.5, outerR: 44, halfWidthDeg: 5.2 },
    { deg: -112, innerR: 22.5, outerR: 37, halfWidthDeg: 4.2 },
    { deg: -90, innerR: 22.5, outerR: 45, halfWidthDeg: 5.5 },
    { deg: -68, innerR: 22.5, outerR: 37, halfWidthDeg: 4.2 },
    { deg: -46, innerR: 22.5, outerR: 44, halfWidthDeg: 5.2 },
    { deg: -24, innerR: 22.5, outerR: 36, halfWidthDeg: 4.2 }
  ];
  return raySpecs.map(({ deg, innerR, outerR, halfWidthDeg }) => {
    const a1 = ((deg - halfWidthDeg) * Math.PI) / 180;
    const a2 = ((deg + halfWidthDeg) * Math.PI) / 180;
    const aMid = (deg * Math.PI) / 180;
    const x1 = (cx + innerR * Math.cos(a1)).toFixed(1);
    const y1 = (cy + innerR * Math.sin(a1)).toFixed(1);
    const x2 = (cx + outerR * Math.cos(aMid)).toFixed(1);
    const y2 = (cy + outerR * Math.sin(aMid)).toFixed(1);
    const x3 = (cx + innerR * Math.cos(a2)).toFixed(1);
    const y3 = (cy + innerR * Math.sin(a2)).toFixed(1);
    return `M${x1},${y1} L${x2},${y2} L${x3},${y3} Z`;
  });
}

const sunRays = buildSunRays(CX, SUN_CY);

// Stylized geometric Talong (eggplant) harvest bud at the heart of the "V"
const talongBody =
  'M82,56 C90.5,64 94.5,75.5 91.5,86 C89.5,92.5 85.8,96.5 82,98.5 C78.2,96.5 74.5,92.5 72.5,86 C69.5,75.5 73.5,64 82,56 Z';
const talongHighlight =
  'M79.8,62.5 C76.2,68.5 74.8,76.5 76.6,83.5 C77.5,86.8 78.8,89.2 80.4,91 C78.6,84.5 78.5,74.2 79.8,62.5 Z';
const talongCalyx =
  'M82,47.5 L85.2,54.2 L91.5,53.2 L86.4,58.6 L82,56.6 L77.6,58.6 L72.5,53.2 L78.8,54.2 Z';

// Bold geometric "V" agricultural leaf wings (outer Civic Emerald + inner Deep Forest terraces)
const outerLeftWing =
  'M16,55 C21,90 45,121 80.2,140 C72,119 57,97 44.5,77.5 C36.5,65 27.5,58 16,55 Z';
const outerRightWing =
  'M148,55 C143,90 119,121 83.8,140 C92,119 107,97 119.5,77.5 C127.5,65 136.5,58 148,55 Z';
const innerLeftTerrace =
  'M40,68 C46.5,89.5 59.5,108 79.5,126 C73.2,109.5 64.8,94 57.5,80.5 C52.2,72.2 46.8,69 40,68 Z';
const innerRightTerrace =
  'M124,68 C117.5,89.5 104.5,108 84.5,126 C90.8,109.5 99.2,94 106.5,80.5 C111.8,72.2 117.2,69 124,68 Z';

function renderVillasisWord() {
  if (villasisPaths) {
    return villasisPaths.map((d) => `<path d="${d}"/>`).join('\n      ');
  }
  return `<g transform="translate(197.5, 117.2) scale(1.045, 1.03) translate(-193.8, -117.2)">
        ${villasisStaticPaths.map((d) => `<path d="${d}"/>`).join('\n        ')}
      </g>`;
}

function buildSvg(isWhite) {
  if (isWhite) {
    return `<?xml version="1.0" encoding="UTF-8"?>
<svg id="Layer_1" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 421.6 151.7">
  <!-- BetterVillasis.org Vector Logo (White Variant) -->
  <g fill="#fff">
    <g>
      ${betterPaths.map((d) => `<path d="${d}"/>`).join('\n      ')}
      ${renderVillasisWord('#fff')}
    </g>
    <g fill-opacity="0.9">
      ${orgPaths.map((d) => `<path d="${d}"/>`).join('\n      ')}
    </g>
  </g>
  <g id="better-villasis-emblem-white" fill="#fff">
    <g fill-opacity="0.9">
      ${sunRays.map((d) => `<path d="${d}"/>`).join('\n      ')}
      <circle cx="${CX}" cy="${SUN_CY}" r="${SUN_R}"/>
    </g>
    <path fill-opacity="0.72" d="${innerLeftTerrace}"/>
    <path fill-opacity="0.72" d="${innerRightTerrace}"/>
    <path d="${outerLeftWing}"/>
    <path d="${outerRightWing}"/>
    <path fill-opacity="0.92" d="${talongBody}"/>
    <path d="${talongCalyx}"/>
  </g>
</svg>
`;
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg id="Layer_1" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 421.6 151.7">
  <!-- BetterVillasis.org Vector Logo (Standard Variant) -->
  <g id="better-villasis-wordmark">
    <g fill="#082a19">
      ${betterPaths.map((d) => `<path d="${d}"/>`).join('\n      ')}
    </g>
    <g fill="#146c43">
      ${renderVillasisWord('#146c43')}
    </g>
    <g fill="#6d285f">
      ${orgPaths.map((d) => `<path d="${d}"/>`).join('\n      ')}
    </g>
  </g>
  <g id="better-villasis-emblem">
    <g fill="#f2c91d">
      ${sunRays.map((d) => `<path d="${d}"/>`).join('\n      ')}
      <circle cx="${CX}" cy="${SUN_CY}" r="${SUN_R}"/>
    </g>
    <path fill="#0b3d24" d="${innerLeftTerrace}"/>
    <path fill="#0b3d24" d="${innerRightTerrace}"/>
    <path fill="#146c43" d="${outerLeftWing}"/>
    <path fill="#146c43" d="${outerRightWing}"/>
    <path fill="#6d285f" d="${talongBody}"/>
    <path fill="#9b4d8a" fill-opacity="0.55" d="${talongHighlight}"/>
    <path fill="#146c43" d="${talongCalyx}"/>
  </g>
</svg>
`;
}

function buildFaviconSvg() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg id="better-villasis-favicon" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 250 250">
  <!-- BetterVillasis.org Vector Favicon -->
  <rect fill="#e9f5ee" x="3.9" y="3.9" width="242.3" height="242.3" rx="68" ry="68"/>
  <g transform="translate(125, 127) scale(1.42) translate(-82, -75)">
    <g fill="#f2c91d">
      ${sunRays.map((d) => `<path d="${d}"/>`).join('\n      ')}
      <circle cx="${CX}" cy="${SUN_CY}" r="${SUN_R}"/>
    </g>
    <path fill="#0b3d24" d="${innerLeftTerrace}"/>
    <path fill="#0b3d24" d="${innerRightTerrace}"/>
    <path fill="#146c43" d="${outerLeftWing}"/>
    <path fill="#146c43" d="${outerRightWing}"/>
    <path fill="#6d285f" d="${talongBody}"/>
    <path fill="#9b4d8a" fill-opacity="0.55" d="${talongHighlight}"/>
    <path fill="#146c43" d="${talongCalyx}"/>
  </g>
</svg>
`;
}

/**
 * Rasterize a clean green-and-gold BetterVillasis emblem into a 32-bit BGRA BMP DIB
 * for multi-resolution ICO output (16x16, 32x32, 48x48) with zero native dependencies.
 */
function renderIconBmp(size) {
  const headerSize = 40;
  const pixelBytes = size * size * 4;
  const maskRowBytes = Math.ceil(size / 32) * 4;
  const maskBytes = maskRowBytes * size;
  const buf = Buffer.alloc(headerSize + pixelBytes + maskBytes);

  // BITMAPINFOHEADER
  buf.writeUInt32LE(headerSize, 0);
  buf.writeInt32LE(size, 4);
  buf.writeInt32LE(size * 2, 8); // XOR + AND masks
  buf.writeUInt16LE(1, 12); // planes
  buf.writeUInt16LE(32, 14); // 32bpp BGRA
  buf.writeUInt32LE(0, 16); // BI_RGB
  buf.writeUInt32LE(pixelBytes + maskBytes, 20);

  const cx = (size - 1) / 2;
  const cy = (size - 1) / 2;
  const r = size * 0.48;

  for (let y = 0; y < size; y++) {
    const bmpRow = size - 1 - y; // BMP is bottom-up
    for (let x = 0; x < size; x++) {
      const nx = (x - cx) / r; // -1..1
      const ny = (y - cy) / r; // -1..1
      const dist = Math.hypot(nx, ny);

      let R = 0;
      let G = 0;
      let B = 0;
      let A = 0;

      // Rounded square / badge background (#e9f5ee)
      const sqDist = Math.max(Math.abs(nx), Math.abs(ny));
      if (sqDist <= 1.0 && dist <= 1.24) {
        R = 233;
        G = 245;
        B = 238;
        A = 255;

        // Rising golden sun (#f2c91d) in upper half
        const sunDist = Math.hypot(nx, ny + 0.28);
        if (sunDist < 0.34) {
          R = 242;
          G = 201;
          B = 29;
        }

        // Geometric "V" agricultural leaf wings (#146c43 outer, #0b3d24 inner)
        const ax = Math.abs(nx);
        const vOuter = 0.78 - 1.05 * ax;
        const vMid = 0.56 - 0.95 * ax;
        const vInner = 0.34 - 0.85 * ax;
        if (ny > -0.25 && ny <= vOuter && ny >= vMid && ax < 0.84) {
          R = 20;
          G = 108;
          B = 67;
        } else if (ny > -0.1 && ny < vMid - 0.04 && ny >= vInner && ax < 0.56) {
          R = 11;
          G = 61;
          B = 36;
        }

        // Villasis Talong Plum harvest bud (#6d285f) centered inside the "V"
        const budDist = Math.hypot(nx / 0.19, (ny - 0.04) / 0.28);
        if (budDist < 1.0) {
          R = 109;
          G = 40;
          B = 95;
        }
      }

      const off = headerSize + (bmpRow * size + x) * 4;
      buf[off] = B;
      buf[off + 1] = G;
      buf[off + 2] = R;
      buf[off + 3] = A;
    }
  }
  return buf;
}

function buildMultiResIco(sizes) {
  const images = sizes.map((s) => ({ size: s, data: renderIconBmp(s) }));
  const count = images.length;
  const dirSize = 6 + count * 16;
  const totalSize = dirSize + images.reduce((acc, img) => acc + img.data.length, 0);
  const ico = Buffer.alloc(totalSize);

  ico.writeUInt16LE(0, 0); // reserved
  ico.writeUInt16LE(1, 2); // type = 1 (ICO)
  ico.writeUInt16LE(count, 4);

  let offset = dirSize;
  images.forEach((img, idx) => {
    const entryOff = 6 + idx * 16;
    ico[entryOff] = img.size >= 256 ? 0 : img.size;
    ico[entryOff + 1] = img.size >= 256 ? 0 : img.size;
    ico[entryOff + 2] = 0; // palette
    ico[entryOff + 3] = 0; // reserved
    ico.writeUInt16LE(1, entryOff + 4); // planes
    ico.writeUInt16LE(32, entryOff + 6); // bit count
    ico.writeUInt32LE(img.data.length, entryOff + 8);
    ico.writeUInt32LE(offset, entryOff + 12);
    img.data.copy(ico, offset);
    offset += img.data.length;
  });

  return ico;
}

const colorSvg = buildSvg(false);
const whiteSvg = buildSvg(true);
const faviconSvg = buildFaviconSvg();
const faviconIco = buildMultiResIco([16, 32, 48]);

const svgTargets = [
  'assets/images/logo/better-villasis-logo.svg',
  'assets/images/logo/better-villasis-logo-white.svg',
  'assets/images/logo/favicon.svg',
  'react-app/public/assets/images/logo/better-villasis-logo.svg',
  'react-app/public/assets/images/logo/better-villasis-logo-white.svg',
  'react-app/public/assets/images/logo/favicon.svg'
];

const icoTargets = [
  'assets/images/logo/favicon.ico',
  'react-app/public/assets/images/logo/favicon.ico'
];

svgTargets.forEach((file) => {
  const fullPath = path.resolve(__dirname, '..', file);
  if (fs.existsSync(path.dirname(fullPath))) {
    const content = file.endsWith('favicon.svg')
      ? faviconSvg
      : file.includes('-white')
        ? whiteSvg
        : colorSvg;
    fs.writeFileSync(fullPath, content, 'utf8');
    console.log('Generated:', file);
  }
});

icoTargets.forEach((file) => {
  const fullPath = path.resolve(__dirname, '..', file);
  if (fs.existsSync(path.dirname(fullPath))) {
    fs.writeFileSync(fullPath, faviconIco);
    console.log('Generated:', file);
  }
});

console.log('BetterVillasis logo & favicon generation complete!');
