const fs = require('node:fs'),
  path = require('node:path'),
  vm = require('node:vm'),
  crypto = require('node:crypto');
const root = path.resolve(__dirname, '..'),
  source = process.env.VOCAB_ART_SOURCE || path.join(root, 'art/vocabulary'),
  catalog = JSON.parse(fs.readFileSync(path.join(root, 'art/vocabulary/catalog.json'), 'utf8')),
  context = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(source, 'art-core.js'), 'utf8'), context);
for (let n = 1; n <= 6 && !process.env.VOCAB_METADATA_ONLY; n++) {
  const file = path.join(source, `part-${n}.js`);
  if (fs.existsSync(file)) vm.runInContext(fs.readFileSync(file, 'utf8'), context, { filename: file });
  else if (!process.env.VOCAB_PARTIAL) throw Error('Missing artwork part ' + n);
}
const esc = s =>
  String(s).replace(
    /[&<>"']/g,
    c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c]
  );
const out = path.join(root, 'dist/vocabulary/pictures');
fs.mkdirSync(out, { recursive: true });
let missing = [],
  duplicates = [],
  seen = new Map(),
  rendered = 0;
for (const item of catalog.objects) {
  item.image = 'vocabulary/pictures/' + item.id + '.svg';
  const body = vm.runInContext(`VocabArt[${JSON.stringify(item.id)}]?.()`, context);
  if (!body) {
    missing.push(item.id);
    continue;
  }
  if (/(?:undefined|NaN|<script|foreignObject|https?:\/\/)/.test(body))
    throw Error('Invalid artwork ' + item.id);
  const digest = crypto.createHash('sha256').update(body).digest('hex');
  if (seen.has(digest)) duplicates.push([seen.get(digest), item.id]);
  else seen.set(digest, item.id);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" role="img" aria-labelledby="title"><title id="title">${esc(item.label)}</title><g stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  fs.writeFileSync(path.join(out, item.id + '.svg'), svg);
  item.image = 'vocabulary/pictures/' + item.id + '.svg';
  item.revision = digest.slice(0, 10);
  rendered++;
}
const data = {
  schema: 1,
  source: catalog.source,
  objectCount: catalog.objects.length,
  categoryCount: catalog.categories.length,
  entryCount: catalog.categories.reduce((n, c) => n + c.entries.length, 0),
  objects: catalog.objects,
  categories: catalog.categories
};
fs.writeFileSync(path.join(root, 'dist/vocabulary/catalog.json'), JSON.stringify(data));
// The classic script's source (src/classic/) and its copy in dist/ stay the same file.
for (const file of ['src/classic/courses/vocabulary-data.js', 'dist/vocabulary-data.js'])
  fs.writeFileSync(
    path.join(root, file),
    "'use strict';\nconst vocabularyData=" + JSON.stringify(data) + ';\n'
  );
fs.writeFileSync(
  path.join(root, 'dist/vocabulary/README.txt'),
  'Original object illustrations for Spot & Match. Each object has one canonical ID; spelling variants and repeated category references do not increase the object count. Source vocabulary: the user-provided100-category everyday-word list. Images are original SVG artwork generated from the included source recipes, with no third-party font or image service.\n'
);
if (!process.env.VOCAB_PARTIAL) {
  const expected = new Set(catalog.objects.map(o => o.id + '.svg'));
  for (const f of fs.readdirSync(out))
    if (f.endsWith('.svg') && !expected.has(f)) fs.unlinkSync(path.join(out, f));
}
console.log(
  JSON.stringify({
    objects: catalog.objects.length,
    rendered,
    uniqueArtworkBodies: seen.size,
    missing,
    duplicateArtwork: duplicates
  })
);
if ((missing.length || duplicates.length) && !process.env.VOCAB_PARTIAL) process.exit(1);
