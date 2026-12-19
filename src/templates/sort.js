// Tidy up: one thing at a time goes into the right home (food in the basket, toys in the toy box…).
import { tr, localize } from '../core/i18n.js';
import { html } from '../core/html.js';
import { picture, label } from '../data/vocab.js';
import { targetsFor } from '../data/goals.js';
import { rng } from '../core/util.js';
import { ICONS } from '../art/scenes.js';

// How each group is said in a sentence (“the soap goes with the bath things”).
const SAID = {
  food: 'food',
  toys: 'toys',
  clothes: 'clothes',
  bathroom: 'bath things',
  kitchen: 'kitchen things'
};
localize(SAID, Object.keys(SAID));
const said = (goal, gid) => SAID[gid] || goal?.groups[gid]?.name.toLowerCase() || 'others';

export default {
  id: 'sort',
  icon: ICONS.sort,
  make({ goal, state, entry, round, seed, activity }) {
    const pairs = targetsFor(goal, entry, state.child);
    activity.pair ||= pairs[Math.floor(seed / 101) % pairs.length] || 'food|toys';
    const [a, b] = activity.pair.split('|');
    const r = rng(seed + round * 17),
      home = round % 2 ? b : a,
      used = activity.bins ? Object.values(activity.bins).flat() : [];
    const item = r.pick(goal.groups[home].members.filter(m => !used.includes(m)));
    activity.bins ||= { [a]: [], [b]: [] };
    return {
      groups: [a, b],
      item,
      answer: home,
      answerName: said(goal, home),
      target: activity.pair
    };
  },
  say: t => tr`Where does the ${label(t.item)} go?`,
  model: t => tr`The ${label(t.item)} goes with the ${t.answerName}.`,
  cue: t => `[data-act="bin"][data-arg="${t.answer}"]`,
  view(t, st, activity, goal) {
    return html`<div class="sort">
      <div class="sort-item">
        <button
          class="thing big ${st.wrongId ? 'nope' : ''} ${st.done ? 'bought' : ''}"
          ${st.done ? 'disabled' : ''}
          data-drag="item"
          data-act="hear"
          aria-label="${tr`${label(t.item)}: tap a home for it`}"
        >
          ${picture(t.item)}
        </button>
        <span class="thing-name">${label(t.item)}</span>
      </div>
      <div class="sort-homes">
        ${t.groups.map(gid => {
          const g = goal.groups[gid];
          return html`<button
            class="home"
            data-act="bin"
            data-arg="${gid}"
            data-drop="${gid}"
            aria-label="${tr`Put it with ${g.name}`}"
          >
            <span class="home-pic">${picture(g.home)}</span><b>${g.name}</b>
            <span class="home-items"
              >${(activity.bins[gid] || []).map(
                (id, k, all) =>
                  // The thing just put away is shown large, as it was a moment ago at the top.
                  html`<span
                    class="in-home ${st.done && gid === t.answer && k === all.length - 1 ? 'new' : ''}"
                    >${picture(id)}</span
                  >`
              )}</span
            >
          </button>`;
        })}
      </div>
    </div>`;
  },
  act: {
    bin(t, st, gid, activity, goal) {
      if (gid !== t.answer) {
        st.wrongId = gid;
        st.wrongSay = tr`The ${label(t.item)} does not go with the ${said(goal, gid)}. Where does it go?`;
        return 'wrong';
      }
      activity.bins[gid].push(t.item);
      return 'right';
    },
    hear: () => 'say'
  },
  drop(t, st, drag, drop, activity, goal) {
    return this.act.bin(t, st, drop, activity, goal);
  },
  praise: t => tr`Yes! The ${label(t.item)} goes with the ${t.answerName}.`
};
