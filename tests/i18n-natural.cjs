// The sentences built around a word ("Find the {0}."), in every language: plays every game many times, following
// its hints and tapping at random, and checks that each word put into a natural sentence
// (i18n/<code>/natural/) has the form the sentence asks for, and that no {placeholder} reaches the screen.
//   node tests/i18n-natural.cjs           120 plays of each game
//   SEEDS=400 LANGS=sl,de node tests/i18n-natural.cjs
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const root = path.resolve(__dirname, '..');
const i18n = require('../scripts/i18n.cjs');
const src = f => pathToFileURL(path.join(root, 'src', f)).href;
const LANGS = process.env.LANGS ? process.env.LANGS.split(',') : i18n.LANGS;
const SEEDS = +process.env.SEEDS || 120;

// Checked by hand: a word that changes, inside each language's own sentence.
const FIND = 'Can you find the {0}?';
const EXAMPLES = {
  sl: ['Ali najdeš žogo?', 'Tapni medvedka.'],
  de: ['Findest du den Ball?', 'Tippe auf den Teddybären.'],
  fr: ['Tu trouves la balle ?', 'Touche l’ours en peluche.'],
  es: ['¿Encuentras la pelota?', 'Toca el osito de peluche.'],
  ro: ['Poți găsi mingea?', 'Atinge ursulețul de pluș.'],
  sk: ['Nájdeš loptu?', 'Ťukni na plyšového macka.'],
  hr: ['Možeš li naći loptu?', 'Dodirni plišanog medvjedića.']
};
// A monster order and a lost thing: several words that change together.
const ORDERS = {
  sl: ['Naredi zeleno pošast s tremi očmi in brez rogov.', 'Okence je prineslo modro plastenko s črtami.'],
  de: [
    'Mach ein grünes Monster mit drei Augen und ohne Hörner.',
    'Das Fundbüro hat eine blaue Flasche mit Streifen gebracht.'
  ],
  fr: [
    'Fais un monstre vert avec trois yeux et sans cornes.',
    'Le bureau a apporté une gourde bleue à rayures.'
  ],
  es: [
    'Haz un monstruo verde con tres ojos y sin cuernos.',
    'La oficina ha traído una botella azul de rayas.'
  ],
  ro: ['Fă un monstru verde cu trei ochi și fără coarne.', 'Biroul a adus o sticlă albastră cu dungi.'],
  sk: ['Urob zelenú príšeru s tromi očami a bez rohov.', 'Okienko prinieslo modrú fľašu s pásikmi.'],
  hr: ['Napravi zeleno čudovište s tri oka i bez rogova.', 'Šalter je donio plavu bocu s prugama.']
};
// A friend's name with its ending, and a word after a number (1, 2, 3 and 5 of them).
const ENDINGS = {
  sl: ['Vrzi žogo Mii.', '1 banana, 2 banani, 3 banane, 5 banan', 'Rdeč vagon! Zdaj podaj zvezdo.'],
  de: [
    'Wirf den Ball zu Mia.',
    '1 Banane, 2 Bananen, 3 Bananen, 5 Bananen',
    'Ein roter Waggon! Jetzt gib den Stern weiter.'
  ],
  fr: [
    'Lance le ballon à Mia.',
    '1 banane, 2 bananes, 3 bananes, 5 bananes',
    'Un wagon rouge ! Maintenant, passe l’étoile.'
  ],
  es: [
    'Lanza la pelota a Mia.',
    '1 plátano, 2 plátanos, 3 plátanos, 5 plátanos',
    '¡Un vagón rojo! Ahora pasa la estrella.'
  ],
  ro: [
    'Aruncă-i mingea lui Mia.',
    '1 banană, 2 banane, 3 banane, 5 banane',
    'Un vagon roșu! Acum dă mai departe steaua.'
  ],
  sk: ['Hoď loptu Mii.', '1 banán, 2 banány, 3 banány, 5 banánov', 'Červený vozeň! Teraz podaj hviezdu.'],
  hr: ['Baci loptu Miji.', '1 banana, 2 banane, 3 banane, 5 banana', 'Crveni vagon! Sad dodaj zvijezdu.']
};

globalThis.__testLocales = Object.fromEntries(i18n.LANGS.map(l => [l, 1]));
const vocab = fs.readFileSync(path.join(root, 'dist/vocabulary-data.js'), 'utf8');
globalThis.vocabularyData = JSON.parse(vocab.slice(vocab.indexOf('{'), vocab.lastIndexOf('}') + 1));

(async () => {
  const { TEMPLATES } = await import(src('templates/index.js'));
  const { GOALS } = await import(src('data/goals.js'));
  const { tr, countWord, useTexts, watchForms } = await import(src('core/i18n.js'));
  const { label } = await import(src('data/vocab.js'));
  // One language after another in the same page, as when a grown-up changes it: nothing may stay behind.
  const { orderText } = await import(src('templates/fun/monster.js'));
  const { thingName } = await import(src('templates/lab/lostdesk.js'));
  for (const lang of LANGS) {
    useTexts(lang, JSON.parse(i18n.localeJson(lang)));
    const missing = new Map(),
      broken = new Set();
    watchForms((text, form, word) => {
      const w = String(word ?? '');
      // Not words with forms: a mumbled word (shown as markup), a tool described in several words, and
      // a game's own text asked for before the game has chosen its word.
      if (!w || w === 'undefined' || w.includes('<')) return;
      if (text === 'That is the {0}. I asked for the {1}.' && w.split(' ').length > 3) return;
      missing.set(`${form} of “${w}” in “${text}”`, 1);
    });
    let texts = 0;
    const check = v => {
      texts++;
      const m = /\{\w+[:_]\w+\}/.exec(String(v ?? ''));
      if (m) broken.add(m[0] + ' in ' + String(v).slice(Math.max(0, m.index - 60), m.index + 40));
    };
    assert.deepEqual([tr(FIND, [label('ball')]), tr('Tap the {0}.', [label('teddy-bear')])], EXAMPLES[lang]);
    const lost = thingName({ type: 'bottle', colour: 'blue', mark: 'stripes' });
    assert.deepEqual(
      [orderText({ colour: 'green', eyes: '3', horns: 'none' }), tr('The desk brought a {0}.', [lost])],
      ORDERS[lang]
    );
    const bananas = [1, 2, 3, 5].map(n => `${n} ${countWord(n, tr('bananas'))}`).join(', ');
    assert.deepEqual(
      [
        tr('Throw the ball to {0}.', ['Mia']),
        bananas,
        tr('A {0}! Now pass the turn star.', [tr('red carriage')])
      ],
      ENDINGS[lang]
    );

    for (const goal of GOALS.filter(g => g.template)) {
      const T = TEMPLATES[goal.template];
      for (let seed = 1; seed <= SEEDS; seed++) {
        const entry = { id: goal.id, on: true, targets: null, learned: [] };
        const child = {
          name: 'Maja',
          band: goal.band || ['3-5', '5-8', '8-12'][seed % 3],
          help: 'least',
          taught: []
        };
        const state = { child, goals: [entry], trials: [], sessions: [], real: {} };
        const activity = { bag: [], trials: 3, seen: [] };
        const st = { level: seed % 4, wrongId: null, done: false };
        let t;
        // Some games need a real page or a teaching set to play on; what they show up to there is checked.
        const attempt = fn => {
          try {
            return fn();
          } catch {
            return undefined;
          }
        };
        t = attempt(() =>
          T.make({ goal, state, entry, round: seed % 4, seed: seed * 7919, activity, index: 0 })
        );
        if (!t) continue;
        const look = () => {
          for (const f of ['say', 'model', 'view']) if (T[f]) check(attempt(() => T[f](t, st, activity)));
          check(st.sayNow);
          check(st.wrongSay);
        };
        look();
        let r = seed * 31;
        const rnd = n => (r = (r * 1103515245 + 12345) & 0x7fffffff) % n;
        for (let k = 0; k < 16 && !st.done; k++) {
          let act, arg;
          if (seed % 2 && k < 8) {
            // Tap anything on the screen: wrong answers have their own sentences.
            const all = [
              ...String(attempt(() => T.view(t, st, activity)) ?? '').matchAll(
                /<[^>]*data-act="(\w+)"[^>]*>/g
              )
            ];
            if (!all.length) break;
            const pick = all[rnd(all.length)];
            act = pick[1];
            arg = /data-arg="([^"]*)"/.exec(pick[0])?.[1];
          } else {
            const cue = attempt(() => (typeof T.cue === 'function' ? T.cue(t, st, activity) : T.cue));
            const m = /data-act="(\w+)"\](?:\[data-arg="([^"]*)"\])?/.exec([cue].flat()[0] || '');
            if (!m) break;
            [, act, arg] = m;
          }
          if (!T.act?.[act]) continue;
          const res = attempt(() => T.act[act](t, st, arg, activity, {}));
          if (res === 'right' || res === 'done') st.done = true;
          look();
        }
        if (st.done && T.praise) check(attempt(() => T.praise(t, st, activity)));
      }
    }
    assert(texts > 1000, lang + ': the games were played');
    assert.deepEqual([...missing.keys()], [], `${lang}: add these to i18n/${lang}/natural/forms.tsv`);
    assert.deepEqual([...broken], [], lang + ': a placeholder on the screen');
  }
  console.log(`Natural sentences checked in ${LANGS.length} languages.`);
})().catch(e => {
  console.error(e);
  process.exit(1);
});
