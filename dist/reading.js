'use strict';
// Educational responses and adult-observed attempts are recorded separately.
let readingState = null,
  readingTimer = null,
  readingSession = 0;
const readingLetterPaths = {
  s: ['M85 30C50 4 23 33 45 53', 'M45 53C105 68 74 117 32 86'],
  m: ['M20 98V35', 'M20 48Q42 18 55 46V98', 'M55 48Q83 15 92 47V98'],
  a: ['M82 52C68 20 26 34 27 67C27 98 68 112 82 80', 'M83 35V100'],
  t: ['M58 15V86Q58 108 82 96', 'M31 44H85']
};
function readingEscape(value) {
  return senEscape(String(value));
}
function readingGame(id) {
  return readingGames.find(g => g.id === id);
}
function readingWord(word) {
  return readingWords[word];
}
function readingPicture(id) {
  if (['sit', 'sleep'].includes(id))
    return adultPicture({ type: 'actor', actor: 'cat', action: id === 'sleep' ? 'sleep' : 'sit' });
  if (id === 'creature') return readingCreatureArt();
  if (id === 'shop') return readingScene('village', { variant: 1 });
  if (id === 'pig')
    return '<svg viewBox="0 0 160 130" aria-hidden="true"><ellipse cx="77" cy="78" rx="53" ry="33" fill="#e9b1a3"/><path d="M43 97V119M97 98V119" stroke="#d59a8d" stroke-width="16" stroke-linecap="round"/><path d="M38 58L24 20L56 39M90 41L119 22L112 62" fill="#e9b1a3"/><ellipse cx="77" cy="58" rx="47" ry="36" fill="#efc1af"/><ellipse cx="79" cy="74" rx="22" ry="15" fill="#dba091"/><circle cx="71" cy="74" r="4" fill="#986c63"/><circle cx="87" cy="74" r="4" fill="#986c63"/><circle cx="59" cy="53" r="3" fill="#4a4b43"/><circle cx="96" cy="53" r="3" fill="#4a4b43"/><path d="M127 76q23-22 20 1q-7 14-15-1" fill="none" stroke="#d59a8d" stroke-width="5"/></svg>';
  // Cat and dog are drawn as real four-legged animals (not the clothed story friends), so the two
  // words never share the same body shape. All four feet rest on the ground shadow.
  if (id === 'cat')
    return '<svg viewBox="0 0 160 130" aria-hidden="true"><ellipse cx="82" cy="120" rx="58" ry="5" fill="#536f4c" opacity=".14"/><path d="M118 80Q150 66 141 30" fill="none" stroke="#e39a4f" stroke-width="9" stroke-linecap="round"/><ellipse cx="86" cy="84" rx="40" ry="19" fill="#eba75d"/><path d="M80 67q4 14 0 32M95 67q4 14 0 32M110 70q3 11 0 26" fill="none" stroke="#c97b37" stroke-width="4" stroke-linecap="round"/><path d="M58 94V118M72 97V119M101 97V119M115 93V118" stroke="#eba75d" stroke-width="10" stroke-linecap="round"/><path d="M26 47L27 18L46 37ZM50 35L64 16L67 45Z" fill="#eba75d"/><path d="M30 40L31 26L40 36ZM55 35L62 25L63 40Z" fill="#f2b9a8"/><circle cx="46" cy="58" r="24" fill="#f0b066"/><ellipse cx="37" cy="55" rx="3" ry="4.5" fill="#33413a"/><ellipse cx="55" cy="55" rx="3" ry="4.5" fill="#33413a"/><path d="M43 63h6l-3 4z" fill="#d97f84"/><path d="M46 67q-4 5-9 2M46 67q4 5 9 2" fill="none" stroke="#7b5440" stroke-width="2" stroke-linecap="round"/><path d="M33 65L12 61M33 69L13 72M59 65L80 61M59 69L79 72" stroke="#7b5440" stroke-width="1.6" stroke-linecap="round"/></svg>';
  if (id === 'dog')
    return '<svg viewBox="0 0 160 130" aria-hidden="true"><ellipse cx="84" cy="120" rx="60" ry="5" fill="#536f4c" opacity=".14"/><path d="M122 76Q146 62 147 42" fill="none" stroke="#b9824f" stroke-width="9" stroke-linecap="round"/><ellipse cx="88" cy="82" rx="42" ry="22" fill="#c99260"/><ellipse cx="88" cy="92" rx="26" ry="10" fill="#f1dcc1"/><ellipse cx="104" cy="74" rx="13" ry="9" fill="#8c5c38"/><path d="M60 94V117M75 98V118M104 98V118M119 93V117" stroke="#c99260" stroke-width="13" stroke-linecap="round"/><path d="M54 118h12M69 119h12M98 119h12M113 118h12" stroke="#a9744a" stroke-width="5" stroke-linecap="round"/><circle cx="46" cy="55" r="25" fill="#d6a472"/><ellipse cx="29" cy="66" rx="16" ry="11" fill="#f1dcc1"/><ellipse cx="17" cy="62" rx="6" ry="5" fill="#3b3631"/><path d="M27 74q4 7 9 1" fill="#e48b8f"/><circle cx="43" cy="48" r="3.6" fill="#33413a"/><path d="M52 33Q76 36 70 70Q60 74 56 56Z" fill="#8c5c38"/><path d="M58 76Q66 80 72 76" stroke="#c4473f" stroke-width="6" stroke-linecap="round" fill="none"/></svg>';
  if (typeof vocabularyObjects !== 'undefined' && vocabularyObjects.has(id)) return vocabularyImage(id);
  return pictureIcon(id);
}
function readingActionArt(action, animal = 'cat') {
  if (action === 'nap' || action === 'sit')
    return adultPicture({ type: 'actor', actor: animal, action: action === 'nap' ? 'sleep' : 'sit' });
  const fur = (friendlyPalette[animal] || friendlyPalette.cat).fur;
  return sceneFrame(
    `<g transform="translate(14 21) scale(.8)">${friendlyAnimal(animal, 'handsfree')}</g><path d="M41 99Q26 114 28 125M79 99Q92 111 106 105" fill="none" stroke="${fur}" stroke-width="10" stroke-linecap="round"/><g transform="translate(-28 0)"><ellipse cx="168" cy="158" rx="39" ry="5" fill="#536f4c" opacity=".12"/><path d="M130 108L136 155Q168 164 201 155L207 108Z" fill="#d7b184" stroke="#8c927d" stroke-width="2"/><path d="M137 114L151 151L167 115L185 152L201 114" fill="none" stroke="#ecd8bc" stroke-width="4"/><ellipse cx="168" cy="108" rx="39" ry="12" fill="#fff0cf" stroke="#7a8d78" stroke-width="2"/><path d="M132 105L174 104" stroke="#996b48" stroke-width="5" stroke-linecap="round"/><path d="M170 76l8-10M181 86l12-3" stroke="#ddb04d" stroke-width="3"/></g>`
  );
}
function readingDirectorArt(caption) {
  const fur = friendlyPalette.cat.fur;
  let body = `<rect width="320" height="200" rx="18" fill="#f5f1e4"/><path d="M0 163H320V200H0Z" fill="#e2ead3"/>`;
  if (caption === 'cat on mat')
    body +=
      '<ellipse cx="162" cy="172" rx="109" ry="17" fill="#b7bbd4"/><ellipse cx="162" cy="169" rx="99" ry="12" fill="#d5d7e7"/>';
  body += `<ellipse cx="160" cy="135" rx="43" ry="29" fill="${fur}"/><ellipse cx="133" cy="163" rx="17" ry="8" fill="${fur}"/><ellipse cx="187" cy="163" rx="17" ry="8" fill="${fur}"/><path d="M148 138V164M171 138V164" stroke="#c48a56" stroke-width="3"/><g transform="translate(113 57) scale(.8)">${friendlyAnimalHead('cat')}</g>`;
  if (caption === 'cat in bag')
    body += `<path d="M108 132H217L209 187H115Z" fill="#c99d71" stroke="#977451" stroke-width="3"/><path d="M123 133Q122 110 139 111M201 133Q203 110 188 111" fill="none" stroke="#977451" stroke-width="5"/><ellipse cx="131" cy="135" rx="12" ry="5" fill="${fur}"/><ellipse cx="195" cy="135" rx="12" ry="5" fill="${fur}"/>`;
  if (caption === 'hat on cat') body += worldObj('hat', 128, 12, 85);
  return `<svg viewBox="0 0 320 200" aria-hidden="true">${body}</svg>`;
}
function readingCreatureArt(variant = 0) {
  return `<svg viewBox="0 0 320 200" aria-hidden="true"><rect width="320" height="200" rx="18" fill="#e6e6f2"/><circle cx="260" cy="37" r="20" fill="#f5d987"/><path d="M0 163Q160 139 320 165V200H0Z" fill="#c8ccdf"/><ellipse cx="161" cy="173" rx="58" ry="8" fill="#a5abc6"/><path d="M137 140L127 165H146M183 141L191 165H176" stroke="#a5795b" stroke-width="13" fill="none" stroke-linecap="round"/><ellipse cx="160" cy="104" rx="49" ry="57" fill="${variant % 2 ? '#cfb48d' : '#dcb994'}"/><circle cx="139" cy="84" r="15" fill="#fffdf2"/><circle cx="176" cy="80" r="17" fill="#fffdf2"/><circle cx="${variant % 2 ? 141 : 135}" cy="84" r="5" fill="#4a5054"/><circle cx="176" cy="84" r="6" fill="#4a5054"/><path d="M140 117Q160 140 183 114" stroke="#755947" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M115 112Q95 98 82 112M205 111Q229 96 239 110" stroke="#bf9775" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M151 47L146 26M174 46L183 24" stroke="#9d886b" stroke-width="4"/><circle cx="146" cy="23" r="7" fill="#8fb1a0"/><circle cx="185" cy="22" r="9" fill="#cf95a8"/></svg>`;
}
function readingResultArt() {
  const s = readingState,
    g = readingGame(s.id);
  const extra = readingMoreResult();
  if (extra !== null) return extra;
  if (g.mode === 'scene') return readingDirectorArt(s.item);
  if (g.mode === 'pretend') return readingCreatureArt(s.round);
  if (['action', 'ending', 'book'].includes(g.mode)) {
    const action =
      g.mode === 'action'
        ? s.item
        : s.item.includes('naps')
          ? 'nap'
          : s.item.includes('taps')
            ? 'tap'
            : 'sit';
    return readingActionArt(action, s.item.includes('dog') ? 'dog' : 'cat');
  }
  if (g.mode === 'note')
    return readingPicture(readingWord(s.item.replace(/[.!]/g, '').split(' ').at(-1)).picture);
  if (s.word && s.word.word === 'sip') return '';
  if (s.word && g.mode !== 'count') return readingPicture(s.word.picture);
  return '';
}
function readingLetterSvg(letter, parts = []) {
  const paths = readingLetterPaths[letter] || [];
  return `<svg viewBox="0 0 120 125" aria-hidden="true"><g fill="none" stroke-linecap="round" stroke-linejoin="round">${paths.map(d => `<path d="${d}" stroke="#e3e7db" stroke-width="13"/>`).join('')}${parts.map(i => `<path d="${paths[i]}" stroke="${readingColour(letter)}" stroke-width="11"/>`).join('')}</g></svg>`;
}
function readingEvidence(course) {
  const ids = course.extended
    ? [0, 1, 8, 9]
    : course.id === 'letter-forms'
      ? [0, 7]
      : course.id === 'letter-links'
        ? [0, 6, 3]
        : course.id === 'smooth-blending'
          ? [0, 5, 1]
          : [0, 2, 3, 4];
  return `<p>English, adult-supported practice. The course sequence and individual games have not been evaluated as interventions. A correct screen choice does not establish independent reading, retention, or transfer. Match the spellings to the child’s teaching programme; do not delay appropriate instruction or assessment.</p><ul class="sen-sources">${ids
    .map(i => {
      const s = readingSources[i];
      return `<li><a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.title} ↗</a><p>${s.note}</p></li>`;
    })
    .join(
      ''
    )}</ul><p>Use speech, signing, pointing, AAC, or adult-entered choices. Instructional picture hints may recede when useful; the child’s communication and motor supports remain available. Persistent difficulty or distress is a reason to discuss support with the teacher or specialist, not to require more game rounds.</p>`;
}
function readingRelated(section) {
  const ids = section.readingCourses || [];
  if (!ids.length) return '';
  return `<details class="support-reading-courses"><summary>Letters & starting to read · ${ids.length} ${ids.length === 1 ? 'path' : ids.some(id => id.startsWith('reading-path-')) ? 'reading paths' : 'courses'}</summary><div class="parent-course-links">${ids
    .map(id => {
      const c = readingCourses.find(c => c.id === id) || skillCourseGet(id).course;
      return `<a href="#course/${id}" data-home-course="${id}"><span><b>${c.title}</b><small>${c.goal}</small></span><span aria-hidden="true">→</span></a>`;
    })
    .join(
      ''
    )}</div><p class="micro">An adult models English sounds and words. Choose the taught spellings that fit your child’s programme.</p></details>`;
}
function readingActive(s = readingState) {
  return (
    !!s &&
    readingState === s &&
    !!app.querySelector(`.reading-play[data-reading-id="${s.id}"]`) &&
    skillContext?.courseId === s.courseId
  );
}
function readingCancel() {
  if (readingTimer !== null) {
    clearTimeout(readingTimer);
    readingTimer = null;
  }
}
function readingStart(id) {
  readingCancel();
  const g = readingGame(id);
  if (!g) throw Error('Unknown reading activity');
  readingState = {
    id,
    courseId: skillContext.courseId,
    round: 0,
    total: g.items.length,
    seed: readingSession++ % 2,
    slots: [],
    parts: [],
    help: false,
    cue: false,
    done: false,
    finished: false,
    paused: false,
    message: '',
    observations: [],
    phase: '',
    slide: 0
  };
  readingPrepare();
  readingRender();
}
function readingPrepare() {
  const s = readingState,
    g = readingGame(s.id);
  s.item = g.items[s.round];
  s.done = false;
  s.slots = [];
  s.parts = [];
  s.help = false;
  s.cue = false;
  s.phase = '';
  s.slide = 0;
  s.hidden = false;
  s.propSelected = false;
  s.message = '';
  const raw = s.item.includes('>') ? s.item.split('>')[1] : s.item;
  s.word = readingWord(raw) || null;
  const tiles = s.word?.tiles || [];
  s.bank = [
    ...tiles,
    ...['s', 'a', 'm', 't', 'p', 'i', 'n', 'u', 'o'].filter(c => !tiles.includes(c)).slice(0, 2)
  ];
  s.bank = s.bank
    .slice((s.round + s.seed) % Math.max(s.bank.length, 1))
    .concat(s.bank.slice(0, (s.round + s.seed) % Math.max(s.bank.length, 1)));
  s.slots = tiles.map(() => null);
  if (g.mode === 'missing' && tiles.length) {
    s.missing = s.round % tiles.length;
    s.slots = tiles.map((tile, i) => (i === s.missing ? null : s.bank.indexOf(tile)));
  }
  if (g.mode === 'swap') {
    const [from, to] = s.item.split('>');
    s.from = from;
    s.word = readingWord(to);
    s.change = readingWord(from).tiles.findIndex((v, i) => v !== s.word.tiles[i]);
  }
  readingMorePrepare();
}
function readingCue() {
  const s = readingState,
    g = readingGame(s.id),
    extra = readingMoreCue();
  if (extra !== null) return extra;
  if (['parts', 'case', 'font', 'mnemonic', 'sound', 'retrieve'].includes(g.mode)) {
    const letter = s.item,
      examples = { s: 'sun', m: 'moon', t: 'tap' };
    return `${g.adult} Today’s letter: ${letter}. Say its sound as at the start of ${examples[letter] || letter}. Letter name and sound are different; model both when helpful.`;
  }
  if (g.mode === 'swap')
    return `${g.adult} Start with “${s.from}”. Say “${s.word.word}”. The changed spelling is ${s.word.tiles[s.change]}.`;
  return `${g.adult} This example: “${s.item}”.${s.word ? ' Sound boxes: ' + s.word.tiles.join(' · ') + '.' : ''}`;
}
function readingUnits() {
  const g = readingGame(readingState.id);
  if (g.units) return g.units.join(' · ');
  const units = new Set();
  g.items.forEach(item => {
    const terms = item.includes('>')
      ? item.split('>')
      : item
          .toLowerCase()
          .replace(/[^a-z ]/g, '')
          .split(' ');
    terms.forEach(w => {
      const t = readingWord(w);
      (t ? t.tiles : w.match(/sh|ch|th|[a-z]/g) || []).forEach(c => units.add(c));
    });
  });
  return [...units].join(' · ') || 'Adult-read helper words and modelled captions';
}
function readingOptions(answer, others) {
  const s = readingState;
  const values = [...new Set([answer, ...others])].slice(0, 3);
  const n = (s.round + s.seed) % values.length;
  return values.slice(n).concat(values.slice(0, n));
}
function readingButtons(options, answer, type = 'letter', style = '') {
  return `<div class="reading-options">${options.map((v, i) => `<button class="reading-choice ${style}" data-reading-choice="${readingEscape(v)}" aria-label="${type === 'count' ? v + ' sounds' : type === 'picture' ? 'Choose picture ' + v : 'Choose ' + v}">${type === 'count' ? `<span class="reading-pebbles">${Array.from({ length: +v }, () => '<i></i>').join('')}</span><span>${v} sounds</span>` : type === 'picture' ? readingPicture(v) : `<span class="reading-letter">${readingPaint(v)}</span>`}</button>`).join('')}</div>`;
}
function readingTileUI(mode) {
  const s = readingState,
    t = s.word.tiles,
    words = mode === 'order-words';
  return `<div class="reading-slots" role="group" aria-label="${words ? 'Sentence building places' : 'Word building boxes'}">${t.map((v, i) => `<button class="reading-slot ${s.slots[i] !== null ? 'filled' : ''}" data-reading-slot="${i}" aria-label="${words ? 'Word place' : 'Sound box'} ${i + 1}${s.slots[i] !== null ? ', ' + s.bank[s.slots[i]] + ', tap to return it' : ''}">${s.slots[i] !== null ? readingPaint(s.bank[s.slots[i]]) : '<span aria-hidden="true">' + (i + 1) + '</span>'}</button>`).join('')}</div><div class="reading-bank" role="group" aria-label="${words ? 'Word tiles' : 'Letter tiles'}">${s.bank.map((v, i) => `<button class="reading-tile" data-reading-tile="${i}" ${s.slots.includes(i) ? 'disabled' : ''} aria-label="${words ? 'Word' : 'Letter'} tile ${readingEscape(v)}">${readingPaint(v)}</button>`).join('')}</div><p class="reading-small">Tap a tile or drag it to a ${words ? 'place' : 'box'}. Tap a filled ${words ? 'place' : 'box'} to return its tile.</p>`;
}

function readingSlideUI() {
  const s = readingState;
  return `<div class="reading-blend-word" aria-label="Word ${s.word.word}">${s.word.tiles.map((t, i) => `<span data-reading-sound="${i}">${readingPaint(t)}</span>`).join('')}</div><label class="reading-slide-label" for="readingSlide">Slide the duck while you blend together.</label><div class="reading-slider"><span aria-hidden="true">Start</span><div class="reading-slider-track"><span class="reading-slider-duck" aria-hidden="true" style="left:calc(${s.slide}% - ${s.slide * 0.5}px)">${pictureIcon('duck')}</span><input id="readingSlide" type="range" min="0" max="100" step="1" value="${s.slide}" aria-label="Move through the word; Arrow keys or End also work"></div><span aria-hidden="true">Finish</span></div><p class="reading-small">No rush. A grown-up models the sounds; there is no recorded voice.</p>`;
}
function readingCaption(sentence) {
  return sentence
    .split(' ')
    .map(
      w =>
        `<span class="${['a', 'get'].includes(w.toLowerCase().replace('.', '')) ? 'reading-helper' : ''}">${readingPaint(w)}</span>`
    )
    .join(' ');
}
function readingChallenge() {
  const extra = readingMoreChallenge();
  if (extra !== null) return extra;
  const s = readingState,
    g = readingGame(s.id),
    mode = g.mode;
  let prompt = '',
    body = '';
  if (mode === 'parts') {
    prompt = 'Help the robot put this letter together.';
    const paths = readingLetterPaths[s.item];
    body = `<div class="reading-letter-model" data-reading-home="parts">${readingLetterSvg(s.item, s.parts)}</div><div class="reading-options">${[...paths.map((d, i) => ({ d, id: String(i) })), { d: 'M15 100L98 20', id: 'x' }].map(p => `<button class="reading-piece" data-reading-part="${p.id}" ${s.parts.includes(+p.id) ? 'disabled' : ''} aria-label="Letter piece ${p.id === 'x' ? 'slant' : +p.id + 1}"><svg viewBox="0 0 120 125" aria-hidden="true"><path d="${p.d}" fill="none" stroke="#486d63" stroke-width="11" stroke-linecap="round"/></svg></button>`).join('')}</div>`;
  } else if (mode === 'case') {
    prompt = 'Find the little letter for this envelope.';
    body =
      `<div class="reading-big-letter" data-reading-home="choice">${readingPaint(s.item.toUpperCase())}</div>` +
      readingButtons(
        readingOptions(
          s.item,
          ['s', 'm', 't'].filter(c => c !== s.item)
        ),
        s.item
      );
  } else if (mode === 'font') {
    prompt = 'The same letter, in a different outfit.';
    body =
      `<div class="reading-big-letter reading-serif" data-reading-home="choice">${readingPaint(s.item)}</div>` +
      readingButtons(readingOptions(s.item, ['n', 'r', 'l']), s.item);
  } else if (['mnemonic', 'sound', 'retrieve'].includes(mode)) {
    prompt =
      mode === 'mnemonic'
        ? 'Meet the letter, say its sound, then send its plain letter.'
        : 'Listen to your grown-up. Which letter carries that sound?';
    const pics = { s: 'sun', m: 'moon', t: 'tap' };
    body =
      `<div class="reading-sound-home" data-reading-home="choice">${mode === 'mnemonic' ? `<b class="reading-big-letter">${readingPaint(s.item)}</b>` : '<span aria-hidden="true">✉</span>'}${s.help || (mode === 'mnemonic' && !s.hidden) ? `<span class="reading-reminder">${readingPicture(pics[s.item])}</span>` : ''}</div><button class="back" id="readingHint">${mode === 'mnemonic' ? (s.hidden ? 'Show picture' : 'Hide picture') : 'Picture reminder'}</button>` +
      readingButtons(
        readingOptions(
          s.item,
          ['s', 'm', 't'].filter(c => c !== s.item)
        ),
        s.item
      );
  } else if (mode === 'count') {
    prompt = 'Listen to the word. How many sounds can you hear?';
    body =
      `<div data-reading-home="choice" class="reading-listen">A grown-up says the word.</div>` +
      readingButtons(
        readingOptions(String(s.word.tiles.length), ['2', '3', '4']),
        String(s.word.tiles.length),
        'count'
      );
  } else if (['boxes', 'spell', 'bridge', 'digraph', 'missing'].includes(mode)) {
    prompt = {
      boxes: 'Pack one spelling into each sound box.',
      spell: 'Make the label your grown-up says.',
      bridge: 'Build the word bridge, then help the duck cross.',
      digraph: 'Keep the two-letter sound together.',
      missing: 'The robot munched a letter. Repair the word!'
    }[mode];
    body =
      (mode === 'bridge' || mode === 'digraph'
        ? `<div class="reading-word-model">${s.word.tiles.map(t => readingPaint(t)).join(' · ')}</div>`
        : '') + readingTileUI(mode);
    if (mode === 'bridge' && s.phase === 'blend') body = readingSlideUI();
  } else if (mode === 'swap') {
    prompt = 'Change one sound to make the word your grown-up says.';
    body =
      `<div class="reading-swap-word" data-reading-home="choice">${readingWord(s.from)
        .tiles.map(
          (t, i) => `<span class="${i === s.change ? 'reading-change' : ''}">${readingPaint(t)}</span>`
        )
        .join('')}</div>` +
      readingButtons(
        readingOptions(s.word.tiles[s.change], ['a', 'i', 'u', 'm', 'p']),
        s.word.tiles[s.change]
      );
  } else if (mode === 'slide') {
    prompt = 'Join the sounds on the slippery slide.';
    body = readingSlideUI();
  } else if (mode === 'parcel') {
    // Read the label, then choose what is inside: the parcel opens on the right picture.
    prompt = 'Read the label together. What is in the parcel? Choose its picture.';
    body =
      `<div class="reading-parcel-label" data-reading-home="choice"><span class="reading-parcel-box" aria-hidden="true">${pictureIcon('gift')}</span><b>${readingPaint(s.item)}</b></div>` +
      readingButtons(
        readingOptions(s.item, ['hat', 'mug', 'bed', 'cup', 'pen'].filter(w => w !== s.item).slice(0, 2)),
        s.item,
        'picture'
      );
  } else if (mode === 'pretend') {
    // A made-up name: read it, then give the space potato its matching name tag.
    const names = ['mip', 'tas', 'sop', 'mop', 'tip', 'sap'];
    prompt = 'This space potato is called… Read its name together, then give it the matching name tag.';
    body =
      `<div class="reading-creature-name" data-reading-home="choice"><span class="reading-creature-art" aria-hidden="true">${readingCreatureArt(s.round)}</span><b>${readingPaint(s.item)}</b></div>` +
      readingButtons(
        readingOptions(
          s.item,
          names
            .filter(n => n !== s.item && n[0] === s.item[0])
            .concat(names.filter(n => n !== s.item && n[0] !== s.item[0]))
            .slice(0, 2)
        ),
        s.item,
        'letter',
        'reading-word-choice'
      );
  } else if (mode === 'meaning' || mode === 'note') {
    prompt =
      mode === 'note'
        ? 'Read the note together. What does our friend need?'
        : 'Read the whole word, then choose its picture.';
    const targets = {
      cap: ['cup', 'cat'],
      mug: ['mat', 'map'],
      log: ['dog', 'net'],
      map: ['mat', 'mug'],
      mat: ['map', 'mug']
    };
    const w = mode === 'note' ? s.item.replace(/[.!]/g, '').split(' ').at(-1) : s.item;
    const answer = readingWord(w).picture;
    body =
      `<div class="reading-big-word" data-reading-home="choice">${mode === 'note' ? readingCaption(s.item) : readingPaint(s.item)}</div>` +
      readingButtons(readingOptions(answer, targets[w] || ['hat', 'map']), answer, 'picture');
  } else if (mode === 'action' || mode === 'ending') {
    prompt =
      mode === 'action'
        ? 'Read the word, then let the cat do it.'
        : 'Read together and choose the ending that fits.';
    const action =
        mode === 'action'
          ? s.item
          : s.item.includes('naps')
            ? 'nap'
            : s.item.includes('sits')
              ? 'sit'
              : 'tap',
      animal = s.item.includes('dog') ? 'dog' : 'cat';
    body = `<div class="reading-big-word" data-reading-home="choice">${readingCaption(s.item)}</div><div class="reading-options reading-action-options">${readingOptions(
      action,
      ['sit', 'nap', 'tap'].filter(a => a !== action)
    )
      .map(
        a =>
          `<button class="reading-choice" data-reading-choice="${a}" aria-label="${animal} ${a}">${readingActionArt(a, animal)}</button>`
      )
      .join('')}</div>`;
  } else if (mode === 'book') {
    // Read the page, then choose the picture that shows it; the page turns on the right picture.
    prompt = 'Read the little page together. Which picture shows it?';
    const animal = s.item.includes('dog') ? 'dog' : 'cat',
      action = s.item.includes('naps') ? 'nap' : 'sit',
      other = animal === 'cat' ? 'dog' : 'cat',
      otherAction = action === 'nap' ? 'sit' : 'nap',
      choices = readingOptions(`${animal}-${action}`, [`${other}-${action}`, `${animal}-${otherAction}`]);
    body = `<div class="reading-book reading-book-text" data-reading-home="choice"><p>${readingCaption(s.item)}</p></div><div class="reading-options">${choices
      .map(v => {
        const [a, act] = v.split('-');
        return `<button class="reading-choice" data-reading-choice="${v}" aria-label="Picture: ${a} ${act === 'nap' ? 'naps' : 'sits'}">${readingActionArt(act, a)}</button>`;
      })
      .join('')}</div><p class="reading-small">The grown-up supplies unfamiliar spellings such as a.</p>`;
  } else if (mode === 'scene') {
    prompt = 'Read the caption. Move the picture to make it happen.';
    const source = s.item.startsWith('hat') ? 'hat' : 'cat';
    body = `<div class="reading-big-word">${readingPaint(s.item)}</div><div class="reading-director"><button class="reading-prop" id="readingProp" aria-pressed="${s.propSelected ? 'true' : 'false'}" aria-label="Choose ${source}">${readingPicture(source)}</button><div class="reading-scene-targets">${(source === 'hat' ? ['cat', 'bag'] : ['mat', 'bag']).map(id => `<button data-reading-target="${id}" aria-label="Place ${source} ${id === 'bag' ? 'in' : 'on'} ${id}">${readingPicture(id)}</button>`).join('')}</div></div><p class="reading-small">Drag the picture, or tap it and then its destination.</p>`;
  }
  return `<h2 class="reading-invitation" tabindex="-1">${prompt}</h2>${body}`;
}
// Games where the grown-up must say a word or sound get a small strip above the game: the picture,
// an optional device voice, and the word itself behind a tap so the child is not shown the answer.
const readingSayModes = {
  sound: 'sound',
  retrieve: 'sound',
  'sound-neighbour': 'sound',
  count: 'word',
  spell: 'word',
  swap: 'word',
  'word-proof': 'word'
};
function readingSayStrip() {
  const s = readingState,
    kind = readingSayModes[readingGame(s.id).mode];
  if (!kind || s.done) return '';
  if (kind === 'sound')
    return `<div class="reading-say"><span class="reading-say-who"><span aria-hidden="true">👤</span> Grown-up: say one sound.</span><button type="button" class="reading-say-reveal" data-reveal aria-expanded="false">Show the sound</button><b hidden>/${readingEscape(s.item)}/</b></div>`;
  const word = s.word?.word || s.item,
    pic = s.word?.picture || word;
  return `<div class="reading-say"><span class="reading-say-pic" aria-hidden="true">${readingPicture(pic)}</span><span class="reading-say-who"><span aria-hidden="true">👤</span> Grown-up: say the word for this picture.</span>${typeof Speech !== 'undefined' ? Speech.button(word, 'Say it') : ''}<button type="button" class="reading-say-reveal" data-reveal aria-expanded="false">Show the word</button><b hidden>${readingEscape(word)}</b></div>`;
}
function readingRender() {
  const active = document.activeElement,
    wordFocus = typeof wordPlayFocusKey === 'function' ? wordPlayFocusKey(active) : null,
    focusKey = active?.hasAttribute('data-reading-tile')
      ? 'tile'
      : active?.hasAttribute('data-reading-part')
        ? 'part'
        : active?.hasAttribute('data-reading-choice')
          ? 'choice'
          : active?.hasAttribute('data-reading-slot')
            ? 'slot'
            : active?.id === 'readingObserve'
              ? 'observe'
              : null;
  const s = readingState;
  if (!s) return;
  const g = readingGame(s.id);
  if (s.finished) {
    const index = skillContext?.courseId === s.courseId ? skillContext.index + 1 : null,
      hasNext = index !== null && index < skillCourseGet(s.courseId).course.activities.length;
    app.innerHTML = `<section class="game-wrap reading-complete"><h1>Thanks for playing together!</h1><p>${g.title}</p>${hasNext ? '<button class="primary" id="readingNextActivity">Next activity →</button>' : ''}<button class="secondary" id="readingAgain">Play again</button><button class="secondary" id="readingReturn">Back to the course</button></section>`;
    app
      .querySelector('#readingNextActivity')
      ?.addEventListener('click', () => skillLaunch(s.courseId, index));
    app.querySelector('#readingAgain').onclick = () => readingStart(s.id);
    app.querySelector('#readingReturn').onclick = () => skillCourse(s.courseId);
    return;
  }
  app.innerHTML = `<section class="game-wrap reading-play ${g.wordPlay ? 'wp-game' : ''}" data-reading-id="${s.id}"><div class="play-top"><button class="back" id="readingBack">← Back to the course</button><span class="reading-counter">Round ${s.round + 1} of ${s.total}</span></div><h1>${g.title}</h1><p class="reading-adult-needed">Play with a grown-up · English</p>${readingSayStrip()}<div class="reading-illustration">${readingScene(g.theme, { done: s.done, variant: s.round + s.seed, object: s.word?.picture, word: s.word?.word, action: s.item })}</div><div class="reading-stage ${s.done ? 'reading-celebrate' : ''}" ${s.paused ? 'inert' : ''}>${s.done ? `<div class="reading-result" role="status" tabindex="-1">${readingResultArt() ? `<div class="reading-result-picture">${readingResultArt()}</div>` : ''}<b>${readingEscape(s.message)}</b>${s.word ? `<span class="reading-result-word">${readingPaint(s.word.word)}</span>${typeof Speech !== 'undefined' ? Speech.button(s.word.word, 'Hear it') : ''}` : ''}</div>` : readingChallenge()}</div>${s.paused ? '<p class="reading-paused" role="status">Paused. Take your time. Use Resume above when you are ready.</p>' : ''}<p class="feedback reading-feedback" role="status" aria-live="polite">${s.done ? '' : readingEscape(s.message)}</p>${readingMoreControls()}${g.wordPlay ? `<section class="wq-support"><h2>Why this may help</h2><p>${readingEscape(g.support)}</p><details><summary>Adapt it for this child</summary><p>${readingEscape(g.adapt)}</p><p>Keep usual AAC, pointing, keyboard, tap or adult-entered responses available. Games are untimed. These are supportive practice ideas, not a diagnosis, cure or evaluated intervention.</p><a href="https://ies.ed.gov/ncee/wwc/PracticeGuide/21" target="_blank" rel="noopener noreferrer">Teaching rationale: IES foundational reading guide ↗</a></details></section>` : ''}<details class="reading-grownup" ${s.cue ? 'open' : ''}><summary>Grown-up cue & teaching notes</summary><p>${readingEscape(readingCue())}</p><p><b>Target spellings:</b> ${readingEscape(readingUnits())}. Start here only when these links fit the child’s teaching programme. Adult-read helper words are highlighted.</p><p>Model first. Offer help, a smaller step, or a break. Speech, signs, pointing, AAC, and adult-entered choices are welcome. No score of independent reading is produced.</p></details>${s.done && typeof CourseFlow !== 'undefined' && !CourseFlow.enabled ? '<div class="reading-tools"><button class="primary" id="readingContinue">Next little challenge →</button></div>' : ''}${!s.done ? '<div class="reading-tools"><button class="back" id="readingReset">Start this little challenge again</button></div>' : ''}</section>`;
  app.querySelector('#readingBack').onclick = () => {
    readingCancel();
    skillCourse(s.courseId);
  };
  const cue = app.querySelector('.reading-grownup');
  cue.addEventListener('toggle', () => {
    if (!readingActive(s)) return;
    s.cue = cue.open;
    if (cue.open) s.help = true;
  });
  app.querySelector('#readingReset')?.addEventListener('click', () => {
    readingPrepare();
    readingRender();
  });
  app
    .querySelectorAll('[data-reading-choice]')
    .forEach(b => (b.onclick = () => readingChoose(b.dataset.readingChoice)));
  app
    .querySelectorAll('[data-reading-part]')
    .forEach(b => (b.onclick = () => readingPart(b.dataset.readingPart)));
  app
    .querySelectorAll('[data-reading-tile]')
    .forEach(b => (b.onclick = () => readingPlace(+b.dataset.readingTile)));
  app
    .querySelectorAll('[data-reading-slot]')
    .forEach(b => (b.onclick = () => readingRemove(+b.dataset.readingSlot)));
  app.querySelector('#readingHint')?.addEventListener('click', () => {
    if (!readingCanAct()) return;
    s.help = true;
    if (g.mode === 'mnemonic') s.hidden = !s.hidden;
    else s.help = true;
    readingRender();
  });
  const slider = app.querySelector('#readingSlide');
  if (slider) {
    slider.addEventListener('input', () => {
      if (!readingCanAct()) return;
      s.slide = +slider.value;
      app
        .querySelectorAll('[data-reading-sound]')
        .forEach((el, i) => el.classList.toggle('passed', s.slide >= ((i + 1) * 100) / s.word.tiles.length));
      slider.setAttribute('aria-valuetext', s.slide + ' percent through the word');
      const duck = app.querySelector('.reading-slider-duck');
      if (duck) duck.style.left = `calc(${s.slide}% - ${s.slide * 0.5}px)`;
    });
    slider.addEventListener('change', () => {
      if (readingCanAct() && +slider.value >= 100) readingSuccess('shared');
    });
  }
  app
    .querySelector('#readingObserve')
    ?.addEventListener('click', () => readingCanAct() && readingSuccess('shared'));
  app.querySelector('#readingProp')?.addEventListener('click', () => {
    if (!readingCanAct()) return;
    s.propSelected = !s.propSelected;
    readingRender();
  });
  app.querySelectorAll('[data-reading-target]').forEach(
    b =>
      (b.onclick = () => {
        if (s.propSelected) readingDestination(b.dataset.readingTarget);
        else {
          s.message = 'Choose the picture first, then its destination.';
          readingRender();
        }
      })
  );
  app.querySelector('#readingContinue')?.addEventListener('click', readingNext);
  readingBindDrag();
  readingMoreBind();
  if (wordFocus) wordPlayRestoreFocus(wordFocus);
  if (focusKey) {
    const selector = s.done
      ? '.reading-result'
      : focusKey === 'tile'
        ? '[data-reading-tile]:not(:disabled)'
        : focusKey === 'part'
          ? '[data-reading-part]:not(:disabled)'
          : focusKey === 'slot'
            ? '[data-reading-slot]'
            : '[data-reading-choice],#readingObserve';
    app.querySelector(selector)?.focus({ preventScroll: true });
  }
  if (typeof CourseFlow !== 'undefined') CourseFlow.refresh();
  skillDecorate();
}
function readingCanAct() {
  return readingActive() && !readingState.done && !readingState.paused && !readingState.finished;
}
function readingWrong(message = 'Let’s look again. A grown-up can show one example.') {
  if (!readingCanAct()) return;
  readingState.message = message;
  readingRender();
}
function readingChoose(value) {
  if (!readingCanAct()) return;
  const s = readingState,
    g = readingGame(s.id);
  let answer = s.item;
  if (g.mode === 'count') answer = String(s.word.tiles.length);
  if (g.mode === 'swap') answer = s.word.tiles[s.change];
  if (g.mode === 'meaning') answer = s.word.picture;
  if (g.mode === 'note') answer = readingWord(s.item.replace(/[.!]/g, '').split(' ').at(-1)).picture;
  if (g.mode === 'ending') answer = s.item.includes('naps') ? 'nap' : s.item.includes('sits') ? 'sit' : 'tap';
  if (g.mode === 'book')
    answer = `${s.item.includes('dog') ? 'dog' : 'cat'}-${s.item.includes('naps') ? 'nap' : 'sit'}`;
  const extra = readingMoreAnswer();
  if (extra !== null) answer = extra;
  if (value === answer) readingSuccess('choice');
  else readingWrong();
}
function readingPart(id) {
  if (!readingCanAct()) return;
  const s = readingState,
    paths = readingLetterPaths[s.item];
  if (id === 'x' || !paths[+id])
    return readingWrong('That piece belongs to another letter. Look at the model.');
  if (s.parts.includes(+id)) return;
  s.parts.push(+id);
  if (s.parts.length === paths.length) readingSuccess('choice');
  else readingRender();
}
function readingPlace(bankIndex, slotIndex) {
  if (!readingCanAct()) return;
  const s = readingState;
  if (!Number.isInteger(bankIndex) || !s.bank[bankIndex] || s.slots.includes(bankIndex)) return;
  const index = slotIndex === undefined ? s.slots.indexOf(null) : slotIndex;
  if (index < 0 || index >= s.slots.length) return;
  s.slots[index] = bankIndex;
  readingCheckBuild();
}
function readingRemove(index) {
  if (!readingCanAct()) return;
  const s = readingState;
  if (s.slots[index] === null) return;
  s.slots[index] = null;
  s.message = '';
  s.phase = '';
  readingRender();
}
function readingMoveSlot(from, to) {
  if (!readingCanAct() || from === to) return;
  const s = readingState;
  if (from < 0 || to < 0 || from >= s.slots.length || to >= s.slots.length) return;
  [s.slots[from], s.slots[to]] = [s.slots[to], s.slots[from]];
  readingCheckBuild();
}
function readingCheckBuild() {
  const s = readingState;
  if (s.slots.some(v => v === null)) {
    s.message = '';
    readingRender();
    return;
  }
  const ok = s.slots.every((v, i) => s.bank[v] === s.word.tiles[i]);
  if (!ok) {
    s.message = 'Some tiles need moving. Tap a box to return its tile, or swap two filled boxes.';
    readingRender();
    return;
  }
  if (readingGame(s.id).mode === 'bridge') {
    s.phase = 'blend';
    s.message = 'The bridge is ready. Blend together while the duck crosses.';
    readingRender();
  } else readingSuccess('built');
}
function readingDestination(destination) {
  if (!readingCanAct()) return;
  const s = readingState;
  const answer = s.item === 'cat in bag' ? 'bag' : s.item === 'hat on cat' ? 'cat' : 'mat';
  if (destination === answer) readingSuccess('meaning');
  else readingWrong('Compare the caption and the place. Try with your grown-up.');
}
function readingBindDrag() {
  if (typeof TouchPlay === 'undefined' || !readingCanAct()) return;
  const q = sel => app.querySelector(sel),
    qa = sel => [...app.querySelectorAll(sel)];
  qa('[data-reading-choice]').forEach(el =>
    TouchPlay.bind(el, {
      targets: () => [q('[data-reading-home="choice"]')].filter(Boolean),
      drop: () => readingChoose(el.dataset.readingChoice)
    })
  );
  qa('[data-reading-part]:not(:disabled)').forEach(el =>
    TouchPlay.bind(el, {
      targets: () => [q('[data-reading-home="parts"]')],
      drop: () => readingPart(el.dataset.readingPart)
    })
  );
  qa('[data-reading-tile]:not(:disabled)').forEach(el =>
    TouchPlay.bind(el, {
      targets: () => qa('[data-reading-slot]'),
      drop: target => readingPlace(+el.dataset.readingTile, +target.dataset.readingSlot)
    })
  );
  qa('[data-reading-slot]')
    .filter(el => readingState.slots[+el.dataset.readingSlot] !== null)
    .forEach(el =>
      TouchPlay.bind(el, {
        targets: () => qa('[data-reading-slot]'),
        drop: target => readingMoveSlot(+el.dataset.readingSlot, +target.dataset.readingSlot)
      })
    );
  const prop = q('#readingProp');
  if (prop)
    TouchPlay.bind(prop, {
      targets: () => qa('[data-reading-target]'),
      drop: target => readingDestination(target.dataset.readingTarget)
    });
}
function readingSchedule() {
  readingCancel();
  const s = readingState;
  if (!readingActive(s) || s.paused || !s.done || (typeof CourseFlow !== 'undefined' && !CourseFlow.enabled))
    return;
  readingTimer = setTimeout(
    () => {
      readingTimer = null;
      if (!readingActive(s) || s.paused || (typeof CourseFlow !== 'undefined' && CourseFlow.paused)) return;
      readingNext();
    },
    s.lastKind === 'shared' ? 1300 : 850
  );
}
function readingSuccess(kind) {
  if (!readingCanAct()) return;
  const s = readingState;
  s.done = true;
  s.lastKind = kind;
  s.observations.push({
    response: kind,
    adultCueOrHint: s.help,
    colourCues: readingGame(s.id).wordPlay
      ? wordPlayDisplay.ink !== 'plain'
      : readingDisplay.colour && readingGame(s.id).mode !== 'puppet-program',
    ...(readingGame(s.id).wordPlay
      ? { displayMode: wordPlayDisplay.ink, pictureChoiceSetting: s.wp.choices }
      : {}),
    round: s.round + 1
  });
  const mode = readingGame(s.id).mode,
    w = s.word?.word;
  const messages = {
    parts: `Great! You built ${s.item}.`,
    case: `${s.item.toUpperCase()} and ${s.item} belong together!`,
    font: 'Same letter, different outfit!',
    mnemonic: `A plain ${s.item} for our delivery!`,
    sound: `You found ${s.item}!`,
    retrieve: `Welcome back, ${s.item}!`,
    count: `${s.word?.tiles.length} sound steps for ${w}!`,
    boxes: `Packed! These spellings make ${w}.`,
    spell: `The new label says ${w}!`,
    missing: `The robot’s repaired word says ${w}!`,
    swap: `One change made ${w}!`,
    digraph: 'Two letters can carry one sound: sh!',
    scene: `You made “${s.item}” happen!`,
    meaning: `The sign says ${w}!`,
    note: `Our friend has a ${s.item.replace(/[.!]/g, '').split(' ').at(-1)}!`,
    action: `The cat can ${s.item}!`,
    ending: 'That ending fits our little page!',
    pretend: `Meet ${s.item}, the tiny space potato!`,
    parcel: `A ${w} in the parcel. What a delivery!`,
    book: 'Another little page explored together!',
    slide: 'Thanks for blending and sliding together!',
    bridge: 'The duck crossed our word bridge!'
  };
  s.message =
    readingMoreMessage() ||
    messages[mode] ||
    (kind === 'shared' ? 'Thanks for reading and exploring together!' : 'Great! You made something happen!');
  readingRender();
  readingSchedule();
}
function readingNext() {
  const s = readingState;
  if (!readingActive(s) || s.paused || !s.done) return;
  readingCancel();
  if (s.round + 1 >= s.total) {
    readingFinish();
    return;
  }
  s.round++;
  s.hidden = false;
  s.propSelected = false;
  readingPrepare();
  readingRender();
  app.querySelector('.reading-invitation')?.focus({ preventScroll: true });
}
function readingPause(value) {
  const s = readingState;
  if (!readingActive(s)) return;
  readingCancel();
  s.paused = value;
  readingRender();
  if (!value && s.done) readingSchedule();
}
function readingFinish() {
  const s = readingState;
  if (!readingActive(s) || s.finished) return;
  readingCancel();
  const c = skillContext;
  if (c?.courseId === s.courseId) {
    skillNotes[c.courseId] ??= {};
    skillNotes[c.courseId].activities ??= {};
    skillNotes[c.courseId].activities[c.index] = true;
    skillNotes[c.courseId].readingPractice ??= {};
    skillNotes[c.courseId].readingPractice[c.index] = { explored: true, responses: s.observations };
    skillSave();
  }
  s.finished = true;
  readingRender();
}
function readingParentGuide() {
  return `<p>These adult-supported starter courses support learning letters and beginning to read. They use selected letters, short words, and captions; this is not a complete alphabet or school phonics programme. They use English examples and need an adult to model the sounds, support blending, and discuss meaning. There is no recorded voice or speech recognition.</p><h3>Choose the difficulty, not a diagnosis</h3><p>Matching a letter, recalling its sound, blending a word, spelling it, and understanding a message are different tasks. Start with the relevant course and taught spellings. Children do not have to finish the prereading courses, pronounce every sound clearly, or write neatly before receiving reading instruction.</p><div class="reading-guide-courses">${readingCourses.map(c => `<button class="secondary" data-reading-course="${c.id}"><b>${c.title}</b><span>${c.need}</span></button>`).join('')}</div><h3>Model, then invite a response</h3><p>Show a small step. Use the grown-up cue when you need the current word or sound, then close it for listening choices. Say a consonant’s sound rather than its letter name when blending, without adding an unnecessary “uh”. Stretch sounds such as m or s comfortably; keep stop sounds brief. Ask the child’s teacher for a model when unsure. The slash cues here are teaching reminders, not a complete pronunciation guide.</p><h3>Match the teaching language and sequence</h3><p>Spellings, example words, accents, fonts, and helper words need to fit the child’s school programme. The app currently supplies English content. Introduce sh before its activities. Read any untaught helper words aloud; do not expect children to guess from pictures. Do not use these courses as a translated phonics programme without adapting and reviewing the language-specific content.</p><h3>What the app can—and cannot—check</h3><p>A correct tile or picture can be checked on screen. A slider finishing, a parcel opening, or a page turning records shared practice, not an independently decoded word. No microphone or oral-reading score is used. Notice retention on another day and a new example away from the screen. Progress records only explored activities and response types; it is not a diagnostic or mastery score.</p><h3>If it is difficult</h3><p>Offer a model, fewer demands, a reminder, or a break. Use pointing, speech, signs, AAC, keyboard access, or adult-entered choices. Do not remove usual communication or movement supports. Tracing is not required. Repeated confusion or distress deserves a discussion with the teacher or relevant specialist, rather than more compulsory rounds.</p>${readingColourGuide()}${readingEvidence({ id: 'overview' })}`;
}
const readingPreviousParents = prParents;
prParents = function (...args) {
  readingPreviousParents(...args);
  if (!app.querySelector('[data-pr-parent="research"][aria-pressed="true"]')) return;
  const section = document.createElement('details');
  section.className = 'pr-research-section';
  section.innerHTML = '<summary>Letters & starting to read</summary><div>' + readingParentGuide() + '</div>';
  app.querySelector('.pr-parent-content').prepend(section);
  section
    .querySelectorAll('[data-reading-course]')
    .forEach(b => (b.onclick = () => skillCourse(b.dataset.readingCourse)));
};

function readingOpenGuide(courseId) {
  prParents('research');
  const section = [...app.querySelectorAll('.pr-research-section')].find(
    d => d.querySelector('summary')?.textContent === 'Letters & starting to read'
  );
  if (section) {
    section.setAttribute('open', '');
    section.querySelector('summary').focus({ preventScroll: true });
    section.scrollIntoView({ block: 'start' });
  }
  const back = app.querySelector('#prParentBack');
  if (back) back.onclick = () => skillCourse(courseId);
}
