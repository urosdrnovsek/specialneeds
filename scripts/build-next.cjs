'use strict';
// Bundles the new app (src/) into dist/next.js and dist/next.css with esbuild.
//   npm run build:next          build once
//   npm run build:next -- --watch   rebuild on change
//   npm run build:next -- --check   fail if dist/next.* is out of date (used by npm run check)
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const esbuild = require('esbuild');
const i18n = require('./i18n.cjs');
const root = path.resolve(__dirname, '..');
// The translations: dist/locales/<code>.json from i18n/<code>/*.tsv. Each file's version stamp is built
// into the bundle (__LOCALES__), so a changed translation is fetched fresh and saved for offline use.
const locales = Object.fromEntries(i18n.LANGS.map(code => [code, i18n.localeJson(code)]));
// Only a language with every text translated is offered (the others stay hidden until they are).
const stamps = Object.fromEntries(
  Object.entries(locales)
    .filter(([code]) => !i18n.audit(code).missing.length)
    .map(([code, json]) => [code, crypto.createHash('sha256').update(json).digest('hex').slice(0, 10)])
);
const options = {
  entryPoints: [path.join(root, 'src/main.js')],
  bundle: true,
  format: 'iife',
  target: ['es2020', 'chrome90', 'safari14', 'firefox90'],
  minify: true,
  legalComments: 'none',
  charset: 'utf8',
  logLevel: 'warning',
  define: { __LOCALES__: JSON.stringify(stamps) }
};
async function main() {
  if (process.argv.includes('--watch')) {
    const ctx = await esbuild.context({ ...options, outfile: path.join(root, 'dist/next.js') });
    await ctx.watch();
    console.log('Watching src/ …');
    return;
  }
  const result = await esbuild.build({ ...options, write: false, outfile: path.join(root, 'dist/next.js') });
  let stale = 0;
  const files = [
    ...result.outputFiles,
    ...Object.entries(locales).map(([code, json]) => ({
      path: path.join(root, 'dist/locales', code + '.json'),
      contents: Buffer.from(json)
    }))
  ];
  if (!process.argv.includes('--check')) fs.mkdirSync(path.join(root, 'dist/locales'), { recursive: true });
  for (const f of files) {
    const old = fs.existsSync(f.path) ? fs.readFileSync(f.path) : null;
    if (!old || !old.equals(Buffer.from(f.contents))) {
      stale++;
      if (!process.argv.includes('--check')) fs.writeFileSync(f.path, f.contents);
    }
  }
  if (process.argv.includes('--check')) {
    if (stale) {
      console.error('dist/next.* or dist/locales/ is out of date. Run: npm run build:next');
      process.exit(1);
    }
    console.log('The new app bundle is current.');
  } else
    console.log(
      `Built ${files.map(f => path.relative(root, f.path) + ' (' + (f.contents.length / 1024).toFixed(0) + ' KB)').join(', ')}`
    );
}
main().catch(e => {
  console.error(e);
  process.exit(1);
});
