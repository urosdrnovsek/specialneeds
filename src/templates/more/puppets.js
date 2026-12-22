// Puppet show (talking & sentences): a picture shows what happened (the dog chases the cat). The child
// builds the sentence from word cards in coloured places: an orange oval for who does it, a green
// hexagon for the doing word, a blue oval for who it happens to. Then the puppets act out exactly the
// sentence that was built, so “the cat chases the dog” makes the cat run after the dog. Colour-and-
// shape coding of sentence parts has helped school-age children with language disorder understand and
// use sentence structures, including passives (Ebbels, 2007, 2014; Balthazar, Ebbels & Zwitserlood,
// 2020). Ages 3–5 build “who + doing”; 5–8 “who + doing + who”; 8–12 also build passives (“The cat is
// chased by the dog”), where the first word is not the one doing it. The words, their forms and their
// order in each language are in data/grammar.js (a word takes its form when it is put in its place).
import { tr } from '../../core/i18n.js';
import { frame, fixedWord, isFixed, puppetWord, quoted } from '../../data/grammar.js';
import { html, raw } from '../../core/html.js';
import { kept, keptTick } from '../../engine/keep.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';
import { bandStep } from '../../core/age.js';

export { frame };
const O = '#2e3a3f';
export const ANIMALS = {
  dog: '🐶',
  cat: '🐱',
  cow: '🐮',
  duck: '🦆',
  pig: '🐷',
  frog: '🐸',
  bear: '🐻',
  mouse: '🐭'
};
// Doing words: the picture, and whether the sentence has one animal (solo) or two.
export const VERBS = {
  sleeps: { pic: '😴', solo: true },
  jumps: { pic: '⤴️', solo: true },
  dances: { pic: '💃', solo: true },
  sings: { pic: '🎵', solo: true },
  chases: { pic: '🏃' },
  pushes: { pic: '👐' },
  tickles: { pic: '🪶' },
  hugs: { pic: '🤗' },
  splashes: { pic: '💦' },
  washes: { pic: '🧽' }
};
const KIND = { doer: 'animal', verb: 'verb', getter: 'animal' };
/** A sentence as words. */
export function sentence(s, passive) {
  const doer = puppetWord(s.doer, { place: 'doer', turned: passive }),
    verb = puppetWord(s.verb, { place: 'verb', turned: passive, getter: s.getter });
  if (!s.getter) return capital(tr`The ${doer} ${verb}.`);
  const getter = puppetWord(s.getter, { place: 'getter', turned: passive });
  return capital(
    passive ? tr`The ${getter} is ${verb} by the ${doer}.` : tr`The ${doer} ${verb} the ${getter}.`
  );
}
const capital = s => s[0].toUpperCase() + s.slice(1);
/** What a filled-in frame means: who does what to whom (or null if a card is in the wrong kind of place). */
export function meaning(slots, places) {
  const out = {};
  for (const [i, p] of places.entries()) {
    if (isFixed(p)) continue;
    const c = slots[i];
    if (!c) return null;
    const kind = ANIMALS[c] ? 'animal' : 'verb';
    if (kind !== KIND[p]) return { bad: i };
    out[p] = c;
  }
  return out;
}

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M6 10H58V18Q46 24 32 18Q18 24 6 18Z" fill="#c0392b" stroke="${O}" stroke-width="3"/><rect x="6" y="40" width="52" height="14" rx="3" fill="#8a5d3b" stroke="${O}" stroke-width="3"/><ellipse cx="22" cy="34" rx="9" ry="7" fill="#f4a259" stroke="${O}" stroke-width="2.5"/><path d="M36 28L46 28L50 34L46 40L36 40L32 34Z" fill="#6cbf6a" stroke="${O}" stroke-width="2.5"/></svg>`;

export default {
  id: 'puppets',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 43);
    const step = bandStep(state.child);
    const solo = step === 0;
    const verbs = Object.keys(VERBS).filter(v => !!VERBS[v].solo === solo);
    const verb = verbs.includes(target) ? target : r.pick(verbs);
    const [doer, getter, spare] = r.shuffle(Object.keys(ANIMALS));
    const passive = step === 2 && round % 2 === 0;
    const want = solo ? { doer, verb } : { doer, verb, getter };
    const otherVerb = r.pick(verbs.filter(v => v !== verb));
    const cards = solo
      ? [doer, getter, verb, otherVerb]
      : [doer, getter, verb, otherVerb, ...(step === 2 && !state.child.calm ? [spare] : [])];
    const places = frame(solo, passive);
    return {
      target,
      step,
      solo,
      passive,
      want,
      places,
      slots: places.map(() => null),
      cards: r.shuffle(cards),
      held: null,
      played: null
    };
  },
  say(t) {
    if (t.held) return tr`Where does “${word(t, t.held)}” go?`;
    if (t.passive)
      return tr`Make the sentence for the picture. It starts with the ${word(t, t.want.getter, 'getter')}, the one it happens to. Then press Show.`;
    return tr(
      'Put the word cards in the places to tell what is in the picture. Then press Show: the puppets do what your sentence says.'
    );
  },
  model(t) {
    return tr`The sentence is: “${sentence(t.want, t.passive)}”`;
  },
  cue(t) {
    const right = t.places.map(p => (isFixed(p) ? null : t.want[p]));
    const i = right.findIndex((c, j) => c && t.slots[j] !== c);
    if (i < 0) return '[data-act="show"]';
    if (t.slots[i] && !t.held) return `[data-act="place"][data-arg="${i}"]`;
    return t.held === right[i]
      ? `[data-act="place"][data-arg="${i}"]`
      : `[data-act="card"][data-arg="${right[i]}"]`;
  },
  view(t, st) {
    const p = t.played;
    const pup = (id, role) => {
      const doing = p && p.ok !== undefined ? p : null;
      const cls = doing
        ? doing.doer === id
          ? `doer act-${doing.verb}`
          : doing.getter === id
            ? `getter act-${doing.verb}`
            : ''
        : '';
      return raw(
        `<span class="puppet ${cls}" aria-hidden="true"><i>${ANIMALS[id]}</i>${doing && doing.doer === id ? `<b>${VERBS[doing.verb].pic}</b>` : ''}</span>`
      );
    };
    const onStage = p && p.ok !== undefined ? [p.doer, p.getter].filter(Boolean) : [];
    return html`<div class="pup">
      <div class="pup-top">
        <div class="pup-picture" role="img" aria-label="${tr`The picture: ${sentence(t.want, false)}`}">
          <small>${tr`Picture`}</small>
          <span class="pup-scene"
            ><i>${ANIMALS[t.want.doer]}</i><b>${VERBS[t.want.verb].pic}</b>${t.want.getter
              ? raw(`<span class="pup-arrow">→</span><i>${ANIMALS[t.want.getter]}</i>`)
              : ''}</span
          >
        </div>
        <div
          class="pup-theatre ${p?.ok ? 'bravo' : ''}"
          role="img"
          aria-label="${p ? tr('The puppets show: ') + p.text : tr('The puppet theatre')}"
        >
          <span class="pup-curtain" aria-hidden="true"></span>
          <span class="pup-floor"
            >${onStage.length
              ? onStage.map(id => pup(id))
              : html`<em>${tr`Build a sentence, then press Show`}</em>`}</span
          >
          ${p ? html`<span class="pup-says">${quoted(p.text)}</span>` : ''}
        </div>
      </div>
      <div class="pup-sentence" role="group" aria-label="${tr`The sentence`}">
        ${t.places.map((place, i) =>
          isFixed(place)
            ? html`<span class="pup-fixed">${fixedWord(place)}</span>`
            : html`<button
                class="pup-slot ${place} ${t.slots[i] ? 'has' : ''} ${st.wrongId === i ? 'nope' : ''} ${t.held
                  ? 'ready'
                  : ''}"
                data-act="place"
                data-arg="${i}"
                data-drop="w${i}"
                aria-label="${place === 'verb'
                  ? tr('Doing word')
                  : place === 'doer'
                    ? tr('Who does it')
                    : tr('Who it happens to')}${t.slots[i] ? ': ' + word(t, t.slots[i], place) : ''}"
              >
                ${t.slots[i]
                  ? cardFace(t, t.slots[i], place)
                  : html`<small
                      >${place === 'verb'
                        ? tr('doing')
                        : place === 'doer'
                          ? tr('who does it')
                          : tr('who gets it')}</small
                    >`}
              </button>`
        )}
      </div>
      <div class="pup-cards" role="group" aria-label="${tr`Word cards`}">
        ${t.cards.map(
          c =>
            html`<button
              ${kept(t.slots.includes(c), 'card')}
              class="pup-card ${ANIMALS[c] ? 'animal' : 'verb'} ${t.held === c ? 'held' : ''}"
              data-act="card"
              data-arg="${c}"
              data-drag="${c}"
              aria-pressed="${t.held === c ? 'true' : 'false'}"
            >
              ${cardFace(t, c)} ${keptTick(t.slots.includes(c))}
            </button>`
        )}
        <button class="big-btn go pup-show" data-act="show">${tr`▶ Show`}</button>
      </div>
    </div>`;
  },
  // Toolbar: Change my answer puts a held card back, or takes the last word card off the sentence.
  undo(t) {
    if (t.held) return ['card', t.held];
    const i = (t.moves || []).filter(x => t.slots[x]).at(-1);
    return i === undefined ? null : ['place', i];
  },
  act: {
    card(t, st, c) {
      if (!t.cards.includes(c) || t.slots.includes(c)) return;
      t.held = t.held === c ? null : c;
      return 'say';
    },
    place(t, st, i) {
      i = +i;
      if (!t.places[i] || isFixed(t.places[i])) return;
      t.played = null;
      if (!t.held) {
        if (!t.slots[i]) {
          st.sayNow = tr('First pick a word card.');
          return 'step';
        }
        t.slots[i] = null;
        t.moves = (t.moves || []).filter(x => x !== i);
        return 'step';
      }
      t.slots[i] = t.held;
      t.moves = [...(t.moves || []).filter(x => x !== i), i];
      t.held = null;
      return 'step';
    },
    show(t, st) {
      const m = meaning(t.slots, t.places);
      if (!m) {
        st.sayNow = tr('Fill every place first.');
        return 'step';
      }
      if (m.bad !== undefined) {
        st.wrongId = m.bad;
        st.wrongSay = ANIMALS[t.slots[m.bad]]
          ? tr`“${word(t, t.slots[m.bad])}” is a who card. The green place needs a doing word.`
          : tr`“${word(t, t.slots[m.bad])}” is a doing word: it goes in the green place.`;
        return 'wrong';
      }
      const text = sentence(m, t.passive);
      const ok = m.doer === t.want.doer && m.verb === t.want.verb && (t.solo || m.getter === t.want.getter);
      t.played = { ...m, ok, text };
      if (ok) {
        st.sayNow = quoted(text);
        return 'right';
      }
      st.wrongId = 'show';
      st.wrongSay =
        m.verb !== t.want.verb
          ? tr`The puppets did it: ${text} In the picture the ${puppetWord(t.want.doer)} ${puppetWord(t.want.verb)}.`
          : tr`The puppets did it: ${text} In the picture the ${puppetWord(t.want.doer)} is the one who ${puppetWord(t.want.verb)}.`;
      return 'wrong';
    }
  },
  drop(t, st, drag, drop) {
    if (!/^w\d$/.test(drop) || !t.cards.includes(drag)) return;
    t.slots = t.slots.map(c => (c === drag ? null : c));
    t.held = drag;
    return this.act.place(t, st, drop.slice(1));
  },
  linger: () => 1200,
  praise: t => tr`The puppets did just what your sentence said: ${sentence(t.want, t.passive)}`
};

/** A card's word: as on the card, or in the form for its place in the sentence. */
function word(t, c, place) {
  const getter = place ? t.slots[t.places.indexOf('getter')] : '';
  return puppetWord(c, { place, turned: t.passive, getter });
}
function cardFace(t, c, place) {
  return raw(
    `<span class="tok" aria-hidden="true"><span class="tok-emoji">${ANIMALS[c] || VERBS[c].pic}</span></span><span>${word(t, c, place)}</span>`
  );
}
