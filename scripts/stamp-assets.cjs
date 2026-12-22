'use strict';
// Rewrites the ?v= cache-busting stamps in the app pages (index.html: the new app; classic.html: the
// classic library) to the first 10 hex characters of each referenced file's SHA-256, then writes the
// offline service worker's VERSION and ASSETS list (every stamped file of both pages).
// Run after editing any script or stylesheet:  npm run stamp      (check only: --check)
// APP_DIST=<dir> stamps another copy of the app (used by the production build).
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const dist = path.resolve(process.env.APP_DIST || path.resolve(__dirname, '../dist'));
const hash = buf => crypto.createHash('sha256').update(buf).digest('hex').slice(0, 10);
// index.html, the same page in each other language (sl.html …), the classic library and the privacy notice.
const languagePages = fs.readdirSync(dist).filter(n => /^[a-z]{2}\.html$/.test(n));
const pages = ['index.html', ...languagePages.sort(), 'classic.html', 'privacy.html'].filter(p =>
  fs.existsSync(path.join(dist, p))
);
if (!pages.length) throw Error('No app page found in ' + dist);
let changed = 0;
const assets = new Set(),
  outputs = [];
for (const page of pages) {
  const file = path.join(dist, page),
    html = fs.readFileSync(file, 'utf8');
  const out = html.replace(/(src|href)="([\w./-]+\.(?:js|css))(?:\?v=[\w]+)?"/g, (m, attr, name) => {
    const full = path.join(dist, name);
    if (!fs.existsSync(full)) throw Error(`Missing asset referenced by ${page}: ${name}`);
    const v = hash(fs.readFileSync(full));
    const next = `${attr}="${name}?v=${v}"`;
    assets.add(`${name}?v=${v}`);
    if (next !== m) changed++;
    return next;
  });
  outputs.push([file, html, out]);
}
// Service worker: cache the pages' files plus the classic page, the privacy notice, manifest and icons.
const extra = [
  'classic.html',
  'privacy.html',
  'manifest.webmanifest',
  ...languagePages,
  ...languagePages.map(n => `manifest.${n.slice(0, 2)}.webmanifest`),
  'icon.svg',
  'icon-192.png',
  'icon-512.png',
  'apple-touch-icon.png'
].filter(n => fs.existsSync(path.join(dist, n)));
// The translations, under the same stamp the bundle asks for (see scripts/build-next.cjs).
const localeDir = path.join(dist, 'locales');
if (fs.existsSync(localeDir))
  for (const f of fs
    .readdirSync(localeDir)
    .filter(n => n.endsWith('.json'))
    .sort())
    extra.push(`locales/${f}?v=${hash(fs.readFileSync(path.join(localeDir, f)))}`);
const swFile = path.join(dist, 'sw.js');
let swChanged = false,
  swOut = null;
if (fs.existsSync(swFile)) {
  const sw = fs.readFileSync(swFile, 'utf8');
  const list = [...assets, ...extra];
  // The worker's own code counts too (without the two lines rewritten here), so a change to how it
  // caches also starts a fresh offline copy.
  const code = sw.replace(/const VERSION = '[^']*';/, '').replace(/const ASSETS = \[[^\]]*\];/, '');
  const version = hash(Buffer.from(outputs.map(o => o[2]).join('\n') + list.join('\n') + code));
  swOut = sw
    .replace(/const VERSION = '[^']*';/, `const VERSION = '${version}';`)
    .replace(/const ASSETS = \[[^\]]*\];/, `const ASSETS = ${JSON.stringify(list)};`);
  swChanged = swOut !== sw;
}
if (process.argv.includes('--check')) {
  if (changed || swChanged) {
    console.error(
      `${changed} asset stamp(s)${swChanged ? ' and the service worker list' : ''} are stale. Run: npm run stamp`
    );
    process.exit(1);
  }
  console.log('Asset stamps are current.');
} else {
  for (const [file, html, out] of outputs) if (out !== html) fs.writeFileSync(file, out);
  if (swOut !== null) fs.writeFileSync(swFile, swOut);
  console.log(`Updated ${changed} asset stamp(s)${swChanged ? ' and the service worker list' : ''}.`);
}
