// Lost property desk (ages 8–12): the child has lost something (a blue bottle with stripes). The lost
// property shelf has six things, each different from theirs in just one way. The child fills in the
// report (tap a word to put it in its gap, or drag it) and rings the desk bell to hand it in. The desk
// brings back what the report describes: if it fits more than one thing, the wrong one may come back,
// so every detail matters. Describing precisely for a listener: expressive language and requesting.
import { term } from '../../data/terms.js';
import { tr, N } from '../../core/i18n.js';
import { html, raw } from '../../core/html.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';
import { svgTile, colourTile, markTile } from '../../art/tokens.js';

export const TYPES = ['bottle', 'backpack', 'cap'];
export const PAINTS = { blue: '#3f86d6', red: '#e0483b', green: '#4fae63' };
export const MARKS = { stars: 'stars', stripes: 'stripes', dots: 'dots' };
const KINDS = ['type', 'colour', 'mark'];
const KIND_NAME = { type: N('thing'), colour: N('colour'), mark: N('pattern') };

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="38" width="52" height="20" rx="3" fill="#4a6b8a" stroke="#2ec4b6" stroke-width="3"/><path d="M22 30Q32 14 42 30Z" fill="#ffb347"/><rect x="20" y="30" width="24" height="4" rx="2" fill="#ffb347"/><circle cx="32" cy="14" r="3" fill="#ffb347"/><rect x="10" y="10" width="10" height="20" rx="3" fill="#3f86d6"/></svg>`;

/** One lost thing, 60 × 60. */
export function lostSvg({ type, colour, mark }) {
  const c = PAINTS[colour] || '#b9c4cf',
    O = '#0b1626';
  let body, area;
  if (type === 'bottle') {
    body = `<rect x="23" y="4" width="14" height="8" rx="2" fill="#cfd8e0" stroke="${O}" stroke-width="2"/><rect x="18" y="12" width="24" height="44" rx="7" fill="${c}" stroke="${O}" stroke-width="2.5"/>`;
    area = [20, 18, 20, 34];
  } else if (type === 'backpack') {
    body = `<path d="M22 12Q30 2 38 12" fill="none" stroke="${O}" stroke-width="3"/><rect x="10" y="12" width="40" height="44" rx="10" fill="${c}" stroke="${O}" stroke-width="2.5"/><rect x="18" y="40" width="24" height="12" rx="3" fill="rgba(0,0,0,.18)" stroke="${O}" stroke-width="1.5"/>`;
    area = [14, 16, 32, 22];
  } else {
    body = `<path d="M10 40Q10 14 32 14Q54 14 54 40Z" fill="${c}" stroke="${O}" stroke-width="2.5"/><path d="M8 40H58Q58 48 44 46H8Z" fill="${c}" stroke="${O}" stroke-width="2.5"/><circle cx="32" cy="14" r="3" fill="${O}"/>`;
    area = [16, 22, 32, 16];
  }
  const [x, y, w, h] = area;
  let m = '';
  if (mark === 'stripes')
    for (let i = 1; i <= 3; i++)
      m += `<path d="M${x} ${y + (h * i) / 4}H${x + w}" stroke="#fff" stroke-width="3"/>`;
  if (mark === 'dots')
    for (let i = 0; i < 4; i++)
      m += `<circle cx="${x + w * (0.2 + 0.6 * (i % 2))}" cy="${y + h * (0.25 + 0.5 * Math.floor(i / 2))}" r="2.8" fill="#fff"/>`;
  if (mark === 'stars')
    for (const [sx, sy] of [
      [x + w * 0.3, y + h * 0.35],
      [x + w * 0.7, y + h * 0.7]
    ])
      m += `<path d="M${sx} ${sy - 5}L${sx + 1.6} ${sy - 1.5}L${sx + 5} ${sy - 1.2}L${sx + 2.4} ${sy + 1.2}L${sx + 3.2} ${sy + 5}L${sx} ${sy + 3}L${sx - 3.2} ${sy + 5}L${sx - 2.4} ${sy + 1.2}L${sx - 5} ${sy - 1.2}L${sx - 1.6} ${sy - 1.5}Z" fill="#ffe27a"/>`;
  return `<svg viewBox="0 0 60 60" aria-hidden="true">${body}${m}</svg>`;
}
/** The picture for a report word: the thing (in grey), the colour, or the pattern. */
const wordPic = (k, v, cls = '') =>
  k === 'type'
    ? svgTile(
        lostSvg({ type: v, colour: '', mark: '' }).replace(/^<svg[^>]*>|<\/svg>$/g, ''),
        cls,
        '0 0 60 60'
      )
    : k === 'colour'
      ? colourTile(PAINTS[v], cls)
      : markTile(v, cls);
// Whole phrases: the colour agrees with the thing, and stands before or after it, by language.
(N('blue bottle'), N('red bottle'), N('green bottle'));
(N('blue backpack'), N('red backpack'), N('green backpack'));
(N('blue cap'), N('red cap'), N('green cap'));
export const thingName = x => tr`${tr(`${x.colour} ${x.type}`)} with ${term(x.mark)}`;
const same = (a, b) => KINDS.every(k => a[k] === b[k]);

export default {
  id: 'lostdesk',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 83);
    const mine = {
      type: TYPES.includes(target) ? target : r.pick(TYPES),
      colour: r.pick(Object.keys(PAINTS)),
      mark: r.pick(Object.keys(MARKS))
    };
    const others = [];
    const options = { type: TYPES, colour: Object.keys(PAINTS), mark: Object.keys(MARKS) };
    // Each other thing differs from the child's in exactly one way, two for each way.
    for (const k of KINDS)
      for (const v of r.shuffle(options[k].filter(v => v !== mine[k])).slice(0, 2))
        others.push({ ...mine, [k]: v });
    const shelf = r.shuffle([mine, ...others]).map((x, i) => ({ ...x, i }));
    const chips = r.shuffle(KINDS.flatMap(k => options[k].map(v => ({ k, v }))));
    return { target, mine, shelf, chips, form: {}, back: null, note: '' };
  },
  say: t =>
    t.back
      ? tr('That’s not yours. Change the report so it fits only your thing, then ring again.')
      : tr('You lost the thing in the picture. Fill in the report, then ring the bell.'),
  model(t) {
    const k = KINDS.find(x => t.form[x] !== t.mine[x]);
    return k
      ? k === 'type'
        ? tr('Your thing is a {v}. Put “{v}” in the report.', { v: term(t.mine[k]) })
        : k === 'colour'
          ? tr('Your colour is {v}. Put “{v}” in the report.', { v: term(t.mine[k]) })
          : tr('Your pattern is {v}. Put “{v}” in the report.', { v: term(t.mine[k]) })
      : tr('The report fits only your thing. Ring the bell.');
  },
  cue(t) {
    const k = KINDS.find(x => t.form[x] !== t.mine[x]);
    return k ? `[data-act="fill"][data-arg="${k}:${t.mine[k]}"]` : '[data-act="ring"]';
  },
  view(t, st) {
    const gap = k =>
      t.form[k]
        ? html`<button
            class="form-gap full"
            data-act="unfill"
            data-arg="${k}"
            data-drop="gap-${k}"
            aria-label="${tr('{word}: tap to take it out', { word: term(t.form[k]) })}"
          >
            ${raw(wordPic(k, t.form[k], 'sm'))}${term(t.form[k])}
          </button>`
        : html`<span
            class="form-gap"
            data-drop="gap-${k}"
            aria-label="${tr('Empty gap: {kind}', { kind: tr(KIND_NAME[k]) })}"
            >${tr(KIND_NAME[k])}</span
          >`;
    return html`<div class="lostdesk">
      <div
        class="lost-mine ${st.done ? 'found' : ''}"
        role="img"
        aria-label="${st.done
          ? tr('Found: {thing}', { thing: thingName(t.mine) })
          : tr('What you lost: {thing}', { thing: thingName(t.mine) })}"
      >
        <span class="lab-chip">${st.done ? tr('Found') : tr('Lost')}</span>${raw(lostSvg(t.mine))}
      </div>
      <div class="lost-shelf" role="img" aria-label="${tr`The lost property shelf`}">
        ${t.shelf.map(
          x =>
            html`<span
              class="lost-item ${t.back && same(t.back, x) ? 'out' : ''} ${st.done && same(x, t.mine)
                ? 'out'
                : ''}"
              >${raw(lostSvg(x))}</span
            >`
        )}
      </div>
      <div class="lost-desk">
        <p class="lost-form">
          ${tr`I lost my ${gap('colour')} ${gap('type')} with ${gap('mark')}. Could you check, please?`}
        </p>
        <button
          class="lost-bell ${st.wrongId === 'ring' ? 'nope' : ''}"
          data-act="ring"
          aria-label="${tr`Ring the desk bell to hand in the report`}"
        >
          <span class="lost-back" aria-hidden="true"
            >${t.back || st.done ? raw(lostSvg(st.done ? t.mine : t.back)) : '🛎️'}</span
          >
          <b>${st.done ? tr('Found!') : t.back ? tr('Is this it?') : tr('Ring')}</b>
        </button>
      </div>
      ${t.note ? html`<p class="lost-note" role="status">${t.note}</p>` : ''}
      <div class="lost-chips" role="group" aria-label="${tr`Words for the report`}">
        ${t.chips
          .filter(c => t.form[c.k] !== c.v)
          .map(
            c =>
              html`<button
                class="lost-chip k-${c.k}"
                data-act="fill"
                data-arg="${c.k}:${c.v}"
                data-drag="${c.k}:${c.v}"
              >
                ${raw(wordPic(c.k, c.v))}<span>${term(c.v)}</span>
              </button>`
          )}
      </div>
    </div>`;
  },
  act: {
    fill(t, st, arg) {
      if (st.done) return;
      const [k, v] = arg.split(':');
      t.form[k] = v;
      t.back = null;
      t.note = '';
      return 'step';
    },
    unfill(t, st, k) {
      if (st.done) return;
      delete t.form[k];
      t.back = null;
      return 'step';
    },
    ring(t, st) {
      if (st.done) return;
      const fits = t.shelf.filter(x => KINDS.every(k => !t.form[k] || t.form[k] === x[k]));
      const filled = KINDS.filter(k => t.form[k]).length;
      if (!filled) {
        t.note = tr('The desk says: “What did you lose?”');
        st.wrongId = 'ring';
        st.wrongSay = t.note;
        return 'wrong';
      }
      if (!fits.length) {
        t.back = null;
        t.note = tr('The desk says: “We have nothing like that.”');
        st.wrongId = 'ring';
        st.wrongSay = t.note;
        return 'wrong';
      }
      const wrong = fits.find(x => !same(x, t.mine));
      if (wrong) {
        t.back = wrong;
        t.note =
          fits.length > 1
            ? tr`${fits.length} things fit that report. The desk brought a ${thingName(wrong)}.`
            : tr`The desk brought a ${thingName(wrong)}.`;
        st.wrongId = 'ring';
        st.wrongSay = t.note + tr(' Is that yours?');
        return 'wrong';
      }
      t.back = null;
      t.note = '';
      st.sayNow = tr`Here is your ${thingName(t.mine)}!`;
      return 'right';
    }
  },
  drop(t, st, drag, drop) {
    if (drop.startsWith('gap-') && drag.includes(':')) return this.act.fill(t, st, drag);
  },
  praise: () => tr('Your report had every detail, so the desk found the right one.')
};
