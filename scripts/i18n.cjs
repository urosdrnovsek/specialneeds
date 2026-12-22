'use strict';
// Translations for the play app (index.html).
//
// Every English text the app shows or speaks is listed in i18n/keys.tsv (id, English, where it is used),
// found in the source: tr('…'), tr`…`, trn(n, '…', '…'), N('…'), and the fields of data tables passed to
// localize(). Each language has its translations in i18n/<code>/*.tsv, one "id<TAB>text" line each (a
// count's forms as JSON: {"one": "…", "few": "…", "other": "…"}). Word-picture names use the id "w:<id>".
//
//   node scripts/i18n.cjs            rewrite i18n/keys.tsv and report what each language still needs
//   node scripts/i18n.cjs --check    fail if i18n/keys.tsv is out of date
//   node scripts/i18n.cjs --todo sl  list the texts Slovene still needs (id, English)
//
// scripts/build-next.cjs turns i18n/<code>/*.tsv into dist/locales/<code>.json.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const dir = path.join(root, 'i18n');
const LANGS = ['sl', 'de', 'fr', 'es', 'ro', 'sk', 'hr'];

// Files only used by the games offered in English only (the reading games, built on English spelling).
// Their texts are listed but no translation is required.
const ENGLISH_ONLY = [
  'src/templates/sounds.js',
  'src/templates/soundbox.js',
  'src/templates/worddetective.js',
  'src/templates/lab/wordcase.js',
  'src/templates/lab/wordlab.js',
  'src/templates/fun/frogs.js',
  'src/templates/more/wordchain.js',
  'src/templates/explorer/bridge.js'
];

const idOf = text => crypto.createHash('sha1').update(text).digest('hex').slice(0, 8);
const enc = s => String(s).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/\t/g, '\\t');
const dec = s => String(s).replace(/\\(.)/g, (m, c) => (c === 'n' ? '\n' : c === 't' ? '\t' : c));

function sourceFiles() {
  const out = [];
  const walk = d => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) {
        if (e.name !== 'classic' && e.name !== 'styles') walk(p);
      } else if (e.name.endsWith('.js')) out.push(p);
    }
  };
  walk(path.join(root, 'src'));
  return out.sort();
}

/** Texts written in the code: tr('…'), tr`…`, trn(n, one, other). */
function codeTexts() {
  const acorn = require('acorn'),
    walk = require('acorn-walk');
  const found = new Map();
  const add = (text, file, extra = {}) => {
    if (!text || !/\p{L}/u.test(text)) return;
    const k = found.get(text) || { text, files: new Set(), ...extra };
    k.files.add(path.relative(root, file));
    Object.assign(k, extra);
    found.set(text, k);
  };
  const literal = node =>
    node?.type === 'Literal' && typeof node.value === 'string'
      ? node.value
      : node?.type === 'TemplateLiteral' && !node.expressions.length
        ? node.quasis[0].value.cooked
        : null;
  const problems = [];
  for (const file of sourceFiles()) {
    const src = fs.readFileSync(file, 'utf8');
    if (!/\b(trn?|N)\b/.test(src)) continue;
    const ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'module', locations: true });
    walk.full(ast, node => {
      if (node.type === 'TaggedTemplateExpression' && node.tag.name === 'tr') {
        const q = node.quasi.quasis.map(x => x.value.cooked);
        add(
          q.reduce((k, s, i) => k + s + (i < q.length - 1 ? '{' + i + '}' : ''), ''),
          file
        );
      } else if (node.type === 'CallExpression' && (node.callee.name === 'tr' || node.callee.name === 'N')) {
        const text = literal(node.arguments[0]);
        if (text !== null) add(text, file);
      } else if (node.type === 'CallExpression' && node.callee.name === 'trn') {
        const one = literal(node.arguments[1]),
          other = literal(node.arguments[2]);
        if (one === null || other === null)
          problems.push(`${path.relative(root, file)}:${node.loc.start.line} trn() needs two written forms`);
        else add(other, file, { one });
      }
    });
  }
  if (problems.length) throw Error(problems.join('\n'));
  return found;
}

/** Texts in data tables: bundles the app's modules for Node and reads every localize() table. */
function tableTexts() {
  const esbuild = require('esbuild');
  const files = sourceFiles().filter(f => !f.endsWith(path.join('src', 'main.js')));
  const entry =
    files.map((f, i) => `import * as m${i} from ${JSON.stringify(f)};`).join('\n') +
    `
import { localizedTables, isProse, NAMES } from ${JSON.stringify(path.join(root, 'src/core/i18n.js'))};
const out = [];
for (const { table, fields, skip, stack } of localizedTables()) {
  const line = +(String(stack).split('\\n')[2] || '').match(/:(\\d+):\\d+\\)?$/)?.[1];
  const walk = (node, field, skipped, index) => {
    if (Array.isArray(node)) return node.forEach((x, i) => walk(x, field, skipped, i));
    if (typeof node === 'string') {
      if (fields === '*' ? isProse(node) || NAMES.includes(field) : fields.includes(field) || (index !== undefined && fields.includes('#' + index))) out.push({ text: node, skipped, line });
      return;
    }
    if (!node || typeof node !== 'object') return;
    const s = skipped || (typeof skip === 'function' ? !!skip(node) : false);
    for (const k of Object.keys(node)) walk(node[k], k, s);
  };
  walk(table, '', skip === true);
}
// Goal targets that the grown-ups' list shows with term() (those that are not word pictures).
import { GOALS, englishOnly } from ${JSON.stringify(path.join(root, 'src/data/goals.js'))};
for (const g of GOALS)
  for (const t of g.targets || [])
    if (typeof t === 'string' && /^[a-z][a-z' -]*$/.test(t))
      out.push({ text: t, skipped: englishOnly(g), target: true, file: 'src/data/goals.js' });
globalThis.__i18nOut = out;`;
  const result = esbuild.buildSync({
    stdin: { contents: entry, resolveDir: root, sourcefile: 'i18n-entry.js' },
    bundle: true,
    format: 'iife',
    platform: 'neutral',
    write: false,
    logLevel: 'silent',
    loader: { '.css': 'empty' },
    define: { __I18N_EXTRACT__: 'true' }
  });
  const code = result.outputFiles[0].text;
  const g = {
    vocabularyData: { objects: [], categories: [] },
    document: undefined,
    console
  };
  g.globalThis = g;
  const vm = require('node:vm');
  vm.runInNewContext(code, g, { filename: 'i18n-entry.js' });
  // The bundle marks each module with a "// src/…" comment; a table belongs to the module above its line.
  const marks = [];
  code.split('\n').forEach((l, i) => {
    const m = l.match(/^\s*\/\/ (src\/\S+\.js)$/);
    if (m) marks.push([i + 1, m[1]]);
  });
  const fileAt = n => (n ? marks.filter(([at]) => at <= n).pop()?.[1] : undefined);
  const found = new Map();
  const vocabIds = new Set(vocabTexts().map(w => w.id.slice(2)));
  for (const { text, file, skipped, target, line } of g.__i18nOut) {
    if (!text || !/\p{L}/u.test(text)) continue;
    if (target && vocabIds.has(text)) continue;
    const k = found.get(text) || { text, files: new Set(), skipped: true };
    k.files.add(file || fileAt(line) || 'data');
    k.skipped = k.skipped && skipped;
    found.set(text, k);
  }
  return found;
}

/** Word-picture names (all 1,136), from dist/vocabulary-data.js. */
function vocabTexts() {
  const src = fs.readFileSync(path.join(root, 'dist/vocabulary-data.js'), 'utf8');
  const data = JSON.parse(src.slice(src.indexOf('{'), src.lastIndexOf('}') + 1));
  return data.objects.map(o => ({ id: 'w:' + o.id, text: o.label.replace(/-/g, ' ') }));
}

function collect() {
  const all = new Map();
  for (const source of [codeTexts(), tableTexts()])
    for (const [text, k] of source) {
      const had = all.get(text);
      if (!had) all.set(text, { ...k, files: new Set(k.files) });
      else {
        k.files.forEach(f => had.files.add(f));
        if (k.one) had.one = k.one;
        had.skipped = !!had.skipped && !!k.skipped;
      }
    }
  const rows = [];
  const ids = new Map();
  for (const k of [...all.values()].sort((a, b) => a.text.localeCompare(b.text))) {
    const id = idOf(k.text);
    if (ids.has(id)) throw Error(`Two texts share the id ${id}: "${ids.get(id)}" and "${k.text}"`);
    ids.set(id, k.text);
    const files = [...k.files].sort();
    const required = !k.skipped && !files.every(f => ENGLISH_ONLY.includes(f));
    rows.push({ id, text: k.text, one: k.one, files, required });
  }
  for (const w of vocabTexts()) rows.push({ id: w.id, text: w.text, files: ['vocabulary'], required: true });
  return rows;
}

function keysFile(rows) {
  return (
    '# Every English text of the play app. Generated by: node scripts/i18n.cjs  (do not edit by hand)\n' +
    '# id\tEnglish\tused in (* = English-only reading games: no translation needed)\n' +
    rows
      .map(
        r =>
          `${r.id}\t${enc(r.one ? JSON.stringify({ one: r.one, other: r.text }) : r.text)}\t${r.required ? '' : '* '}${r.files.join(' ')}`
      )
      .join('\n') +
    '\n'
  );
}

function readKeys() {
  const file = path.join(dir, 'keys.tsv');
  if (!fs.existsSync(file)) return [];
  return fs
    .readFileSync(file, 'utf8')
    .split('\n')
    .filter(l => l && !l.startsWith('#'))
    .map(l => {
      const [id, english, where = ''] = l.split('\t');
      let text = dec(english),
        one;
      if (text.startsWith('{"one"')) ({ one, other: text } = JSON.parse(text));
      return { id, text, one, required: !where.startsWith('*'), vocab: id.startsWith('w:') };
    });
}

/** A language's translations by id. Throws on a malformed line or an id given twice. */
function readLang(code) {
  const out = new Map();
  const d = path.join(dir, code);
  if (!fs.existsSync(d)) return out;
  for (const f of fs
    .readdirSync(d)
    .filter(n => n.endsWith('.tsv'))
    .sort()) {
    fs.readFileSync(path.join(d, f), 'utf8')
      .split('\n')
      .forEach((line, i) => {
        if (!line.trim() || line.startsWith('#')) return;
        const tab = line.indexOf('\t');
        if (tab < 1) throw Error(`i18n/${code}/${f}:${i + 1}: expected "id<TAB>text"`);
        const id = line.slice(0, tab),
          raw = dec(line.slice(tab + 1));
        if (out.has(id)) throw Error(`i18n/${code}/${f}:${i + 1}: ${id} is translated twice`);
        let value = raw;
        if (raw.startsWith('{"')) {
          try {
            value = JSON.parse(raw);
          } catch {
            throw Error(`i18n/${code}/${f}:${i + 1}: the forms are not valid JSON`);
          }
        }
        out.set(id, { value, where: `i18n/${code}/${f}:${i + 1}` });
      });
  }
  return out;
}

const placeholders = s =>
  [...String(s).matchAll(/\{(\w+)\}/g)]
    .map(m => m[1])
    .sort()
    .join(',');

/**
 * Natural sentences (i18n/<code>/natural/sentences.tsv: id<TAB>text, where {0:acc} asks for a form of the
 * word put in) and the forms of each word (natural/forms.tsv: word<TAB>acc=…<TAB>to=…). See src/core/i18n.js.
 */
function readNatural(code) {
  const lines = name => {
    const f = path.join(dir, code, 'natural', name);
    if (!fs.existsSync(f)) return [];
    return fs
      .readFileSync(f, 'utf8')
      .split('\n')
      .map((line, i) => ({ cells: line.split('\t'), where: `i18n/${code}/natural/${name}:${i + 1}` }))
      .filter(l => l.cells[0].trim() && !l.cells[0].startsWith('#'));
  };
  const sentences = new Map(),
    forms = {},
    wrong = [];
  for (const { cells, where } of lines('sentences.tsv')) {
    if (cells.length !== 2) wrong.push(`${where}: expected "id<TAB>text"`);
    if (sentences.has(cells[0])) wrong.push(`${where}: ${cells[0]} is given twice`);
    sentences.set(cells[0], { value: cells[1] || '', where });
  }
  for (const { cells, where } of lines('forms.tsv')) {
    const [word, ...rest] = cells;
    if (forms[word]) wrong.push(`${where}: “${word}” is given twice`);
    forms[word] = {};
    for (const cell of rest) {
      const m = /^([a-z]+)=(\S.*)$/.exec(cell);
      if (!m) wrong.push(`${where}: expected "form=word", found "${cell}"`);
      else forms[word][m[1]] = m[2];
    }
  }
  return { sentences, forms, wrong };
}
/** Problems with a language's natural sentences: placeholders and form names. */
function auditNatural(code, byId, t) {
  const { sentences, forms, wrong } = readNatural(code);
  const names = new Set(Object.values(forms).flatMap(f => Object.keys(f)));
  const set = s => [...new Set(placeholders(s).split(','))].join(',');
  for (const [id, { value, where }] of sentences) {
    const k = byId.get(id);
    if (!k || k.one || !t.has(id)) {
      wrong.push(`${where}: ${id} is not a text with a plain translation`);
      continue;
    }
    const asked = [...value.matchAll(/\{\w+:(\w+)\}/g)].map(m => m[1]);
    if (!asked.length) wrong.push(`${where}: asks for no form; correct the plain translation instead`);
    for (const f of asked)
      if (f !== 'Word' && !names.has(f[0].toLowerCase() + f.slice(1)))
        wrong.push(`${where}: no word has the form "${f}"`);
    if (set(value.replace(/\{(\w+):\w+\}/g, '{$1}')) !== set(k.text))
      wrong.push(`${where}: placeholders differ from the English`);
  }
  return wrong;
}

/** Problems with a language: missing texts, unknown ids, placeholders that differ from the English. */
function audit(code, keys = readKeys()) {
  const t = readLang(code),
    byId = new Map(keys.map(k => [k.id, k]));
  const missing = keys.filter(k => k.required && !t.has(k.id));
  const unknown = [...t.keys()].filter(id => !byId.has(id));
  const wrong = [];
  for (const [id, { value, where }] of t) {
    const k = byId.get(id);
    if (!k) continue;
    const want = placeholders(k.text);
    const forms = typeof value === 'object' ? Object.values(value) : [value];
    if (typeof value === 'object' && !k.one)
      wrong.push(`${where}: forms given for a text that is not a count`);
    if (typeof value === 'object' && !value.other) wrong.push(`${where}: a count needs an "other" form`);
    for (const f of forms) {
      const have = placeholders(f);
      // A count's forms may leave out {n} (e.g. "one star").
      const ok = have === want || (k.one && have === want.replace(/(^|,)n(,|$)/, '$1').replace(/^,|,$/g, ''));
      if (!ok) wrong.push(`${where}: placeholders {${have}} differ from the English {${want}}`);
    }
  }
  wrong.push(...auditNatural(code, byId, t));
  return { missing, unknown, wrong, count: t.size };
}

/**
 * A translation keeps the English text's leading and trailing spaces, which join it to the words around
 * it (" with ", "Found it! "). TSV lines are easy to trim by accident, so the spaces are put back here.
 * A translation that starts with punctuation (":" for " with ") keeps its own start.
 */
const keepEdges = (en, s) => {
  if (typeof s !== 'string') return s;
  const lead = en.match(/^\s*/)[0],
    trail = en.match(/\s*$/)[0];
  let out = s;
  if (lead && !/^\s/.test(out) && !/^[,.:;!?)]/.test(out)) out = lead + out;
  if (trail && !/\s$/.test(out)) out += trail;
  return out;
};
const withEdges = (en, v) =>
  typeof v === 'object'
    ? Object.fromEntries(Object.entries(v).map(([k, f]) => [k, keepEdges(en, f)]))
    : keepEdges(en, v);

/** dist/locales/<code>.json: { texts: { English: translation }, words: { id: name }, natural, forms }. */
function localeJson(code, keys = readKeys()) {
  const t = readLang(code);
  const texts = {},
    words = {};
  for (const k of keys) {
    const got = t.get(k.id);
    if (!got) continue;
    if (k.vocab) words[k.id.slice(2)] = got.value;
    else texts[k.text] = withEdges(k.text, got.value);
  }
  const { sentences, forms } = readNatural(code),
    natural = {};
  for (const k of keys) {
    const got = sentences.get(k.id);
    if (got) natural[k.text] = withEdges(k.text, got.value);
  }
  return JSON.stringify({ lang: code, texts, words, natural, forms });
}

module.exports = { LANGS, readKeys, readLang, readNatural, audit, localeJson, collect, keysFile, idOf };

if (require.main === module) {
  const file = path.join(dir, 'keys.tsv');
  const todo = process.argv.indexOf('--todo');
  if (todo > 0) {
    const code = process.argv[todo + 1];
    const { missing } = audit(code);
    const only = process.argv.includes('--vocab') ? 'vocab' : process.argv.includes('--texts') ? 'texts' : '';
    for (const k of missing) {
      if ((only === 'vocab' && !k.vocab) || (only === 'texts' && k.vocab)) continue;
      console.log(`${k.id}\t${enc(k.one ? JSON.stringify({ one: k.one, other: k.text }) : k.text)}`);
    }
    process.exit(0);
  }
  const next = keysFile(collect());
  const old = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
  if (process.argv.includes('--check')) {
    if (next !== old) {
      console.error('i18n/keys.tsv is out of date. Run: node scripts/i18n.cjs');
      process.exit(1);
    }
    // A translation whose placeholders differ from the English, or whose id no longer exists, is an error.
    // A missing translation is only reported: the app shows that text in English until it is translated.
    let bad = 0;
    for (const code of LANGS) {
      const a = audit(code);
      for (const w of a.wrong) console.error(`${code}: ${w}`);
      for (const id of a.unknown) console.error(`${code}: unknown id ${id}`);
      if (a.missing.length)
        console.log(`${code}: ${a.missing.length} texts not translated yet (shown in English)`);
      bad += a.wrong.length + a.unknown.length;
    }
    if (bad) process.exit(1);
    console.log('The list of texts is current and every translation matches it.');
    process.exit(0);
  }
  fs.mkdirSync(dir, { recursive: true });
  if (next !== old) fs.writeFileSync(file, next);
  const keys = readKeys();
  const required = keys.filter(k => k.required).length;
  console.log(`${keys.length} texts (${required} to translate).`);
  for (const code of LANGS) {
    const a = audit(code, keys);
    console.log(
      `${code}: ${required - a.missing.length}/${required}` +
        (a.unknown.length ? `, ${a.unknown.length} unknown ids` : '') +
        (a.wrong.length ? `, ${a.wrong.length} problems` : '')
    );
    for (const w of a.wrong.slice(0, 10)) console.log('  ' + w);
  }
}
