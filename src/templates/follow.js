// Teddy says: listen to an instruction with one, two or three steps ("Put the ball in the box, then give
// the cup to Teddy") and do it with the real things, in order. Following spoken instructions is a
// classroom working-memory task; doing the actions helps children remember them. The words are only
// shown as a help (with pictures), and "Say again" always repeats them. Pick a thing up by tapping it
// (then tap where it goes) or drag it there.
import { term } from '../data/terms.js';
import { tr, localize } from '../core/i18n.js';
import { html, raw } from '../core/html.js';
import { picture, label } from '../data/vocab.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { teddy, basketArt, boxArt, ICONS } from '../art/scenes.js';
import { bandStep } from '../core/age.js';

const THINGS = ['ball', 'cup', 'book', 'apple', 'sock', 'banana', 'hat', 'spoon', 'toy-car', 'duck'];
const PLACES = {
  box: { words: 'in the box', verb: 'Put' },
  basket: { words: 'in the basket', verb: 'Put' },
  teddy: { words: 'to Teddy', verb: 'Give' }
};
localize(PLACES, '*');
const stepWords = s => tr`${PLACES[s.place].verb} the ${label(s.thing)} ${PLACES[s.place].words}`;

// “Put the apple in the box, then give the hat to Teddy”: one sentence, so later steps start small.
const chain = parts => parts.map((p, i) => (i ? p.charAt(0).toLowerCase() + p.slice(1) : p)).join(', then ');

export default {
  id: 'follow',
  icon: ICONS.follow,
  make({ goal, state, entry, round, seed }) {
    const target = pickTarget(state, entry, goal, round, seed);
    const r = rng(seed + round * 47);
    // Older children remember one or two more steps.
    const n = Math.max(1, Math.min(3, Number(target) || 2)) + bandStep(state.child);
    const things = r.shuffle(THINGS).slice(0, n + (state.child.calm ? 1 : 2));
    const steps = things.slice(0, n).map(thing => ({ thing, place: r.pick(Object.keys(PLACES)) }));
    // Two steps in a row never go to the same place, so each step is its own thing to remember.
    for (let i = 1; i < steps.length; i++)
      if (steps[i].place === steps[i - 1].place)
        steps[i].place = r.pick(Object.keys(PLACES).filter(p => p !== steps[i - 1].place));
    return {
      target: String(n),
      steps,
      mat: r.shuffle(things),
      done: 0,
      held: null,
      at: { box: [], basket: [], teddy: [] }
    };
  },
  say: t =>
    t.done
      ? tr`Teddy said: ${chain(t.steps.map(stepWords))}. What’s next?`
      : tr`Listen. Teddy says: ${chain(t.steps.map(stepWords))}.`,
  model: t => {
    const s = t.steps[t.done];
    return s ? tr`${stepWords(s)}. Like this.` : '';
  },
  cue(t) {
    const s = t.steps[t.done];
    if (!s) return null;
    return t.held === s.thing
      ? `[data-act="place"][data-arg="${s.place}"]`
      : `[data-act="thing"][data-arg="${s.thing}"]`;
  },
  view(t, st) {
    const inside = list => list.map(id => html`<span class="in-it">${picture(id)}</span>`);
    return html`<div class="follow">
      <div class="follow-says">
        <span class="follow-bubble" aria-hidden="true">💬</span>
        ${st.level >= 1
          ? html`<ol class="follow-steps">
              ${t.steps.map(
                (s, i) =>
                  html`<li class="${i < t.done ? 'did' : i === t.done ? 'now' : ''}">
                    ${picture(s.thing)}<span>${stepWords(s)}</span>
                  </li>`
              )}
            </ol>`
          : html`<b>${tr`Teddy says… do it in order.`}</b>`}
      </div>
      <div class="follow-places">
        ${Object.entries(PLACES).map(
          ([p, info]) =>
            html`<button
              class="follow-place place-${p} ${st.wrongId === p ? 'nope' : ''} ${t.held ? 'ready' : ''}"
              data-act="place"
              data-arg="${p}"
              data-drop="${p}"
              aria-label="${p === 'teddy' ? tr('Teddy') : tr('the {place}', { place: term(p) })}${t.at[p]
                .length
                ? tr(', has {things}', { things: t.at[p].map(label).join(' ' + tr('and') + ' ') })
                : ''}"
            >
              ${p === 'teddy'
                ? html`<span class="follow-teddy"
                    >${raw(teddy())}<span class="teddy-holds">${inside(t.at.teddy)}</span></span
                  >`
                : html`<span class="follow-cont"
                    ><span class="cont-items">${inside(t.at[p])}</span>${raw(
                      p === 'box' ? boxArt('#7cc4a4') : basketArt
                    )}</span
                  >`}
              <b>${p === 'teddy' ? tr('Teddy') : term(p)}</b>
            </button>`
        )}
      </div>
      <div class="follow-mat" role="group" aria-label="${tr`Things on the mat`}">
        ${t.mat
          .filter(id => !Object.values(t.at).flat().includes(id))
          .map(
            id =>
              html`<button
                class="thing follow-thing ${t.held === id ? 'held' : ''} ${st.wrongId === id ? 'nope' : ''}"
                data-act="thing"
                data-arg="${id}"
                data-drag="${id}"
                aria-pressed="${String(t.held === id)}"
                aria-label="${label(id)}"
              >
                ${picture(id)}
              </button>`
          )}
      </div>
    </div>`;
  },
  act: {
    thing(t, st, id) {
      t.held = t.held === id ? null : id;
      t.said = t.held ? label(id) : null;
      return 'step';
    },
    place(t, st, p) {
      const s = t.steps[t.done];
      if (!t.held) {
        st.sayNow = tr('First pick up a thing.');
        return 'step';
      }
      if (!s) return;
      if (t.held !== s.thing || p !== s.place) {
        st.wrongId = t.held !== s.thing ? t.held : p;
        const later = t.steps.findIndex(x => x.thing === t.held);
        st.wrongSay =
          later > t.done
            ? tr`Nearly! The ${label(t.held)} comes later.`
            : later === t.done
              ? tr`The ${label(t.held)} goes somewhere else.`
              : tr('Listen again.');
        t.held = null;
        return 'wrong';
      }
      t.at[p].push(t.held);
      t.held = null;
      t.said = `${PLACES[p].words}.`;
      t.done++;
      return t.done === t.steps.length ? 'right' : 'step';
    }
  },
  drop(t, st, drag, drop) {
    if (!PLACES[drop]) return;
    t.held = drag;
    return this.act.place(t, st, drop);
  },
  stepSay: t => t.said,
  praise: t => tr`You did it all, in order: ${chain(t.steps.map(stepWords))}.`
};
