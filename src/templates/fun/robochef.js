// Robo-Chef (asking & talking): a friend at the counter shows their order as pictures. The child tells
// Robo-Chef what to make by building a message from word cards (tap a card, or drag it to the message
// strip; tap a card in the strip to take it out), then presses Robo-Chef's talk button. Robo-Chef does
// exactly what the message says, nothing more: without “I want” it waits, with the wrong food or number
// it cooks that, and the friend says what they really wanted. Ages 3–5 use “I want” + a food;
// 5–8 add how many; 8–12 order two things joined with “and”. Built on core-word requesting as in
// aided language (AAC) practice.
import { tr, trn, localize } from '../../core/i18n.js';
import { html, raw } from '../../core/html.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';
import { bandStep } from '../../core/age.js';
import { tile, countTile } from '../../art/tokens.js';
import { KIDS, kidSvg } from '../../art/children.js';

const O = '#2e3a3f';
export const FOODS = {
  apple: { pic: 'apple', one: 'apple', many: 'apples' },
  banana: { pic: 'banana', one: 'banana', many: 'bananas' },
  pizza: { pic: '🍕', one: 'pizza', many: 'pizzas' },
  cookie: { pic: 'cookie', one: 'cookie', many: 'cookies' },
  egg: { pic: 'egg', one: 'egg', many: 'eggs' },
  toast: { pic: 'toast', one: 'toast', many: 'toasts' },
  carrot: { pic: 'carrot', one: 'carrot', many: 'carrots' },
  juice: { pic: 'juice', one: 'juice', many: 'juices' },
  strawberry: { pic: 'strawberry', one: 'strawberry', many: 'strawberries' },
  cheese: { pic: 'cheese', one: 'cheese', many: 'cheeses' }
};
localize(FOODS, ['one', 'many']);
// How many of each, as something asked for or made (“3 apples”): each language has its own forms.
const COUNTED = {
  apple: n => trn(n, '{n} apple', '{n} apples'),
  banana: n => trn(n, '{n} banana', '{n} bananas'),
  pizza: n => trn(n, '{n} pizza', '{n} pizzas'),
  egg: n => trn(n, '{n} egg', '{n} eggs'),
  toast: n => trn(n, '{n} toast', '{n} toasts'),
  carrot: n => trn(n, '{n} carrot', '{n} carrots'),
  juice: n => trn(n, '{n} juice', '{n} juices'),
  cheese: n => trn(n, '{n} cheese', '{n} cheeses'),
  cookie: n => trn(n, '{n} cookie', '{n} cookies'),
  strawberry: n => trn(n, '{n} strawberry', '{n} strawberries')
};
const WORDS = {
  want: { text: 'I want', pic: '🙋' },
  and: { text: 'and', pic: '➕' }
};
localize(WORDS, '*');
const andWord = () => ' ' + tr('and') + ' ';
const kid = id => KIDS.find(k => k.id === id);
const face = (id, mood) => kidSvg(kid(id), mood).replace('viewBox="0 0 140 200"', 'viewBox="32 18 76 76"');
const cardText = c => WORDS[c]?.text || (/^\d$/.test(c) ? c : FOODS[c]?.one || c);
const cardPic = (c, cls) => (/^\d$/.test(c) ? countTile(+c, cls) : tile(WORDS[c]?.pic || FOODS[c]?.pic, cls));
/** The message read aloud, in proper words: “I want 3 apples”. */
const spoken = msg => {
  const out = [];
  for (let i = 0; i < msg.length; i++) {
    const c = msg[i],
      next = FOODS[msg[i + 1]];
    if (/^\d$/.test(c) && next) out.push(named({ food: msg[++i], n: +c }));
    else if (c === 'want' && next) out.push(tr`I want ${FOODS[msg[++i]].one}`);
    else if (c === 'and' && next) out.push(tr`and ${FOODS[msg[++i]].one}`);
    else out.push(cardText(c));
  }
  return out.join(' ');
};
const named = ({ food, n }) => COUNTED[food](n);

/** What Robo-Chef understands from the message: a list of {food, n}, or null without “I want”. */
export function hear(msg) {
  if (msg[0] !== 'want') return null;
  const out = [];
  let n = null;
  for (const c of msg.slice(1)) {
    if (/^\d$/.test(c)) n = +c;
    else if (FOODS[c]) {
      out.push({ food: c, n: n || 1 });
      n = null;
    }
  }
  return out;
}
/** The message that asks for this order exactly. */
const ideal = (order, step) => [
  'want',
  ...order.flatMap((o, i) => [...(i ? ['and'] : []), ...(step ? [String(o.n)] : []), o.food])
];
const same = (a, b) => a.length === b.length && a.every(x => b.some(y => y.food === x.food && y.n === x.n));

const ROBOT = `<svg viewBox="0 0 120 130" aria-hidden="true" class="chef-robot"><rect x="57" y="2" width="6" height="14" fill="${O}"/><circle cx="60" cy="4" r="5" fill="#e2675b" stroke="${O}" stroke-width="2"/><rect x="24" y="16" width="72" height="50" rx="14" fill="#cfe3ef" stroke="${O}" stroke-width="3"/><circle cx="46" cy="40" r="8" fill="#fff" stroke="${O}" stroke-width="2.5"/><circle cx="74" cy="40" r="8" fill="#fff" stroke="${O}" stroke-width="2.5"/><circle cx="46" cy="41" r="3.5" fill="${O}"/><circle cx="74" cy="41" r="3.5" fill="${O}"/><rect x="46" y="54" width="28" height="5" rx="2.5" fill="${O}"/><path d="M30 18Q34 0 60 4Q86 0 90 18Z" fill="#fff" stroke="${O}" stroke-width="3"/><rect x="30" y="68" width="60" height="56" rx="10" fill="#9cc3dc" stroke="${O}" stroke-width="3"/><circle cx="60" cy="92" r="9" fill="#ffd76a" stroke="${O}" stroke-width="2.5"/></svg>`;
export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M16 22Q18 8 32 10Q46 8 48 22Z" fill="#fff" stroke="${O}" stroke-width="3"/><rect x="16" y="22" width="32" height="24" rx="8" fill="#cfe3ef" stroke="${O}" stroke-width="3"/><circle cx="26" cy="33" r="3.5" fill="${O}"/><circle cx="38" cy="33" r="3.5" fill="${O}"/><rect x="26" y="39" width="12" height="3" rx="1.5" fill="${O}"/><rect x="10" y="50" width="44" height="8" rx="4" fill="#ffd76a" stroke="${O}" stroke-width="2.5"/></svg>`;

export default {
  id: 'robochef',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 61);
    const step = bandStep(state.child);
    const first = FOODS[target] ? target : 'apple';
    const foods = [first, ...r.shuffle(Object.keys(FOODS).filter(f => f !== first))];
    const count = step === 2 && !state.child.calm ? 2 : 1;
    const order = foods.slice(0, count).map(food => ({ food, n: step ? 1 + r.int(3) : 1 }));
    // The cards: “I want”, the foods (the order's and others), numbers for older children, “and”.
    const foodCards = r.shuffle(foods.slice(0, count + (state.child.calm ? 1 : 2)));
    return {
      target,
      step,
      guest: r.pick(KIDS.map(k => k.id)),
      order,
      cards: ['want', ...(step ? ['1', '2', '3'] : []), ...(count > 1 ? ['and'] : []), ...foodCards],
      msg: [],
      made: null, // what Robo-Chef cooked last (shown on the plate)
      served: false
    };
  },
  say(t) {
    if (!t.msg.length)
      return tr`${kid(t.guest).name} is hungry. Look at the order. Tell Robo-Chef: make the message, then press Talk.`;
    return tr`Your message: “${spoken(t.msg)}”. Press Talk when it says the order.`;
  },
  model(t) {
    if (same(hear(t.msg) || [], t.order)) return tr('The message says the order. Press Talk.');
    const want = ideal(t.order, t.step);
    const bad = t.msg.findIndex((c, i) => c !== want[i]);
    if (bad >= 0) return tr`Take out “${cardText(t.msg[bad])}”. Tap it in the message.`;
    if (t.msg.length < want.length) return tr`Add “${cardText(want[t.msg.length])}”.`;
    return tr('The message says the order. Press Talk.');
  },
  cue(t) {
    if (t.served) return '';
    if (same(hear(t.msg) || [], t.order)) return '[data-act="talk"]';
    const want = ideal(t.order, t.step);
    const bad = t.msg.findIndex((c, i) => c !== want[i]);
    if (bad >= 0) return `[data-act="unsay"][data-arg="${bad}"]`;
    if (t.msg.length < want.length) return `[data-act="card"][data-arg="${want[t.msg.length]}"]`;
    return '[data-act="talk"]';
  },
  view(t, st) {
    const k = kid(t.guest);
    return html`<div class="chef">
      <div class="chef-counter">
        <div
          class="chef-guest ${t.served ? 'served' : ''}"
          role="img"
          aria-label="${tr`${k.name}’s order: ${t.order.map(named).join(andWord())}`}"
        >
          <span class="chef-face" aria-hidden="true"
            >${raw(face(t.guest, t.served ? 'happy' : st.wrongId === 'talk' ? 'surprised' : 'happy'))}</span
          >
          <span class="chef-order" aria-hidden="true">
            ${t.order.map(
              o =>
                html`<span class="chef-want"
                  >${Array.from({ length: o.n }, () => raw(tile(FOODS[o.food].pic, 'sm')))}</span
                >`
            )}
            ${t.served ? html`<span class="chef-tick">✓</span>` : ''}
          </span>
          <b>${k.name}</b>
        </div>
        <div
          class="chef-plate ${t.served ? 'served' : ''} ${(t.made || []).reduce((n, o) => n + o.n, 0) <= 2
            ? 'few'
            : ''}"
          role="img"
          aria-label="${t.made
            ? tr('Robo-Chef made ') + (t.made.length ? t.made.map(named).join(andWord()) : tr('nothing'))
            : tr('An empty plate')}"
        >
          ${t.made?.map(o => Array.from({ length: o.n }, () => raw(tile(FOODS[o.food].pic))))}
        </div>
        <button
          class="chef-talk ${st.wrongId === 'talk' ? 'nope' : ''}"
          data-act="talk"
          data-drop="robot"
          aria-label="${tr`Robo-Chef. Talk: say the message`}"
          ${t.served ? 'disabled' : ''}
        >
          ${raw(ROBOT)}<span class="chef-talk-btn">${tr`🔊 Talk`}</span>
        </button>
      </div>
      <div class="chef-msg" data-drop="msg" aria-label="${tr`The message`}">
        ${t.msg.length
          ? t.msg.map(
              (c, i) =>
                html`<button
                  class="chef-card in"
                  data-act="unsay"
                  data-arg="${i}"
                  aria-label="${tr`${cardText(c)}: tap to take it out`}"
                >
                  ${raw(cardPic(c, 'sm'))}<span>${cardText(c)}</span>
                </button>`
            )
          : html`<i class="chef-empty">${tr`Message: put word cards here`}</i>`}
      </div>
      <div class="chef-cards" role="group" aria-label="${tr`Word cards`}">
        ${t.cards.map(
          c =>
            html`<button
              class="chef-card ${/^\d$/.test(c) ? 'num' : ''}"
              data-act="card"
              data-arg="${c}"
              data-drag="${c}"
              aria-label="${cardText(c)}"
              ${t.served || t.msg.length >= 8 ? 'disabled' : ''}
            >
              ${raw(cardPic(c, 'sm'))}<span>${cardText(c)}</span>
            </button>`
        )}
      </div>
    </div>`;
  },
  act: {
    card(t, st, c) {
      if (t.served || !t.cards.includes(c) || t.msg.length >= 8) return;
      t.msg.push(c);
      t.made = null;
      return 'say';
    },
    unsay(t, st, i) {
      if (t.served) return;
      t.msg.splice(+i, 1);
      t.made = null;
      return 'say';
    },
    talk(t, st) {
      if (t.served) return;
      const heard = hear(t.msg);
      const name = kid(t.guest).name;
      if (!heard) {
        t.made = null;
        st.wrongId = 'talk';
        st.wrongSay = t.msg.length
          ? tr('Beep? Robo-Chef waits for “I want” at the start.')
          : tr('Beep? The message is empty. Add word cards.');
        return 'wrong';
      }
      t.made = heard;
      if (!same(heard, t.order)) {
        st.wrongId = 'talk';
        st.wrongSay = heard.length
          ? tr`Robo-Chef made ${heard.map(named).join(andWord())}. ${name} says: “I wanted ${t.order.map(named).join(andWord())}.”`
          : tr('Beep? Want what? Add a food card.');
        return 'wrong';
      }
      t.served = true;
      st.sayNow = tr`Robo-Chef made ${t.order.map(named).join(andWord())}. ${name} says: “Thank you!”`;
      return 'right';
    }
  },
  drop(t, st, drag, drop) {
    if (drop === 'msg' || drop === 'robot') return this.act.card(t, st, drag);
  },
  linger: () => 900,
  praise: () => tr('Robo-Chef did what your message said. Clear message, happy friend!')
};
