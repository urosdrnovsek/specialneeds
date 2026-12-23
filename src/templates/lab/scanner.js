// Signal scanner (ages 8–12): a screen of 24 signals in different shapes, colours and directions. The
// mission rule names two or three features (“amber triangles pointing up”). The child tags every
// signal that fits (tap to tag, tap again to untag), then runs the check. The check shows misses and
// wrong tags, and the child fixes them. Holding a rule in mind while scanning, ignoring near misses,
// and checking one’s own work: selective attention and self-monitoring.
import { term } from '../../data/terms.js';
import { tr, localize, trn, english, N } from '../../core/i18n.js';
import { html, raw } from '../../core/html.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';

export const COLOURS = { teal: '#2ec4b6', amber: '#ffb347', pink: '#ff6fa5' };
const SHAPES = ['triangle', 'circle', 'square', 'diamond'];
// Each rule: [colour or '', shape, direction ('up' | 'down' | '')].
export const RULES = {
  'amber-triangle-up': ['amber', 'triangle', 'up'],
  'teal-circle': ['teal', 'circle', ''],
  'pink-diamond': ['pink', 'diamond', ''],
  'teal-triangle-down': ['teal', 'triangle', 'down'],
  'amber-square': ['amber', 'square', ''],
  'pink-triangle-up': ['pink', 'triangle', 'up']
};
localize(RULES, '*');
// Whole phrases: colours agree with their shape, and stand before or after it, by language.
const RULE_WORDS = {
  'amber-triangle-up': 'amber triangles pointing up',
  'teal-circle': 'teal circles',
  'pink-diamond': 'pink diamonds',
  'teal-triangle-down': 'teal triangles pointing down',
  'amber-square': 'amber squares',
  'pink-triangle-up': 'pink triangles pointing up'
};
localize(RULE_WORDS, '*');
// One signal, read aloud: whole phrases again.
(N('teal triangle'), N('teal circle'), N('teal square'), N('teal diamond'));
(N('amber triangle'), N('amber circle'), N('amber square'), N('amber diamond'));
(N('pink triangle'), N('pink circle'), N('pink square'), N('pink diamond'));

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="4" y="8" width="56" height="44" rx="6" fill="#0f2238" stroke="#2ec4b6" stroke-width="3"/><path d="M16 38L22 26L28 38Z" fill="#ffb347"/><circle cx="40" cy="32" r="6" fill="#2ec4b6"/><circle cx="22" cy="33" r="11" fill="none" stroke="#fff" stroke-width="2.5"/><rect x="22" y="54" width="20" height="5" rx="2" fill="#2ec4b6"/></svg>`;

const shapeSvg = (s, c, d) => {
  const f = COLOURS[c];
  const body =
    s === 'circle'
      ? `<circle cx="20" cy="20" r="12" fill="${f}"/>`
      : s === 'square'
        ? `<rect x="9" y="9" width="22" height="22" rx="2" fill="${f}"/>`
        : s === 'diamond'
          ? `<path d="M20 6L34 20L20 34L6 20Z" fill="${f}"/>`
          : d === 'up'
            ? `<path d="M20 7L33 31H7Z" fill="${f}"/>`
            : `<path d="M20 33L33 9H7Z" fill="${f}"/>`;
  return `<svg viewBox="0 0 40 40" aria-hidden="true">${body}</svg>`;
};
const fits = (sig, [c, s, d]) => sig.c === c && sig.s === s && (!d || sig.d === d);

export default {
  id: 'scanner',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const rule = RULES[target] || RULES['teal-circle'];
    const r = rng(seed + round * 61);
    const signals = [];
    const yes = 4 + r.int(3);
    for (let i = 0; i < yes; i++)
      signals.push({ c: rule[0], s: rule[1], d: rule[2] || r.pick(['up', 'down']) });
    // Near misses share one or two features with the rule; the rest are random.
    while (signals.length < 24) {
      const near = signals.length < yes + 10;
      const sig = near
        ? {
            c: r.int(2) ? rule[0] : r.pick(Object.keys(COLOURS)),
            s: r.int(2) ? rule[1] : r.pick(SHAPES),
            d: r.pick(['up', 'down'])
          }
        : { c: r.pick(Object.keys(COLOURS)), s: r.pick(SHAPES), d: r.pick(['up', 'down']) };
      if (!fits(sig, rule)) signals.push(sig);
    }
    const list = r.shuffle(signals).map((x, i) => ({ ...x, i, yes: fits(x, rule) }));
    return {
      target,
      rule,
      words: RULE_WORDS[target] || RULE_WORDS['teal-circle'],
      list,
      tags: [],
      checked: false
    };
  },
  say: t =>
    t.checked
      ? tr('Check failed. Fix the flashing signals, then run the check again.')
      : tr`Mission: tag every ${t.words}. Then run the check.`,
  model(t) {
    const miss = t.list.find(x => x.yes && !t.tags.includes(x.i));
    const extra = t.list.find(x => !x.yes && t.tags.includes(x.i));
    if (extra) return tr('That glowing tag does not fit the rule. Tap it to remove the tag.');
    if (miss) return tr`This one is a ${english() ? t.words.replace(/s( |$)/, '$1') : tr(t.target)}. Tag it.`;
    return tr('All tagged. Run the check.');
  },
  cue(t) {
    const extra = t.list.find(x => !x.yes && t.tags.includes(x.i));
    const miss = t.list.find(x => x.yes && !t.tags.includes(x.i));
    const x = extra || miss;
    return x ? `[data-act="tag"][data-arg="${x.i}"]` : '[data-act="check"]';
  },
  view(t, st) {
    return html`<div class="scanner">
      <div class="lab-brief">
        <span class="lab-chip">${tr`Rule`}</span> ${tr`Tag every ${html`<b>${t.words}</b>`}`}
      </div>
      <div class="scan-grid" role="group" aria-label="${tr`Signals`}">
        ${t.list.map(x => {
          const tagged = t.tags.includes(x.i);
          const flag = t.checked && ((x.yes && !tagged) || (!x.yes && tagged));
          return html`<button
            class="scan-sig ${tagged ? 'tagged' : ''} ${flag ? 'flag' : ''} ${st.done && x.yes ? 'ok' : ''}"
            data-act="tag"
            data-arg="${x.i}"
            aria-pressed="${tagged ? 'true' : 'false'}"
            aria-label="${tr(`${x.c} ${x.s}`)}${x.s === 'triangle'
              ? ' ' + tr('pointing {d}', { d: term(x.d) })
              : ''}"
          >
            ${raw(shapeSvg(x.s, x.c, x.d))}
          </button>`;
        })}
      </div>
      <div class="lab-bar">
        <span class="lab-count">${tr`Tagged: ${t.tags.length}`}</span>
        <button
          class="lab-btn ${st.wrongId === 'check' ? 'nope' : ''}"
          data-act="check"
          ${st.done ? 'disabled' : ''}
        >
          ${tr`Run check`}
        </button>
      </div>
    </div>`;
  },
  act: {
    tag(t, st, i) {
      if (st.done) return;
      const n = +i;
      t.tags = t.tags.includes(n) ? t.tags.filter(x => x !== n) : [...t.tags, n];
      return 'step';
    },
    check(t, st) {
      if (st.done) return;
      const miss = t.list.filter(x => x.yes && !t.tags.includes(x.i)).length;
      const extra = t.list.filter(x => !x.yes && t.tags.includes(x.i)).length;
      if (miss || extra) {
        t.checked = true;
        st.wrongId = 'check';
        st.wrongSay =
          [miss ? tr`${miss} missed` : '', extra ? trn(extra, '{n} wrong tag', '{n} wrong tags') : '']
            .filter(Boolean)
            .join(', ') + '.';
        return 'wrong';
      }
      st.sayNow = tr`Scan complete: all ${t.tags.length} found.`;
      return 'right';
    }
  },
  drop() {},
  praise: () => tr('Clean scan. You kept the rule in mind and checked your work.')
};
