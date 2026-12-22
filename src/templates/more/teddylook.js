// Where will Teddy look? (feelings & friends: what others know and think). Teddy put his toy in a box
// and went out to play. While he is out, the child moves the toy to another place (tap the toy, then a
// place, or drag it). Teddy comes back: where will he look first? The child puts Teddy's thought bubble
// on a place, then Teddy goes and looks where HE thinks the toy is. If he did not see the move, he
// looks in the old place, and the child shows him where it is now. Sometimes Teddy watches through the
// window, and then he knows. Thought bubbles as a picture of what someone thinks helped autistic
// children pass false-belief tasks (Wellman et al., 2002); teaching that seeing leads to knowing comes
// first (Hadwin et al., 1996). Ages 3–5 use two places, 5–8 three; at 8–12 the toy moves twice, and
// Teddy watches only the first move. Ages 8–12 play it in a club room instead of a playroom: a friend
// (the one whose course it is, or Leo) leaves their headphones, water bottle or sketchbook in a crate.
import { term } from '../../data/terms.js';
import { tr, localize } from '../../core/i18n.js';
import { html, raw } from '../../core/html.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';
import { bandStep } from '../../core/age.js';
import { tile } from '../../art/tokens.js';
import { KIDS, kidSvg, kidHead } from '../../art/children.js';

const O = '#2e3a3f';
export const PLACES = [
  { id: 'red', name: 'red box', fill: '#e2675b', mark: 'circle' },
  { id: 'blue', name: 'blue box', fill: '#5b8fd9', mark: 'triangle' },
  { id: 'basket', name: 'basket', fill: '#c98d4a', mark: 'weave' }
];
localize(PLACES, '*');
const TOYS = [
  ['ball', 'ball'],
  ['toy-car', 'car'],
  ['cookie', 'cookie']
];
// Ages 8–12 play in a club room: a friend leaves something of theirs in a crate and goes to lunch.
const CLUB = {
  places: { red: 'red crate', blue: 'blue crate' },
  things: [
    ['headphones', 'headphones'],
    ['water-bottle', 'water bottle'],
    ['sketchbook', 'sketchbook']
  ]
};
localize(CLUB, '*');
const MARK = {
  circle: '<circle cx="40" cy="58" r="7" fill="#fff" opacity=".9"/>',
  triangle: '<path d="M40 50L48 64H32Z" fill="#fff" opacity=".9"/>',
  weave: '<path d="M16 52H64M16 62H64M28 44V72M40 44V72M52 44V72" stroke="#8a5d3b" stroke-width="2.5"/>'
};
/** Where Teddy thinks the toy is: where it was the last time he saw it. */
export const belief = moves => {
  if (!moves.length) return null;
  const seen = moves.filter(m => m.seen);
  return seen.length ? seen[seen.length - 1].to : moves[0].from;
};

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="8" y="36" width="22" height="20" fill="#e2675b" stroke="${O}" stroke-width="3"/><rect x="36" y="36" width="22" height="20" fill="#5b8fd9" stroke="${O}" stroke-width="3"/><ellipse cx="40" cy="16" rx="18" ry="11" fill="#fff" stroke="${O}" stroke-width="3"/><circle cx="24" cy="31" r="3" fill="#fff" stroke="${O}" stroke-width="2"/><rect x="33" y="11" width="12" height="9" fill="#e2675b" stroke="${O}" stroke-width="2"/></svg>`;

function boxSvg(p, toy, open) {
  // The toy sits inside the box: the front of the box covers the bottom half of the toy.
  return `<svg viewBox="0 0 80 84" aria-hidden="true" class="tl-box-svg"><path d="M12 36H68V78H12Z" fill="${shade(p.fill)}" stroke="${O}" stroke-width="3"/>${
    toy ? `<image class="tl-in" href="${toy}" x="18" y="4" width="44" height="44"/>` : ''
  }<path d="M10 40H70V80H10Z" fill="${p.fill}" stroke="${O}" stroke-width="3"/>${MARK[p.mark]}${
    open ? '' : `<path d="M8 30H72V40H8Z" fill="${shade(p.fill)}" stroke="${O}" stroke-width="3"/>`
  }</svg>`;
}
const shade = c => (c === '#e2675b' ? '#b94d43' : c === '#5b8fd9' ? '#3f6fb6' : '#a2703a');

export default {
  id: 'teddylook',
  icon,
  make({ goal, state, entry, round, seed, activity, friend }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 31);
    const step = bandStep(state.child);
    const n = step === 0 || state.child.calm ? 2 : 3;
    const places = PLACES.slice(0, n).map(p => p.id);
    const start = r.pick(places);
    const club = step === 2;
    const toy = (club ? CLUB.things : TOYS)[(round + seed) % TOYS.length];
    const kid = KIDS.find(k => k.name === friend) || KIDS.find(k => k.id === 'leo');
    // away: Teddy sees nothing; peek: Teddy watches through the window; twice: he sees the first move only.
    const kind = ['away', 'peek', 'twice'].includes(target) ? target : 'away';
    return {
      target,
      step,
      room: club ? 'club' : 'playroom',
      kid: club ? kid.id : '',
      kind: kind === 'twice' && n < 3 ? 'away' : kind,
      places,
      toy,
      at: start,
      moves: [],
      teddy: kind === 'away' ? 'out' : 'window',
      phase: 'move',
      held: false,
      guess: null,
      looked: null
    };
  },
  say(t) {
    const toy = term(t.toy[1]);
    const where = name(t, t.at);
    const w = who(t);
    if (t.phase === 'move') {
      const watch = t.teddy === 'window';
      const first = !t.moves.length;
      if (t.held) return tr`Where will you put ${own(t)} ${toy}?`;
      const story = club(t)
        ? tr`${w} put the ${toy} in the ${where} and went to lunch. `
        : tr`Teddy put his ${toy} in the ${where} and went out to play. `;
      return tr`${first ? story : ''}${watch ? tr`${w} is watching through the window! ` : tr`${w} cannot see. `}Move the ${toy} to another place.`;
    }
    if (t.phase === 'think')
      return tr`${w} is back. Where will ${w} look for ${club(t) ? tr('the {toy}', { toy }) : tr('his {toy}', { toy })} first? Put the thought bubble on a place.`;
    if (t.phase === 'help')
      return tr`${w} cannot find ${club(t) ? tr('the {toy}', { toy }) : tr('his {toy}', { toy })}. Show ${w} where it is.`;
    return '';
  },
  model(t) {
    const b = belief(t.moves);
    const w = who(t);
    if (t.phase === 'move')
      return tr`Tap the ${name(t, t.at)} to pick up the ${term(t.toy[1])}, then tap another place.`;
    const saw = t.moves.some(m => m.seen);
    if (t.phase === 'think')
      return b === t.at
        ? tr`${w} saw you put it in the ${name(t, b)}. ${w} knows it is there.`
        : tr`${w} last saw the ${term(t.toy[1])} in the ${name(t, b)}${saw ? '' : tr`: ${w} did not see you move it`}. ${w} thinks it is still there.`;
    return tr`The ${term(t.toy[1])} is in the ${name(t, t.at)}.`;
  },
  cue(t) {
    if (t.phase === 'move') {
      if (!t.held) return `[data-act="spot"][data-arg="${t.at}"]`;
      const to = t.places.find(p => p !== t.at);
      return `[data-act="spot"][data-arg="${to}"]`;
    }
    if (t.phase === 'think') return `[data-act="spot"][data-arg="${belief(t.moves)}"]`;
    if (t.phase === 'help') return `[data-act="spot"][data-arg="${t.at}"]`;
    return '';
  },
  view(t, st) {
    const toyUrl = tile(t.toy[0]).match(/src="([^"]+)"/)?.[1] || '';
    const b = t.looked ? belief(t.moves) : null;
    const teddyAt =
      t.phase === 'think'
        ? 'room'
        : t.looked && t.phase !== 'found'
          ? 'at-' + t.looked
          : t.phase === 'found'
            ? 'at-' + t.at
            : t.teddy;
    const bubble = t.looked ? b : t.guess;
    const kid = club(t) && KIDS.find(k => k.id === t.kid);
    const figure = kid
      ? kidSvg(kid, 'happy', '', '8-12').replace('class="kid-art', 'class="tl-kid kid-art')
      : tile('teddy-bear', 'tl-bear');
    const peek = kid ? kidHead(kid, '8-12', 'tl-peek-kid') : tile('teddy-bear', 'tl-peek');
    return html`<div class="tl ${kid ? 'tl-club' : ''}">
      <div class="tl-room" style="--n:${t.places.length}">
        <div class="tl-wall" aria-hidden="true">
          <span class="tl-window ${t.teddy === 'window' && t.phase === 'move' ? 'watching' : ''}">
            ${t.teddy === 'window' && t.phase === 'move' ? raw(peek) : ''}
          </span>
          <span class="tl-door ${t.teddy === 'out' && t.phase === 'move' ? 'shut' : ''}"></span>
        </div>
        <div class="tl-floor">
          ${t.places.map((id, i) => {
            const p = PLACES.find(x => x.id === id);
            const here = t.at === id;
            const open = t.looked === id || (t.phase === 'found' && here);
            const grab = here && t.phase === 'move';
            return html`<button
              class="tl-spot ${st.wrongId === id ? 'nope' : ''} ${t.held && !here ? 'ready' : ''} ${grab &&
              t.held
                ? 'lifted'
                : ''}"
              data-act="spot"
              data-arg="${id}"
              data-drop="p-${id}"
              ${grab ? raw('data-drag="toy"') : ''}
              style="--i:${i}"
              aria-label="${name(t, id)}${grab
                ? tr`: ${own(t)} ${term(t.toy[1])} is in it. Tap to pick it up.`
                : ''}"
            >
              ${raw(
                boxSvg(p, here && (open || t.phase === 'move') ? toyUrl : '', open || t.phase === 'move')
              )}
              <span>${name(t, id)}</span>
            </button>`;
          })}
        </div>
        <span class="tl-teddy ${teddyAt}" style="--n:${t.places.length}" aria-hidden="true">
          ${raw(figure)}
          ${bubble
            ? raw(
                `<span class="tl-bubble ${t.looked ? 'his' : ''}"><i></i>${boxSvg(
                  PLACES.find(x => x.id === bubble),
                  '',
                  false
                )}</span>`
              )
            : ''}
          ${t.phase === 'found'
            ? raw('<b class="tl-yay">😊</b>')
            : t.looked
              ? raw('<b class="tl-yay">😮</b>')
              : ''}
        </span>
      </div>
    </div>`;
  },
  act: {
    spot(t, st, id) {
      if (!t.places.includes(id)) return;
      if (t.phase === 'move') {
        // Tapping the place the toy is in picks it up (or puts it back down).
        if (id === t.at) {
          t.held = !t.held;
          return 'say';
        }
        if (!t.held) {
          st.sayNow = tr`First pick up the ${term(t.toy[1])}: tap the ${name(t, t.at)}.`;
          return 'step';
        }
        const seen = t.teddy === 'window';
        t.moves.push({ from: t.at, to: id, seen });
        t.at = id;
        t.held = false;
        if (t.kind === 'twice' && t.moves.length === 1) {
          t.teddy = 'out';
          st.sayNow = club(t)
            ? tr`${who(t)} saw that. Now ${who(t)} goes to the lunch hall and cannot see any more. Move the ${term(t.toy[1])} again.`
            : tr`Teddy saw that. Now Teddy goes to the swings: he cannot see any more. Move the ${term(t.toy[1])} again.`;
          return 'step';
        }
        t.phase = 'think';
        st.sayNow = club(t)
          ? seen
            ? tr`${who(t)} saw where you put it. Here comes ${who(t)}!`
            : tr`Shh! Here comes ${who(t)}.`
          : seen
            ? tr('Teddy saw where you put it. Here he comes!')
            : tr('Shh! Here comes Teddy.');
        return 'step';
      }
      if (t.phase === 'think') {
        const b = belief(t.moves);
        t.guess = id;
        t.looked = b;
        if (b === t.at) {
          // Teddy saw: he goes straight to the toy.
          if (id === b) {
            t.phase = 'found';
            st.sayNow = club(t)
              ? tr`Yes! ${who(t)} saw you move it, so ${who(t)} knows where it is.`
              : tr`Yes! Teddy saw you move it, so he knows where it is.`;
            return 'right';
          }
          t.guess = null;
          t.looked = null;
          st.wrongId = id;
          st.wrongSay = club(t)
            ? tr`${who(t)} was watching through the window and saw you put it in the ${name(t, b)}. Seeing means knowing.`
            : tr`Teddy was watching through the window: he saw you put it in the ${name(t, b)}. Seeing means knowing.`;
          return 'wrong';
        }
        t.phase = 'help';
        if (id === b) {
          st.sayNow = club(t)
            ? tr`Yes! ${who(t)} thinks it is still in the ${name(t, b)}: ${who(t)} did not see you move it. Now show ${who(t)} where it is.`
            : tr`Yes! Teddy thinks it is still in the ${name(t, b)}: he did not see you move it. Now show him where it is.`;
          return 'step';
        }
        st.wrongId = id;
        st.wrongSay = club(t)
          ? tr`${who(t)} looked in the ${name(t, b)}, the last place ${who(t)} saw it. ${who(t)} did not see you move it.`
          : tr`Teddy looked in the ${name(t, b)}, where he last saw it. He did not see you move it.`;
        return 'wrong';
      }
      if (t.phase === 'help') {
        if (id !== t.at) {
          st.wrongId = id;
          st.wrongSay = tr`Not there: you put it in the ${name(t, t.at)}.`;
          return 'wrong';
        }
        t.phase = 'found';
        st.sayNow = tr`There it is! Thank you for showing ${who(t)}.`;
        return 'right';
      }
    }
  },
  drop(t, st, drag, drop) {
    if (drag !== 'toy' || !/^p-/.test(drop) || t.phase !== 'move') return;
    t.held = true;
    return this.act.spot(t, st, drop.slice(2));
  },
  linger: () => 900,
  praise: t =>
    t.moves.some(m => !m.seen)
      ? tr`${who(t)} did not see it move, so ${who(t)} thought it was still in the old place. You worked out what ${who(t)} thought!`
      : tr`${who(t)} saw where it went, so ${who(t)} knew. Seeing means knowing!`
};

const club = t => t.room === 'club';
/** Who is looking: Teddy, or (ages 8–12) the friend in the club room. */
const who = t => (club(t) ? KIDS.find(k => k.id === t.kid)?.name || 'Leo' : tr('Teddy'));
const own = t => tr`${who(t)}’s`;
function name(t, id) {
  if (club(t) && id !== 'basket') return CLUB.places[id] || id;
  return PLACES.find(p => p.id === id)?.name || id;
}
