// Rhyme pond (letters & reading): a big lily pad in the middle of the pond shows a word (“cat”). Frogs
// on the bank each say a word. Frogs whose word rhymes with the pad's word may hop on (tap the frog,
// or drag it to the pad); a frog that does not rhyme stays on the bank and the game says why. When all
// the rhyming frogs are on the pad, the pond sings the rhyme. Ages 3–5 hear and see pictures; 5–8 see
// the printed words of a word family (cat, hat, mat); 8–12 meet rhymes spelled differently (bear,
// chair, hair) and look-alikes that do not rhyme (bear, ear). Rhyme awareness is part of phonological
// awareness, one of the National Reading Panel's areas; it is practised here, not measured.
import { html, raw } from '../../core/html.js';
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

const FROG = `<svg viewBox="0 0 80 64" aria-hidden="true" class="frog-svg"><ellipse cx="40" cy="56" rx="36" ry="7" fill="#7cc46a" stroke="${O}" stroke-width="2.5"/><ellipse cx="40" cy="38" rx="24" ry="17" fill="#5fae4e" stroke="${O}" stroke-width="3"/><path d="M18 50Q12 54 16 56H30M62 50Q68 54 64 56H50" fill="#5fae4e" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="29" cy="22" r="8" fill="#5fae4e" stroke="${O}" stroke-width="3"/><circle cx="51" cy="22" r="8" fill="#5fae4e" stroke="${O}" stroke-width="3"/><circle cx="29" cy="21" r="4" fill="#fff"/><circle cx="51" cy="21" r="4" fill="#fff"/><circle cx="30" cy="21" r="2" fill="${O}"/><circle cx="52" cy="21" r="2" fill="${O}"/><path d="M30 40Q40 47 50 40" fill="none" stroke="${O}" stroke-width="2.5" stroke-linecap="round"/></svg>`;
export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><ellipse cx="32" cy="48" rx="28" ry="10" fill="#7cc46a" stroke="${O}" stroke-width="3"/><path d="M32 48L52 42" stroke="${O}" stroke-width="2"/><ellipse cx="32" cy="34" rx="15" ry="11" fill="#5fae4e" stroke="${O}" stroke-width="3"/><circle cx="25" cy="22" r="5.5" fill="#5fae4e" stroke="${O}" stroke-width="2.5"/><circle cx="39" cy="22" r="5.5" fill="#5fae4e" stroke="${O}" stroke-width="2.5"/><circle cx="25" cy="21" r="2" fill="${O}"/><circle cx="39" cy="21" r="2" fill="${O}"/><path d="M26 36Q32 41 38 36" fill="none" stroke="${O}" stroke-width="2"/></svg>`;

/** How the game says that two words do not rhyme. */
function whyNot(pad, w, look, step) {
  if (look === w)
    return `${pad} and ${w} look alike, but they do not sound the same at the end: ${pad}… ${w}.`;
  return step
    ? `${pad} and ${w} do not rhyme. Listen to the ends: ${pad}… ${w}.`
    : `${pad}… ${w}. They do not sound the same at the end.`;
}

export default {
  id: 'frogs',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 83);
    const pad = PONDS[target] ? target : 'cat';
    const p = PONDS[pad];
    const others = state.child.calm ? p.other.slice(0, 1) : p.other;
    return {
      target,
      step: bandStep(state.child),
      pad,
      rhyme: p.rhyme,
      look: p.look || '',
      bank: r.shuffle([...p.rhyme, ...others]),
      on: [], // frogs on the pad
      sung: false
    };
  },
  say(t) {
    if (!t.on.length) return `This pad says “${t.pad}”. Which frogs rhyme with ${t.pad}? Help them hop on.`;
    return `${[t.pad, ...t.on].join(', ')}… Are there more frogs that rhyme with ${t.pad}?`;
  },
  model(t) {
    const w = t.rhyme.find(x => !t.on.includes(x));
    return w ? `${t.pad}, ${w}: they rhyme. Help the ${w} frog hop on.` : 'All the rhyming frogs are on.';
  },
  cue(t) {
    const w = t.rhyme.find(x => !t.on.includes(x));
    return w ? `[data-act="hop"][data-arg="${w}"]` : '';
  },
  view(t, st) {
    return html`<div class="pond ${t.sung ? 'sung' : ''}">
      <div class="pond-water">
        <div
          class="pond-pad"
          data-drop="pad"
          role="img"
          aria-label="The big pad: ${t.pad}${t.on.length ? '. On it: ' + t.on.join(', ') : ''}"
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
      <div class="pond-bank" role="group" aria-label="Frogs on the bank">
        ${t.bank.map(
          w =>
            html`<button
              ${kept(t.on.includes(w), 'gap')}
              class="pond-frog ${st.wrongId === w ? 'nope' : ''}"
              data-act="hop"
              data-arg="${w}"
              data-drag="${w}"
              aria-label="Frog: ${w}"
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
        st.sayNow = `${[t.pad, ...t.on].join(', ')}! Ribbit!`;
        return 'right';
      }
      st.sayNow = `${t.pad}, ${w}. Hop!`;
      return 'step';
    }
  },
  drop(t, st, drag, drop) {
    if (drop === 'pad') return this.act.hop(t, st, drag);
  },
  linger: () => 700,
  praise: t => `${[t.pad, ...t.rhyme].join(', ')}: they all rhyme.`
};
