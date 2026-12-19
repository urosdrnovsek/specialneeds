// Rhyme pond (letters & reading): a big lily pad in the middle of the pond shows a word (“cat”). Frogs
// on the bank each say a word. Frogs whose word rhymes with the pad's word may hop on (tap the frog,
// or drag it to the pad); a frog that does not rhyme stays on the bank and the game says why. When all
// the rhyming frogs are on the pad, the pond sings the rhyme. Ages 3–5 hear and see pictures; 5–8 see
// the printed words of a word family (cat, hat, mat); 8–12 meet rhymes spelled differently (bear,
// chair, hair) and look-alikes that do not rhyme (bear, ear). Rhyme awareness is part of phonological
// awareness, one of the National Reading Panel's areas; it is practised here, not measured.
// Ages 8–12 play the same game in an older setting, Rhyme lyrics: a friend (the one whose course it is,
// or Zara) is writing a song. The first line ends with the word; word cards that rhyme go into the song
// as its next lines (tap the card, or drag it to the sheet), and the friend sings the finished verse.
import { tr } from '../../core/i18n.js';
import { html, raw } from '../../core/html.js';
import { KIDS, kidHead } from '../../art/children.js';
import { kept, keptTick } from '../../engine/keep.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';
import { bandStep } from '../../core/age.js';
import { tile } from '../../art/tokens.js';

const O = '#2e3a3f';
export const PICS = {
  cat: '🐱',
  hat: 'hat',
  bat: '🦇',
  mat: 'mat',
  sun: 'sun',
  bun: 'bun',
  run: '🏃',
  cup: 'cup',
  star: 'star',
  car: 'car',
  jar: 'jar',
  moon: 'moon',
  tree: 'tree',
  cake: 'cake',
  rake: 'rake',
  snake: '🐍',
  ball: 'ball',
  sock: 'sock',
  goat: '🐐',
  boat: 'boat',
  coat: 'coat',
  bee: '🐝',
  key: 'key',
  frog: '🐸',
  log: 'log',
  dog: '🐶',
  rock: 'rock',
  clock: 'clock',
  ring: 'ring',
  king: '👑',
  sing: '🎤',
  spoon: 'spoon',
  balloon: 'balloon',
  bed: '🛏️',
  red: '🟥',
  sled: '🛷',
  bear: '🐻',
  chair: 'chair',
  pear: 'pear',
  hair: '💇',
  ear: '👂',
  kite: 'kite',
  light: '💡',
  night: '🌙',
  kit: '🧰',
  shoe: 'shoe',
  two: '2️⃣',
  glue: 'glue',
  toe: '🦶',
  toast: 'toast',
  ghost: '👻',
  post: '📮',
  house: '🏠',
  mouse: '🐭',
  horse: '🐴',
  sea: '🌊',
  ten: '🔟',
  boot: 'boot'
};
// Each pad word: the rhyming words and the others; `look` marks a look-alike that does not rhyme.
export const PONDS = {
  cat: { rhyme: ['hat', 'bat'], other: ['sun', 'cup'] },
  star: { rhyme: ['car', 'jar'], other: ['moon', 'tree'] },
  cake: { rhyme: ['rake', 'snake'], other: ['ball', 'sock'] },
  goat: { rhyme: ['boat', 'coat'], other: ['bee', 'key'] },
  frog: { rhyme: ['log', 'dog'], other: ['hat', 'sun'] },
  bee: { rhyme: ['tree', 'key'], other: ['car', 'boat'] },
  hat: { rhyme: ['cat', 'mat', 'bat'], other: ['sun', 'cup'] },
  sun: { rhyme: ['bun', 'run'], other: ['sock', 'bed'] },
  sock: { rhyme: ['rock', 'clock'], other: ['cake', 'star'] },
  ring: { rhyme: ['king', 'sing'], other: ['sun', 'boat'] },
  moon: { rhyme: ['spoon', 'balloon'], other: ['bee', 'cat'] },
  bed: { rhyme: ['red', 'sled'], other: ['cake', 'log'] },
  bear: { rhyme: ['chair', 'pear', 'hair'], other: ['ear', 'bee'], look: 'ear' },
  kite: { rhyme: ['light', 'night'], other: ['kit', 'key'], look: 'kit' },
  shoe: { rhyme: ['two', 'glue'], other: ['toe', 'star'], look: 'toe' },
  toast: { rhyme: ['ghost', 'post'], other: ['boot', 'frog'] },
  house: { rhyme: ['mouse'], other: ['horse', 'cake'], look: 'horse' },
  tree: { rhyme: ['key', 'sea'], other: ['bed', 'ten'] }
};

// Ages 8–12: each word's line in the friend's song. The word itself ends the line.
export const LINES = {
  bear: 'There’s a big sleepy bear',
  chair: 'who sat down on my chair',
  pear: 'and ate my last pear',
  hair: 'with leaves in its hair',
  kite: 'I went out with my kite',
  light: 'in the warm evening light',
  night: 'and flew it all night',
  shoe: 'I lost my left shoe',
  two: 'then I lost number two',
  glue: 'next time I’ll use glue',
  toast: 'I made some hot toast',
  ghost: 'for a very shy ghost',
  post: 'who wrote to me by post',
  house: 'There’s a guest in our house',
  mouse: 'it’s a tiny grey mouse',
  tree: 'There’s a bird in the tree',
  key: 'with a little gold key',
  sea: 'that it found in the sea'
};
/** A song line that ends with the word (a grown-up's own pad word gets a plain line). */
const line = (w, first) => {
  const l = LINES[w] || (first ? tr`My song ends with ${w}` : tr`and the next line ends with ${w}`);
  return { lead: l.slice(0, l.lastIndexOf(' ')), w };
};

const FROG = `<svg viewBox="0 0 80 64" aria-hidden="true" class="frog-svg"><ellipse cx="40" cy="56" rx="36" ry="7" fill="#7cc46a" stroke="${O}" stroke-width="2.5"/><ellipse cx="40" cy="38" rx="24" ry="17" fill="#5fae4e" stroke="${O}" stroke-width="3"/><path d="M18 50Q12 54 16 56H30M62 50Q68 54 64 56H50" fill="#5fae4e" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="29" cy="22" r="8" fill="#5fae4e" stroke="${O}" stroke-width="3"/><circle cx="51" cy="22" r="8" fill="#5fae4e" stroke="${O}" stroke-width="3"/><circle cx="29" cy="21" r="4" fill="#fff"/><circle cx="51" cy="21" r="4" fill="#fff"/><circle cx="30" cy="21" r="2" fill="${O}"/><circle cx="52" cy="21" r="2" fill="${O}"/><path d="M30 40Q40 47 50 40" fill="none" stroke="${O}" stroke-width="2.5" stroke-linecap="round"/></svg>`;
export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><ellipse cx="32" cy="48" rx="28" ry="10" fill="#7cc46a" stroke="${O}" stroke-width="3"/><path d="M32 48L52 42" stroke="${O}" stroke-width="2"/><ellipse cx="32" cy="34" rx="15" ry="11" fill="#5fae4e" stroke="${O}" stroke-width="3"/><circle cx="25" cy="22" r="5.5" fill="#5fae4e" stroke="${O}" stroke-width="2.5"/><circle cx="39" cy="22" r="5.5" fill="#5fae4e" stroke="${O}" stroke-width="2.5"/><circle cx="25" cy="21" r="2" fill="${O}"/><circle cx="39" cy="21" r="2" fill="${O}"/><path d="M26 36Q32 41 38 36" fill="none" stroke="${O}" stroke-width="2"/></svg>`;

/** How the game says that two words do not rhyme. */
function whyNot(pad, w, look, step) {
  if (look === w)
    return tr`${pad} and ${w} look alike, but they do not sound the same at the end: ${pad}… ${w}.`;
  return step
    ? tr`${pad} and ${w} do not rhyme. Listen to the ends: ${pad}… ${w}.`
    : tr`${pad}… ${w}. They do not sound the same at the end.`;
}

export default {
  id: 'frogs',
  icon,
  make({ goal, state, entry, round, seed, activity, friend }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 83);
    const pad = PONDS[target] ? target : 'cat';
    const p = PONDS[pad];
    const others = state.child.calm ? p.other.slice(0, 1) : p.other;
    const step = bandStep(state.child);
    const kid = step === 2 ? KIDS.find(k => k.name === friend) || KIDS.find(k => k.id === 'zara') : null;
    return {
      target,
      step,
      song: !!kid,
      friend: kid?.name || '',
      kid: kid?.id || '',
      pad,
      rhyme: p.rhyme,
      look: p.look || '',
      bank: r.shuffle([...p.rhyme, ...others]),
      on: [], // frogs on the pad
      sung: false
    };
  },
  say(t) {
    if (t.song)
      return t.on.length
        ? tr`${[t.pad, ...t.on].join(', ')}… Any more words that rhyme with ${t.pad}?`
        : tr`${t.friend} is writing a song. The first line ends with “${t.pad}”. Which words rhyme with ${t.pad}? Put them in the song.`;
    if (!t.on.length) return tr`This pad says “${t.pad}”. Which frogs rhyme with ${t.pad}? Help them hop on.`;
    return tr`${[t.pad, ...t.on].join(', ')}… Are there more frogs that rhyme with ${t.pad}?`;
  },
  model(t) {
    const w = t.rhyme.find(x => !t.on.includes(x));
    if (t.song)
      return w ? tr`${t.pad}, ${w}: they rhyme. Put ${w} in the song.` : tr('The verse is finished.');
    return w
      ? tr`${t.pad}, ${w}: they rhyme. Help the ${w} frog hop on.`
      : tr('All the rhyming frogs are on.');
  },
  cue(t) {
    const w = t.rhyme.find(x => !t.on.includes(x));
    return w ? `[data-act="hop"][data-arg="${w}"]` : '';
  },
  view(t, st) {
    if (t.song) return songView(t, st);
    return html`<div class="pond ${t.sung ? 'sung' : ''}">
      <div class="pond-water">
        <div
          class="pond-pad"
          data-drop="pad"
          role="img"
          aria-label="${tr`The big pad: ${t.pad}${t.on.length ? '. On it: ' + t.on.join(', ') : ''}`}"
        >
          <span class="pond-word">${raw(tile(PICS[t.pad], 'lg'))}<b>${t.pad}</b></span>
          <span class="pond-on">
            ${t.on.map(
              w =>
                html`<span class="pond-sitter"
                  >${raw(FROG)}<span class="pond-tag">${raw(tile(PICS[w], 'sm'))}${w}</span></span
                >`
            )}
          </span>
        </div>
      </div>
      <div class="pond-bank" role="group" aria-label="${tr`Frogs on the bank`}">
        ${t.bank.map(
          w =>
            html`<button
              ${kept(t.on.includes(w), 'gap')}
              class="pond-frog ${st.wrongId === w ? 'nope' : ''}"
              data-act="hop"
              data-arg="${w}"
              data-drag="${w}"
              aria-label="${tr`Frog: ${w}`}"
              ${t.sung ? 'disabled' : ''}
            >
              <span class="pond-bubble">${raw(tile(PICS[w], 'sm'))}<b>${w}</b></span>
              ${raw(FROG)} ${keptTick(t.on.includes(w))}
            </button>`
        )}
      </div>
    </div>`;
  },
  act: {
    hop(t, st, w) {
      if (t.sung || t.on.includes(w) || !t.bank.includes(w)) return;
      if (!t.rhyme.includes(w)) {
        st.wrongId = w;
        st.wrongSay = whyNot(t.pad, w, t.look, t.step);
        return 'wrong';
      }
      t.on.push(w);
      if (t.rhyme.every(x => t.on.includes(x))) {
        t.sung = true;
        st.sayNow = `${[t.pad, ...t.on].join(', ')}!`;
        return 'right';
      }
      st.sayNow = t.song ? tr`${t.pad}, ${w}. That's the next line!` : tr`${t.pad}, ${w}. Hop!`;
      return 'step';
    }
  },
  drop(t, st, drag, drop) {
    if (drop === 'pad') return this.act.hop(t, st, drag);
  },
  // The finished turn: the pond sings the rhyme, or (ages 8–12) the friend sings the verse they wrote.
  doneSay(t) {
    if (!t.song) return tr`${[t.pad, ...t.on].join(', ')}! Ribbit! ${this.praise(t)}`;
    const verse = [line(t.pad, true), ...t.on.map(w => line(w))].map(l => `${l.lead} ${l.w}`).join(', ');
    return tr`${t.friend} sings: “${verse}.” ${this.praise(t)}`;
  },
  linger: t => (t.song ? 1200 : 700),
  praise: t => tr`${[t.pad, ...t.rhyme].join(', ')}: they all rhyme.`
};

/** Ages 8–12: the friend's song sheet. Each rhyming word card the child puts in becomes the next line. */
function songView(t, st) {
  const kid = KIDS.find(k => k.id === t.kid);
  const lines = [line(t.pad, true), ...t.on.map(w => line(w))];
  return html`<div class="lyr ${t.sung ? 'sung' : ''}">
    <div
      class="lyr-sheet"
      data-drop="pad"
      role="img"
      aria-label="${tr`${t.friend}’s song: ${lines.map(l => `${l.lead} ${l.w}`).join('. ')}${
        t.sung ? '' : '. The next line is empty'
      }`}"
    >
      <div class="lyr-head">
        ${raw(kidHead(kid, '8-12', 'lyr-face'))}
        <b>${tr`${t.friend}’s song`}</b>
        <span class="lyr-note" aria-hidden="true">♪</span>
      </div>
      <ol class="lyr-lines">
        ${lines.map(
          (l, i) =>
            html`<li class="lyr-line ${i && i === lines.length - 1 && !t.sung ? 'new' : ''}" style="--i:${i}">
              ${l.lead} <b>${l.w}</b>${t.sung ? html`<span class="lyr-sing" aria-hidden="true">♪</span>` : ''}
            </li>`
        )}
        ${t.sung
          ? ''
          : html`<li class="lyr-line lyr-gap" aria-hidden="true">
              ${tr`… a word that rhymes with ${t.pad}`}
            </li>`}
      </ol>
    </div>
    <div class="lyr-cards" role="group" aria-label="${tr`Word cards`}">
      ${t.bank.map(
        w =>
          html`<button
            ${kept(t.on.includes(w))}
            class="lyr-card ${st.wrongId === w ? 'nope' : ''}"
            data-act="hop"
            data-arg="${w}"
            data-drag="${w}"
            aria-label="${tr`Word card: ${w}`}"
            ${t.sung ? 'disabled' : ''}
          >
            ${raw(tile(PICS[w], 'sm'))}<b>${w}</b> ${keptTick(t.on.includes(w))}
          </button>`
      )}
    </div>
  </div>`;
}
