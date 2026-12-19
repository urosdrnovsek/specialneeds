// Body clues (calm & body): something happens to Sam (lost a race, a loud fire alarm, a test). Big
// feelings show up in the body first, so the child puts each body clue where it is felt: a hot face
// on the face, tight fists on the hands, a fast heartbeat on the chest (tap the clue, then the place,
// or drag it). Then the child helps Sam cool down: each calming idea goes to its clue (slow breaths
// for the fast heart, stretching the fingers for tight fists), the clue changes to its calm version
// and Sam's body turns from hot red to cool blue. Older children get more clues and less plain stories.
// It is pretend: the game never measures how calm a child is.
import { term } from '../../data/terms.js';
import { tr, localize } from '../../core/i18n.js';
import { html, raw } from '../../core/html.js';
import { kept, keptTick } from '../../engine/keep.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';
import { bandStep } from '../../core/age.js';
import { tile } from '../../art/tokens.js';

const O = '#2e3a3f';
export const CLUES = {
  face: { place: 'face', name: 'hot face', pic: '🥵', calm: '😌', tool: 'water', toolName: 'cool water' },
  fists: {
    place: 'hands',
    name: 'tight fists',
    pic: '✊',
    calm: '🖐️',
    tool: 'stretch',
    toolName: 'stretch fingers'
  },
  heart: {
    place: 'chest',
    name: 'fast heartbeat',
    pic: '💓',
    calm: '💙',
    tool: 'breathe',
    toolName: 'slow breaths'
  },
  tummy: {
    place: 'tummy',
    name: 'butterflies in the tummy',
    pic: '🦋',
    calm: '🌸',
    tool: 'hug',
    toolName: 'hug a teddy'
  },
  legs: { place: 'legs', name: 'wobbly legs', pic: '〰️', calm: '🦶', tool: 'sit', toolName: 'sit down' }
};
localize(CLUES, '*');
const TOOLS = { water: '💧', stretch: '🖐️', breathe: '🌬️', hug: 'teddy-bear', sit: 'chair' };
const PLACES = {
  face: { name: 'face', x: 50, y: 18 },
  chest: { name: 'chest', x: 50, y: 41 },
  tummy: { name: 'tummy', x: 50, y: 57 },
  hands: { name: 'hands', x: 15, y: 60 },
  legs: { name: 'legs', x: 50, y: 84 }
};
localize(PLACES, '*');
// What happened, at three ages (plain → hinted), and the clues in the order they are used.
export const EVENTS = {
  race: {
    pic: '🏃',
    tell: [
      'Sam lost the race. Sam feels angry.',
      'Sam lost the race and feels angry. Where does Sam feel it?',
      'Sam lost the race by one step. What is Sam’s body telling Sam?'
    ],
    clues: ['fists', 'face', 'heart', 'legs']
  },
  alarm: {
    pic: '🚨',
    tell: [
      'The fire alarm is loud. Sam feels scared.',
      'The fire alarm rings very loudly. Sam feels scared. Where does Sam feel it?',
      'The fire alarm starts ringing in the middle of a lesson. What is Sam’s body telling Sam?'
    ],
    clues: ['heart', 'legs', 'tummy', 'face']
  },
  test: {
    pic: '📝',
    tell: [
      'There is a test today. Sam feels worried.',
      'There is a spelling test today. Sam feels worried. Where does Sam feel it?',
      'The teacher hands out the spelling test. What is Sam’s body telling Sam?'
    ],
    clues: ['tummy', 'heart', 'legs', 'fists']
  },
  line: {
    pic: '🧍',
    tell: [
      'Someone pushed in the line. Sam feels cross.',
      'Someone pushed in front of Sam in the line. Sam feels cross. Where does Sam feel it?',
      'Someone pushed in front of Sam in the lunch line. What is Sam’s body telling Sam?'
    ],
    clues: ['face', 'fists', 'heart', 'tummy']
  },
  party: {
    pic: '🎉',
    tell: [
      'The party is very noisy. Sam feels too much.',
      'The party is noisy and crowded. Sam feels it is all too much. Where does Sam feel it?',
      'Everyone at the party is shouting and the music is loud. What is Sam’s body telling Sam?'
    ],
    clues: ['heart', 'tummy', 'face', 'legs']
  }
};
localize(EVENTS, '*');

/** Sam, drawn simply so every body part is easy to point at; the colour shows how hot the body feels. */
function body(hot, calm) {
  const fill =
    hot > 0 ? ['#9fd3e8', '#f6c08f', '#f49a6e', '#ec7756', '#e2553f'][Math.min(4, hot)] : '#9fd3e8';
  const mouth = hot > 1 ? 'M86 74Q100 66 114 74' : hot > 0 ? 'M88 72H112' : 'M86 68Q100 80 114 68';
  return `<svg viewBox="0 0 200 300" aria-hidden="true" class="bc-svg${calm ? ' calm' : ''}"><path d="M8 296H192" stroke="${O}" stroke-width="3" stroke-linecap="round"/><path d="M84 196L80 292M116 196L120 292" stroke="${O}" stroke-width="16" stroke-linecap="round"/><path d="M84 196L80 292M116 196L120 292" stroke="${fill}" stroke-width="10" stroke-linecap="round"/><path d="M70 290H92M108 290H130" stroke="${O}" stroke-width="9" stroke-linecap="round"/><path d="M64 104L36 176M136 104L164 176" stroke="${O}" stroke-width="16" stroke-linecap="round"/><path d="M64 104L36 176M136 104L164 176" stroke="${fill}" stroke-width="10" stroke-linecap="round"/><circle cx="34" cy="180" r="11" fill="${fill}" stroke="${O}" stroke-width="3"/><circle cx="166" cy="180" r="11" fill="${fill}" stroke="${O}" stroke-width="3"/><rect x="62" y="94" width="76" height="110" rx="30" fill="${fill}" stroke="${O}" stroke-width="3"/><rect x="92" y="84" width="16" height="14" fill="${fill}" stroke="${O}" stroke-width="3"/><circle cx="100" cy="54" r="36" fill="${fill}" stroke="${O}" stroke-width="3"/><path d="M66 44Q70 14 100 16Q130 14 134 44Q118 30 100 32Q82 30 66 44Z" fill="#5a3b28" stroke="${O}" stroke-width="2"/><circle cx="87" cy="54" r="4.5" fill="${O}"/><circle cx="113" cy="54" r="4.5" fill="${O}"/><path d="${mouth}" fill="none" stroke="${O}" stroke-width="3" stroke-linecap="round"/></svg>`;
}

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><circle cx="32" cy="14" r="9" fill="#f49a6e" stroke="${O}" stroke-width="3"/><rect x="21" y="25" width="22" height="22" rx="8" fill="#9fd3e8" stroke="${O}" stroke-width="3"/><path d="M27 47L26 60M37 47L38 60" stroke="${O}" stroke-width="4" stroke-linecap="round"/><path d="M32 36C32 33 28 32 28 30C28 28 30 27 32 29C34 27 36 28 36 30C36 32 32 33 32 36Z" fill="#e2675b"/></svg>`;

export default {
  id: 'bodyclues',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 71);
    const step = bandStep(state.child);
    const ev = EVENTS[target] ? target : 'race';
    const clues = EVENTS[ev].clues.slice(0, state.child.calm ? 2 : 2 + step);
    const extraTool = r.pick(Object.keys(TOOLS).filter(k => !clues.some(c => CLUES[c].tool === k)));
    return {
      target,
      step,
      ev,
      clues,
      tray: r.shuffle([...clues]),
      placed: [], // clues on Sam's body
      calmed: [], // clues that have cooled down
      tools: r.shuffle([...clues.map(c => CLUES[c].tool), extraTool]),
      held: null // a clue or a tool, picked up and waiting to be placed
    };
  },
  say(t) {
    const tell = EVENTS[t.ev].tell[t.step] || EVENTS[t.ev].tell[0];
    if (t.placed.length < t.clues.length)
      return t.held
        ? tr`Where does Sam feel the ${CLUES[t.held].name}?`
        : tr`${tell} Put each body clue where Sam feels it.`;
    return t.held
      ? tr`Which clue does ${TOOLS_NAME(t.held)} help?`
      : tr('Now help Sam cool down. Give each clue something that calms it.');
  },
  model(t) {
    const c = t.clues.find(x => !t.placed.includes(x));
    if (c) return tr`The ${CLUES[c].name} goes on the ${PLACES[CLUES[c].place].name}.`;
    const h = t.clues.find(x => !t.calmed.includes(x));
    return h ? tr`${cap(CLUES[h].toolName)} helps the ${CLUES[h].name}.` : tr('Sam feels calm.');
  },
  cue(t) {
    const c = t.clues.find(x => !t.placed.includes(x));
    if (c)
      return t.held === c
        ? `[data-act="place"][data-arg="${CLUES[c].place}"]`
        : `[data-act="clue"][data-arg="${c}"]`;
    const h = t.clues.find(x => !t.calmed.includes(x));
    if (!h) return '';
    return t.held === CLUES[h].tool
      ? `[data-act="place"][data-arg="${CLUES[h].place}"]`
      : `[data-act="tool"][data-arg="${CLUES[h].tool}"]`;
  },
  view(t, st) {
    const ev = EVENTS[t.ev];
    const hot = t.placed.length - t.calmed.length;
    const mapping = t.placed.length < t.clues.length;
    const at = place => t.clues.find(c => CLUES[c].place === place && t.placed.includes(c));
    return html`<div class="bc">
      <p class="bc-story">${raw(tile(ev.pic, 'sm'))}<span>${ev.tell[t.step] || ev.tell[0]}</span></p>
      <div class="bc-main">
        <div class="bc-body ${t.calmed.length === t.clues.length ? 'all-calm' : ''}">
          ${raw(body(hot, t.calmed.length === t.clues.length))}
          ${Object.entries(PLACES).map(([id, p]) => {
            const c = at(id);
            const cool = c && t.calmed.includes(c);
            return html`<button
              class="bc-place ${c ? 'has' : ''} ${cool ? 'cool' : ''} ${st.wrongId === id
                ? 'nope'
                : ''} ${t.held ? 'ready' : ''}"
              style="left:${p.x}%;top:${p.y}%"
              data-act="place"
              data-arg="${id}"
              data-drop="p-${id}"
              aria-label="${tr`Sam’s ${term(p.name)}${c ? ': ' + CLUES[c].name + (cool ? tr(', calm now') : '') : ''}`}"
            >
              ${c ? raw(tile(cool ? CLUES[c].calm : CLUES[c].pic, 'sm')) : html`<span>${term(p.name)}</span>`}
            </button>`;
          })}
        </div>
        <div class="bc-tray" role="group" aria-label="${mapping ? tr('Body clues') : tr('Calming ideas')}">
          ${mapping
            ? t.tray.map(
                c =>
                  html`<button
                    ${kept(t.placed.includes(c), 'card')}
                    class="bc-chip ${t.held === c ? 'held' : ''}"
                    data-act="clue"
                    data-arg="${c}"
                    data-drag="${c}"
                    aria-pressed="${t.held === c ? 'true' : 'false'}"
                  >
                    ${raw(tile(CLUES[c].pic))}<span>${CLUES[c].name}</span> ${keptTick(t.placed.includes(c))}
                  </button>`
              )
            : t.tools.map(
                k =>
                  html`<button
                    class="bc-chip tool ${t.held === k ? 'held' : ''}"
                    data-act="tool"
                    data-arg="${k}"
                    data-drag="${k}"
                    aria-pressed="${t.held === k ? 'true' : 'false'}"
                  >
                    ${raw(tile(TOOLS[k]))}<span>${TOOLS_NAME(k)}</span>
                  </button>`
              )}
        </div>
      </div>
    </div>`;
  },
  act: {
    clue(t, st, c) {
      if (!t.clues.includes(c) || t.placed.includes(c)) return;
      t.held = t.held === c ? null : c;
      return 'say';
    },
    tool(t, st, k) {
      if (t.placed.length < t.clues.length || !TOOLS[k]) return;
      t.held = t.held === k ? null : k;
      return 'say';
    },
    place(t, st, id) {
      if (!t.held) {
        st.sayNow =
          t.placed.length < t.clues.length ? tr('First pick a body clue.') : tr('First pick a calming idea.');
        return 'step';
      }
      if (CLUES[t.held]) {
        const c = CLUES[t.held];
        if (c.place !== id) {
          st.wrongId = id;
          st.wrongSay = tr`The ${c.name} is not on the ${term(PLACES[id].name)}. Where would Sam feel it?`;
          t.held = null;
          return 'wrong';
        }
        t.placed.push(t.held);
        st.sayNow = tr`${cap(c.name)}: on the ${term(PLACES[id].name)}.`;
        t.held = null;
        return 'step';
      }
      // A calming idea on a clue.
      const c = t.clues.find(x => CLUES[x].place === id && t.placed.includes(x) && !t.calmed.includes(x));
      if (!c || CLUES[c].tool !== t.held) {
        st.wrongId = id;
        st.wrongSay = c
          ? tr`${cap(TOOLS_NAME(t.held))} is for another clue. What helps the ${CLUES[c].name}?`
          : tr`There is no clue on the ${PLACES[id].name} to calm.`;
        t.held = null;
        return 'wrong';
      }
      t.calmed.push(c);
      t.held = null;
      st.sayNow = tr`${cap(CLUES[c].toolName)}. The ${CLUES[c].name} calms down.`;
      return t.calmed.length === t.clues.length ? 'right' : 'step';
    }
  },
  drop(t, st, drag, drop) {
    if (!drop.startsWith('p-')) return;
    if (CLUES[drag] && t.placed.length < t.clues.length && !t.placed.includes(drag)) t.held = drag;
    else if (TOOLS[drag] && t.placed.length === t.clues.length) t.held = drag;
    else return;
    return this.act.place(t, st, drop.slice(2));
  },
  praise: () => tr('Sam’s body feels calm again. You found the clues and helped them cool down.')
};

function TOOLS_NAME(k) {
  return Object.values(CLUES).find(c => c.tool === k)?.toolName || k;
}
function cap(s) {
  return s[0].toUpperCase() + s.slice(1);
}
