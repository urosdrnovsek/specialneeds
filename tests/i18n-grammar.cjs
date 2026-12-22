// The market stall's requests and the puppet show's sentences in every language (src/data/grammar.js),
// and the page and install file of each language (dist/sl.html, dist/manifest.sl.webmanifest …).
//   node tests/i18n-grammar.cjs
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const root = path.resolve(__dirname, '..');
const { LANGS } = require('../scripts/i18n.cjs');
const src = f => pathToFileURL(path.join(root, 'src', f)).href;

// Sentences checked by hand, one of each kind: a request for 1 and for 2 or 3, a sentence, a turned one.
const EXAMPLES = {
  en: [
    'one big red apple',
    'two small blue balls',
    'The dog chases the cat.',
    'The cat is chased by the dog.'
  ],
  sl: ['eno veliko rdeče jabolko', 'dve mali modri žogi', 'Pes lovi mačko.', 'Mačko lovi pes.'],
  de: [
    'einen großen roten Apfel',
    'zwei kleine blaue Bälle',
    'Der Hund jagt die Katze.',
    'Die Katze wird vom Hund gejagt.'
  ],
  fr: [
    'une grosse pomme rouge',
    'deux petits ballons bleus',
    'Le chien poursuit le chat.',
    'Le chat est poursuivi par le chien.'
  ],
  es: [
    'una manzana roja grande',
    'dos pelotas azules pequeñas',
    'El perro persigue al gato.',
    'El gato es perseguido por el perro.'
  ],
  ro: [
    'un măr roșu mare',
    'două mingi albastre mici',
    'Câinele fugărește pisica.',
    'Pisica este fugărită de câine.'
  ],
  sk: ['jedno veľké červené jablko', 'dve malé modré lopty', 'Pes naháňa mačku.', 'Mačku naháňa pes.'],
  hr: ['jednu veliku crvenu jabuku', 'dvije male plave lopte', 'Pas lovi mačku.', 'Mačku lovi pas.']
};

(async () => {
  globalThis.__testLocales = Object.fromEntries(LANGS.map(l => [l, 'test']));
  const { useTexts } = await import(src('core/i18n.js'));
  const { GRAMMAR, stallPhrase, stallMany, puppetWord, frame, isFixed, fixedWord } = await import(
    src('data/grammar.js')
  );
  const { ANIMALS, VERBS, sentence } = await import(src('templates/more/puppets.js'));
  const { GOODS } = await import(src('templates/explorer/stall.js'));
  const pairs = Object.keys(VERBS).filter(v => !VERBS[v].solo);
  for (const lang of ['en', ...LANGS]) {
    const file = path.join(root, 'dist/locales', lang + '.json');
    useTexts(lang, lang === 'en' ? {} : JSON.parse(fs.readFileSync(file, 'utf8')));
    const good = (s, what) =>
      assert(typeof s === 'string' && s && !/undefined|\s\s|^\s|\s$/.test(s), `${lang}: ${what}: "${s}"`);

    // Every request the stall can be asked for.
    assert(GRAMMAR.stall[lang] && GRAMMAR.puppets[lang], lang + ' has its own words');
    for (const [thing, { colours }] of Object.entries(GOODS)) {
      good(stallMany(thing), thing);
      for (const n of [1, 2, 3])
        for (const size of ['big', 'small'])
          for (const colour of colours) good(stallPhrase(thing, { n, size, colour }), `${n} ${thing}`);
    }
    // Every puppet sentence. Swapping the animals always changes the sentence, both ways round, so it
    // never leaves open who does it.
    for (const verb of Object.keys(VERBS)) good(puppetWord(verb), verb);
    for (const doer of Object.keys(ANIMALS)) {
      for (const verb of Object.keys(VERBS).filter(v => VERBS[v].solo))
        good(sentence({ doer, verb }, false), verb);
      for (const getter of Object.keys(ANIMALS).filter(a => a !== doer))
        for (const verb of pairs) {
          const plain = sentence({ doer, verb, getter }, false),
            turned = sentence({ doer, verb, getter }, true);
          good(plain, verb);
          good(turned, verb);
          assert.notEqual(turned, sentence({ doer: getter, verb, getter: doer }, false), lang);
          // The words in the places are the words of the sentence.
          for (const [t, text] of [
            [false, plain],
            [true, turned]
          ]) {
            const s = { doer, verb, getter };
            const built = frame(false, t)
              .map(p => (isFixed(p) ? fixedWord(p) : puppetWord(s[p], { place: p, turned: t, getter })))
              .join(' ');
            if (lang !== 'en') assert.equal(built.toLowerCase() + '.', text.toLowerCase());
          }
        }
    }
    const dogCat = { doer: 'dog', verb: 'chases', getter: 'cat' };
    assert.deepEqual(
      [
        stallPhrase('apple', { n: 1, size: 'big', colour: 'red' }),
        stallPhrase('ball', { n: 2, size: 'small', colour: 'blue' }),
        sentence(dogCat, false),
        sentence(dogCat, true)
      ],
      EXAMPLES[lang]
    );
  }

  // Each language's page and install file say what the app is in that language, and work offline.
  const read = f => fs.readFileSync(path.join(root, 'dist', f), 'utf8');
  const english = read('index.html').match(/name="description" content="([^"]+)"/)[1];
  const seen = new Set([english]);
  for (const lang of LANGS) {
    const html = read(lang + '.html');
    assert.match(html, new RegExp(`<html lang="${lang}">`));
    const about = html.match(/name="description" content="([^"]+)"/)[1];
    assert(!seen.has(about), lang + ': its own description');
    seen.add(about);
    assert.equal(html.match(/property="og:description" content="([^"]+)"/)[1], about);
    const file = `manifest.${lang}.webmanifest`;
    assert(html.includes(`href="${file}"`), lang + ' links its install file');
    const manifest = JSON.parse(read(file)),
      base = JSON.parse(read('manifest.webmanifest'));
    assert.equal(manifest.lang, lang);
    assert.equal(manifest.start_url, `./${lang}.html`, 'installed, it opens in the same language');
    assert(read('sw.js').includes(`"${lang}.html"`), lang + '.html is saved for offline use');
    assert.notEqual(manifest.description, base.description);
    for (const k of ['name', 'icons', 'display']) assert.deepEqual(manifest[k], base[k]);
    assert(read('sw.js').includes(`"${file}"`), file + ' is saved for offline use');
  }
  console.log(`Sentences and page descriptions checked in ${LANGS.length + 1} languages.`);
})().catch(e => {
  console.error(e);
  process.exit(1);
});
