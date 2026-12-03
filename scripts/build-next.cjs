'use strict';
// Bundles the new app (src/) into dist/next.js and dist/next.css with esbuild.
//   npm run build:next          build once
//   npm run build:next -- --watch   rebuild on change
//   npm run build:next -- --check   fail if dist/next.* is out of date (used by npm run check)
const fs = require('node:fs');
const path = require('node:path');
const esbuild = require('esbuild');
const root = path.resolve(__dirname, '..');
const options = {
  entryPoints: [path.join(root, 'src/main.js')],
  bundle: true,
  format: 'iife',
  target: ['es2020', 'chrome90', 'safari14', 'firefox90'],
  minify: true,
  legalComments: 'none',
  charset: 'utf8',
  logLevel: 'warning'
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
  for (const f of result.outputFiles) {
    const old = fs.existsSync(f.path) ? fs.readFileSync(f.path) : null;
    if (!old || !old.equals(Buffer.from(f.contents))) {
      stale++;
      if (!process.argv.includes('--check')) fs.writeFileSync(f.path, f.contents);
    }
  }
  if (process.argv.includes('--check')) {
    if (stale) {
      console.error('dist/next.* is out of date. Run: npm run build:next');
      process.exit(1);
    }
    console.log('The new app bundle is current.');
  } else
    console.log(
      `Built ${result.outputFiles.map(f => path.relative(root, f.path) + ' (' + (f.contents.length / 1024).toFixed(0) + ' KB)').join(', ')}`
    );
}
main().catch(e => {
  console.error(e);
  process.exit(1);
});
