'use strict';
function wordQuestGame() {
  const g = readingState && readingGame(readingState.id);
  return g?.quest ? g : null;
}
function wordQuestPrepare() {
  const g = wordQuestGame();
  if (!g) return;
  const s = readingState,
    w = s.wp,
    q = g.quest;
  Object.assign(w, {
    picked: null,
    placed: [],
    found: [],
    cuts: [],
    actions: [],
    amount: 1,
    paint: null,
    showModel: false
  });
  if (q === 'change') {
    const [from, to] = s.item.split('>');
    w.current = [...from];
    w.target = to;
    const i = [...from].findIndex((c, j) => c !== to[j]);
    w.change = i;
    w.bank = wordPlayOrder([to[i], from[i], 's'].filter((v, j, a) => a.indexOf(v) === j));
  }
  if (q === 'crossword') {
    const [a, b] = s.item.split('|');
    w.answers = { 1: b[0], 3: a[0], 4: a[1], 5: a[2], 7: b[2] };
    w.grid = { 1: null, 3: null, 4: null, 5: null, 7: null };
    w.bank = wordPlayOrder([...Object.values(w.answers), 'z']);
  }
  if (q === 'search') {
    w.grid = Array.from({ length: 16 }, (_, i) => 'msanrtue'[i % 8]);
    w.path = s.round % 2 ? [1, 5, 9] : [4, 5, 6];
    w.path.forEach((at, i) => (w.grid[at] = s.item[i]));
  }
  if (q === 'pairs') {
    const words = s.item.split('|');
    w.cards = wordPlayOrder(
      words.flatMap(word => [
        { kind: 'word', word },
        { kind: 'picture', word }
      ])
    );
  }
  if (q === 'inventory') {
    w.missing = s.item.split('|')[s.round % 3];
  }
  if (q === 'safe') {
    w.targets = s.item.split('|');
    w.dials = w.targets.map((word, i) =>
      wordPlayOrder(
        [
          word,
          ...['cup', 'hat', 'bag', 'pen', 'mop']
            .filter(
              x =>
                x !== word &&
                !([word, x].includes('mug') && [word, x].includes('cup')) &&
                !([word, x].includes('hat') && [word, x].includes('cap'))
            )
            .slice(0, 2)
        ],
        i
      )
    );
    w.settings = w.dials.map((list, i) => (list.indexOf(w.targets[i]) + 1) % list.length);
  }
  if (q === 'bingo') {
    w.board = wordPlayOrder(s.item.split('|'));
    w.queue = wordPlayOrder(s.item.split('|'), 2);
  }
  if (q === 'mosaic') {
    const [word, other] = s.item.split('|');
    w.tiles = wordPlayOrder([word, other, word, other, other, word]);
  }
}
function wordQuestButton(word, attr, extra = '') {
  return `<button class="wq-word-button ${extra}" ${attr}>${wordPlayPaint(word)}</button>`;
}
function wordQuestLetter(letter) {
  return `<span class="wq-letter" style="color:${wordPlayDisplay.ink === 'letters' ? wordPlayInk[letter] || '#263f37' : '#263f37'}">${readingEscape(letter)}</span>`;
}
function wordQuestPaintArt(phrase, paint) {
  const object = phrase.split(' ').at(-1),
    fill = paint || '#e1e6dc',
    line = '#48645b';
  let body = '';
  if (object === 'hat')
    body = `<path d="M65 117L78 48Q120 27 162 48L175 117Z" fill="${fill}" stroke="${line}" stroke-width="5"/><ellipse cx="120" cy="122" rx="88" ry="22" fill="${fill}" stroke="${line}" stroke-width="5"/><path d="M72 92Q121 106 168 92" fill="none" stroke="${line}" stroke-width="11"/>`;
  else if (object === 'cap')
    body = `<path d="M44 114Q40 38 119 40Q181 43 179 112Z" fill="${fill}" stroke="${line}" stroke-width="5"/><path d="M113 111Q189 99 214 123Q177 144 113 127Z" fill="${fill}" stroke="${line}" stroke-width="5"/><path d="M118 43V106" stroke="${line}" stroke-width="3"/>`;
  else if (object === 'bag')
    body = `<path d="M70 74V52Q120 4 170 52V74" fill="none" stroke="${line}" stroke-width="9"/><path d="M49 69H191L179 157H61Z" fill="${fill}" stroke="${line}" stroke-width="5"/>`;
  else
    body = `<path d="M168 65Q221 51 212 99Q202 130 169 115" fill="none" stroke="${line}" stroke-width="12"/><path d="M57 47H173V132Q115 176 57 132Z" fill="${fill}" stroke="${line}" stroke-width="5"/><ellipse cx="115" cy="47" rx="58" ry="13" fill="#fffdf7" stroke="${line}" stroke-width="5"/>`;
  return `<svg viewBox="0 0 240 180" aria-hidden="true"><ellipse cx="120" cy="169" rx="90" ry="5" fill="#263f37" opacity=".1"/>${body}</svg>`;
}
function wordQuestRobot(done = false) {
  return `<svg viewBox="0 0 260 200" aria-hidden="true"><rect x="72" y="25" width="116" height="74" rx="19" fill="#a7c7bc" stroke="#48645b" stroke-width="4"/><circle cx="106" cy="56" r="8" fill="#263f37"/><circle cx="154" cy="56" r="8" fill="#263f37"/><path d="M108 78Q130 ${done ? 99 : 78} 152 78M130 25V12" fill="none" stroke="#48645b" stroke-width="5"/><circle cx="130" cy="10" r="7" fill="#d4a03e"/><rect x="85" y="101" width="90" height="57" rx="12" fill="#b6c7df" stroke="#48645b" stroke-width="4"/><path d="M87 112L60 134M173 112L200 134" stroke="#48645b" stroke-width="13" stroke-linecap="round"/><path d="M60 134L75 ${done ? 147 : 116}M200 134L185 ${done ? 147 : 116}" stroke="#9c713d" stroke-width="5" stroke-linecap="round"/><path d="M104 158V180M156 158V180" stroke="#48645b" stroke-width="13"/><path d="M83 182H115M146 182H177" stroke="#48645b" stroke-width="10" stroke-linecap="round"/><path d="M72 146H188L180 184H80Z" fill="#d8b57e" stroke="#48645b" stroke-width="3"/><ellipse cx="130" cy="146" rx="58" ry="12" fill="#fff2d9" stroke="#48645b" stroke-width="3"/>${done ? '<path d="M42 50L32 39M217 55L231 46M45 68H28M219 73H238" stroke="#9c431c" stroke-width="4"/>' : ''}</svg>`;
}
function wordQuestPictureOptions(target, pool, attr) {
  return `<div class="wp-picture-options">${wordPlayOptions(target, pool)
    .map(x => wordPlayCard(x, `${attr}="${x}"`))
    .join('')}</div>`;
}
function wordQuestChallenge() {
  const g = wordQuestGame();
  if (!g) return null;
  const s = readingState,
    w = s.wp,
    q = g.quest;
  let heading = '',
    body = '';
  if (q === 'change') {
    heading = 'One new letter makes a new word. Make the picture’s word!';
    body = `<div class="wq-goal-picture">${wordPlayPicture(w.target)}</div><div class="wq-letter-row">${w.current.map((c, i) => `<button data-wq-change-slot="${i}" aria-label="Replace letter ${i + 1}, ${c}">${wordQuestLetter(c)}</button>`).join('')}</div><div class="wp-chunks">${w.bank.map((c, i) => `<button data-wq-letter="${i}" aria-label="Choose letter ${c}" aria-pressed="${w.picked === i}">${wordQuestLetter(c)}</button>`).join('')}</div><p>Drag a letter onto the letter you want to change, or choose a letter then its place. Read the new word together.</p>`;
  }
  if (q === 'crossword') {
    const words = s.item.split('|');
    heading = 'Two pictures, two words, one shared letter!';
    body = `<div class="wq-cross-clues"><span>Across → ${wordPlayPicture(words[0])}</span><span>Down ↓ ${wordPlayPicture(words[1])}</span></div><div class="wq-crossword">${Array.from({ length: 9 }, (_, i) => (i in w.grid ? `<button data-wq-cell="${i}" aria-label="Crossword space ${i}${w.grid[i] === null ? ', empty' : ', ' + w.bank[w.grid[i]]}">${w.grid[i] === null ? '＋' : wordQuestLetter(w.bank[w.grid[i]])}</button>` : '<span class="wq-block" aria-hidden="true"></span>')).join('')}</div><div class="wp-chunks">${w.bank.map((c, i) => `<button data-wq-bank="${i}" ${Object.values(w.grid).includes(i) ? 'disabled' : ''} aria-pressed="${w.picked === i}">${wordQuestLetter(c)}</button>`).join('')}</div><button class="back" id="wqModel">${w.showModel ? 'Hide' : 'Show'} word models</button>${w.showModel ? `<p>${words.map(wordPlayPaint).join(' · ')}</p>` : ''}<p>Choose a letter and a space, or drag. Tap a filled space to return its letter.</p>`;
  }
  if (q === 'search') {
    heading = 'Find the picture’s word in the letter garden!';
    body = `<div class="wq-goal-picture">${wordPlayPicture(s.item)}</div><div class="wq-search">${w.grid.map((c, i) => `<button data-wq-search="${i}" class="${w.found.includes(i) ? 'wq-found' : ''} ${i === w.path[0] ? 'wq-start' : ''}" aria-label="Row ${Math.floor(i / 4) + 1}, column ${(i % 4) + 1}: ${c}${i === w.path[0] ? ', word starts here' : ''}" aria-pressed="${w.found.includes(i)}">${wordQuestLetter(c)}${i === w.path[0] ? '<small aria-hidden="true">start</small>' : ''}</button>`).join('')}</div><button class="back" id="wqModel">${w.showModel ? 'Hide' : 'Show'} word model</button>${w.showModel ? `<p>${wordPlayPaint(s.item)}</p>` : ''}<p>Start at the marked letter. Tap each letter in order, or drag from the first letter to the last. Tap a selected letter to undo from there.</p>`;
  }
  if (q === 'pairs') {
    heading = 'Join a word and its picture. Finish the little quilt!';
    // The quilt itself: one patch per word, sewn in as each pair is matched.
    const words = s.item.split('|');
    body = `<div class="wq-quilt-strip" role="img" aria-label="Quilt: ${w.placed.length} of ${words.length} patches sewn">${words.map((_, i) => (w.placed[i] ? `<span class="wq-patch wq-patch-${i % 3}">${wordPlayPicture(w.placed[i])}<b>${readingEscape(w.placed[i])}</b></span>` : '<span class="wq-patch wq-patch-empty" aria-hidden="true">＋</span>')).join('')}</div><div class="wq-quilt wq-quilt-${w.cards.length}">${w.cards.map((c, i) => `<button data-wq-pair="${i}" class="${w.placed.includes(c.word) ? 'wq-matched' : ''}" ${w.placed.includes(c.word) ? 'disabled' : ''} aria-pressed="${w.picked === i}" aria-label="${c.kind === 'picture' ? 'Picture: ' : ''}${c.word}">${c.kind === 'word' ? wordPlayPaint(c.word) : wordPlayPicture(c.word)}${w.placed.includes(c.word) ? '<b aria-label="matched">✓</b>' : ''}</button>`).join('')}</div><p>Tap a word and its picture, or drag one onto the other. All cards stay visible.</p>`;
  }
  if (q === 'sort') {
    heading = 'Read each card. Animal hotel or object store?';
    body = `<div class="wp-chunks">${wordPlayOrder(s.item.split('|'))
      .filter(x => !w.placed.includes(x))
      .map(x => wordQuestButton(x, `data-wq-sort="${x}" aria-pressed="${w.picked === x}"`))
      .join('')}</div><div class="wq-bins">${['animal', 'object']
      .map(
        bin =>
          `<button data-wq-bin="${bin}" aria-label="${bin === 'animal' ? 'Animal hotel' : 'Object store'}"><b>${bin === 'animal' ? 'Animal hotel' : 'Object store'}</b><span class="wq-bin-icon">${wordPlayPicture(bin === 'animal' ? 'dog' : 'cup')}</span><span class="wq-bin-cards">${w.placed
            .filter(x => wordQuestCategory(x) === bin)
            .map(x => `<span>${wordPlayPaint(x)}</span>`)
            .join('')}</span></button>`
      )
      .join('')}</div><p>Drag a word card into a building, or tap a card then the building.</p>`;
  }
  if (q === 'inventory') {
    heading = 'Read the list. Which picture is missing from the board?';
    body = `<div class="wp-list">${s.item.split('|').map(wordPlayPaint).join(' · ')}</div><div class="wq-inventory">${s.item
      .split('|')
      .filter(x => x !== w.missing)
      .map(x => `<span>${wordPlayPicture(x)}</span>`)
      .join(
        ''
      )}<button id="wqMissing" aria-label="Place the missing picture here">＋</button></div>${wordQuestPictureOptions(w.missing, ['mug', 'hat', 'cup', 'pig'], 'data-wq-missing')}<p>Choose a picture then the empty place, or drag it there. The list stays visible.</p>`;
  }
  if (q === 'comic') {
    const animal = s.item.startsWith('dog') ? 'dog' : 'cat',
      last = w.actions.at(-1);
    heading = 'Direct three comic panels. Read a word to make it happen!';
    body = `<div class="wq-comic-stage" id="wqComicStage">${last ? readingActionArt(last, animal) : readingActionArt('sit', animal)}</div><div class="wp-chunks">${['sit', 'nap', 'tap'].map(x => wordQuestButton(x, `data-wq-action="${x}" ${last === x ? 'disabled' : ''}`)).join('')}</div><div class="wq-film">${w.actions.map((x, i) => `<span><small>Panel ${i + 1}</small>${readingActionArt(x, animal)}${wordPlayPaint(x)}</span>`).join('')}${Array.from({ length: 3 - w.actions.length }, (_, i) => `<span class="wq-empty-panel">Panel ${w.actions.length + i + 1}</span>`).join('')}</div><p>Tap a command, or drag it onto the stage. Choose a different action for the next panel. Your choices create the comic.</p>`;
  }
  if (q === 'paint') {
    heading = 'Read both words. Paint the object!';
    body = `<div class="wp-ticket">${s.item.split(' ').map(wordPlayPaint).join(' ')}</div><button id="wqCanvas" class="wq-canvas" aria-label="Paint the ${s.item.split(' ')[1]}">${wordQuestPaintArt(s.item, w.paint)}</button><div class="wp-chunks">${['red', 'tan'].map(x => `<button data-wq-paint="${x}" class="wq-paint-pot" aria-pressed="${w.picked === x}"><span style="background:${x === 'red' ? '#b8493e' : '#b88b5b'}" aria-hidden="true"></span>${wordPlayPaint(x)}</button>`).join('')}</div><p>Drag a named paint pot onto the object, or tap a pot then the object.</p>`;
  }
  if (q === 'quantity') {
    const [n, word] = s.item.split('|');
    heading = 'Make the little picture collection!';
    body = `<div class="wp-ticket"><b class="wq-number">${n}</b> ${wordPlayPaint(word + 's')}</div><div class="wq-photo">${Array.from({ length: w.amount }, () => `<span>${wordPlayPicture(word)}</span>`).join('')}</div><div class="wp-chunks"><button id="wqRemove" ${w.amount === 0 ? 'disabled' : ''} aria-label="Remove one ${word}">− Remove one</button><button id="wqAdd" class="wq-add-picture" aria-label="Add one ${word}">${wordPlayPicture(word)}<b>＋</b></button></div><p>Tap the picture to add one, or drag it into the photo. Remove one if needed. Read the whole instruction together.</p>`;
  }
  if (q === 'safe') {
    heading = 'Turn each word dial to fit its picture lock!';
    body = `<div class="wq-safe">${w.targets.map((x, i) => `<div class="wq-lock"><span class="wq-lock-picture">${wordPlayPicture(x)}</span><button data-wq-dial="${i}" aria-label="Turn word dial ${i + 1}, currently ${w.dials[i][w.settings[i]]}">${wordPlayPaint(w.dials[i][w.settings[i]])}<small>↻ turn</small></button><div class="wq-dial-arrows"><button data-wq-turn="${i}:1" aria-label="Turn dial ${i + 1} forwards">＋</button><button data-wq-turn="${i}:-1" aria-label="Turn dial ${i + 1} backwards">−</button></div></div>`).join('')}</div><p>Tap a dial to turn it, or drag its word to ＋ or −. All three matching locks open the treasure safe.</p>`;
  }
  if (q === 'recipe') {
    const recipe = s.item.split('|');
    heading = 'Read the tiny recipe. First one card, then the next!';
    body = `<div class="wp-list">${recipe.map((x, i) => `<span>${i + 1}. ${wordPlayPaint(x)} ${w.placed.length > i ? '✓' : ''}</span>`).join('')}</div><div class="wq-recipe">${[0, 1].map(i => `<button data-wq-recipe-slot="${i}" aria-label="Recipe step ${i + 1}">${w.placed[i] ? wordPlayPicture(w.placed[i]) : `<b>${i + 1}</b>`}</button>`).join('<span aria-hidden="true">→</span>')}</div><div class="wp-shelf">${wordPlayOrder(
      [...new Set([...recipe, 'fig', 'egg', 'jam', 'bun'])]
    )
      .filter(x => !w.placed.includes(x))
      .map(x => wordPlayCard(x, `data-wq-food="${x}" aria-pressed="${w.picked === x}"`))
      .join(
        ''
      )}</div><p>Read the next recipe word. Drag its food card to the next space, or select and place. The recipe stays visible.</p>`;
  }
  if (q === 'spaces') {
    heading =
      w.phase === 'meaning'
        ? 'Read your caption. Choose its picture!'
        : 'The machine squashed two words. Snip in the right place!';
    if (w.phase === 'meaning')
      body = `<div class="wp-ticket">${s.item.split(' ').map(wordPlayPaint).join(' ')}</div><div class="wp-picture-options">${wordPlayOptions(
        s.item,
        ['red hat', 'tan cap', 'red bag', 'red mug']
      )
        .map(
          x =>
            `<button class="wp-picture" data-wq-caption="${x}" aria-label="Picture: ${x}">${wordQuestPaintArt(x, x.startsWith('red') ? '#b8493e' : '#b88b5b')}</button>`
        )
        .join('')}</div>`;
    else {
      const flat = s.item.replace(/ /g, '');
      body = `<div class="wq-snip-strip">${[...flat].map((c, i) => `<button data-wq-cut="${i + 1}" class="${w.cuts.includes(i + 1) ? 'wq-cut' : ''}" ${i === flat.length - 1 ? 'disabled' : ''} aria-pressed="${w.cuts.includes(i + 1)}" aria-label="${w.cuts.includes(i + 1) ? 'Remove' : 'Add'} space after letter ${i + 1}, ${c}">${wordQuestLetter(c)}<small aria-hidden="true">✂</small></button>`).join('')}</div><p>${wordQuestCutWords()
        .map(x => `<span class="wp-word">${readingEscape(x)}</span>`)
        .join(
          ' '
        )}</p><button class="back" id="wqModel">${w.showModel ? 'Hide' : 'Show'} caption model</button>${w.showModel ? `<p>${s.item.split(' ').map(wordPlayPaint).join(' ')}</p>` : ''}<p>Tap after a letter to add a space. Tap again to undo. You can also drag the scissors to a letter.</p><button id="wqScissors" class="wq-scissors" aria-label="Drag scissors to the letter after which you want a space">✂</button>`;
    }
  }
  if (q === 'bingo') {
    heading = 'Picture bingo! Read and stamp every matching word.';
    const target = w.queue[w.placed.length];
    body = `<div class="wq-goal-picture">${wordPlayPicture(target)}</div><div class="wq-bingo">${w.board.map(x => wordQuestButton(x, `data-wq-bingo="${x}" ${w.placed.includes(x) ? 'disabled' : ''}`, w.placed.includes(x) ? 'wq-stamped' : '')).join('')}</div><p>Tap the picture’s word, or drag the picture card onto its word. Complete all four stamps; there is no race.</p><button id="wqBingoCard" class="wq-picture-token" aria-label="Picture card: ${target}">${wordPlayPicture(target)}</button>`;
  }
  if (q === 'mosaic') {
    const target = s.item.split('|')[0];
    heading = 'Read closely. Lift only the labels that say this word!';
    body = `<div class="wp-ticket">${wordPlayPaint(target)}</div><div class="wq-mosaic"><div class="wq-mosaic-picture">${wordPlayPicture(target)}</div><div class="wq-mosaic-cover">${w.tiles.map((x, i) => `<button data-wq-mosaic="${i}" ${w.found.includes(i) ? 'disabled' : ''} class="${w.found.includes(i) ? 'wq-revealed' : ''}" aria-label="${w.found.includes(i) ? 'Revealed piece' : x}">${w.found.includes(i) ? '<span aria-hidden="true">★</span>' : wordPlayPaint(x)}</button>`).join('')}</div></div><p>Find all three target labels to reveal the picture. Tap a label, or drag it to the label basket.</p><button id="wqLabelBasket" aria-label="Collect a matching word label">Label basket · ${w.found.length} / 3</button>`;
  }
  if (q === 'beats') {
    heading =
      w.phase === 'meaning'
        ? 'The band is ready! Read the word and find its picture.'
        : 'Give the drum-bot one battery dot for each spoken syllable!';
    body = `<div class="wp-ticket">${wordPlayPaint(s.item)}</div><div id="wqRobot" class="wq-robot">${wordQuestRobot(w.phase === 'meaning')}</div>`;
    if (w.phase === 'meaning')
      body += wordQuestPictureOptions(s.item, ['cup', 'napkin', 'dog', 'mitten'], 'data-wq-beat-picture');
    else
      body += `<div class="wp-chunks">${[1, 2].map(n => `<button data-wq-beat="${n}" class="wq-battery" aria-label="Give ${n} syllable beat${n === 1 ? '' : 's'}"><span aria-hidden="true">${'● '.repeat(n)}</span><b>${n} beat${n === 1 ? '' : 's'}</b></button>`).join('')}</div><p>Listen to your grown-up model the whole word and its syllables. Tap a battery, or drag it to the robot. No clapping, speech or sound is required.</p>`;
  }
  return `<div class="wp-board wq-board" data-wq-quest="${q}"><h2 class="reading-invitation" tabindex="-1">${heading}</h2>${body}</div>`;
}
function wordQuestCategory(word) {
  return ['cat', 'dog', 'pig', 'fish'].includes(word) ? 'animal' : 'object';
}
function wordQuestCan() {
  return !!wordQuestGame() && readingCanAct();
}
function wordQuestPick(value) {
  if (!wordQuestCan()) return;
  readingState.wp.picked = value;
  wordPlayRender();
}
function wordQuestChange(index) {
  if (!wordQuestCan()) return;
  const w = readingState.wp;
  if (w.picked === null) return readingWrong('Choose a replacement letter first, then its place.');
  if (!Number.isInteger(index) || index < 0 || index >= w.current.length) return;
  w.current[index] = w.bank[w.picked];
  w.picked = null;
  if (w.current.join('') === w.target) readingSuccess('built');
  else {
    readingState.message = 'The word changed. Compare every spelling with your grown-up.';
    wordPlayRender();
  }
}
function wordQuestCross(index) {
  if (!wordQuestCan()) return;
  const w = readingState.wp;
  if (!(index in w.grid)) return;
  if (w.picked === null) {
    w.grid[index] = null;
    wordPlayRender();
    return;
  }
  if (Object.values(w.grid).includes(w.picked)) return;
  w.grid[index] = w.picked;
  w.picked = null;
  if (
    Object.values(w.grid).every(v => v !== null) &&
    Object.entries(w.grid).every(([i, v]) => w.bank[v] === w.answers[i])
  )
    readingSuccess('built');
  else {
    readingState.message = Object.values(w.grid).every(v => v !== null)
      ? 'Some letters need moving. Tap a space to return its letter; use a model if useful.'
      : '';
    wordPlayRender();
  }
}
function wordQuestSearch(index) {
  if (!wordQuestCan()) return;
  const w = readingState.wp;
  if (w.found.includes(index)) {
    w.found = w.found.slice(0, w.found.indexOf(index));
    wordPlayRender();
    return;
  }
  if (index !== w.path[w.found.length])
    return readingWrong(
      'Keep the word in order. Start at the marked letter; a grown-up can show the next spelling.'
    );
  w.found.push(index);
  if (w.found.length === w.path.length) readingSuccess('built');
  else wordPlayRender();
}
function wordQuestTrace(from, to) {
  if (!wordQuestCan()) return;
  const w = readingState.wp;
  if (from !== w.path[0] || to !== w.path.at(-1))
    return readingWrong('Trace from the marked first letter to the word’s last letter.');
  w.found = [...w.path];
  readingSuccess('built');
}
function wordQuestPair(index, other) {
  if (!wordQuestCan()) return;
  const w = readingState.wp;
  if (!w.cards[index] || w.placed.includes(w.cards[index].word)) return;
  const first = other === undefined ? w.picked : other;
  if (first === null || first === index) {
    w.picked = index;
    wordPlayRender();
    return;
  }
  const a = w.cards[first],
    b = w.cards[index];
  if (!a || a.kind === b.kind) {
    w.picked = index;
    wordPlayRender();
    return;
  }
  if (a.word !== b.word) {
    w.picked = null;
    return readingWrong('Not a pair. Read the word again and try another picture.');
  }
  w.placed.push(a.word);
  w.picked = null;
  const left = readingState.item.split('|').length - w.placed.length;
  if (!left) readingSuccess('meaning');
  else {
    readingState.message = `A patch is sewn into the quilt! ${left === 1 ? 'One pair remains.' : left + ' pairs remain.'}`;
    wordPlayRender();
  }
}
function wordQuestSort(bin) {
  if (!wordQuestCan()) return;
  const w = readingState.wp;
  if (!w.picked) return readingWrong('Choose a word card, then its building.');
  if (wordQuestCategory(w.picked) !== bin)
    return readingWrong('Read the word and think about what it names. An animal or an object?');
  w.placed.push(w.picked);
  w.picked = null;
  if (w.placed.length === 4) readingSuccess('meaning');
  else wordPlayRender();
}
function wordQuestMissing() {
  if (!wordQuestCan()) return;
  const w = readingState.wp;
  if (w.picked === null) return readingWrong('Choose a picture card, then its empty place.');
  if (w.picked !== w.missing)
    return readingWrong('Check each list word against the pictures already on the board.');
  w.placed.push(w.picked);
  readingSuccess('meaning');
}
function wordQuestComic(action) {
  if (!wordQuestCan() || !['sit', 'nap', 'tap'].includes(action)) return;
  const w = readingState.wp;
  if (w.actions.at(-1) === action) return;
  w.actions.push(action);
  if (w.actions.length === 3) {
    readingState.help = true;
    readingSuccess('shared');
  } else {
    readingState.message = 'A new panel! Choose a different action for the next one.';
    wordPlayRender();
  }
}
function wordQuestPaint() {
  if (!wordQuestCan()) return;
  const s = readingState,
    w = s.wp;
  if (!['red', 'tan'].includes(w.picked)) return readingWrong('Choose a named paint pot first.');
  w.paint = w.picked === 'red' ? '#b8493e' : '#b88b5b';
  if (w.picked === s.item.split(' ')[0]) readingSuccess('meaning');
  else {
    w.picked = null;
    s.message = 'The object is painted. Reread the colour word; you can paint it again.';
    wordPlayRender();
  }
}
function wordQuestAmount(delta) {
  if (!wordQuestCan()) return;
  const w = readingState.wp;
  w.amount = Math.max(0, Math.min(4, w.amount + delta));
  if (w.amount === +readingState.item.split('|')[0]) readingSuccess('meaning');
  else wordPlayRender();
}
function wordQuestTurn(index, dir) {
  if (!wordQuestCan()) return;
  const w = readingState.wp;
  if (!w.dials[index] || ![1, -1].includes(dir)) return;
  w.settings[index] = (w.settings[index] + dir + w.dials[index].length) % w.dials[index].length;
  if (w.settings.every((n, i) => w.dials[i][n] === w.targets[i])) readingSuccess('meaning');
  else wordPlayRender();
}
function wordQuestRecipe(slot) {
  if (!wordQuestCan()) return;
  const s = readingState,
    w = s.wp;
  if (w.picked === null) return readingWrong('Choose the next food picture from the recipe.');
  if (slot !== w.placed.length)
    return readingWrong('Fill the next empty recipe space. The numbers show the order.');
  if (w.picked !== s.item.split('|')[slot])
    return readingWrong('Read the next recipe word together. The earlier card stays in place.');
  w.placed.push(w.picked);
  w.picked = null;
  if (w.placed.length === 2) readingSuccess('meaning');
  else wordPlayRender();
}
function wordQuestCutWords() {
  const s = readingState,
    flat = s.item.replace(/ /g, ''),
    cuts = [0, ...s.wp.cuts.slice().sort((a, b) => a - b), flat.length];
  return cuts.slice(0, -1).map((at, i) => flat.slice(at, cuts[i + 1]));
}
function wordQuestCut(index) {
  if (!wordQuestCan()) return;
  const s = readingState,
    w = s.wp,
    flat = s.item.replace(/ /g, '');
  if (index <= 0 || index >= flat.length) return;
  w.cuts = w.cuts.includes(index) ? w.cuts.filter(x => x !== index) : [...w.cuts, index];
  if (wordQuestCutWords().join(' ') === s.item) {
    w.phase = 'meaning';
    s.message = 'Two words again! Read the caption and choose its picture.';
  } else s.message = 'A snip changes the spaces. Tap a marked snip to undo it.';
  wordPlayRender();
}
function wordQuestCaption(phrase) {
  if (!wordQuestCan() || readingState.wp.phase !== 'meaning') return;
  if (phrase !== readingState.item) return readingWrong('Read both words and compare the whole picture.');
  readingSuccess('meaning');
}
function wordQuestBingo(word) {
  if (!wordQuestCan()) return;
  const w = readingState.wp;
  if (w.placed.includes(word)) return;
  if (word !== w.queue[w.placed.length])
    return readingWrong('Read the word for this picture. The earlier stamps stay on the board.');
  w.placed.push(word);
  if (w.placed.length === 4) readingSuccess('meaning');
  else {
    readingState.message = 'Stamped! Here is the next picture.';
    wordPlayRender();
  }
}
function wordQuestMosaic(index) {
  if (!wordQuestCan()) return;
  const s = readingState,
    w = s.wp;
  if (w.found.includes(index)) return;
  if (w.tiles[index] !== s.item.split('|')[0])
    return readingWrong('That label stays. Read the whole word, including the spelling that changes.');
  w.found.push(index);
  if (w.found.length === 3) readingSuccess('choice');
  else wordPlayRender();
}
function wordQuestBeat(number) {
  if (!wordQuestCan()) return;
  const s = readingState,
    w = s.wp;
  if (number !== (wordPlaySyllables[s.item]?.length || 1))
    return readingWrong(
      'Ask your grown-up to say the word in spoken beats. A syllable is not an individual letter.'
    );
  w.phase = 'meaning';
  s.help = true;
  s.message = 'The drum-bot has its beats! Read the word and check its picture.';
  wordPlayRender();
}
function wordQuestBeatPicture(word) {
  if (!wordQuestCan() || readingState.wp.phase !== 'meaning') return;
  if (word !== readingState.item)
    return readingWrong('Blend the printed word together, then compare its picture meaning.');
  readingSuccess('meaning');
}
function wordQuestResult() {
  const g = wordQuestGame();
  if (!g) return null;
  const s = readingState,
    w = s.wp,
    q = g.quest;
  let body = '';
  if (q === 'comic')
    body = w.actions
      .map(
        x =>
          `<span>${readingActionArt(x, s.item.startsWith('dog') ? 'dog' : 'cat')}${wordPlayPaint(x)}</span>`
      )
      .join('');
  else if (q === 'paint' || q === 'spaces')
    body = `<span>${wordQuestPaintArt(s.item, s.item.startsWith('red') ? '#b8493e' : '#b88b5b')}<span>${s.item.split(' ').map(wordPlayPaint).join(' ')}</span></span>`;
  else if (q === 'quantity') {
    const [n, word] = s.item.split('|');
    body = Array.from({ length: +n }, () => `<span>${wordPlayPicture(word)}</span>`).join('');
  } else if (q === 'beats')
    body = `<span>${wordQuestRobot(true)}${wordPlayPaint(s.item)}</span><span>${wordPlayPicture(s.item)}</span>`;
  else {
    const words =
      q === 'change' ? [s.item.split('>')[1]] : q === 'mosaic' ? [s.item.split('|')[0]] : s.item.split('|');
    body = words.map(x => `<span>${wordPlayPicture(x)}${wordPlayPaint(x)}</span>`).join('');
  }
  return `<div class="wp-result wq-result">${body}<b aria-hidden="true">${q === 'safe' ? '✦' : '★'}</b></div>`;
}
function wordQuestMessage() {
  const g = wordQuestGame();
  if (!g) return null;
  return {
    change: 'New spelling, new word! Read it together.',
    crossword: 'Both words fit! You built the little crossword.',
    search: 'The whole word is found!',
    pairs: 'Your word-and-picture quilt is complete!',
    sort: 'All four word cards found their building!',
    inventory: 'The board is complete. Every list word has its picture!',
    comic: 'Your three-panel comic is ready. Read it together!',
    paint: 'Your painted object fits both words!',
    quantity: 'Your picture collection fits the instruction!',
    safe: 'Click! All three word locks fit. The treasure safe is open!',
    recipe: 'Your two-step picture recipe is ready!',
    spaces: 'Spaces rescued! Your caption fits its picture.',
    bingo: 'Full house! All four picture words are stamped!',
    mosaic: 'The matching labels revealed the picture!',
    beats: 'The band has its spoken beats and its picture!'
  }[g.quest];
}
function wordQuestBind() {
  const g = wordQuestGame();
  if (!g) return;
  const s = readingState,
    w = s.wp,
    version = w.version,
    round = s.round,
    qa = sel => [...app.querySelectorAll(sel)],
    q = sel => app.querySelector(sel),
    valid = () =>
      readingState === s && s.wp === w && s.round === round && w.version === version && wordQuestCan();
  const clicks = (sel, fn) =>
    qa(sel).forEach(
      el =>
        (el.onclick = () => {
          if (valid()) fn(el);
        })
    );
  const bind = (sel, targets, fn) => {
    if (typeof TouchPlay === 'undefined') return;
    qa(sel).forEach(el =>
      TouchPlay.bind(el, {
        targets: () => qa(targets),
        drop: target => {
          if (valid() && target) fn(el, target);
        }
      })
    );
  };
  const pick = (el, key) => wordQuestPick(el.dataset[key]);
  clicks('#wqModel', () => {
    w.showModel = !w.showModel;
    s.help = true;
    wordPlayRender();
  });
  clicks('[data-wq-letter]', el => wordQuestPick(+el.dataset.wqLetter));
  clicks('[data-wq-change-slot]', el => wordQuestChange(+el.dataset.wqChangeSlot));
  bind('[data-wq-letter]', '[data-wq-change-slot]', (el, t) => {
    w.picked = +el.dataset.wqLetter;
    wordQuestChange(+t.dataset.wqChangeSlot);
  });
  clicks('[data-wq-bank]:not(:disabled)', el => wordQuestPick(+el.dataset.wqBank));
  clicks('[data-wq-cell]', el => wordQuestCross(+el.dataset.wqCell));
  bind('[data-wq-bank]:not(:disabled)', '[data-wq-cell]', (el, t) => {
    w.picked = +el.dataset.wqBank;
    wordQuestCross(+t.dataset.wqCell);
  });
  bind('[data-wq-cell]', '[data-wq-cell]', (el, t) => {
    const a = +el.dataset.wqCell,
      b = +t.dataset.wqCell;
    if (a !== b && w.grid[a] !== null) {
      [w.grid[a], w.grid[b]] = [w.grid[b], w.grid[a]];
      w.picked = null;
      if (
        Object.values(w.grid).every(v => v !== null) &&
        Object.entries(w.grid).every(([i, v]) => w.bank[v] === w.answers[i])
      )
        readingSuccess('built');
      else wordPlayRender();
    }
  });
  clicks('[data-wq-search]', el => wordQuestSearch(+el.dataset.wqSearch));
  bind('[data-wq-search]', '[data-wq-search]', (el, t) =>
    wordQuestTrace(+el.dataset.wqSearch, +t.dataset.wqSearch)
  );
  clicks('[data-wq-pair]:not(:disabled)', el => wordQuestPair(+el.dataset.wqPair));
  bind('[data-wq-pair]:not(:disabled)', '[data-wq-pair]:not(:disabled)', (el, t) =>
    wordQuestPair(+t.dataset.wqPair, +el.dataset.wqPair)
  );
  clicks('[data-wq-sort]', el => pick(el, 'wqSort'));
  clicks('[data-wq-bin]', el => wordQuestSort(el.dataset.wqBin));
  bind('[data-wq-sort]', '[data-wq-bin]', (el, t) => {
    w.picked = el.dataset.wqSort;
    wordQuestSort(t.dataset.wqBin);
  });
  clicks('[data-wq-missing]', el => pick(el, 'wqMissing'));
  clicks('#wqMissing', wordQuestMissing);
  bind('[data-wq-missing]', '#wqMissing', el => {
    w.picked = el.dataset.wqMissing;
    wordQuestMissing();
  });
  clicks('[data-wq-action]:not(:disabled)', el => wordQuestComic(el.dataset.wqAction));
  bind('[data-wq-action]:not(:disabled)', '#wqComicStage', el => wordQuestComic(el.dataset.wqAction));
  clicks('[data-wq-paint]', el => pick(el, 'wqPaint'));
  clicks('#wqCanvas', wordQuestPaint);
  bind('[data-wq-paint]', '#wqCanvas', el => {
    w.picked = el.dataset.wqPaint;
    wordQuestPaint();
  });
  clicks('#wqAdd', () => wordQuestAmount(1));
  clicks('#wqRemove', () => wordQuestAmount(-1));
  bind('#wqAdd', '.wq-photo', () => wordQuestAmount(1));
  clicks('[data-wq-dial]', el => wordQuestTurn(+el.dataset.wqDial, 1));
  clicks('[data-wq-turn]', el => {
    const [i, d] = el.dataset.wqTurn.split(':').map(Number);
    wordQuestTurn(i, d);
  });
  bind('[data-wq-dial]', '[data-wq-turn]', (el, t) => {
    const [i, d] = t.dataset.wqTurn.split(':').map(Number);
    if (i === +el.dataset.wqDial) wordQuestTurn(i, d);
  });
  clicks('[data-wq-food]', el => pick(el, 'wqFood'));
  clicks('[data-wq-recipe-slot]', el => wordQuestRecipe(+el.dataset.wqRecipeSlot));
  bind('[data-wq-food]', '[data-wq-recipe-slot]', (el, t) => {
    w.picked = el.dataset.wqFood;
    wordQuestRecipe(+t.dataset.wqRecipeSlot);
  });
  clicks('[data-wq-cut]:not(:disabled)', el => wordQuestCut(+el.dataset.wqCut));
  bind('#wqScissors', '[data-wq-cut]:not(:disabled)', (el, t) => wordQuestCut(+t.dataset.wqCut));
  clicks('[data-wq-caption]', el => wordQuestCaption(el.dataset.wqCaption));
  bind('[data-wq-caption]', '.wp-ticket', el => wordQuestCaption(el.dataset.wqCaption));
  clicks('[data-wq-bingo]:not(:disabled)', el => wordQuestBingo(el.dataset.wqBingo));
  bind('#wqBingoCard', '[data-wq-bingo]:not(:disabled)', (el, t) => wordQuestBingo(t.dataset.wqBingo));
  clicks('[data-wq-mosaic]:not(:disabled)', el => wordQuestMosaic(+el.dataset.wqMosaic));
  bind('[data-wq-mosaic]:not(:disabled)', '#wqLabelBasket', el => wordQuestMosaic(+el.dataset.wqMosaic));
  clicks('[data-wq-beat]', el => wordQuestBeat(+el.dataset.wqBeat));
  bind('[data-wq-beat]', '#wqRobot', el => wordQuestBeat(+el.dataset.wqBeat));
  clicks('[data-wq-beat-picture]', el => wordQuestBeatPicture(el.dataset.wqBeatPicture));
  bind('[data-wq-beat-picture]', '.wp-ticket', el => wordQuestBeatPicture(el.dataset.wqBeatPicture));
}
