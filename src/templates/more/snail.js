// Snail race (numbers): a snail races along a straight, numbered track to the lettuce at the end. The
// child spins the spinner, then moves the snail: tap each next square while counting (or tap the
// square it lands on, or drag the snail there). Playing a linear number board game like this helped
// young children's sense of number size, counting and number reading (Siegler & Ramani, 2008, 2009).
// Ages 3–5 race on 1–10 with a spinner of 1 or 2; 5–8 on 1–20 with 1, 2 or 3. Ages 8–12 race along an
// empty number line to 100: a card says how far (+34), and the child makes jumps of ten and steps of
// one, then stops where the snail should land (the jump strategy, Klein, Beishuizen & Treffers, 1998).
import { tr, trn } from '../../core/i18n.js';
import { html, raw } from '../../core/html.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';
import { bandStep } from '../../core/age.js';
import { tile } from '../../art/tokens.js';

const O = '#2e3a3f';
export const SNAIL = `<svg viewBox="0 0 64 44" aria-hidden="true" class="snail-svg"><path d="M4 38Q4 32 12 32H52Q60 32 60 38Q60 42 54 42H10Q4 42 4 38Z" fill="#9ccf7c" stroke="${O}" stroke-width="2.5"/><circle cx="30" cy="22" r="15" fill="#f4b183" stroke="${O}" stroke-width="2.5"/><path d="M30 22m-8 0a8 8 0 1 1 8 8a4 4 0 1 1-4-4" fill="none" stroke="${O}" stroke-width="2"/><path d="M50 33L52 18M56 33L60 20" stroke="${O}" stroke-width="2.2" stroke-linecap="round"/><circle cx="52" cy="17" r="2.6" fill="${O}"/><circle cx="60" cy="19" r="2.6" fill="${O}"/><path d="M52 37Q55 39 58 37" fill="none" stroke="${O}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const LETTUCE = '🥬';
const DOTS = n =>
  `<svg viewBox="0 0 40 40" aria-hidden="true" class="spin-dots">${[
    [],
    [[20, 20]],
    [
      [12, 20],
      [28, 20]
    ],
    [
      [10, 28],
      [20, 12],
      [30, 28]
    ]
  ][n]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="${O}"/>`)
    .join('')}</svg>`;

/** Two cards for the number line: from a start, the first card lands part way, the second on 100. */
export function cards(r) {
  const start = 5 + r.int(30);
  const first = 21 + r.int(25);
  return { start, cards: [first, 100 - start - first] };
}

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="4" y="40" width="56" height="14" rx="3" fill="#fff" stroke="${O}" stroke-width="3"/><path d="M18 40V54M32 40V54M46 40V54" stroke="${O}" stroke-width="2.5"/><g transform="translate(6 10) scale(.62)">${SNAIL.replace(/<\/?svg[^>]*>/g, '')}</g><text x="52" y="32" font-size="20" text-anchor="middle">🥬</text></svg>`;

export default {
  id: 'snail',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 97 + String(target).length);
    const step = bandStep(state.child);
    if (step === 2) {
      const c = cards(r);
      return {
        target,
        mode: 'line',
        step,
        start: c.start,
        pos: c.start,
        cards: c.cards,
        card: 0,
        trail: [c.start]
      };
    }
    const end = step === 0 ? 10 : 20;
    const most = step === 0 || state.child.calm ? 2 : 3;
    // The spinner's numbers for this race, fixed in advance so the race is the same if replayed.
    const spins = Array.from({ length: end }, () => 1 + r.int(most));
    return { target, mode: 'board', step, end, most, pos: 0, spins, turn: 0, spun: 0, left: 0 };
  },
  say(t) {
    if (t.mode === 'line') {
      return tr`The card says +${t.cards[t.card]}. From ${t.from ?? t.start}, jump by tens and step by ones, then stop where the snail lands.`;
    }
    if (!t.left) return t.pos ? tr('Spin again!') : tr('Spin the spinner to see how far the snail goes.');
    return trn(
      t.spun,
      'You spun {n}. Move the snail {n} square: count as you go.',
      'You spun {n}. Move the snail {n} squares: count as you go.'
    );
  },
  model(t) {
    if (t.mode === 'line') {
      const from = t.from ?? t.start;
      const to = from + t.cards[t.card];
      const tens = Math.floor(t.cards[t.card] / 10);
      return tr('{from} + {add}: {tens} × 10, then {ones} × 1. The snail lands on {to}.', {
        from,
        add: t.cards[t.card],
        tens,
        ones: t.cards[t.card] % 10,
        to
      });
    }
    if (!t.left) return tr('Tap the spinner.');
    const land = Math.min(t.end, t.pos + t.left);
    const count = Array.from({ length: land - t.pos }, (_, i) => t.pos + i + 1).join(', ');
    return tr`The snail is on ${t.pos || tr('the start')}. Count on: ${count}. It lands on ${land}.`;
  },
  cue(t) {
    if (t.mode === 'line') {
      const goal = (t.from ?? t.start) + t.cards[t.card];
      if (t.pos === goal) return '[data-act="land"]';
      if (t.pos > goal) return '[data-act="hop"][data-arg="-1"]';
      return goal - t.pos >= 10 ? '[data-act="hop"][data-arg="10"]' : '[data-act="hop"][data-arg="1"]';
    }
    if (!t.left) return '[data-act="spin"]';
    return `[data-act="square"][data-arg="${t.pos + 1}"]`;
  },
  view(t, st) {
    if (t.mode === 'line') {
      const from = t.from ?? t.start;
      return html`<div class="snail line ${t.pos === 100 ? 'ate' : ''}">
        <div
          class="snail-card ${st.wrongId === 'land' ? 'nope' : ''}"
          role="img"
          aria-label="${tr`Card: plus ${t.cards[t.card]}`}"
        >
          <span aria-hidden="true">🃏</span><b>+${t.cards[t.card]}</b
          ><small>${tr`card ${t.card + 1} of 2`}</small>
        </div>
        <div class="nl" role="img" aria-label="${tr`Number line from 0 to 100. The snail is on ${t.pos}.`}">
          <span class="nl-bar" aria-hidden="true"></span>
          ${Array.from({ length: 11 }, (_, i) =>
            raw(`<span class="nl-tick" style="left:${i * 10}%"><i></i><b>${i * 10}</b></span>`)
          )}
          <span class="nl-from" style="left:${from}%" aria-hidden="true"></span>
          ${t.trail
            .slice(1)
            .map((p, i) =>
              raw(
                `<span class="nl-jump ${Math.abs(p - t.trail[i]) >= 10 ? 'ten' : 'one'}" style="left:${Math.min(p, t.trail[i])}%;width:${Math.abs(p - t.trail[i])}%"></span>`
              )
            )}
          <span class="nl-snail" style="left:${t.pos}%">${raw(SNAIL)}<b>${t.pos}</b></span>
          <span class="nl-food" aria-hidden="true">${LETTUCE}</span>
        </div>
        <p class="nl-sum" aria-live="polite">${tr`${from} → ${t.pos}: you went +${t.pos - from}`}</p>
        <div class="nl-tools">
          <button class="nl-btn" data-act="hop" data-arg="10" ${t.pos + 10 > 100 ? 'disabled' : ''}>
            <span class="tok" aria-hidden="true"><span class="tok-emoji">⤼</span></span
            >${tr`Jump +10`}
          </button>
          <button class="nl-btn" data-act="hop" data-arg="1" ${t.pos >= 100 ? 'disabled' : ''}>
            <span class="tok" aria-hidden="true"><span class="tok-emoji">↷</span></span
            >${tr`Step +1`}
          </button>
          <button class="nl-btn back" data-act="hop" data-arg="-1" ${t.pos <= from ? 'disabled' : ''}>
            <span class="tok" aria-hidden="true"><span class="tok-emoji">↶</span></span
            >${tr`Back −1`}
          </button>
          <button
            class="big-btn go nl-land"
            data-act="land"
            aria-label="${tr`Stop here: the snail lands on ${t.pos}`}"
          >
            ${tr`${raw(tile('🛑', 'sm'))}Stop here`}
          </button>
        </div>
      </div>`;
    }
    // Rows of ten, each read left to right like a line of a book.
    const rows = Array.from({ length: t.end / 10 }, (_, r) =>
      Array.from({ length: 10 }, (_, i) => r * 10 + i + 1)
    );
    const done = t.pos >= t.end;
    const snailHere = n =>
      t.pos === n ? raw(`<span class="snail-me" data-drag="snail">${SNAIL}</span>`) : '';
    return html`<div class="snail board">
      <div class="snail-track" role="group" aria-label="${tr`Number track from 1 to ${t.end}`}">
        <span class="snail-start" data-drop="s0">
          ${tr`Start ${t.pos === 0 ? raw(`<span class="snail-me" data-drag="snail">${SNAIL}</span>`) : ''}`}
        </span>
        ${rows.map(
          row =>
            html`<div class="snail-row">
              ${row.map(
                n =>
                  html`<button
                    class="snail-sq ${n <= t.pos ? 'been' : ''} ${n === t.end ? 'lettuce' : ''} ${n ===
                      t.end && done
                      ? 'ate'
                      : ''} ${st.wrongId === n ? 'nope' : ''}"
                    data-act="square"
                    data-arg="${n}"
                    data-drop="s${n}"
                    aria-label="${n}${t.pos === n ? tr(': the snail is here') : ''}${n === t.end
                      ? done
                        ? tr(', eating the lettuce')
                        : tr(': the lettuce')
                      : ''}"
                    ${t.left ? '' : 'disabled'}
                  >
                    <b>${n}</b>${n === t.end
                      ? raw(`<span class="snail-food" aria-hidden="true">${LETTUCE}</span>`)
                      : ''}${snailHere(n)}
                  </button>`
              )}
            </div>`
        )}
      </div>
      ${done
        ? ''
        : html`<button
            class="snail-spinner ${t.left ? 'used' : ''}"
            data-act="spin"
            aria-label="${t.left ? tr`The spinner shows ${t.spun}` : tr('Spin the spinner')}"
            ${t.left ? 'disabled' : ''}
          >
            <span class="spin-face" aria-hidden="true">${raw(DOTS(t.spun || 0))}<b>${t.spun || '?'}</b></span>
            <span>${t.left ? tr`Move ${t.left}` : tr('Spin')}</span>
          </button>`}
    </div>`;
  },
  act: {
    spin(t) {
      if (t.mode !== 'board' || t.left || t.pos >= t.end) return;
      t.spun = t.spins[t.turn % t.spins.length];
      t.turn++;
      t.left = t.spun;
      return 'say';
    },
    square(t, st, n) {
      n = +n;
      if (t.mode !== 'board' || !t.left) return;
      const land = Math.min(t.end, t.pos + t.left);
      if (n === t.pos + 1 || n === land) {
        const moved = n - t.pos;
        t.pos = n;
        t.left -= moved;
        if (t.pos >= t.end) {
          t.left = 0;
          st.sayNow = tr`${n}! The snail reached the lettuce. Munch!`;
          return 'right';
        }
        if (t.left > 0) {
          st.sayNow = `${n}…`;
          return 'step';
        }
        t.left = 0;
        st.sayNow = `${n}!`;
        return 'step';
      }
      st.wrongId = n;
      st.wrongSay =
        n <= t.pos
          ? tr('The snail only goes forward.')
          : tr`The snail is on ${t.pos || tr('the start')} and moves ${t.left}: count on to ${land}, not ${n}.`;
      return 'wrong';
    },
    hop(t, st, d) {
      d = +d;
      if (t.mode !== 'line') return;
      const from = t.from ?? t.start;
      if (t.pos + d > 100 || t.pos + d < from) return;
      t.pos += d;
      if (d === -1) t.trail.pop();
      else t.trail.push(t.pos);
      if (d === -1 && t.trail[t.trail.length - 1] !== t.pos) t.trail.push(t.pos);
      return 'step';
    },
    land(t, st) {
      if (t.mode !== 'line') return;
      const from = t.from ?? t.start;
      const goal = from + t.cards[t.card];
      if (t.pos !== goal) {
        st.wrongId = 'land';
        st.wrongSay =
          t.pos < goal
            ? tr`You went +${t.pos - from}. The card says +${t.cards[t.card]}: keep going.`
            : tr`You went +${t.pos - from}. That is too far: the card says +${t.cards[t.card]}.`;
        return 'wrong';
      }
      if (t.card === 0) {
        t.card = 1;
        t.from = t.pos;
        t.trail = [t.pos];
        st.sayNow = `${from} + ${t.cards[0]} = ${goal}. Next card!`;
        return 'step';
      }
      st.sayNow = `${from} + ${t.cards[1]} = 100. The snail reached the lettuce!`;
      return 'right';
    }
  },
  drop(t, st, drag, drop) {
    if (drag !== 'snail' || !/^s\d+$/.test(drop)) return;
    return this.act.square(t, st, drop.slice(1));
  },
  linger: () => 600,
  praise: t =>
    t.mode === 'line'
      ? tr('Two cards, and the snail landed exactly on 100. Tens first, then ones!')
      : tr`The snail counted all the way to ${t.end}.`
};
