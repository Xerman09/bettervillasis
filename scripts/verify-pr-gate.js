/**
 * BetterVillasis Pull Request Quality & Security Gate
 * Fast, zero-dependency verification run on every Pull Request before merge:
 *   1. Validates JSON syntax across data/, vercel.json, and package.json
 *   2. Validates JS syntax (node --check) across sw.js, assets/js/*.js, and scripts/*.js
 *   3. Scans HTML/JS/JSON for accidental secret tokens and unsafe target="_blank" links
 *   4. Verifies CNAME integrity (bettervillasis.org)
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const errors = [];

function walk(dir, extFilter, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (
      entry.name === 'node_modules' ||
      entry.name === '.git' ||
      entry.name === 'dist' ||
      entry.name === '.codegraph' ||
      entry.name === 'react-app'
    ) {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, extFilter, out);
    } else if (!extFilter || extFilter.includes(path.extname(entry.name).toLowerCase())) {
      out.push(full);
    }
  }
  return out;
}

// 1. Validate JSON files
const jsonFiles = [
  ...walk(path.join(ROOT, 'data'), ['.json']),
  path.join(ROOT, 'package.json'),
  path.join(ROOT, 'vercel.json'),
  path.join(ROOT, 'react-app', 'vercel.json'),
  path.join(ROOT, 'manifest.webmanifest'),
].filter((f) => fs.existsSync(f));

for (const file of jsonFiles) {
  try {
    JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (err) {
    errors.push(`Invalid JSON in ${path.relative(ROOT, file)}: ${err.message}`);
  }
}

// 2. Validate JS syntax (sw.js, assets/js/*.js, scripts/*.js)
const jsFiles = [
  path.join(ROOT, 'sw.js'),
  ...walk(path.join(ROOT, 'assets', 'js'), ['.js']),
  ...walk(path.join(ROOT, 'scripts'), ['.js']),
].filter((f) => fs.existsSync(f));

for (const file of jsFiles) {
  try {
    execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
  } catch (err) {
    errors.push(`JS syntax error in ${path.relative(ROOT, file)}: ${err.stderr?.toString() || err.message}`);
  }
}

// 3. Scan for accidental credential patterns & unsafe target="_blank" anchors
const SECRET_PATTERNS = [
  { name: 'GitHub Personal Access Token', re: /\bgh[pousr]_[A-Za-z0-9_]{36,}\b/ },
  { name: 'Private Key Block', re: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/ },
  { name: 'AWS Access Key', re: /\bAKIA[0-9A-Z]{16}\b/ },
];

const scanFiles = walk(ROOT, ['.html', '.js', '.json', '.yml', '.yaml']);
for (const file of scanFiles) {
  const rel = path.relative(ROOT, file);
  const content = fs.readFileSync(file, 'utf8');

  for (const pat of SECRET_PATTERNS) {
    if (pat.re.test(content)) {
      errors.push(`Potential secret (${pat.name}) detected in ${rel}`);
    }
  }

  if (file.endsWith('.html')) {
    const anchorRe = /<a\b[^>]*\btarget\s*=\s*["']_blank["'][^>]*>/gi;
    let match;
    while ((match = anchorRe.exec(content)) !== null) {
      if (!/\brel\s*=\s*["'][^"']*noopener/i.test(match[0])) {
        errors.push(`Missing rel="noopener noreferrer" on target="_blank" link in ${rel}`);
        break;
      }
    }
  }
}

// 4. Verify CNAME points to bettervillasis.org
const cnamePath = path.join(ROOT, 'CNAME');
if (fs.existsSync(cnamePath)) {
  const cname = fs.readFileSync(cnamePath, 'utf8').trim();
  if (cname !== 'bettervillasis.org') {
    errors.push(`Unexpected CNAME value "${cname}" (expected "bettervillasis.org")`);
  }
}

if (errors.length > 0) {
  console.error('PR Quality & Security Gate FAILED:');
  errors.forEach((e) => console.error(`  - ${e}`));
  process.exit(1);
}

console.log(
  `PR Quality & Security Gate PASSED (${jsonFiles.length} JSON files, ${jsFiles.length} JS files, ${scanFiles.length} scanned files).`
);
