// Something's Missing: a small, friendly problem with more than one good answer. Everything is ready
// to paint (or to water the plants), but one thing is missing: the brush (or the watering can).
// The child decides what to do:
//  - ask for it (“Brush, please”): Teddy brings it;
//  - find another way: the sponge on the table (or a cup);
//  - ask for help: Teddy comes and the two of them look for it together until they find it;
//  - or say they are finished: that is respected, and Teddy puts the things away.
// Then the child paints the picture (or waters the plants) with what they chose, by tapping the tool
// and then a part of the picture, or by dragging the tool there. The picture shows the choice: a brush
// makes strokes and a sponge makes prints; a watering can pours a stream and a cup a splash.
// Ages 8–12 play in the art club's studio, and a friend (the one whose course it is) helps instead
// of Teddy.
// Every answer is a good one. The grown-up can see which way the child chose (it is kept with the turn).
import { tr, localize, lowerFirst, N } from '../core/i18n.js';
import { html, raw } from '../core/html.js';
import { pickTarget } from '../engine/session.js';
import { bandOf } from '../core/age.js';
import { rng } from '../core/util.js';
import { teddy } from '../art/scenes.js';
import { KIDS, kidSvg } from '../art/children.js';
import { actionPic } from '../art/actions.js';

const O = '#2b2118';
const svg = (body, view = '0 0 64 64', cls = 'ms-pic') =>
  `<svg viewBox="${view}" class="${cls}" aria-hidden="true">${body}</svg>`;

// ---------- the tools (each drawn resting on the bottom of its 64 × 64 box) ----------
const TOOL = {
  brush: `<path d="M14 58L40 22" stroke="#c4874f" stroke-width="7" stroke-linecap="round"/><path d="M38 25L44 17" stroke="#9aa3ad" stroke-width="9"/><path d="M42 19Q48 6 56 4Q56 14 46 22Z" fill="#e0483b" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>`,
  sponge: `<rect x="10" y="30" width="44" height="28" rx="7" fill="#f6d55c" stroke="${O}" stroke-width="3"/><circle cx="22" cy="40" r="3" fill="#d9b43a"/><circle cx="36" cy="48" r="3.5" fill="#d9b43a"/><circle cx="44" cy="38" r="2.5" fill="#d9b43a"/><circle cx="18" cy="51" r="2" fill="#d9b43a"/>`,
  can: `<path d="M14 30H42V58H14Z" fill="#4f9e3a" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M42 40L58 24" stroke="#4f9e3a" stroke-width="6" stroke-linecap="round"/><path d="M54 20L62 28" stroke="${O}" stroke-width="3" stroke-linecap="round"/><path d="M18 30Q28 14 38 30" fill="none" stroke="${O}" stroke-width="3"/>`,
  cup: `<path d="M18 30H44L41 58H21Z" fill="#fff" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M44 36Q54 38 50 48Q48 52 42 52" fill="none" stroke="${O}" stroke-width="3"/><path d="M20 38H42" stroke="#7cc4e8" stroke-width="4"/>`
};
export const toolPic = (name, cls = 'ms-pic') => svg(TOOL[name], '0 0 64 64', cls);

// ---------- the two problems ----------
export const SCENES = {
  paint: {
    name: 'Painting',
    missing: 'brush',
    other: 'sponge',
    missingWord: 'the brush',
    otherWord: 'the sponge',
    problem: 'Time to paint! But the brush is missing.',
    ask: 'Brush, please',
    use: 'Use the sponge',
    doing: 'paint',
    parts: [
      { id: 'sun', word: 'the sun', colour: '#f4c430' },
      { id: 'house', word: 'the house', colour: '#e0483b' },
      { id: 'tree', word: 'the tree', colour: '#4f9e3a' }
    ],
    done: {
      ask: 'You asked for the brush. Look at your brush strokes!',
      other: 'You found another way. Look at your sponge prints!',
      help: 'You asked for help, we found the brush together, and you painted it!',
      finish: 'You said you are finished. That is fine: HELPER puts the paints away.'
    }
  },
  water: {
    name: 'Watering the plants',
    missing: 'can',
    other: 'cup',
    missingWord: 'the watering can',
    otherWord: 'a cup',
    problem: 'Time to water the plants! But the watering can is missing.',
    ask: 'Watering can, please',
    use: 'Use a cup',
    doing: 'water',
    parts: [
      { id: 'red', word: 'the first plant', colour: '#e0483b' },
      { id: 'yellow', word: 'the middle plant', colour: '#f4c430' },
      { id: 'purple', word: 'the last plant', colour: '#9061c2' }
    ],
    done: {
      ask: 'You asked for the watering can. The plants have flowers!',
      other: 'You found another way: a cup works too. The plants have flowers!',
      help: 'You asked for help, we found the watering can together, and the plants have flowers!',
      finish: 'You said you are finished. That is fine: the plants can wait for later.'
    }
  }
};
localize(SCENES, '*');
// Where the missing thing might be (looking together after asking for help).
const SPOTS = {
  table: {
    word: 'Under the table',
    pic: `<rect x="6" y="18" width="52" height="7" rx="2" fill="#b8865a" stroke="${O}" stroke-width="2.5"/><path d="M12 25V58M52 25V58" stroke="#8f6a43" stroke-width="6" stroke-linecap="round"/><path d="M20 58H44" stroke="${O}" stroke-width="2" stroke-dasharray="3 3"/>`
  },
  box: {
    word: 'In the box',
    pic: `<path d="M8 26H56V58H8Z" fill="#d79a55" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M8 26L16 14H48L56 26" fill="#e7b277" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`
  },
  curtain: {
    word: 'Behind the curtain',
    pic: `<path d="M8 6H56" stroke="${O}" stroke-width="3" stroke-linecap="round"/><path d="M10 6Q14 32 8 58H30Q26 32 30 6Z" fill="#7a5fb0" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/><path d="M34 6Q38 32 34 58H56Q50 32 54 6Z" fill="#7a5fb0" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>`
  }
};
localize(SPOTS, '*');

// ---------- the parts of the picture: before, and after the tool was used ----------
// Each part is drawn in a 100 × 100 box. Brush strokes and sponge prints stay inside the shape.
function partArt(scene, part, mark) {
  const c = part.colour;
  if (scene === 'paint') {
    const outline = {
      sun: `<circle cx="50" cy="52" r="30" fill="${mark ? c + '55' : '#fff'}" stroke="${O}" stroke-width="3"/><path d="M50 8V16M50 88V96M6 52H14M86 52H94M19 21L25 27M75 77L81 83M81 21L75 27M25 77L19 83" stroke="${O}" stroke-width="3" stroke-linecap="round"/>`,
      house: `<path d="M24 50H76V90H24Z" fill="${mark ? c + '55' : '#fff'}" stroke="${O}" stroke-width="3"/><path d="M18 50L50 18L82 50Z" fill="${mark ? c + '55' : '#fff'}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><rect x="44" y="68" width="12" height="22" fill="#fff" stroke="${O}" stroke-width="2.5"/>`,
      tree: `<rect x="44" y="62" width="12" height="30" fill="${mark ? '#8a5a2b55' : '#fff'}" stroke="${O}" stroke-width="3"/><circle cx="50" cy="40" r="26" fill="${mark ? c + '55' : '#fff'}" stroke="${O}" stroke-width="3"/>`
    }[part.id];
    const strokes = {
      sun: 'M30 42Q50 30 70 42M26 54Q50 42 74 54M30 66Q50 56 70 66',
      house: 'M30 58H70M30 70H42M58 70H70M30 82H42M58 82H70M34 44L50 28L66 44',
      tree: 'M32 32Q50 22 68 32M28 44Q50 34 72 44M34 56Q50 48 66 56'
    }[part.id];
    const prints = {
      sun: [
        [40, 42],
        [60, 42],
        [50, 56],
        [38, 62],
        [62, 62]
      ],
      house: [
        [34, 60],
        [66, 60],
        [34, 78],
        [66, 78],
        [50, 38]
      ],
      tree: [
        [38, 32],
        [60, 30],
        [50, 44],
        [36, 50],
        [64, 50]
      ]
    }[part.id];
    const made =
      mark === 'brush'
        ? `<path d="${strokes}" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`
        : mark === 'sponge'
          ? prints
              .map(
                ([x, y]) =>
                  `<rect x="${x - 7}" y="${y - 6}" width="14" height="12" rx="3" fill="${c}"/><circle cx="${x - 2}" cy="${y - 1}" r="1.6" fill="#fff" opacity=".7"/><circle cx="${x + 3}" cy="${y + 2}" r="1.4" fill="#fff" opacity=".7"/>`
              )
              .join('')
          : '';
    return svg(outline + made, '0 0 100 100', 'ms-part-art');
  }
  // Watering: a pot of soil with a sprout; watered, the soil darkens and the plant flowers.
  const pot = `<path d="M28 70H72L66 96H34Z" fill="#c4613f" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M28 70H72" stroke="${O}" stroke-width="3"/><ellipse cx="50" cy="71" rx="20" ry="3" fill="${mark ? '#3e2a1a' : '#7a5236'}"/>`;
  const sprout = `<path d="M50 70V58" stroke="#4f9e3a" stroke-width="4" stroke-linecap="round"/><path d="M50 62Q40 54 38 60Q44 64 50 62ZM50 60Q60 52 62 58Q56 62 50 60Z" fill="#79b84a" stroke="${O}" stroke-width="1.5"/>`;
  const petals = [0, 72, 144, 216, 288]
    .map(a => {
      const r = (a * Math.PI) / 180;
      return `<circle cx="${(50 + 9 * Math.sin(r)).toFixed(1)}" cy="${(26 - 9 * Math.cos(r)).toFixed(1)}" r="7" fill="${part.colour}" stroke="${O}" stroke-width="1.5"/>`;
    })
    .join('');
  const flower = `<path d="M50 70V30" stroke="#4f9e3a" stroke-width="4" stroke-linecap="round"/><path d="M50 56Q38 46 34 54Q42 60 50 56ZM50 48Q62 38 66 46Q58 52 50 48Z" fill="#79b84a" stroke="${O}" stroke-width="1.5"/>${petals}<circle cx="50" cy="26" r="5" fill="#f6d55c" stroke="${O}" stroke-width="1.5"/>`;
  // A stream lands on the soil (the can); a few drops and a splash (the cup).
  const wet =
    mark === 'can'
      ? `<path d="M84 8Q70 30 62 68M90 12Q78 34 68 68" fill="none" stroke="#7cc4e8" stroke-width="3" stroke-linecap="round" opacity=".9"/>`
      : mark === 'cup'
        ? `<path d="M58 54Q60 58 58 60Q56 58 58 54ZM66 48Q68 52 66 54Q64 52 66 48ZM62 62Q64 66 62 68Q60 66 62 62Z" fill="#7cc4e8"/><path d="M54 68Q60 64 66 68" fill="none" stroke="#7cc4e8" stroke-width="2.5"/>`
        : '';
  return svg(pot + (mark ? flower : sprout) + wet, '0 0 100 100', 'ms-part-art');
}

// ---------- the room: everything resting on the table, the missing thing shown as a dashed outline ----------
function roomArt(t) {
  const s = SCENES[t.scene];
  // The helper stands on the floor beside the table: Teddy, or (ages 8–12) a friend from the club.
  const friend = t.helper && KIDS.find(k => k.id === t.helper);
  const bear = friend
    ? kidSvg(friend, 'happy', '', '8-12').replace(
        /<svg viewBox="0 0 140 200" aria-hidden="true"/,
        '<svg x="300" y="73" width="94" height="134" viewBox="0 0 140 200"'
      )
    : teddy({ mood: t.how ? 'happy' : 'ok' }).replace(
        '<svg viewBox="0 0 140 200" class="teddy" aria-hidden="true"',
        '<svg x="300" y="73" width="94" height="134" viewBox="0 0 140 200"'
      );
  const top = 132; // the table top: things rest on it
  const table = `<rect x="20" y="${top}" width="230" height="12" rx="4" fill="#b8865a" stroke="${O}" stroke-width="3"/><path d="M34 144V206M236 144V206" stroke="#8f6a43" stroke-width="10" stroke-linecap="round"/>`;
  const at = (name, x, size = 44, ghost = false) =>
    `<svg x="${x}" y="${top - (size * 58) / 64}" width="${size}" height="${size}" viewBox="0 0 64 64"${ghost ? ' opacity=".8"' : ''}>${ghost ? TOOL[name].replace(/stroke="#2b2118"/g, 'stroke="#2b2118" stroke-dasharray="4 3"').replace(/fill="[^"]+"/g, 'fill="none"') : TOOL[name]}</svg>`;
  let things;
  if (t.scene === 'paint') {
    // The paper pinned on the wall, paint pots on the table, the empty brush jar, the sponge.
    const pots = ['#f4c430', '#e0483b', '#4f9e3a']
      .map(
        (c, i) =>
          `<path d="M${48 + i * 30} ${top - 18}H${70 + i * 30}L${68 + i * 30} ${top}H${50 + i * 30}Z" fill="#fff" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="${59 + i * 30}" cy="${top - 18}" rx="11" ry="3" fill="${c}" stroke="${O}" stroke-width="2"/>`
      )
      .join('');
    const jar = `<path d="M154 ${top - 34}H180V${top}H154Z" fill="#dff0f7" stroke="${O}" stroke-width="2.5"/>`;
    things = `<rect x="56" y="14" width="130" height="92" fill="#fff" stroke="${O}" stroke-width="3"/><circle cx="62" cy="20" r="3" fill="#d1453b"/><circle cx="180" cy="20" r="3" fill="#d1453b"/>${pots}${jar}${t.tool ? '' : `<svg x="148" y="${top - 70}" width="40" height="40" viewBox="0 0 64 64" opacity=".6">${TOOL.brush.replace(/fill="[^"]+"/g, 'fill="none"').replace(/stroke="(#[0-9a-f]+)"/g, 'stroke="$1" stroke-dasharray="4 3"')}</svg>`}${t.tool === 'sponge' ? '' : at('sponge', 196, 46)}`;
  } else {
    const plants = SCENES.water.parts
      .map(
        (p, i) =>
          `<svg x="${30 + i * 46}" y="${top - 59.5}" width="62" height="62" viewBox="0 0 100 100">${partArt('water', p, null).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>`
      )
      .join('');
    // An empty hook on the wall where the watering can hangs.
    things = `<path d="M108 34V46Q108 54 116 54" fill="none" stroke="${O}" stroke-width="3" stroke-linecap="round"/><circle cx="108" cy="32" r="3" fill="${O}"/>${t.tool ? '' : at('can', 94, 50, true).replace(/ y="[^"]+"/, ' y="46"')}${plants}${t.tool === 'cup' ? '' : at('cup', 196, 40)}`;
  }
  // The places to look when asking for help: under the table, in the box on the floor, behind the curtain.
  const window = `<rect x="212" y="18" width="76" height="70" fill="#cfe6f2" stroke="#a88a63" stroke-width="4"/><path d="M250 18V88M212 53H288" stroke="#a88a63" stroke-width="3"/><path d="M204 12H296" stroke="${O}" stroke-width="3" stroke-linecap="round"/><path d="M206 12Q210 50 204 96H226Q222 50 226 12Z" fill="#7a5fb0" stroke="${O}" stroke-width="2" stroke-linejoin="round"/><path d="M274 12Q278 50 274 96H294Q290 50 294 12Z" fill="#7a5fb0" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>`;
  const box = `<path d="M256 176H296V200H256Z" fill="#d79a55" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/><path d="M256 176L262 168H290L296 176" fill="#e7b277" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>`;
  // The art studio (ages 8–12) has cool grey walls; the playroom is warm cream.
  const wall = friend ? '#eceff1' : '#f6eedd';
  return `<svg viewBox="0 0 400 214" class="ms-room" aria-hidden="true"><rect width="400" height="214" fill="${wall}"/><rect y="200" width="400" height="14" fill="#e3caa1"/><path d="M0 200H400" stroke="#cdb185" stroke-width="3"/>${window}${box}${table}${things}${bear}</svg>`;
}

const tray = t => t.tool;
/** The tool's name in the app's language. */
const TOOL_NAME = { brush: N('brush'), can: N('watering can'), sponge: N('sponge'), cup: N('cup') };
const toolWord = id => tr(TOOL_NAME[id] || id);
/** Who helps: Teddy, or (ages 8–12) the friend in the art studio. */
const helper = t => (t.helper && KIDS.find(k => k.id === t.helper)?.name) || tr('Teddy');
export default {
  id: 'missing',
  icon: `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="8" width="40" height="32" fill="#fff" stroke="${O}" stroke-width="3"/><circle cx="20" cy="22" r="7" fill="#f4c430" stroke="${O}" stroke-width="2"/><path d="M30 40L44 26" stroke="${O}" stroke-width="2" stroke-dasharray="3 3"/><circle cx="48" cy="46" r="13" fill="#4f7fd1" stroke="${O}" stroke-width="3"/><path d="M44 42Q44 37 48 37Q53 37 52 42Q51 45 48 46V49M48 53V54" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`,
  make({ goal, state, entry, round, seed, activity, friend }) {
    const pick = pickTarget(state, entry, goal, round, seed, activity.bag),
      scene = SCENES[pick] ? pick : 'paint';
    activity.bag.push(scene);
    const r = rng(seed + round * 41),
      n = state.child.calm || bandOf(state.child) === '3-5' ? 2 : 3;
    const kid = KIDS.find(k => k.name === friend) || KIDS.find(k => k.id === 'mia');
    return {
      target: scene,
      scene,
      helper: bandOf(state.child) === '8-12' ? kid.id : '',
      parts: SCENES[scene].parts.slice(0, n).map(p => p.id),
      phase: 'choose',
      how: null,
      tool: null,
      held: false,
      hidden: r.pick(Object.keys(SPOTS)),
      looked: [],
      done: []
    };
  },
  say(t) {
    const s = SCENES[t.scene];
    if (t.phase === 'choose') return tr`${s.problem} What will you do?`;
    if (t.phase === 'look') return tr`${helper(t)}: “Let’s look together. Where could it be?”`;
    const verb = s.doing === 'paint' ? tr('Paint the picture') : tr('Water the plants'),
      toolName = toolWord(t.tool);
    if (t.done.length || t.held)
      return s.doing === 'paint'
        ? tr`${verb}: tap the next part, or drag the ${toolName} there.`
        : tr`${verb}: tap the next plant, or drag the ${toolName} there.`;
    const start =
      t.how === 'ask' ? tr`${helper(t)}: “Here you are!” ` : t.how === 'help' ? tr('Found it! ') : '';
    return s.doing === 'paint'
      ? tr`${start}${verb} with the ${toolName}: tap it, then tap a part.`
      : tr`${start}${verb} with the ${toolName}: tap it, then tap a plant.`;
  },
  doneSay: t => SCENES[t.scene].done[t.how].replace('HELPER', helper(t)),
  donePic: t => (t.how === 'finish' ? actionPic('finished') : toolPic(t.tool, 'ms-done-pic')),
  // Kept with the turn so a grown-up can see how the child solved the problem.
  how: t => t.how,
  model(t) {
    const s = SCENES[t.scene];
    if (t.phase === 'choose')
      return tr`Any of these works: “${s.ask}”, ${s.use.toLowerCase()}, ask for help, or say you are finished.`;
    if (t.phase === 'look') return tr`Look ${lowerFirst(SPOTS[t.hidden].word)}.`;
    if (!t.held) return tr`Tap the ${toolWord(t.tool)} to pick it up.`;
    const next = s.parts.find(p => t.parts.includes(p.id) && !t.done.includes(p.id));
    return next ? tr`Now tap ${next.word}.` : '';
  },
  // All three answers are good. The help glow shows asking for it (the most direct way) only when a
  // grown-up asks the game for help.
  cue(t) {
    if (t.phase === 'choose') return '[data-act="msAsk"]';
    if (t.phase === 'look') return `[data-act="msLook"][data-arg="${t.hidden}"]`;
    if (!t.held) return '[data-act="msTool"]';
    const next = t.parts.find(p => !t.done.includes(p));
    return next ? `[data-act="msUse"][data-arg="${next}"]` : null;
  },
  focus(t) {
    if (t.phase === 'choose') return '[data-act="msAsk"]';
    if (t.phase === 'look') return '[data-act="msLook"]:not([disabled])';
    if (!t.held) return '[data-act="msTool"]';
    const next = t.parts.find(p => !t.done.includes(p));
    return next ? `[data-act="msUse"][data-arg="${next}"]` : '[data-act="msTool"]';
  },
  view(t) {
    const s = SCENES[t.scene];
    const room = html`<div class="ms-room-box">
      <p class="visually-hidden">
        ${tr`${s.problem} ${
          t.scene === 'paint'
            ? tr(
                'On the table: paint pots, an empty brush jar and a sponge. A blank sheet of paper is on the wall.'
              )
            : tr('On the table: three plants in pots and a cup. The hook for the watering can is empty.')
        } ${helper(t)} is standing by a box on the floor and a window with curtains.`}
      </p>
      ${raw(roomArt(t))}
    </div>`;
    if (t.phase === 'choose')
      return html`<div class="ms ms-choose">
        ${room}
        <div class="ms-choices" role="group" aria-label="${tr`What will you do?`}">
          <button class="ms-choice ms-ask" data-act="msAsk">
            <span class="ms-bubble">${raw(toolPic(s.missing))}</span><span>${s.ask}</span>
          </button>
          <button class="ms-choice ms-other" data-act="msOther">
            ${raw(toolPic(s.other))}<span>${s.use}</span>
          </button>
          <button class="ms-choice ms-help" data-act="msHelp">
            ${actionPic('help')}<span>${tr`Help, please`}</span>
          </button>
          <button class="ms-choice ms-finish" data-act="msFinish">
            ${actionPic('finished')}<span>${tr`I’m finished`}</span>
          </button>
        </div>
      </div>`;
    if (t.phase === 'look')
      return html`<div class="ms ms-look">
        ${room}
        <div class="ms-spots" role="group" aria-label="${tr`Where could it be?`}">
          ${Object.entries(SPOTS).map(([id, sp]) => {
            const seen = t.looked.includes(id);
            return html`<button
              class="ms-spot ${seen ? 'empty' : ''}"
              data-act="msLook"
              data-arg="${id}"
              ${seen ? html`disabled` : ''}
            >
              ${raw(svg(SPOTS[id].pic))}<span>${sp.word}</span>${seen
                ? html`<small>${tr`Not here`}</small>`
                : ''}
            </button>`;
          })}
        </div>
      </div>`;
    // Using the tool on the picture (or the plants).
    const toolName = toolWord(t.tool);
    return html`<div class="ms ms-use ms-${t.scene}">
      <div class="ms-tray" role="group" aria-label="${tr`Your ${toolName}`}">
        <button
          class="ms-tool ${t.held ? 'on' : ''}"
          data-act="msTool"
          data-drag="tool"
          aria-pressed="${t.held}"
          aria-label="${tr`The ${toolName}`}"
        >
          ${raw(toolPic(t.tool))}
        </button>
        ${t.how === 'help'
          ? html`<p class="ms-note">
              ${tr`Found ${lowerFirst(SPOTS[t.hidden].word)}, together with ${helper(t)}.`}
            </p>`
          : ''}
      </div>
      <div
        class="ms-paper"
        role="group"
        aria-label="${s.doing === 'paint' ? tr('The picture') : tr('The plants')}"
      >
        ${s.parts
          .filter(p => t.parts.includes(p.id))
          .map(p => {
            const done = t.done.includes(p.id);
            return html`<button
              class="ms-part ${done ? 'done' : ''}"
              data-act="msUse"
              data-arg="${p.id}"
              data-drop="p:${p.id}"
              aria-label="${p.word}${done
                ? s.doing === 'paint'
                  ? tr`: painted with the ${toolWord(t.tool)}`
                  : tr(': watered, it has a flower')
                : ''}"
            >
              ${raw(partArt(t.scene, p, done ? t.tool : null))}
            </button>`;
          })}
      </div>
    </div>`;
  },
  act: {
    // Asking for it: Teddy brings it.
    msAsk(t, st) {
      if (st.done || t.phase !== 'choose') return;
      t.how = 'ask';
      t.tool = SCENES[t.scene].missing;
      t.phase = 'use';
      return 'say';
    },
    // Another way: what is already on the table.
    msOther(t, st) {
      if (st.done || t.phase !== 'choose') return;
      t.how = 'other';
      t.tool = SCENES[t.scene].other;
      t.phase = 'use';
      return 'say';
    },
    // Asking for help: Teddy comes and they look together.
    msHelp(t, st) {
      if (st.done || t.phase !== 'choose') return;
      t.how = 'help';
      t.phase = 'look';
      return 'say';
    },
    // Saying “finished” is a good answer too: the child is listened to, and the turn ends kindly.
    // It ends this game (not only this turn): the next activity, or the end of the session, follows.
    msFinish(t, st, arg, activity) {
      if (st.done || t.phase !== 'choose') return;
      t.how = 'finish';
      if (activity) activity.trials = Math.min(activity.trials, activity.done + 1);
      return 'right';
    },
    msLook(t, st, spot) {
      if (st.done || t.phase !== 'look' || !SPOTS[spot] || t.looked.includes(spot)) return;
      if (spot !== t.hidden) {
        t.looked.push(spot);
        st.sayNow = tr`Not ${SPOTS[spot].word.toLowerCase()}.`;
        return 'step';
      }
      t.tool = SCENES[t.scene].missing;
      t.phase = 'use';
      return 'say';
    },
    msTool(t, st) {
      if (st.done || t.phase !== 'use') return;
      t.held = !t.held;
      return 'step';
    },
    msUse(t, st, part) {
      if (st.done || t.phase !== 'use' || !t.parts.includes(part)) return;
      if (!t.held) {
        st.sayNow = tr`Pick up the ${toolWord(t.tool)} first.`;
        return 'step';
      }
      if (!t.done.includes(part)) t.done.push(part);
      return t.done.length === t.parts.length ? 'right' : 'step';
    }
  },
  drop(t, st, drag, drop) {
    if (drag !== 'tool' || !drop.startsWith('p:') || t.phase !== 'use') return;
    t.held = true;
    return this.act.msUse(t, st, drop.slice(2));
  },
  praise: () => tr('You solved it!')
};
