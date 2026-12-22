'use strict';

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

// Pure-Node PNG & ICO generator (zero external dependencies)
// Draws the Etiqora brand mark: #173f35 background, #d8e7b5 rounded emblem, crisp #173f35 "E"

const BG_R = 0x17, BG_G = 0x3f, BG_B = 0x35;       // #173f35
const LIME_R = 0xd8, LIME_G = 0xe7, LIME_B = 0xb5; // #d8e7b5
const GLOW_R = 0x24, GLOW_G = 0x5b, GLOW_B = 0x49; // #245b49

// Simple signed distance functions for clean anti-aliased rendering
function sdRoundedBox(px, py, bx, by, r) {
  const qx = Math.abs(px) - bx + r;
  const qy = Math.abs(py) - by + r;
  const outX = Math.max(qx, 0);
  const outY = Math.max(qy, 0);
  return Math.hypot(outX, outY) + Math.min(Math.max(qx, qy), 0) - r;
}

function sdLetterE(nx, ny) {
  // Coordinates centered at (0,0), emblem roughly [-0.5, 0.5]
  // Vertical stem on left
  const left = -0.20;
  const right = 0.21;
  const midRight = 0.16;
  const top = -0.26;
  const bot = 0.26;
  const thick = 0.088;

  const stem = sdRoundedBox(nx - (left + thick * 0.5), ny, thick * 0.5, (bot - top) * 0.5, 0.022);
  const topBar = sdRoundedBox(nx - (left + right) * 0.5, ny - (top + thick * 0.5), (right - left) * 0.5, thick * 0.5, 0.022);
  const midBar = sdRoundedBox(nx - (left + midRight) * 0.5, ny, (midRight - left) * 0.5, thick * 0.46, 0.020);
  const botBar = sdRoundedBox(nx - (left + right) * 0.5, ny - (bot - thick * 0.5), (right - left) * 0.5, thick * 0.5, 0.022);

  return Math.min(stem, topBar, midBar, botBar);
}

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function renderRGBA(size, { maskable = false, transparentCorners = false } = {}) {
  const buf = Buffer.alloc(size * size * 4);
  const aa = 1.6 / size;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // Normalized coords in [-0.5, 0.5]
      const u = (x + 0.5) / size - 0.5;
      const v = (y + 0.5) / size - 0.5;

      // Subtle diagonal gradient across deep green background
      const grad = clamp01((u + v + 1.0) * 0.5);
      let r = lerp(GLOW_R, BG_R, grad);
      let g = lerp(GLOW_G, BG_G, grad);
      let b = lerp(GLOW_B, BG_B, grad);
      let a = 255;

      if (transparentCorners && !maskable) {
        const bgDist = sdRoundedBox(u, v, 0.48, 0.48, 0.14);
        const bgAlpha = clamp01(0.5 - bgDist / aa);
        a = Math.round(bgAlpha * 255);
      }

      // Inner lime rounded badge (smaller when maskable so Android adaptive icon safe-zone is respected)
      const badgeHalf = maskable ? 0.25 : 0.30;
      const badgeRad = maskable ? 0.08 : 0.10;
      const dBadge = sdRoundedBox(u, v, badgeHalf, badgeHalf, badgeRad);
      const badgeCov = clamp01(0.5 - dBadge / aa);

      if (badgeCov > 0) {
        // Subtle inner lime highlight gradient
        const lg = clamp01((v / badgeHalf + 1.0) * 0.5);
        const lr = lerp(0xe6, LIME_R, lg);
        const lgg = lerp(0xf2, LIME_G, lg);
        const lb = lerp(0xc8, LIME_B, lg);

        r = lerp(r, lr, badgeCov);
        g = lerp(g, lgg, badgeCov);
        b = lerp(b, lb, badgeCov);
      }

      // Letter "E" scaled relative to badge
      const scale = maskable ? 1.18 : 1.0;
      const dE = sdLetterE(u * scale, v * scale);
      const eCov = clamp01(0.5 - dE / (aa * scale)) * badgeCov;

      if (eCov > 0) {
        r = lerp(r, BG_R, eCov);
        g = lerp(g, BG_G, eCov);
        b = lerp(b, BG_B, eCov);
      }

      const idx = (y * size + x) * 4;
      buf[idx] = Math.round(r);
      buf[idx + 1] = Math.round(g);
      buf[idx + 2] = Math.round(b);
      buf[idx + 3] = a;
    }
  }
  return buf;
}

// CRC32 for PNG chunks
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  crcTable[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function encodePNG(size, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const raw = Buffer.alloc((size * 4 + 1) * size);
  for (let y = 0; y < size; y++) {
    const rowStart = y * (size * 4 + 1);
    raw[rowStart] = 0; // filter: None
    rgba.copy(raw, rowStart + 1, y * size * 4, (y + 1) * size * 4);
  }

  const compressed = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    signature,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', compressed),
    pngChunk('IEND', Buffer.alloc(0))
  ]);
}

function encodeICO(pngEntries) {
  // Embed PNG images directly inside the ICO container (supported by Windows Vista+)
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(pngEntries.length, 4);

  const dirEntries = [];
  let offset = 6 + pngEntries.length * 16;

  for (const entry of pngEntries) {
    const dir = Buffer.alloc(16);
    dir[0] = entry.size >= 256 ? 0 : entry.size;
    dir[1] = entry.size >= 256 ? 0 : entry.size;
    dir[2] = 0;
    dir[3] = 0;
    dir.writeUInt16LE(1, 4);  // color planes
    dir.writeUInt16LE(32, 6); // bits per pixel
    dir.writeUInt32LE(entry.png.length, 8);
    dir.writeUInt32LE(offset, 12);
    dirEntries.push(dir);
    offset += entry.png.length;
  }

  return Buffer.concat([header, ...dirEntries, ...pngEntries.map(e => e.png)]);
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

const root = path.resolve(__dirname, '..');
const assetsDir = path.join(root, 'assets');
const wwwIconsDir = path.join(root, 'www', 'icons');
ensureDir(assetsDir);
ensureDir(wwwIconsDir);

// SVG icon for crisp browser favicon & reference
const svgIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="Etiqora">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#245b49"/>
      <stop offset="100%" stop-color="#173f35"/>
    </linearGradient>
    <linearGradient id="lime" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#e6f2c8"/>
      <stop offset="100%" stop-color="#d8e7b5"/>
    </linearGradient>
  </defs>
  <rect x="8" y="8" width="496" height="496" rx="108" fill="url(#bg)"/>
  <rect x="104" y="104" width="304" height="304" rx="76" fill="url(#lime)"/>
  <path d="M174 156h164a12 12 0 0 1 12 12v22a12 12 0 0 1-12 12H224v34h92a12 12 0 0 1 12 12v20a12 12 0 0 1-12 12h-92v34h114a12 12 0 0 1 12 12v22a12 12 0 0 1-12 12H174a12 12 0 0 1-12-12V168a12 12 0 0 1 12-12Z" fill="#173f35"/>
</svg>
`;

fs.writeFileSync(path.join(assetsDir, 'icon.svg'), svgIcon, 'utf8');
fs.writeFileSync(path.join(wwwIconsDir, 'icon.svg'), svgIcon, 'utf8');

// Generate web/PWA PNG icons
const webSizes = [
  { size: 32, file: 'icon-32.png', maskable: false, transparentCorners: true },
  { size: 180, file: 'apple-touch-icon.png', maskable: false, transparentCorners: false },
  { size: 192, file: 'icon-192.png', maskable: false, transparentCorners: false },
  { size: 512, file: 'icon-512.png', maskable: false, transparentCorners: false },
  { size: 512, file: 'icon-maskable-512.png', maskable: true, transparentCorners: false }
];

for (const item of webSizes) {
  const png = encodePNG(item.size, renderRGBA(item.size, {
    maskable: item.maskable,
    transparentCorners: item.transparentCorners
  }));
  fs.writeFileSync(path.join(wwwIconsDir, item.file), png);
  if (item.size === 512 && !item.maskable) {
    fs.writeFileSync(path.join(assetsDir, 'icon-512.png'), png);
  }
}

// Generate 1024px master PNG for Capacitor assets / Play Store reference
const master1024 = encodePNG(1024, renderRGBA(1024, { maskable: false, transparentCorners: false }));
fs.writeFileSync(path.join(assetsDir, 'icon-1024.png'), master1024);

// Generate multi-resolution Windows ICO (16, 24, 32, 48, 64, 128, 256)
const icoSizes = [16, 24, 32, 48, 64, 128, 256];
const icoEntries = icoSizes.map(size => ({
  size,
  png: encodePNG(size, renderRGBA(size, { maskable: false, transparentCorners: true }))
}));
fs.writeFileSync(path.join(assetsDir, 'icon.ico'), encodeICO(icoEntries));

// Generate Android launcher mipmap icons (if android/ exists, also write directly)
const mipmapSpecs = [
  { folder: 'mipmap-mdpi', size: 48 },
  { folder: 'mipmap-hdpi', size: 72 },
  { folder: 'mipmap-xhdpi', size: 96 },
  { folder: 'mipmap-xxhdpi', size: 144 },
  { folder: 'mipmap-xxxhdpi', size: 192 }
];
const androidResDir = path.join(root, 'android', 'app', 'src', 'main', 'res');
if (fs.existsSync(androidResDir)) {
  for (const spec of mipmapSpecs) {
    const outDir = path.join(androidResDir, spec.folder);
    ensureDir(outDir);
    const square = encodePNG(spec.size, renderRGBA(spec.size, { maskable: false, transparentCorners: true }));
    const round = encodePNG(spec.size, renderRGBA(spec.size, { maskable: true, transparentCorners: false }));
    const fg = encodePNG(spec.size, renderRGBA(spec.size, { maskable: true, transparentCorners: false }));
    fs.writeFileSync(path.join(outDir, 'ic_launcher.png'), square);
    fs.writeFileSync(path.join(outDir, 'ic_launcher_round.png'), round);
    fs.writeFileSync(path.join(outDir, 'ic_launcher_foreground.png'), fg);
  }
  console.log('Updated Android mipmap launcher icons.');
}

console.log('Generated Etiqora icons in assets/ and www/icons/.');
