// Ask Teddy: Teddy's toys are on a high shelf, out of reach. The child asks for one on a talking board,
// like an AAC device ("I want" + a thing, then Speak), and then really plays with it: the ball goes in
// the hoop, the car zooms down the ramp, the kite flies to the clouds. Any toy the child asks for is
// right, and each one stays in the playroom, so the room fills up. In one round Teddy gives the wrong
// toy, and the child fixes it: "No, I want …" (repairing a misunderstanding).
// "more" variant: Teddy stops after each piece and waits. Asking "more" adds the next one until the
// tower (or balloon bunch, or apple basket) is full, and then the child knocks it down or lets it go.
import { tr, localize } from '../core/i18n.js';
import { html, raw } from '../core/html.js';
import { picture, label } from '../data/vocab.js';
import { targetsFor } from '../data/goals.js';
import { rng } from '../core/util.js';
import { teddy, ICONS } from '../art/scenes.js';

const coreIcon = kind =>
  kind === 'more'
    ? `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 40Q10 24 24 24H40Q54 24 54 40" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round"/><path d="M22 34L32 44L42 34" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" transform="rotate(180 32 39)"/></svg>`
    : kind === 'no'
      ? `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="22" fill="none" stroke="#c4473b" stroke-width="5"/><path d="M17 47L47 17" stroke="#c4473b" stroke-width="5" stroke-linecap="round"/></svg>`
      : kind === 'yes'
        ? `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 34L27 46L50 20" fill="none" stroke="#2f8a5b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`
        : `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="20" cy="18" r="9" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><path d="M8 52Q8 32 20 32Q30 32 32 40L50 34" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 28L54 34L46 40" fill="none" stroke="#2e3a3f" stroke-width="4" stroke-linecap="round"/></svg>`;

// What each toy does once the child has it. `spot` is where it goes (a picture in the playroom, or
// Teddy); `taps` toys are played by tapping them.
export const PLAY = {
  ball: { spot: 'hoop', go: 'Throw the ball into the hoop!', done: 'In the hoop! What a shot!' },
  'toy-car': {
    spot: 'ramp',
    go: 'Put the car at the top of the ramp!',
    done: 'Wheee! The car zooms down the ramp.'
  },
  kite: {
    spot: 'cloud',
    go: 'Fly the kite up to the clouds!',
    done: 'Up, up, up! The kite flies in the sky.'
  },
  'teddy-bear': {
    spot: 'bed',
    go: 'Put the teddy bear in the bed.',
    done: 'Night night, teddy bear. Shh!'
  },
  apple: {
    spot: 'plate',
    go: 'Put the apple on Teddy’s plate.',
    done: 'The apple is on Teddy’s plate. Teddy says: “Thank you! Yum!”'
  },
  balloon: {
    spot: 'teddy',
    go: 'Give the balloon to Teddy.',
    done: 'Teddy holds the balloon. Teddy is so happy!'
  },
  puppet: { spot: 'teddy', go: 'Show the puppet to Teddy.', done: 'The puppet says hello. Teddy laughs!' },
  drum: { taps: 3, go: 'Play the drum: tap it 3 times!', done: 'Boom, boom, boom! Teddy dances.' }
};
localize(PLAY, '*');
const SPOT_NAME = { hoop: 'hoop', ramp: 'ramp', cloud: 'clouds', bed: 'bed', plate: 'plate', teddy: 'Teddy' };
localize(SPOT_NAME, Object.keys(SPOT_NAME));

// "More": what fills up, and how the round ends.
export const MORE = {
  'building-block': {
    kind: 'tower',
    start: 'Let’s build a tower as tall as Teddy! Ask for more blocks.',
    again: 'Teddy stopped. Ask for more blocks!',
    end: 'The tower is as tall as Teddy! Knock it down!',
    endTap: 'Knock the tower down',
    done: 'CRASH! The tower falls down.'
  },
  balloon: {
    kind: 'bunch',
    start: 'Teddy wants lots of balloons. Ask for more balloons!',
    again: 'Teddy stopped. Ask for more balloons!',
    end: 'Teddy has lots of balloons! Tap Teddy to float up.',
    endTap: 'Let Teddy float up',
    done: 'Whoosh! Teddy floats up with the balloons.'
  },
  apple: {
    kind: 'basket',
    start: 'Let’s fill Teddy’s basket with apples. Ask for more apples!',
    again: 'Teddy stopped. Ask for more apples!',
    end: 'The basket is full! Give the basket to Teddy.',
    endTap: 'Give the basket to Teddy',
    done: 'Teddy says: “Thank you! Apples for everyone!”'
  }
};
localize(MORE, '*');

export default {
  id: 'ask',
  icon: ICONS.ask,
  make({ goal, state, entry, round, seed, activity }) {
    const calm = state.child.calm,
      all = targetsFor(goal, entry, state.child),
      r = rng(seed + round * 41);
    if (goal.variant === 'more') {
      const pool = all.filter(id => MORE[id]);
      const list = pool.length ? pool : Object.keys(MORE);
      // A different thing each round: a tower, then balloons, then apples.
      const thing = list[(Math.floor(seed / 7) + round) % list.length];
      return { more: true, target: thing, phase: 'ask', count: 0, need: calm ? 3 : 5, strip: [] };
    }
    activity.played ||= [];
    const toys = all.filter(id => PLAY[id]);
    const fresh = toys.filter(id => !activity.played.includes(id));
    const n = calm ? Math.min(2, goal.choices) : goal.choices;
    const things = r.shuffle(fresh.length >= 2 ? fresh : toys).slice(0, n);
    return {
      more: false,
      target: null,
      things,
      strip: [],
      phase: 'ask',
      // One round each time: Teddy mishears and gives the wrong toy, and the child says "No, I want …".
      mixup: round === 1 && !calm && things.length > 1,
      room: [...activity.played],
      last: round >= (activity.trials || 3) - 1,
      beats: 0
    };
  },
  say(t) {
    if (t.more)
      return t.phase === 'end' ? MORE[t.target].end : t.count ? MORE[t.target].again : MORE[t.target].start;
    if (t.phase === 'check') return tr`Teddy gave you the ${label(t.given)}. Is that what you wanted?`;
    if (t.phase === 'play') return PLAY[t.target].go;
    return tr('Which toy do you want to play with? Ask Teddy with the board.');
  },
  model(t) {
    if (t.more) return t.phase === 'end' ? `${MORE[t.target].endTap}.` : tr('More. I want more.');
    if (t.phase === 'check') return tr`If you wanted the ${label(t.asked)}, tap “No”.`;
    if (t.phase === 'play')
      return PLAY[t.target].taps
        ? tr`Tap the ${label(t.target)}.`
        : tr`Move the ${label(t.target)} to the ${SPOT_NAME[PLAY[t.target].spot]}.`;
    return tr`I want … ${label(t.things[0])}.`;
  },
  cue(t) {
    if (t.more) return t.phase === 'end' ? '[data-act="finish"]' : '[data-act="core"]';
    if (t.phase === 'check') return '[data-act="no"]';
    if (t.phase === 'play')
      return PLAY[t.target].taps
        ? '[data-act="beat"]'
        : `[data-act="playAt"][data-arg="${PLAY[t.target].spot}"]`;
    if (!t.strip.some(x => x.core)) return '[data-act="core"]';
    if (!t.strip.some(x => !x.core)) return '[data-act="thing"]';
    return '[data-act="speak"]';
  },
  view(t, st) {
    return t.more ? moreView(t) : wantView(t, st);
  },
  // Toolbar: Change my answer empties the board; Something else brings other toys to choose from.
  undo: t => (t.phase === 'ask' && t.strip.length ? ['clear'] : null),
  other: t => (!t.more && t.phase === 'ask' ? ['askOther'] : null),
  act: {
    core(t, st) {
      if (t.phase !== 'ask') return;
      if (!t.strip.some(x => x.core)) t.strip.unshift({ core: true });
      return t.more ? this.speak(t, st) : 'step';
    },
    thing(t, st, id) {
      if (t.more || t.phase !== 'ask' || !t.things.includes(id)) return;
      // One thing per request: a new choice replaces the old one.
      t.strip = [...t.strip.filter(x => x.core), { id }];
      return 'step';
    },
    clear(t) {
      if (t.phase !== 'ask') return;
      t.strip = [];
      return 'step';
    },
    // The child wants something that is not on the board: Teddy brings other toys, in the same places.
    askOther(t, st) {
      if (t.more || t.phase !== 'ask') return;
      const all = Object.keys(PLAY),
        rest = all.filter(id => !t.things.includes(id)),
        start = (t.others = (t.others || 0) + 1) * t.things.length;
      t.things = t.things.map((_, i) => rest[(start + i) % rest.length]);
      t.strip = t.strip.filter(x => x.core);
      st.sayNow = tr('Something else? Teddy brings other toys.');
      return 'step';
    },
    speak(t, st) {
      if (t.phase !== 'ask') return;
      const hasCore = t.strip.some(x => x.core),
        thing = t.strip.find(x => !x.core)?.id;
      const words =
        hasCore && thing && !t.more
          ? tr`I want ${label(thing)}`
          : [hasCore ? (t.more ? tr('more') : tr('I want')) : '', thing ? label(thing) : '']
              .filter(Boolean)
              .join(' ');
      const said = words ? `${words[0].toUpperCase()}${words.slice(1)}.` : '';
      if (t.more) {
        if (!hasCore) return;
        t.count++;
        t.strip = [];
        if (t.count >= t.need) {
          t.phase = 'end';
          st.sayNow = `${said} ${MORE[t.target].end}`;
        } else st.sayNow = tr`${said} ${t.count}! Teddy stopped again.`;
        return 'step';
      }
      if (!(hasCore && thing)) {
        // Only half a sentence: say it, then show what is missing. Not a mistake.
        st.sayNow = hasCore ? tr`${said} … What do you want?` : tr`${said} … Say “I want” too.`;
        st.level = Math.max(st.level, 1);
        return 'step';
      }
      t.asked = thing;
      if (t.mixup) {
        t.given = t.things.find(id => id !== thing);
        t.phase = 'check';
        st.sayNow = tr`${said} Teddy gives you … the ${label(t.given)}?`;
        return 'step';
      }
      return give(t, st, thing, tr`${said} Here you are!`);
    },
    no(t, st) {
      if (t.phase !== 'check') return;
      t.repaired = true;
      return give(
        t,
        st,
        t.asked,
        tr`No, I want the ${label(t.asked)}. Oops! Sorry, here is the ${label(t.asked)}.`
      );
    },
    yes(t, st) {
      if (t.phase !== 'check') return;
      return give(t, st, t.given, tr`Yes, the ${label(t.given)} is fine too. Here you are!`);
    },
    pickToy(t, st) {
      if (t.phase !== 'play' || PLAY[t.target].taps) return;
      t.held = true;
      st.sayNow = tr`Now tap the ${SPOT_NAME[PLAY[t.target].spot]}.`;
      return 'step';
    },
    playAt(t, st, spot) {
      if (t.phase !== 'play') return;
      const want = PLAY[t.target].spot;
      if (!want) return;
      if (spot !== want) {
        st.sayNow = tr`The ${label(t.target)} goes to the ${SPOT_NAME[want]}.`;
        return 'miss';
      }
      t.phase = 'done';
      st.sayNow = PLAY[t.target].done;
      return 'right';
    },
    beat(t, st) {
      if (t.phase !== 'play' || !PLAY[t.target].taps) return;
      t.beats++;
      if (t.beats >= PLAY[t.target].taps) {
        t.phase = 'done';
        st.sayNow = PLAY[t.target].done;
        return 'right';
      }
      st.sayNow = tr('Boom!');
      return 'step';
    },
    finish(t, st) {
      if (!t.more || t.phase !== 'end') return;
      t.phase = 'done';
      st.sayNow = MORE[t.target].done;
      return 'right';
    }
  },
  drop(t, st, drag, drop) {
    if (drop === 'strip' && t.phase === 'ask')
      return drag === 'core' ? this.act.core(t, st) : this.act.thing(t, st, drag);
    if (drag === 'pile' && t.phase === 'end') return this.act.finish(t, st);
    if (t.phase === 'play' && drag === t.target && drop !== 'strip') return this.act.playAt(t, st, drop);
  },
  after(t, st, activity) {
    if (!t.more) activity.played.push(t.target);
    activity.bag.push(t.target);
  },
  praise(t) {
    if (t.more) return tr`You asked for more ${t.need} times. More, more, more!`;
    const asked = t.repaired
      ? tr`You told Teddy “No” and asked again. That fixed it!`
      : tr`You asked for the ${label(t.target)}, and you played with it.`;
    return t.last ? tr`${asked} Look at your playroom!` : asked;
  }
};

function give(t, st, id, words) {
  t.target = id;
  t.phase = 'play';
  st.sayNow = `${words} ${PLAY[id].go}`;
  return 'step';
}

// A spot in the playroom. Filled spots show the toys the child already played with.
function spot(t, id, toys) {
  const live = t.phase === 'play' && PLAY[t.target].spot === id;
  const inner = html`${id === 'teddy'
    ? html`<span class="teddy-wrap ${t.beats ? `dance d${t.beats % 2}` : ''}">${raw(teddy())}</span>`
    : picture(id)}${toys.map(
    x => html`<span class="room-toy ${x === t.target ? 'new' : ''} at-${id}">${picture(x)}</span>`
  )}`;
  return live
    ? html`<button
        class="room-spot spot-${id} target"
        data-act="playAt"
        data-arg="${id}"
        data-drop="${id}"
        aria-label="${SPOT_NAME[id]}"
      >
        ${inner}
      </button>`
    : html`<span class="room-spot spot-${id}" data-drop="${id}" aria-label="${SPOT_NAME[id]}"
        >${inner}</span
      >`;
}

function wantView(t, st) {
  const done = t.phase === 'done';
  const inRoom = [...t.room, ...(done ? [t.target] : [])];
  const spots = new Set(inRoom.map(id => PLAY[id].spot).filter(Boolean));
  if (t.phase === 'play' && PLAY[t.target].spot) spots.add(PLAY[t.target].spot);
  spots.delete('teddy');
  const drums = inRoom.filter(id => PLAY[id].taps);
  const shelf = t.things.filter(
    id => id !== (t.phase === 'check' ? t.given : t.phase === 'ask' ? null : t.target)
  );
  return html`<div class="ask want">
    <div class="ask-room" aria-label="${tr`Playroom`}">
      <div class="ask-shelf" role="img" aria-label="${tr`Teddy’s shelf: ${shelf.map(label).join(', ')}`}">
        ${shelf.map(id => html`<span class="shelf-toy">${picture(id)}</span>`)}
      </div>
      <div class="ask-floor">
        ${spot(
          t,
          'teddy',
          inRoom.filter(id => PLAY[id].spot === 'teddy')
        )}
        ${[...spots].map(s =>
          spot(
            t,
            s,
            inRoom.filter(id => PLAY[id].spot === s)
          )
        )}
        ${drums.length ? html`<span class="room-spot spot-drum">${picture('drum')}</span>` : ''}
      </div>
    </div>
    <div class="ask-board">${boardFor(t, st)}</div>
  </div>`;
}

function boardFor(t, st) {
  if (t.phase === 'check')
    return html`<div class="ask-given">
        <span class="given-toy" aria-label="${tr`Teddy gave you the ${label(t.given)}`}"
          >${picture(t.given)}</span
        >
        <p>
          ${tr`Teddy gave you the ${html`<b>${label(t.given)}</b>`}. You asked for the ${html`<b>${label(t.asked)}</b>`}.`}
        </p>
      </div>
      <div class="board two">
        <button class="aac core no" data-act="no">
          ${raw(coreIcon('no'))}<b>${tr`No, I want ${label(t.asked)}`}</b>
        </button>
        <button class="aac core yes" data-act="yes">
          ${raw(coreIcon('yes'))}<b>${tr`Yes, that is fine`}</b>
        </button>
      </div>`;
  if (t.phase === 'play' || t.phase === 'done') {
    const p = PLAY[t.target];
    return html`<div class="ask-hand" data-drop="hand">
      <p class="hand-label">${t.phase === 'done' ? p.done : p.go}</p>
      ${t.phase === 'done'
        ? ''
        : p.taps
          ? html`<button
                class="hand-toy drum ${t.beats ? `hit h${t.beats % 2}` : ''}"
                data-act="beat"
                aria-label="${tr`Tap the drum`}"
              >
                ${picture(t.target)}
              </button>
              <span class="beats" aria-label="${tr`${t.beats} of ${p.taps}`}">
                ${Array.from(
                  { length: p.taps },
                  (_, i) => html`<span class="${i < t.beats ? 'on' : ''}"></span>`
                )}
              </span>`
          : html`<button
              class="hand-toy ${t.held ? 'held' : ''}"
              data-act="pickToy"
              data-drag="${t.target}"
              aria-pressed="${t.held ? 'true' : 'false'}"
              aria-label="${tr`${label(t.target)}: pick it up, then tap the ${SPOT_NAME[p.spot]}`}"
            >
              ${picture(t.target)}
            </button>`}
    </div>`;
  }
  return html`${strip(t, tr('I want'))}
    <div class="board">
      <button class="aac core" data-act="core" data-drag="core">
        ${raw(coreIcon('want'))}<b>${tr`I want`}</b>
      </button>
      ${t.things.map(
        id =>
          html`<button class="aac" data-act="thing" data-arg="${id}" data-drag="${id}">
            ${picture(id)}<b>${label(id)}</b>
          </button>`
      )}
    </div>`;
}

function strip(t, core) {
  // Only the words are live: a screen reader hears "I want puppet", not the picture names or the buttons.
  return html`<div class="strip" role="group" data-drop="strip" aria-label="${tr`Your sentence`}">
    <span class="strip-words" aria-live="polite">
      ${t.strip.length
        ? t.strip.map(
            x =>
              html`<span class="strip-card ${x.core ? 'core' : ''}"
                ><span class="strip-pic" aria-hidden="true"
                  >${x.core ? raw(coreIcon(t.more ? 'more' : 'want')) : picture(x.id)}</span
                ><b>${x.core ? core : label(x.id)}</b>
              </span>`
          )
        : html`<span class="strip-empty">${tr`Tap the cards to make a sentence`}</span>`}
    </span>
    <button
      class="speak"
      data-act="speak"
      aria-label="${tr`Speak the sentence`}"
      ${t.strip.length ? '' : 'disabled'}
    >
      🔊
    </button>
    ${t.strip.length
      ? html`<button class="clear" data-act="clear" aria-label="${tr`Clear the sentence`}">✕</button>`
      : ''}
  </div>`;
}

// Drawn so the pieces touch: blocks sit on each other, balloon strings meet Teddy's paw, apples sit in
// the basket behind its front edge.
const BLOCK = ['#e2675b', '#4f9fd9', '#f2c53d', '#7cc4a4', '#b48ad6'];
const BALLOONS = [
  [80, 40],
  [48, 58],
  [112, 58],
  [64, 18],
  [98, 20],
  [30, 30],
  [130, 32]
];
const APPLES = [
  [34, 40],
  [56, 38],
  [78, 40],
  [45, 26],
  [67, 26],
  [56, 13]
];
function pileArt(t, kind) {
  if (kind === 'tower')
    return html`<span class="more-tower" style="--need:${t.need}"
      >${Array.from(
        { length: t.count },
        (_, i) => html`<span class="blk" style="--i:${i};--c:${BLOCK[i % BLOCK.length]}"></span>`
      )}</span
    >`;
  if (kind === 'bunch') {
    const b = BALLOONS.slice(0, t.count);
    return raw(
      `<svg class="more-bunch" viewBox="0 0 160 200" aria-hidden="true"><g>${b
        .map(
          ([x, y]) =>
            `<path d="M${x} ${y + 22}Q${(x + 40) / 2 + 6} ${(y + 200) / 2} 40 198" fill="none" stroke="#6a7780" stroke-width="1.6"/>`
        )
        .join('')}</g>${b
        .map(
          ([x, y], i) =>
            `<g class="bln" style="--i:${i}"><ellipse cx="${x}" cy="${y}" rx="16" ry="20" fill="${BLOCK[i % BLOCK.length]}" stroke="#2e3a3f" stroke-width="2"/><path d="M${x - 3} ${y + 20}L${x} ${y + 25}L${x + 3} ${y + 20}Z" fill="${BLOCK[i % BLOCK.length]}" stroke="#2e3a3f" stroke-width="1.5"/><ellipse cx="${x - 6}" cy="${y - 8}" rx="4" ry="6" fill="#fff" opacity=".5"/></g>`
        )
        .join('')}</svg>`
    );
  }
  const a = APPLES.slice(0, t.count);
  return raw(
    `<svg class="more-apples" viewBox="0 0 112 96" aria-hidden="true"><path d="M8 40Q56 30 104 40" fill="none" stroke="#9a6a3c" stroke-width="5"/>${a
      .map(
        ([x, y]) =>
          `<g><circle cx="${x}" cy="${y}" r="11" fill="#e2675b" stroke="#2e3a3f" stroke-width="2"/><path d="M${x} ${y - 11}L${x + 1} ${y - 16}" stroke="#2e3a3f" stroke-width="2"/><path d="M${x + 1} ${y - 15}Q${x + 7} ${y - 19} ${x + 9} ${y - 14}Q${x + 4} ${y - 12} ${x + 1} ${y - 15}Z" fill="#7cc4a4"/></g>`
      )
      .join(
        ''
      )}<path d="M6 46H106L96 90Q56 96 16 90Z" fill="#d9a066" stroke="#2e3a3f" stroke-width="2.5"/><path d="M12 60H100M14 74H98" stroke="#9a6a3c" stroke-width="2"/><path d="M30 48V90M56 48V93M82 48V90" stroke="#9a6a3c" stroke-width="2"/></svg>`
  );
}

function moreView(t) {
  const m = MORE[t.target];
  const end = t.phase === 'end',
    done = t.phase === 'done';
  const scene = html`<span class="more-teddy"
      ><span class="teddy-wrap">${raw(teddy())}</span>${m.kind === 'bunch' ? pileArt(t, 'bunch') : ''}</span
    >${m.kind === 'bunch' ? '' : pileArt(t, m.kind)}`;
  return html`<div class="ask more k-${m.kind} ${done ? 'gone' : ''}">
    <div class="more-scene">
      <span class="more-goal" aria-label="${tr`${t.count} of ${t.need}`}"
        ><b>${t.count}</b> ${tr`of ${t.need}`}</span
      >
      ${end
        ? html`<button class="more-play" data-act="finish" data-drag="pile" aria-label="${m.endTap}">
            ${scene}
          </button>`
        : html`<div class="more-play">${scene}</div>`}
    </div>
    <div class="ask-board">
      ${end || done
        ? html`<p class="hand-label">${done ? m.done : m.end}</p>`
        : html`${strip(t, 'more')}
            <div class="board">
              <button class="aac core" data-act="core" data-drag="core">
                ${raw(coreIcon('more'))}<b>${tr`more`}</b>
              </button>
            </div>`}
    </div>
  </div>`;
}
