// Thought detective (ages 8–12): a case file gives a situation and a hot thought (“Maya doesn’t like
// me any more”). The child sorts the clues: does each one support the thought, or not? (Pick a clue,
// tap a column for the clue on the desk, or drag the clue there.) Then they choose a balanced thought that fits all the clues. The meter
// shows how strong the hot thought feels, and it drops as the evidence comes in. Checking the evidence
// for a thought is a core skill in CBT for children's anxiety, adapted for autistic children.
import { tr, localize } from '../../core/i18n.js';
import { html, raw } from '../../core/html.js';
import { tile, picOf } from '../../art/tokens.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';

export const CASES = {
  wave: {
    what: 'Your friend Maya walked past you and didn’t wave back.',
    hot: 'Maya doesn’t like me any more.',
    yes: ['She didn’t wave this morning.'],
    no: [
      'She was carrying a huge pile of books.',
      'She sat with me at lunch yesterday.',
      'She wasn’t wearing her glasses.'
    ],
    calm: 'Maya might not have seen me. I can say hi at break.',
    hotter: ['Nobody will ever like me.', 'Everyone in the world loves me, always.']
  },
  quiz: {
    what: 'You got 6 out of 10 in a maths quiz.',
    hot: 'I’m useless at maths.',
    yes: ['I got 4 questions wrong.'],
    no: [
      'I got 6 questions right.',
      'Last week I got 5, so I’m improving.',
      'The quiz had new work we only started yesterday.'
    ],
    calm: 'I got more right than wrong, and I’m improving. I’ll practise the new work.',
    hotter: ['I’ll never get anything right.', 'I’m the best at maths in the whole world.']
  },
  team: {
    what: 'You were picked last for a team in PE.',
    hot: 'Nobody wants me on their team.',
    yes: ['I was picked last today.'],
    no: [
      'Sam asked me to play at break yesterday.',
      'The captains picked their best friends first.',
      'Last week I was picked second.'
    ],
    calm: 'Today I was picked last, but lots of people do play with me.',
    hotter: ['I’m never playing anything again.', 'Everyone always fights to have me first.']
  },
  reply: {
    what: 'Your friend hasn’t answered your message for two hours.',
    hot: 'He’s ignoring me because he’s angry with me.',
    yes: ['He hasn’t replied for two hours.'],
    no: [
      'He said he has swimming tonight.',
      'We had a fun day today, with no argument.',
      'His phone often runs out of battery.'
    ],
    calm: 'He’s probably busy at swimming. I can wait, or ask him tomorrow.',
    hotter: ['He hates me and so does everyone.', 'He must be writing me a very long message.']
  },
  frown: {
    what: 'Your teacher frowned while reading your work.',
    hot: 'My work is terrible and I’m in trouble.',
    yes: ['Mr Lee frowned at my page.'],
    no: [
      'He frowns when he concentrates.',
      'He wrote “Good effort” on my last piece.',
      'He didn’t say anything was wrong.'
    ],
    calm: 'He might just be concentrating. I can ask him if I want to know.',
    hotter: ['I’m going to fail school.', 'My work is perfect and can’t be improved.']
  }
};
localize(CASES, '*');

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="10" width="40" height="48" rx="4" fill="#0f2238" stroke="#2ec4b6" stroke-width="3"/><path d="M14 22H38M14 30H38M14 38H30" stroke="#4a6b8a" stroke-width="3"/><circle cx="42" cy="38" r="12" fill="none" stroke="#ffb347" stroke-width="4"/><path d="M50 46L60 56" stroke="#ffb347" stroke-width="5" stroke-linecap="round"/></svg>`;

export default {
  id: 'detective',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const c = CASES[target] || CASES.wave;
    const r = rng(seed + round * 73);
    const clues = r
      .shuffle([...c.yes.map(text => ({ text, side: 'yes' })), ...c.no.map(text => ({ text, side: 'no' }))])
      .map((x, i) => ({ ...x, i }));
    const thoughts = r
      .shuffle([{ text: c.calm, ok: true }, ...c.hotter.map(text => ({ text }))])
      .map((x, i) => ({ ...x, i }));
    return { target, what: c.what, hot: c.hot, clues, thoughts, sorted: {}, chosen: null };
  },
  say(t) {
    const left = t.clues.filter(x => !t.sorted[x.i]).length;
    if (!left) return tr('All clues sorted. Choose a balanced thought that fits all the clues.');
    return left === t.clues.length
      ? tr`Case: ${t.what} Hot thought: “${t.hot}” Does the clue support it? Put it in a column.`
      : tr('Next clue: does it support the hot thought?');
  },
  model(t) {
    const c = t.clues.find(x => !t.sorted[x.i]);
    if (!c) return tr`This one fits all the clues: “${t.thoughts.find(x => x.ok).text}”`;
    return c.side === 'yes'
      ? tr`“${c.text}” This clue supports the thought.`
      : tr`“${c.text}” This clue does not support the thought.`;
  },
  cue(t) {
    const c = t.clues.find(x => !t.sorted[x.i]);
    if (!c) return `[data-act="think"][data-arg="${t.thoughts.find(x => x.ok).i}"]`;
    return `[data-act="side"][data-arg="${c.side}"]`;
  },
  view(t, st) {
    const sortedNo = t.clues.filter(x => t.sorted[x.i] === 'no').length;
    const allSorted = t.clues.every(x => t.sorted[x.i]);
    const strength = Math.max(20, 95 - sortedNo * 18 - (st.done ? 25 : 0));
    // Each column is a drop place; its heading is the button for the tap path.
    const col = side =>
      html`<div class="case-col ${side} ${st.wrongId === side ? 'nope' : ''}" data-drop="${side}">
        <button class="case-col-btn" data-act="side" data-arg="${side}" ${allSorted ? 'disabled' : ''}>
          ${raw(tile(side === 'yes' ? '👍' : '👎'))}${side === 'yes'
            ? tr('Supports the thought')
            : tr('Doesn’t support it')}
        </button>
        ${t.clues
          .filter(x => t.sorted[x.i] === side)
          .map(x => html`<span class="case-clue placed">${raw(tile(picOf(x.text), 'sm'))}${x.text}</span>`)}
      </div>`;
    return html`<div class="detective ${allSorted ? 'sorted' : ''}">
      <div class="case-file">
        <p class="case-what">
          <span class="lab-chip">${tr`Case`}</span> ${raw(tile(picOf(t.what)))}${t.what}
        </p>
        <p class="case-hot">${tr`${raw(tile(picOf(t.hot)))}Hot thought:`} <b>“${t.hot}”</b></p>
        <div
          class="case-meter"
          role="img"
          aria-label="${tr`How strong the hot thought feels: ${strength} percent`}"
        >
          <span style="width:${strength}%"></span><i>${strength}%</i>
        </div>
      </div>
      ${allSorted
        ? html`<div class="case-thoughts" role="group" aria-label="${tr`Balanced thoughts`}">
            <b>${tr`Which thought fits all the clues?`}</b>
            ${t.thoughts.map(
              x =>
                html`<button
                  class="case-thought ${st.wrongId === 'th' + x.i ? 'nope' : ''} ${t.chosen === x.i
                    ? 'chosen'
                    : ''}"
                  data-act="think"
                  data-arg="${x.i}"
                  ${st.done ? 'disabled' : ''}
                >
                  ${raw(tile(picOf(x.text)))}${x.text}
                </button>`
            )}
          </div>`
        : html`<div
            class="case-clues"
            role="group"
            aria-label="${tr`Clue ${t.clues.filter(x => t.sorted[x.i]).length + 1} of ${t.clues.length}`}"
          >
            <span class="case-count"
              >${tr`Clue ${t.clues.filter(x => t.sorted[x.i]).length + 1} of ${t.clues.length}`}</span
            >
            ${t.clues
              .filter(x => !t.sorted[x.i])
              .slice(0, 1)
              .map(
                x =>
                  html`<span class="case-clue now" data-drag="c${x.i}"
                    >${raw(tile(picOf(x.text), 'lg'))}${x.text}</span
                  >`
              )}
          </div>`}
      <div class="case-cols">${col('yes')}${col('no')}</div>
    </div>`;
  },
  act: {
    side(t, st, side, activity, goal, i) {
      if (st.done) return;
      // One clue at a time: the clue on the desk (or the one dragged).
      const c = t.clues.find(x => (i === undefined ? !t.sorted[x.i] : x.i === i));
      if (!c || t.sorted[c.i]) return;
      if (c.side !== side) {
        st.wrongId = side;
        st.wrongSay =
          c.side === 'yes'
            ? tr('Look again: this clue is the reason for the thought, so it supports it.')
            : tr('Look again: does this clue really prove the thought? It gives another explanation.');
        return 'wrong';
      }
      t.sorted[c.i] = side;
      return 'step';
    },
    think(t, st, i) {
      if (st.done || !t.clues.every(x => t.sorted[x.i])) return;
      const x = t.thoughts[+i];
      if (!x.ok) {
        st.wrongId = 'th' + x.i;
        st.wrongSay = tr('That thought ignores some of the clues. Which one fits all of them?');
        return 'wrong';
      }
      t.chosen = x.i;
      st.sayNow = tr('Case closed. The hot thought has cooled down.');
      return 'right';
    }
  },
  drop(t, st, drag, drop, activity, goal) {
    if (drag[0] === 'c' && (drop === 'yes' || drop === 'no'))
      return this.act.side(t, st, drop, activity, goal, +drag.slice(1));
  },
  praise: () => tr('You checked the evidence and found a fairer thought.')
};
