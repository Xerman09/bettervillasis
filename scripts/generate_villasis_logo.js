/**
 * BetterVillasis.org Original Civic Geometric Logo & Favicon Generator
 * Generates original green-and-gold SVG logos (standard & white variants),
 * vector favicon.svg, and multi-resolution favicon.ico (16x16, 32x32, 48x48)
 * in both assets/images/logo/ and react-app/public/assets/images/logo/.
 *
 * Civic emblem concept (Villasis — Vegetable Bowl of Pangasinan & Agno River Valley):
 * - 5-ray rising civic sun in Golden Yellow (#f2c91d)
 * - Stylized geometric terraced agricultural rows / leaf curves in Civic Green (#146c43)
 * - Deep forest valley base (#0b3d24)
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

const villasisPaths = buildWordPaths('Villasis', 64, -45, 192.1, 117.2);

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

// Original BetterVillasis Civic Geometric Mark (centered at cx=82, cy=76)
// 5-ray rising civic sun (#f2c91d) over stylized geometric terraced leaves/rows (#146c43 & #0b3d24)
const CX = 82;
const SUN_CY = 70;
const SUN_R = 22;

function buildSunRays(cx, cy, innerR, outerR) {
  const angles = [-150, -120, -90, -60, -30];
  const halfWidthDeg = 6.5;
  return angles.map((deg) => {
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

const sunRays = buildSunRays(CX, SUN_CY, 29, 54);
const sunDome = `M${CX - SUN_R},${SUN_CY} A${SUN_R},${SUN_R} 0 0,1 ${CX + SUN_R},${SUN_CY} C${CX + 12},${SUN_CY - 4} ${CX - 12},${SUN_CY - 4} ${CX - SUN_R},${SUN_CY} Z`;

// Geometric terraced agricultural leaves / valley rows
const leftLeafTerrace =
  'M18,78 C38,68 62,74 82,92 C66,98 42,96 22,87 C18,85 16,81 18,78 Z';
const rightLeafTerrace =
  'M146,78 C126,68 102,74 82,92 C98,98 122,96 142,87 C146,85 148,81 146,78 Z';
const midFieldRow =
  'M22,98 C46,92 66,98 82,108 C98,98 118,92 142,98 C134,114 110,124 82,124 C54,124 30,114 22,98 Z';
const valleyBaseRow =
  'M34,122 C52,118 68,123 82,130 C96,123 112,118 130,122 C118,136 101,142 82,142 C63,142 46,136 34,122 Z';

function renderVillasisWord(fill) {
  if (villasisPaths) {
    return villasisPaths.map((d) => `<path d="${d}"/>`).join('\n      ');
  }
  return `<text x="192" y="117" font-family="Century Gothic, Montserrat, Inter, sans-serif" font-weight="700" font-size="60" letter-spacing="-1.5" fill="${fill}">Villasis</text>`;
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
    <g>
      ${orgPaths.map((d) => `<path d="${d}"/>`).join('\n      ')}
    </g>
  </g>
  <g id="better-villasis-emblem-white" fill="#fff">
    ${sunRays.map((d) => `<path fill-opacity="0.92" d="${d}"/>`).join('\n    ')}
    <path fill-opacity="0.92" d="${sunDome}"/>
    <path d="${leftLeafTerrace}"/>
    <path d="${rightLeafTerrace}"/>
    <path fill-opacity="0.88" d="${midFieldRow}"/>
    <path fill-opacity="0.72" d="${valleyBaseRow}"/>
  </g>
</svg>
`;
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg id="Layer_1" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 421.6 151.7">
  <!-- BetterVillasis.org Vector Logo (Standard Variant) -->
  <g fill="#082a19">
    <g>
      ${betterPaths.map((d) => `<path d="${d}"/>`).join('\n      ')}
      ${renderVillasisWord('#082a19')}
    </g>
    <g>
      ${orgPaths.map((d) => `<path d="${d}"/>`).join('\n      ')}
    </g>
  </g>
  <g id="better-villasis-emblem">
    <g fill="#f2c91d">
      ${sunRays.map((d) => `<path d="${d}"/>`).join('\n      ')}
      <path d="${sunDome}"/>
    </g>
    <path fill="#146c43" d="${leftLeafTerrace}"/>
    <path fill="#146c43" d="${rightLeafTerrace}"/>
    <path fill="#146c43" fill-opacity="0.92" d="${midFieldRow}"/>
    <path fill="#0b3d24" d="${valleyBaseRow}"/>
  </g>
</svg>
`;
}

function buildFaviconSvg() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg id="better-villasis-favicon" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 250 250">
  <!-- BetterVillasis.org Vector Favicon -->
  <rect fill="#e9f5ee" x="3.9" y="3.9" width="242.3" height="242.3" rx="72.8" ry="72.8"/>
  <g transform="translate(125, 125) scale(1.42) translate(-82, -79)">
    <g fill="#f2c91d">
      ${sunRays.map((d) => `<path d="${d}"/>`).join('\n      ')}
      <path d="${sunDome}"/>
    </g>
    <path fill="#146c43" d="${leftLeafTerrace}"/>
    <path fill="#146c43" d="${rightLeafTerrace}"/>
    <path fill="#146c43" fill-opacity="0.92" d="${midFieldRow}"/>
    <path fill="#0b3d24" d="${valleyBaseRow}"/>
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
        const sunDist = Math.hypot(nx, ny + 0.12);
        if (ny < 0.05 && sunDist < 0.42) {
          R = 242;
          G = 201;
          B = 29;
        }

        // Stylized civic green terraced rows (#146c43) in middle-lower area
        const curve1 = 0.08 + 0.16 * Math.abs(nx) - 0.12 * nx * nx;
        const curve2 = 0.42 + 0.1 * nx * nx;
        if (ny >= curve1 && ny < curve2 && Math.abs(nx) < 0.85) {
          R = 20;
          G = 108;
          B = 67;
        } else if (ny >= curve2 && ny < 0.78 && Math.abs(nx) < 0.68) {
          // Deep forest valley base (#0b3d24)
          R = 11;
          G = 61;
          B = 36;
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
