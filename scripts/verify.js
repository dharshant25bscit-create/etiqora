'use strict';

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

function assert(cond, msg) {
  if (!cond) {
    console.error('FAIL:', msg);
    process.exitCode = 1;
  } else {
    console.log('PASS:', msg);
  }
}

// 1. Check required files
const requiredFiles = [
  'package.json',
  'capacitor.config.json',
  'electron/main.js',
  'electron/preload.js',
  'www/index.html',
  'www/styles.css',
  'www/app.js',
  'www/manifest.webmanifest',
  'www/sw.js',
  'www/icons/icon.svg',
  'www/icons/icon-32.png',
  'www/icons/icon-192.png',
  'www/icons/icon-512.png',
  'www/icons/icon-maskable-512.png',
  'www/icons/apple-touch-icon.png',
  'assets/icon.ico',
  'assets/icon-512.png',
  'assets/icon-1024.png',
  '.github/workflows/build.yml'
];

for (const rel of requiredFiles) {
  const full = path.join(root, rel);
  assert(fs.existsSync(full) && fs.statSync(full).size > 0, `exists & non-empty: ${rel}`);
}

// 2. Validate JSON files
for (const rel of ['package.json', 'capacitor.config.json', 'www/manifest.webmanifest']) {
  try {
    JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8'));
    console.log('PASS: valid JSON:', rel);
  } catch (err) {
    assert(false, `valid JSON: ${rel} (${err.message})`);
  }
}

// 3. Check all PNG files have valid PNG magic bytes
const pngMagic = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
for (const rel of [
  'www/icons/icon-32.png',
  'www/icons/icon-192.png',
  'www/icons/icon-512.png',
  'www/icons/icon-maskable-512.png',
  'www/icons/apple-touch-icon.png',
  'assets/icon-512.png',
  'assets/icon-1024.png'
]) {
  const buf = fs.readFileSync(path.join(root, rel));
  assert(buf.subarray(0, 8).equals(pngMagic), `valid PNG signature: ${rel}`);
}

// 4. Check Windows ICO header
const icoBuf = fs.readFileSync(path.join(root, 'assets/icon.ico'));
assert(icoBuf.readUInt16LE(0) === 0 && icoBuf.readUInt16LE(2) === 1 && icoBuf.readUInt16LE(4) >= 4, 'valid multi-size Windows ICO');

// 5. Check JS syntax / content completeness in www/app.js
const appJs = fs.readFileSync(path.join(root, 'www/app.js'), 'utf8');
const seedIds = [
  'jp-bow', 'in-hospitality', 'maori-greeting', 'thailand-feet', 'france-meals',
  'ghana-greetings', 'kr-shoes', 'mx-festival', 'sa-dress', 'br-space'
];
for (const id of seedIds) {
  assert(appJs.includes(`'${id}'`), `seed guide present: ${id}`);
}
assert(appJs.includes('Māori'), 'proper Māori spelling preserved');
assert(!appJs.includes('■'), 'no broken missing-glyph squares in app.js');

const indexHtml = fs.readFileSync(path.join(root, 'www/index.html'), 'utf8');
assert(!indexHtml.includes('■'), 'no broken missing-glyph squares in index.html');
assert(indexHtml.includes('manifest.webmanifest'), 'manifest linked in index.html');
assert(indexHtml.includes('viewport-fit=cover'), 'mobile safe-area viewport configured');

// 6. Check Capacitor Android project if generated
if (fs.existsSync(path.join(root, 'android', 'app', 'src', 'main', 'assets', 'public', 'index.html'))) {
  console.log('PASS: Android project synced with www/index.html');
} else if (fs.existsSync(path.join(root, 'android'))) {
  assert(false, 'Android project exists but www/index.html not synced yet');
} else {
  console.log('INFO: android/ directory not generated yet (run npm run cap:add:android)');
}

// 7. Check for syntax validity using Node
const { execFileSync } = require('child_process');
for (const jsFile of ['www/app.js', 'www/sw.js', 'electron/main.js', 'electron/preload.js', 'scripts/serve.js', 'scripts/generate-icons.js']) {
  try {
    execFileSync(process.execPath, ['--check', path.join(root, jsFile)], { stdio: 'pipe' });
    console.log('PASS: syntax ok:', jsFile);
  } catch (err) {
    assert(false, `syntax error in ${jsFile}: ${err.stderr?.toString() || err.message}`);
  }
}

if (process.exitCode) {
  console.error('\nVerification failed.');
} else {
  console.log('\nAll Etiqora verification checks passed!');
}
