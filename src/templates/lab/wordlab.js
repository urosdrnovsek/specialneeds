// Word lab (ages 8–12): an order asks for a word by its meaning (“without hope”). The child builds it
// from parts: a prefix, a root word and a suffix (tap a tile to put it in its slot, or drag it there),
// then runs the machine. The machine shows the word they built and what it means, so “hopeful” comes
// out as “full of hope”, not the order. Prefixes and suffixes change meaning in regular ways:
// morphology, which helps older children read and spell longer words.
import { tr } from '../../core/i18n.js';
import { html, raw } from '../../core/html.js';
import { tile } from '../../art/tokens.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';

export const PREFIX = {
  un: w => tr`not ${w}`,
  re: w => tr`${w} again`,
  pre: w => tr`${w} before`,
  mis: w => tr`${w} wrongly`,
  dis: w => tr`not ${w}`
};
export const SUFFIX = {
  ful: w => tr`full of ${w}`,
  less: w => tr`without ${w}`,
  ness: w => tr`being ${w}`,
  er: w => tr`someone who ${w}s`
};
export const ROOTS = [
  'happy',
  'kind',
  'hope',
  'care',
  'help',
  'fill',
  'heat',
  'spell',
  'agree',
  'play',
  'read',
  'fear'
];
// The orders: target word = [prefix, root, suffix] and the meaning asked for.
export const ORDERS = {
  unhappy: ['un', 'happy', '', 'not happy'],
  hopeless: ['', 'hope', 'less', 'without hope'],
  careful: ['', 'care', 'ful', 'full of care'],
  refill: ['re', 'fill', '', 'fill again'],
  preheat: ['pre', 'heat', '', 'heat before'],
  misspell: ['mis', 'spell', '', 'spell wrongly'],
  disagree: ['dis', 'agree', '', 'not agree'],
  kindness: ['', 'kind', 'ness', 'being kind'],
  unhelpful: ['un', 'help', 'ful', 'not full of help (not helpful)'],
  fearless: ['', 'fear', 'less', 'without fear'],
  reread: ['re', 'read', '', 'read again'],
  player: ['', 'play', 'er', 'someone who plays']
};
export const REAL = new Set([
  ...Object.keys(ORDERS),
  'happiness',
  'hopeful',
  'careless',
  'helpful',
  'helpless',
  'helper',
  'replay',
  'unkind',
  'fearful',
  'reader',
  'misread',
  'unfill',
  'playful',
  'kindness',
  'reheat',
  'heater',
  'unhappiness',
  'unkindness',
  'carefulness',
  'replayer'
]);

/** A picture for each word part: what the root names, and what the prefix or suffix adds. */
export const PART_PIC = {
  p: { un: '🚫', re: '🔁', pre: '⏪', mis: '❌', dis: '⛔' },
  s: { ful: '🍯', less: '🫙', ness: '🧍', er: '🧑' },
  r: {
    happy: '😊',
    kind: '💝',
    hope: '🌈',
    care: '🤲',
    help: '🛟',
    fill: '🫗',
    heat: '🔥',
    spell: '🔤',
    agree: '👍',
    play: '🎲',
    read: 'book',
    fear: '😨'
  }
};

const join = (p, r, s) => {
  let root = r;
  if (s && r === 'happy') root = 'happi';
  return p + root + s;
};
export function meaning(p, r, s) {
  let m = r === 'happy' && !s ? 'happy' : r;
  if (s) m = SUFFIX[s](r === 'happy' ? 'happy' : r);
  if (p) m = PREFIX[p](s ? `(${m})` : m);
  return m;
}

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="24" width="52" height="30" rx="5" fill="#0f2238" stroke="#2ec4b6" stroke-width="3"/><rect x="12" y="32" width="12" height="12" rx="2" fill="#ff6fa5"/><rect x="26" y="32" width="14" height="12" rx="2" fill="#cfe3f5"/><rect x="42" y="32" width="10" height="12" rx="2" fill="#ffb347"/><path d="M32 24V10M26 10H38" stroke="#2ec4b6" stroke-width="4" stroke-linecap="round"/></svg>`;

export default {
  id: 'wordlab',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const [p, root, s, ask] = ORDERS[target] || ORDERS.unhappy;
    const r = rng(seed + round * 101);
    const pre = r.shuffle(Object.keys(PREFIX).filter(x => x !== p)).slice(0, 2);
    const suf = r.shuffle(Object.keys(SUFFIX).filter(x => x !== s)).slice(0, 2);
    const roots = r.shuffle(ROOTS.filter(x => x !== root)).slice(0, 2);
    const tiles = [
      ...r.shuffle([...(p ? [p] : []), ...pre]).map(v => ({ k: 'p', v })),
      ...r.shuffle([root, ...roots]).map(v => ({ k: 'r', v })),
      ...r.shuffle([...(s ? [s] : []), ...suf]).map(v => ({ k: 's', v }))
    ];
    return { target, want: { p, r: root, s }, ask, tiles, slot: { p: '', r: '', s: '' }, out: null };
  },
  say: t =>
    t.out
      ? tr('Not the order yet. Change a part and run the machine again.')
      : tr`Order: a word that means “${t.ask}”. Build it, then run the machine.`,
  model(t) {
    const k = ['r', 'p', 's'].find(x => t.slot[x] !== t.want[x]);
    if (!k) return tr('All parts are right. Run the machine.');
    if (!t.want[k]) return tr`Take the ${k === 'p' ? 'prefix' : 'suffix'} out: this word does not need one.`;
    return tr`Use “${k === 'p' ? t.want.p + '-' : k === 's' ? '-' + t.want.s : t.want.r}”.`;
  },
  cue(t) {
    const k = ['r', 'p', 's'].find(x => t.slot[x] !== t.want[x]);
    if (!k) return '[data-act="run"]';
    if (!t.want[k]) return `[data-act="unslot"][data-arg="${k}"]`;
    return `[data-act="slot"][data-arg="${k}:${t.want[k]}"]`;
  },
  view(t, st) {
    const box = (k, title) =>
      t.slot[k]
        ? html`<button
            class="lab-slot full k-${k}"
            data-act="unslot"
            data-arg="${k}"
            data-drop="slot-${k}"
            aria-label="${tr`${title}: ${t.slot[k]}, tap to take it out`}"
          >
            ${raw(tile(PART_PIC[k][t.slot[k]], 'sm'))}${k === 'p'
              ? t.slot[k] + '-'
              : k === 's'
                ? '-' + t.slot[k]
                : t.slot[k]}
          </button>`
        : html`<span class="lab-slot k-${k}" data-drop="slot-${k}" aria-label="${tr`Empty ${title} slot`}"
            >${title}</span
          >`;
    return html`<div class="wordlab">
      <div class="lab-brief">
        <span class="lab-chip">${tr`Order`}</span>${tr`${raw(tile(PART_PIC.r[t.want.r]))} A word meaning`}
        <b>“${t.ask}”</b>
      </div>
      <div class="lab-machine">
        <div class="lab-slots">
          ${box('p', 'prefix')}<span class="plus">+</span>${box('r', 'root')}<span class="plus">+</span>${box(
            's',
            'suffix'
          )}
        </div>
        <button
          class="lab-btn run ${st.wrongId === 'run' ? 'nope' : ''}"
          data-act="run"
          ${st.done ? 'disabled' : ''}
        >
          ${tr`Run machine`}
        </button>
        <div class="lab-out ${t.out ? (t.out.ok ? 'ok' : 'bad') : ''}" role="status">
          ${t.out
            ? html`<b>${t.out.word}</b><span>${t.out.real ? `= ${t.out.mean}` : tr('not a real word')}</span>`
            : html`<span>${tr`Output appears here`}</span>`}
        </div>
      </div>
      <div class="lab-tiles" role="group" aria-label="${tr`Word parts`}">
        ${t.tiles
          .filter(x => t.slot[x.k] !== x.v)
          .map(
            x =>
              html`<button
                class="lab-tile k-${x.k}"
                data-act="slot"
                data-arg="${x.k}:${x.v}"
                data-drag="${x.k}:${x.v}"
                aria-label="${x.k === 'p' ? 'prefix' : x.k === 's' ? 'suffix' : 'root word'} ${x.v}"
              >
                ${raw(tile(PART_PIC[x.k][x.v], 'sm'))}<span
                  >${x.k === 'p' ? x.v + '-' : x.k === 's' ? '-' + x.v : x.v}</span
                >
              </button>`
          )}
      </div>
    </div>`;
  },
  act: {
    slot(t, st, arg) {
      if (st.done) return;
      const [k, v] = arg.split(':');
      t.slot[k] = v;
      t.out = null;
      return 'step';
    },
    unslot(t, st, k) {
      if (st.done) return;
      t.slot[k] = '';
      t.out = null;
      return 'step';
    },
    run(t, st) {
      if (st.done) return;
      const { p, r, s } = t.slot;
      if (!r) {
        st.wrongId = 'run';
        st.wrongSay = tr('The machine needs a root word in the middle.');
        return 'wrong';
      }
      const word = join(p, r, s);
      const ok = p === t.want.p && r === t.want.r && s === t.want.s;
      t.out = { word, real: REAL.has(word) || ROOTS.includes(word), mean: meaning(p, r, s), ok };
      if (!ok) {
        st.wrongId = 'run';
        st.wrongSay = t.out.real
          ? tr`“${word}” means ${t.out.mean}. The order is “${t.ask}”.`
          : tr`“${word}” is not a real word. The order is “${t.ask}”.`;
        return 'wrong';
      }
      st.sayNow = `${word}: ${t.ask}.`;
      return 'right';
    }
  },
  drop(t, st, drag, drop) {
    if (!drop.startsWith('slot-') || !drag.includes(':')) return;
    const [k] = drag.split(':');
    if (drop !== 'slot-' + k) {
      st.sayNow =
        k === 'p'
          ? tr('A prefix goes at the start.')
          : k === 's'
            ? tr('A suffix goes at the end.')
            : tr('The root goes in the middle.');
    }
    return this.act.slot(t, st, drag);
  },
  praise: t => tr`Order complete: “${t.target}”. You built it from its parts.`
};
