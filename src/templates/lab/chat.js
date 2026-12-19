// Group chat (ages 8–12): a class group chat on a phone. A friend posts; the child picks a reply (tap
// it to put it in the message box, or drag it into the chat) and sends it. A kind reply on the topic
// is sent and friends react. A mean or off-topic reply is held back by a “think first” check that
// shows how the friend might feel, and the child picks again. The second turn always asks the child to
// include or help someone. Kind, on-topic replies and including others online: social communication.
import { tr, localize } from '../../core/i18n.js';
import { html, raw } from '../../core/html.js';
import { tile, picOf } from '../../art/tokens.js';
import { KIDS, kidSvg } from '../../art/children.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';

export const THREADS = {
  match: {
    one: { from: 'ava', text: 'We lost the match 3–0 😞' },
    replies1: [
      ['Unlucky! You all played really hard. Next time!'],
      ['LOL you were so bad', 'hurt'],
      ['Anyone seen the new film?', 'off']
    ],
    react: { from: 'ava', text: 'Thanks, that helps 🙂' },
    two: { from: 'zara', text: 'Can I come to practice too? I’ve never played.' },
    replies2: [
      ['Yes! Come on Tuesday, we’ll show you how.'],
      ['No, it’s only for us.', 'left'],
      ['Whatever.', 'hurt']
    ],
    end: { from: 'zara', text: 'Yay, see you Tuesday! ⚽' }
  },
  project: {
    one: { from: 'mia', text: 'Ideas for our volcano project?' },
    replies1: [
      ['We could make it erupt with vinegar and baking soda!'],
      ['Projects are boring.', 'hurt'],
      ['Who wants to play games tonight?', 'off']
    ],
    react: { from: 'mia', text: 'Great idea! 🌋' },
    two: { from: 'ben', text: 'Can I do the poster? I like drawing.' },
    replies2: [
      ['Sure, you’re great at drawing!'],
      ['No, I’m doing everything myself.', 'left'],
      ['lol no', 'hurt']
    ],
    end: { from: 'ben', text: 'Thanks! I’ll start tonight 🎨' }
  },
  film: {
    one: { from: 'noah', text: 'Cinema on Saturday? 🎬' },
    replies1: [['Yes! What time?'], ['Films are for babies.', 'hurt'], ['My cat sneezed today.', 'off']],
    react: { from: 'noah', text: '3 o’clock, at the cinema in town.' },
    two: { from: 'lily', text: 'I’ve never been to the cinema. Is it scary?' },
    replies2: [
      ['It’s fun! You can sit next to me.'],
      ['Haha, scaredy-cat!', 'hurt'],
      ['Don’t come then.', 'left']
    ],
    end: { from: 'lily', text: 'OK, I’ll come! 🍿' }
  },
  newkid: {
    one: { from: 'sam', text: 'Hi everyone, I’m new in class 5B 👋' },
    replies1: [
      ['Welcome, Sam! Want to sit with us at lunch?'],
      ['Who added you?', 'hurt'],
      ['🍕🍕🍕🍕🍕🍕', 'off']
    ],
    react: { from: 'sam', text: 'Yes please! Thanks 😊' },
    two: { from: 'sam', text: 'I don’t know where the lunch hall is…' },
    replies2: [
      ['I’ll meet you at the classroom door and show you.'],
      ['Everyone knows that.', 'hurt'],
      ['Good luck lol', 'left']
    ],
    end: { from: 'sam', text: 'That’s so kind, thank you!' }
  }
};
localize(THREADS, '*');
/** A friend's face for the chat (their drawing, cropped to the head). */
const face = id => {
  const k = KIDS.find(x => x.id === id);
  return k ? kidSvg(k).replace('viewBox="0 0 140 200"', 'viewBox="32 18 76 76"') : '';
};
const NAMES = {
  ava: 'Ava',
  zara: 'Zara',
  mia: 'Mia',
  ben: 'Ben',
  noah: 'Noah',
  lily: 'Lily',
  sam: 'Sam',
  leo: 'Leo'
};
localize(NAMES, '*');
const COLOURS = {
  ava: '#ffc77a',
  zara: '#ff9cc4',
  mia: '#a8d8ff',
  ben: '#9ef0c0',
  noah: '#dcc4ff',
  lily: '#ffe08a',
  sam: '#9ae8f4'
};

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="16" y="4" width="32" height="56" rx="6" fill="#0f2238" stroke="#2ec4b6" stroke-width="3"/><rect x="20" y="14" width="18" height="8" rx="3" fill="#4a6b8a"/><rect x="26" y="26" width="18" height="8" rx="3" fill="#2ec4b6"/><rect x="20" y="38" width="16" height="8" rx="3" fill="#4a6b8a"/></svg>`;

// Emoji stay on the screen but are not read aloud.
const plain = s =>
  s
    .replace(/[\p{Extended_Pictographic}\u{FE0F}]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();

function check(kind, who) {
  const n = NAMES[who];
  if (kind === 'hurt') return tr`Think first: ${n} might feel hurt by that. 😟`;
  if (kind === 'left') return tr`Think first: ${n} would feel left out. 😔`;
  return tr`Think first: that’s not about what ${n} said. They might feel ignored. 😕`;
}

export default {
  id: 'chat',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const th = THREADS[target] || THREADS.match;
    const r = rng(seed + round * 79);
    const opts = list => r.shuffle(list.map(([text, kind], i) => ({ text, kind: kind || 'ok', i })));
    return {
      target,
      ...th,
      replies1: opts(th.replies1),
      replies2: opts(th.replies2),
      log: [th.one],
      beat: 0,
      draft: null,
      held: null
    };
  },
  say(t) {
    const last = t.beat ? t.two : t.one;
    if (t.draft !== null) return tr('Check your message, then send it.');
    return tr`${NAMES[last.from]}: “${plain(last.text)}” Choose a reply.`;
  },
  model(t) {
    const ok = (t.beat ? t.replies2 : t.replies1).find(x => x.kind === 'ok');
    return tr`A kind reply on the topic: “${ok.text}”`;
  },
  cue(t) {
    const ok = (t.beat ? t.replies2 : t.replies1).find(x => x.kind === 'ok');
    return t.draft === ok.i ? '[data-act="send"]' : `[data-act="draft"][data-arg="${ok.i}"]`;
  },
  view(t, st) {
    const opts = t.beat ? t.replies2 : t.replies1;
    const draft = opts.find(x => x.i === t.draft);
    return html`<div class="chat">
      <div class="phone">
        <div class="phone-top"><b>${tr`Class 5B`}</b><span>${tr`8 members`}</span></div>
        <div class="phone-thread" data-drop="thread" role="log" aria-label="${tr`Messages`}">
          ${t.log.map(m =>
            m.from === 'me'
              ? html`<p class="msg me"><span>${m.text}</span></p>`
              : html`<p class="msg">
                  <span class="msg-face" aria-hidden="true">${raw(face(m.from))}</span>
                  <b style="color:${COLOURS[m.from]}">${NAMES[m.from]}</b><span>${m.text}</span>
                </p>`
          )}
          ${t.held ? html`<p class="msg-check" role="status">${t.held}</p>` : ''}
        </div>
        <div class="phone-compose" data-drop="compose">
          <span class="phone-draft ${draft ? '' : 'empty'}"
            >${draft ? raw(tile(picOf(draft.text), 'sm')) : ''}${draft ? draft.text : tr('Message…')}</span
          >
          <button
            class="phone-send ${st.wrongId === 'send' ? 'nope' : ''}"
            data-act="send"
            aria-label="${tr`Send`}"
            ${draft && !st.done ? '' : 'disabled'}
          >
            ➤
          </button>
        </div>
      </div>
      <div class="chat-replies" role="group" aria-label="${tr`Replies`}">
        ${st.done
          ? ''
          : opts.map(
              x =>
                html`<button
                  class="chat-reply ${t.draft === x.i ? 'sel' : ''}"
                  data-act="draft"
                  data-arg="${x.i}"
                  data-drag="r${x.i}"
                  aria-pressed="${t.draft === x.i ? 'true' : 'false'}"
                >
                  ${raw(tile(picOf(x.text)))}<span>${x.text}</span>
                </button>`
            )}
      </div>
    </div>`;
  },
  act: {
    draft(t, st, i) {
      if (st.done) return;
      t.draft = +i;
      t.held = null;
      return 'step';
    },
    send(t, st) {
      if (st.done || t.draft === null) return;
      const opts = t.beat ? t.replies2 : t.replies1;
      const x = opts.find(o => o.i === t.draft);
      const who = (t.beat ? t.two : t.one).from;
      if (x.kind !== 'ok') {
        t.held = check(x.kind, who);
        t.draft = null;
        st.wrongId = 'send';
        st.wrongSay = plain(t.held) + tr(' Choose another reply.');
        return 'wrong';
      }
      t.held = null;
      t.draft = null;
      t.log.push({ from: 'me', text: x.text });
      if (t.beat === 0) {
        t.log.push(t.react, t.two);
        t.beat = 1;
        st.sayNow = `${NAMES[t.react.from]}: ${plain(t.react.text)}`;
        return 'step';
      }
      t.log.push(t.end);
      st.sayNow = `${NAMES[t.end.from]}: ${plain(t.end.text)}`;
      return 'right';
    }
  },
  drop(t, st, drag, drop) {
    if (drag[0] !== 'r') return;
    this.act.draft(t, st, drag.slice(1));
    return drop === 'thread' ? this.act.send(t, st) : 'step';
  },
  praise: () => tr('Kind and on topic. Everyone in the chat felt included.')
};
