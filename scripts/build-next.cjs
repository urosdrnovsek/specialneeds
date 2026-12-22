'use strict';
// Bundles the new app (src/) into dist/next.js and dist/next.css with esbuild.
// and writes the page and the install file of each language (dist/<code>.html, dist/manifest.<code>.webmanifest).
//   npm run build:next          build once
//   npm run build:next -- --watch   rebuild on change
//   npm run build:next -- --check   fail if dist/next.* is out of date (used by npm run check)
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { pathToFileURL } = require('node:url');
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
// Search engines and shared links read a page's description without running its scripts, so each finished
// language has its own copy of index.html (dist/sl.html …) with its language, description and install file.
// They all open the same app; index.html stays the English one. The installed app starts on the same page, so
// it opens in that language (a language chosen in Child settings still comes first). The words are in src/data/page.js.
async function pages() {
  const { PAGE } = await import(pathToFileURL(path.join(root, 'src/data/page.js')).href);
  const index = fs.readFileSync(path.join(root, 'dist/index.html'), 'utf8');
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'dist/manifest.webmanifest'), 'utf8'));
  const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const put = (text, find, value) => {
    if (!find.test(text)) throw Error('dist/index.html has no ' + find);
    return text.replace(find, () => value);
  };
  return Object.keys(stamps).flatMap(code => {
    const { texts } = JSON.parse(locales[code]);
    const about = esc(texts[PAGE.about]);
    let html = put(index, /<html lang="en">/, `<html lang="${code}">`);
    html = put(
      html,
      /<meta name="description" content="[^"]*"/,
      `<meta name="description" content="${about}"`
    );
    html = put(
      html,
      /<meta property="og:description" content="[^"]*"/,
      `<meta property="og:description" content="${about}"`
    );
    html = put(html, /href="manifest\.webmanifest"/, `href="manifest.${code}.webmanifest"`);
    html = put(
      html,
      /<noscript>.*<\/noscript>/,
      `<noscript><p style="padding:20px;font:18px sans-serif">${esc(texts[PAGE.noscript])}</p></noscript>`
    );
    return [
      { path: path.join(root, 'dist', code + '.html'), contents: Buffer.from(html), page: true },
      {
        path: path.join(root, 'dist', `manifest.${code}.webmanifest`),
        contents: Buffer.from(
          JSON.stringify(
            { ...manifest, lang: code, description: texts[PAGE.app], start_url: `./${code}.html` },
            null,
            1
          ) + '\n'
        )
      }
    ];
  });
}
// The pages' ?v= stamps are written later by scripts/stamp-assets.cjs, so they are left out when comparing.
const unstamped = buf => String(buf).replace(/\?v=\w+/g, '');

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
    })),
    ...(await pages())
  ];
  if (!process.argv.includes('--check')) fs.mkdirSync(path.join(root, 'dist/locales'), { recursive: true });
  for (const f of files) {
    const old = fs.existsSync(f.path) ? fs.readFileSync(f.path) : null;
    const same =
      old && (f.page ? unstamped(old) === unstamped(f.contents) : old.equals(Buffer.from(f.contents)));
    if (!same) {
      stale++;
      if (!process.argv.includes('--check')) fs.writeFileSync(f.path, f.contents);
    }
  }
  if (process.argv.includes('--check')) {
    if (stale) {
      console.error('dist/next.*, dist/locales/ or a language page is out of date. Run: npm run build:next');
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
