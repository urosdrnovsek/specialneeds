'use strict';
// Builds the classic library's scripts (dist/*.js loaded by dist/classic.html) from src/classic/.
//   src/classic/core/      storage, preferences, router, the shell and shared play helpers
//   src/classic/courses/   the courses, pathways, calm, focus, playroom and world games
//   src/classic/reading/   the supported reading games and their data
//   src/classic/studio/    the grown-ups' studio (research, design, missions, device backups)
// Most files are classic scripts that share globals in classic.html order, so they are copied as
// they are (same semantics as before). Files written as ES modules (with `export`) are bundled by
// esbuild into a script that sets one global (named in GLOBALS) and module.exports for Node tests:
// the default export if there is one, otherwise the object of named exports.
//   npm run build:classic            write dist/
//   npm run build:classic -- --check fail if dist/ is out of date (used by npm run check)
const fs = require('node:fs');
const path = require('node:path');
const esbuild = require('esbuild');

const root = path.resolve(__dirname, '..');
const src = path.join(root, 'src/classic');
const dist = path.join(root, 'dist');
const GLOBALS = {
  'app-storage.js': 'AppStorage',
  'router.js': 'AppRouter',
  'up-next.js': 'UpNext',
  'studio-core.js': 'StudioCore',
  'studio-device-core.js': 'StudioDeviceCore',
  'studio-missions-core.js': 'StudioMissionCore'
};

async function build(file, full) {
  const text = fs.readFileSync(full, 'utf8');
  if (!/^export\s/m.test(text)) return text;
  const name = GLOBALS[file];
  if (!name) throw Error(`${file} is an ES module but has no global name in scripts/build-classic.cjs`);
  const result = await esbuild.build({
    entryPoints: [full],
    bundle: true,
    write: false,
    format: 'iife',
    globalName: name,
    target: 'es2020',
    legalComments: 'none',
    charset: 'utf8',
    logLevel: 'warning',
    banner: {
      js: `// Built by scripts/build-classic.cjs from src/classic/${path.relative(src, full)}. Do not edit.`
    },
    // A module with a default export becomes that value; one with named exports becomes the object
    // of them.
    footer: {
      js:
        (/^export default /m.test(text) ? `${name} = ${name}.default;\n` : '') +
        `if (typeof module !== 'undefined') module.exports = ${name};`
    }
  });
  const prettier = require('prettier');
  const options = (await prettier.resolveConfig(path.join(dist, file))) || {};
  return prettier.format(result.outputFiles[0].text, { ...options, filepath: path.join(dist, file) });
}

async function main() {
  const check = process.argv.includes('--check');
  const sources = new Map();
  for (const group of fs.readdirSync(src))
    for (const f of fs.readdirSync(path.join(src, group)))
      if (f.endsWith('.js')) {
        if (sources.has(f)) throw Error(`Two classic sources are called ${f}`);
        sources.set(f, path.join(src, group, f));
      }
  const html = fs.readFileSync(path.join(dist, 'classic.html'), 'utf8');
  const scripts = [...html.matchAll(/<script src="([\w.-]+\.js)(?:\?v=\w+)?"><\/script>/g)].map(m => m[1]);
  const missing = scripts.filter(f => !sources.has(f));
  if (missing.length)
    throw Error('classic.html loads scripts with no source in src/classic/: ' + missing.join(', '));
  let stale = [];
  for (const [file, full] of sources) {
    const out = await build(file, full),
      target = path.join(dist, file);
    if (!fs.existsSync(target) || fs.readFileSync(target, 'utf8') !== out) {
      stale.push(file);
      if (!check) fs.writeFileSync(target, out);
    }
  }
  if (check && stale.length) {
    console.error(`dist/ is out of date for ${stale.join(', ')}. Run: npm run build:classic`);
    process.exit(1);
  }
  if (!check) console.log(`Built ${sources.size} classic scripts (${stale.length} changed).`);
}
main().catch(e => {
  console.error(e.message);
  process.exit(1);
});
