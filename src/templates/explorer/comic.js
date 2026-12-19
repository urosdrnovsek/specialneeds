// Comic chat (ages 5–8): a four-panel comic. A friend tells Leo some news; Leo’s speech bubble is
// empty. The child fills it with one of three bubbles (tap it, or drag it into the empty bubble). An
// answer on the topic keeps the chat going: the friend answers in the next panel. An answer off the
// topic, or an unkind one, shows how the friend feels about it, and the child chooses again. Two turns
// make a whole conversation. Staying on topic and showing interest: social communication.
import { tr, localize } from '../../core/i18n.js';
import { html, raw } from '../../core/html.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';
import { KIDS, kidSvg } from '../../art/children.js';
import { tile, picOf } from '../../art/tokens.js';

const OFF = 1,
  MEAN = 2,
  AWAY = 3; // numbers, so the translation of each bubble's text never touches its kind
export const CHATS = {
  puppy: {
    open: 'I got a new puppy!',
    about: 'my puppy',
    one: [['Wow! What’s its name?'], ['I like pizza.', OFF], ['Puppies are boring.', MEAN]],
    reply: 'Biscuit! He chews my socks.',
    two: [['Ha! Can I meet him one day?'], ['Look at my shoes.', OFF], ['(walks away)', AWAY]]
  },
  seaside: {
    open: 'We went to the seaside!',
    about: 'the seaside',
    one: [['Cool! Did you swim in the sea?'], ['My pencil is blue.', OFF], ['The seaside is silly.', MEAN]],
    reply: 'Yes! The water was so cold!',
    two: [['Brrr! Did you find any shells?'], ['I’m hungry.', OFF], ['(starts reading a book)', AWAY]]
  },
  match: {
    open: 'We won our football match!',
    about: 'our football match',
    one: [['Well done! Did you score?'], ['I have a cat.', OFF], ['Football is silly.', MEAN]],
    reply: 'I scored one goal!',
    two: [['Wow! Can I play with you at break?'], ['Do you like trains?', OFF], ['(turns away)', AWAY]]
  },
  dragon: {
    open: 'I drew a dragon!',
    about: 'my dragon',
    one: [['Can I see it?'], ['It’s Tuesday.', OFF], ['Dragons aren’t real, so it’s bad.', MEAN]],
    reply: 'Here it is! It breathes fire.',
    two: [
      ['It’s awesome! Shall we draw one together?'],
      ['What’s for lunch?', OFF],
      ['(grabs the paper)', AWAY]
    ]
  },
  tooth: {
    open: 'My tooth fell out!',
    about: 'my tooth',
    one: [['Whoa! Did it hurt?'], ['I like swings.', OFF], ['Ew, gross!', MEAN]],
    reply: 'No, it was wobbly for ages.',
    two: [['Will you put it under your pillow?'], ['My dad has a car.', OFF], ['(walks off)', AWAY]]
  }
};
localize(CHATS, '*');

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="4" y="6" width="26" height="24" rx="3" fill="#fff" stroke="#2b2118" stroke-width="3"/><rect x="34" y="6" width="26" height="24" rx="3" fill="#fff" stroke="#2b2118" stroke-width="3"/><rect x="4" y="34" width="56" height="24" rx="3" fill="#fff" stroke="#2b2118" stroke-width="3"/><path d="M10 12H24V20H14L10 24Z" fill="#ffd84d" stroke="#2b2118" stroke-width="2"/><path d="M40 12H54V20H50L54 24L44 20H40Z" fill="#8ed1f0" stroke="#2b2118" stroke-width="2"/></svg>`;

function reaction(kind, about) {
  if (kind === OFF) return { mood: 'surprised', text: tr`Um… I was talking about ${about}.` };
  if (kind === MEAN) return { mood: 'sad', text: tr('Oh. That makes me sad.') };
  return { mood: 'sad', text: tr('Hey, where are you going?') };
}

export default {
  id: 'comic',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const c = CHATS[target] || CHATS.puppy;
    const r = rng(seed + round * 23);
    const friends = KIDS.filter(k => k.id !== 'leo');
    const friend = friends[(seed + round) % friends.length];
    const opts = list => r.shuffle(list.map(([text, kind], i) => ({ text, kind: kind || 'ok', i })));
    return {
      target,
      ...c,
      friend: friend.id,
      one: opts(c.one),
      two: opts(c.two),
      beat: 0,
      said: [],
      oops: null
    };
  },
  say(t) {
    const f = KIDS.find(k => k.id === t.friend).name;
    return t.beat === 0
      ? tr`${f} says: “${t.open}” Help Leo answer. Which bubble keeps the chat going?`
      : tr`${f} says: “${t.reply}” What could Leo say next?`;
  },
  model: t => tr`This one stays on the topic: “${(t.beat ? t.two : t.one).find(o => o.kind === 'ok').text}”`,
  cue: t => `[data-act="bubble"][data-arg="${(t.beat ? t.two : t.one).find(o => o.kind === 'ok').i}"]`,
  view(t, st) {
    const leo = KIDS.find(k => k.id === 'leo'),
      f = KIDS.find(k => k.id === t.friend);
    const opts = t.beat ? t.two : t.one;
    const empty = () =>
      html`<span class="comic-bubble me empty" data-drop="say" aria-label="${tr`Leo’s empty speech bubble`}"
        >…</span
      >`;
    const panel = (k, mood, bubble, cls = '') =>
      html`<div class="comic-panel ${cls}">
        ${bubble}<span class="comic-kid">${raw(kidSvg(k, mood))}</span>
      </div>`;
    const fr = text => html`<span class="comic-bubble">${text}</span>`;
    const me = text => html`<span class="comic-bubble me">${text}</span>`;
    const oops = t.oops ? reaction(t.oops, t.about) : null;
    const p3 =
      t.beat === 0 && oops
        ? panel(f, oops.mood, fr(oops.text), 'oops')
        : t.beat >= 1
          ? panel(f, 'happy', fr(t.reply))
          : panel(f, 'happy', html`<span class="comic-bubble wait">?</span>`, 'later');
    const p4 =
      t.beat === 0
        ? panel(leo, 'happy', html`<span class="comic-bubble wait">?</span>`, 'later')
        : t.said[1]
          ? panel(leo, 'happy', me(t.said[1]), 'said')
          : panel(leo, 'happy', empty(), 'turn');
    return html`<div class="comic">
      <div class="comic-strip" role="group" aria-label="${tr`The comic`}">
        ${panel(f, 'happy', fr(t.open))}
        ${t.said[0] ? panel(leo, 'happy', me(t.said[0]), 'said') : panel(leo, 'happy', empty(), 'turn')} ${p3}
        ${p4}
        ${t.beat === 1 && oops ? html`<p class="comic-oops" role="status">${f.name}: “${oops.text}”</p>` : ''}
      </div>
      <div class="comic-options" role="group" aria-label="${tr`Speech bubbles for Leo`}">
        ${st.done
          ? ''
          : opts.map(
              o =>
                html`<button
                  class="comic-option ${st.wrongId === 'o' + o.i ? 'nope' : ''}"
                  data-act="bubble"
                  data-arg="${o.i}"
                  data-drag="o${o.i}"
                >
                  ${raw(tile(picOf(o.text)))}<span>${o.text}</span>
                </button>`
            )}
      </div>
    </div>`;
  },
  act: {
    bubble(t, st, i) {
      if (st.done) return;
      const o = (t.beat ? t.two : t.one).find(x => x.i === +i);
      if (!o) return;
      if (o.kind !== 'ok') {
        t.oops = o.kind;
        st.wrongId = 'o' + o.i;
        st.wrongSay = reaction(o.kind, t.about).text + tr(' Try another bubble.');
        return 'wrong';
      }
      t.oops = null;
      t.said[t.beat] = o.text;
      t.beat++;
      if (t.beat === 2) return 'right';
      st.sayNow = t.reply;
      return 'step';
    }
  },
  drop(t, st, drag, drop) {
    return drop === 'say' && drag[0] === 'o' ? this.act.bubble(t, st, drag.slice(1)) : undefined;
  },
  praise: () => tr('You kept the chat going. Your friend had fun talking!')
};
