// Count for Teddy: Teddy asks for an exact number of things. The child moves them onto the plate one by
// one (each is counted out loud), can take one back, and rings the bell when the plate is ready.
// Older children (targets like '6+7'): Teddy already has a bag of 6 and wants 13, so the child counts
// on from 6 (5–8), or works out the missing number in 6 + ? = 13 (8–12).
import { tr, localize, english, counted, countWord } from '../core/i18n.js';
import { html, raw } from '../core/html.js';
import { picture, label } from '../data/vocab.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { teddy, ICONS } from '../art/scenes.js';
import { arm, stage } from '../art/actor.js';
import { bandOf } from '../core/age.js';

// What Teddy does with the things: [kind, what the child hears].
const USE = {
  'building-block': ['stack', 'Teddy builds a tower!'],
  ball: ['bounce', 'Teddy bounces the balls!'],
  duck: ['swim', 'Splash! The ducks swim in the pond. Quack!'],
  egg: ['cook', 'Crack, crack! Teddy cracks each egg into the bowl and makes pancakes.']
};
localize(USE, '*');
const useOf = id => USE[id] || ['eat', tr('Munch, munch! Teddy takes a bite of each one.')];

// English adds an s; other languages have their own forms after a number (i18n/<code>/natural/forms.tsv).
const plural = (n, id, object) => {
  if (english()) return `${n} ${label(id)}${n === 1 ? '' : label(id).endsWith('s') ? '' : 's'}`;
  const form = counted(n, label(id), object);
  return form ? `${n} ${form}` : `${n} × ${label(id)}`;
};
const dots = n =>
  html`<span class="dots" aria-hidden="true">${Array.from({ length: n }, () => html`<i></i>`)}</span>`;

export default {
  id: 'count',
  icon: ICONS.count,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 43);
    const [a, b] = String(target).split('+').map(Number);
    // have: what Teddy already has (counting on); add: how many the child puts on the plate.
    const have = b ? a : 0,
      add = Math.max(1, Math.min(10, b || a || 3)),
      n = have + add;
    return {
      target,
      n,
      have,
      add,
      sum: have > 0 && bandOf(state.child) === '8-12',
      thing: r.pick(goal.things),
      pile: Math.min(12, Math.max(3, add + 2 + r.int(2))),
      moved: []
    };
  },
  say: t =>
    t.sum
      ? tr`Teddy has ${t.have} and wants ${t.n}. How many more? Put them on, then ring.`
      : t.have
        ? tr`Teddy has ${t.have} and wants ${t.n}. Count on from ${t.have}, then ring the bell.`
        : tr`Teddy wants ${plural(t.n, t.thing, true)}. ${t.n === 1 ? tr('Put it') : tr('Put them')} on the plate, then ring the bell.`,
  model: t =>
    t.moved.length < t.add
      ? tr`One more. Count with me: ${t.have + t.moved.length + 1}.`
      : tr`That is ${t.n}. Ring the bell.`,
  cue(t) {
    if (t.moved.length > t.add) return `[data-act="back"][data-arg="${t.moved[t.moved.length - 1]}"]`;
    if (t.moved.length === t.add) return '[data-act="done"]';
    const next = Array.from({ length: t.pile }, (_, i) => i).find(i => !t.moved.includes(i));
    return `[data-act="give"][data-arg="${next}"]`;
  },
  view(t, st) {
    if (t.served) return servedView(t);
    return html`<div class="count">
      <div class="count-ask">
        <div class="teddy-wrap">${raw(teddy())}</div>
        <div class="speech count-speech">
          ${t.sum
            ? html`<b class="count-num count-sum">${t.have} + ? = ${t.n}</b>`
            : html`<b class="count-num">${t.n}</b>`}
          ${picture(t.thing, { cls: 'speech-thing' })} ${st.level >= 3 ? dots(t.n) : ''}
        </div>
      </div>
      <div class="count-table">
        <div class="pile" aria-label="${tr`Things to count`}">
          ${Array.from({ length: t.pile }, (_, i) =>
            t.moved.includes(i)
              ? html`<span class="pile-gap" aria-hidden="true"></span>`
              : html`<button
                  class="thing count-thing"
                  data-act="give"
                  data-arg="${i}"
                  data-drag="${i}"
                  aria-label="${tr`${label(t.thing)}: put on the plate`}"
                >
                  ${picture(t.thing)}
                </button>`
          )}
        </div>
        <div class="plate-wrap">
          <div
            class="plate ${st.wrongId ? 'nope' : ''}"
            data-drop="plate"
            role="group"
            aria-label="${tr`Teddy’s plate: ${t.have + t.moved.length}`}"
          >
            ${t.have
              ? html`<span
                  class="count-bag"
                  role="img"
                  aria-label="${tr`A bag of ${t.have} ${countWord(t.have, label(t.thing))}`}"
                  >${picture(t.thing)}<b>${t.have}</b></span
                >`
              : ''}
            ${t.moved.map(
              (i, k) =>
                html`<button
                  class="thing on-plate"
                  data-act="back"
                  data-arg="${i}"
                  aria-label="${tr`${label(t.thing)} ${k + 1}: take it back`}"
                >
                  ${picture(t.thing)}<span class="count-tag">${t.have + k + 1}</span>
                </button>`
            )}
          </div>
          <p class="plate-count" aria-live="polite">${t.have + t.moved.length}</p>
          <button class="bell-btn" data-act="done" aria-label="${tr`Ring the bell: the plate is ready`}">
            ${tr`🔔 Ready`}
          </button>
        </div>
      </div>
    </div>`;
  },
  act: {
    give(t, st, arg) {
      const i = Number(arg);
      if (t.moved.includes(i) || i >= t.pile) return;
      t.moved.push(i);
      st.sayNow = String(t.have + t.moved.length);
      return 'step';
    },
    back(t, st, arg) {
      t.moved = t.moved.filter(i => i !== Number(arg));
      st.sayNow = String(t.have + t.moved.length);
      return 'step';
    },
    done(t, st) {
      if (t.moved.length === t.add) {
        t.served = true;
        return 'right';
      }
      st.wrongId = 'plate';
      st.wrongSay = tr`That is ${t.have + t.moved.length}. Teddy wants ${t.n}.`;
      return 'wrong';
    }
  },
  drop(t, st, drag, drop) {
    return drop === 'plate' ? this.act.give(t, st, drag) : undefined;
  },
  // Time for Teddy to use every thing before the next round starts.
  linger: t => Math.min(3600, 300 * t.n),
  praise: t =>
    tr`${
      t.sum
        ? tr`${t.have} plus ${t.add} makes ${t.n}`
        : Array.from({ length: t.add }, (_, i) => t.have + i + 1).join(', ')
    }. Yes! ${plural(t.n, t.thing)}. ${useOf(t.thing)[1]}`
};

// Teddy using what the child counted out. Every thing gets its own turn (--k staggers them).
function servedView(t) {
  const [kind] = useOf(t.thing);
  const things = Array.from({ length: t.n }, (_, k) => k);
  // Eating: a paw goes to the mouth again and again. Otherwise both paws reach out to the things.
  const bear = raw(
    stage({
      arms:
        kind === 'eat'
          ? arm('l') + arm('r', 152, { hold: t.thing, motion: 'rub', size: 30 })
          : arm('l', -36) + arm('r', -36),
      box: '-10 -14 160 214'
    })
  );
  return html`<div class="count served">
    <div class="count-ask"><div class="teddy-wrap actor-wrap">${bear}</div></div>
    <div class="count-use use-${kind}" style="--n:${t.n}" role="img" aria-label="${useOf(t.thing)[1]}">
      ${kind === 'cook'
        ? html`<span class="use-row"
              >${things.map(
                k => html`<span class="use-thing" style="--k:${k}">${picture(t.thing)}</span>`
              )}</span
            >
            <span class="use-bowl"
              >${picture('bowl')}<span class="use-made">${picture('pancake')}</span></span
            >`
        : things.map(k => html`<span class="use-thing" style="--k:${k}">${picture(t.thing)}</span>`)}
    </div>
    <p class="plate-count">${t.n}</p>
  </div>`;
}
