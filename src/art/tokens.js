// Small pictures that go with words: every option, clue and sentence in a game gets one, so a child who
// does not read well yet still has something to look at, and a grown-up reading aloud can point to it.
// A picture is either an id from the picture library (dist/vocabulary-data.js) or an emoji. It is
// drawn in a round tile that looks the same on light and dark game panels.
import { exists, pictureUrl } from '../data/vocab.js';
import { sourceOf } from '../core/i18n.js';

const esc = s =>
  String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/** One picture tile (an HTML string). `spec` is a library id or an emoji. Decorative: the words beside it say it. */
export function tile(spec, cls = '') {
  if (!spec) return '';
  const inner =
    /^[a-z][a-z0-9-]*$/.test(spec) && exists(spec)
      ? `<img src="${esc(pictureUrl(spec))}" alt="" draggable="false"/>`
      : `<span class="tok-emoji">${esc(spec)}</span>`;
  return `<span class="tok ${esc(cls)}" aria-hidden="true">${inner}</span>`;
}

/**
 * Words in a sentence → a picture of what the sentence is about. The first match wins, so the more
 * specific words come first. Pictures show the thing talked about, never whether an answer is right.
 */
export const PIC_WORDS = [
  // Feelings and tone (what someone says or does)
  [/walks? (away|off)|turns away/i, '🚶'],
  [/grabs/i, '✋'],
  [/reading a book/i, 'book'],
  [/\bLOL\b|haha|lol\b/i, '😂'],
  [/whatever|everyone knows/i, '🙄'],
  [/boring/i, '🥱'],
  [/silly|aren’t real/i, '🙄'],
  [/gross/i, '🤢'],
  [/who added/i, '🤨'],
  [/for babies/i, '🍼'],
  [/only for us|don’t come|doing everything myself/i, '🚫'],
  [/hates me|doesn’t like me|nobody (will|wants)/i, '💔'],
  [/loves me/i, '🌍'],
  [/fights to have me/i, '🥇'],
  [/best at maths/i, '🏆'],
  [/angry|ignoring/i, '😠'],
  [/terrible|in trouble/i, '😰'],
  [/perfect/i, '💯'],
  [/fail school/i, '🏫'],
  [/never playing|never get anything/i, '🚫'],
  [/maths/i, '➗'],
  // School, work and people
  [/concentrat/i, '🤔'],
  [/frown/i, '🙁'],
  [/good effort/i, '⭐'],
  [/didn’t say anything/i, '💬'],
  [/improving/i, '📈'],
  [/questions right|more right/i, '✅'],
  [/questions wrong/i, '❌'],
  [/new work/i, 'workbook'],
  [/picked second/i, '🥈'],
  [/picked their best friends/i, '👫'],
  [/lots of people/i, '🤝'],
  [/picked last/i, '🙋'],
  [/asked me to play|play with (me|you)|lots of people/i, '🤝'],
  [/might not have seen|seen me|can i see/i, '👀'],
  [/glasses/i, 'eyeglasses'],
  [/pile of books|library book|read a chapter/i, 'book'],
  [/wave|say hi/i, '👋'],
  [/hasn’t replied|two hours|what time/i, 'clock'],
  [/battery/i, 'battery'],
  [/long message/i, '📜'],
  [/swim/i, '🏊'],
  [/fun day/i, '🎡'],
  // Chats about plans and things
  [/played really hard|unlucky/i, '💪'],
  [/score|football|match/i, 'soccer-ball'],
  [/tuesday/i, '📅'],
  [/film|cinema/i, '🎬'],
  [/volcano|erupt/i, '🌋'],
  [/play games/i, '🎮'],
  [/drawing|draw one/i, '🎨'],
  [/sit next to me/i, '💺'],
  [/lunch/i, '🍽️'],
  [/classroom door/i, 'door'],
  [/🍕|pizza/i, '🍕'],
  [/its name/i, '🏷️'],
  [/meet him/i, '🐶'],
  [/shoes/i, 'shoe'],
  [/sea\b|seaside/i, '🌊'],
  [/shells/i, 'shell'],
  [/pencil/i, 'pencil'],
  [/hungry/i, '😋'],
  [/\bcat\b|scaredy/i, '🐱'],
  [/trains/i, 'train'],
  [/did it hurt/i, '🩹'],
  [/swings/i, 'swing'],
  [/pillow/i, 'pillow'],
  [/car\b/i, '🚗'],
  // The afternoon planner
  [/snack/i, 'apple'],
  [/homework/i, 'workbook'],
  [/shower/i, 'shower'],
  [/pack bag/i, 'backpack'],
  [/wrap the present/i, 'present'],
  [/make a card/i, 'card'],
  [/tidy/i, 'broom'],
  [/walk the dog/i, '🐕'],
  [/piano/i, 'piano'],
  [/grandma/i, '👵'],
  [/birthday party/i, 'cake'],
  [/library/i, '📚'],
  [/dinner/i, '🍽️']
];

/** The picture for a sentence or label, or '' when nothing fits (a translated text uses its English). */
export function picOf(text) {
  const en = sourceOf(text);
  for (const [re, p] of PIC_WORDS) if (re.test(en)) return p;
  return '';
}

/** A picture tile drawn from SVG shapes (for words a library picture cannot show, like “small”). */
export const svgTile = (shapes, cls = '', viewBox = '0 0 40 40') =>
  `<span class="tok ${esc(cls)}" aria-hidden="true"><svg viewBox="${viewBox}">${shapes}</svg></span>`;

const GREY = '#9aa6b2',
  LINE = '#2e3a3f';
/** How many: a row of dots. */
export const countTile = (n, cls = '') =>
  svgTile(
    Array.from(
      { length: n },
      (_, i) =>
        `<circle cx="${20 + (i - (n - 1) / 2) * 11}" cy="20" r="4.5" fill="${GREY}" stroke="${LINE}" stroke-width="1.5"/>`
    ).join(''),
    cls
  );
/** Big or small: the same grey ball, large or little, on the ground line. */
export const sizeTile = (size, cls = '') => {
  const r = size === 'big' ? 13 : 6;
  return svgTile(
    `<path d="M4 34H36" stroke="${LINE}" stroke-width="1.5"/><circle cx="20" cy="${34 - r}" r="${r}" fill="${GREY}" stroke="${LINE}" stroke-width="1.5"/>`,
    cls
  );
};
/** A colour: a paint blob in that colour. */
export const colourTile = (fill, cls = '') =>
  svgTile(`<circle cx="20" cy="20" r="13" fill="${fill}" stroke="${LINE}" stroke-width="2"/>`, cls);
/** A pattern: stripes, dots or stars on a grey card. */
export function markTile(mark, cls = '') {
  let m = '';
  if (mark === 'stripes')
    m = [14, 20, 26].map(y => `<path d="M9 ${y}H31" stroke="#fff" stroke-width="3"/>`).join('');
  if (mark === 'dots')
    m = [
      [14, 14],
      [26, 14],
      [14, 26],
      [26, 26]
    ]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff"/>`)
      .join('');
  if (mark === 'stars')
    m = [
      [15, 15],
      [25, 26]
    ]
      .map(
        ([x, y]) =>
          `<path d="M${x} ${y - 5}L${x + 1.6} ${y - 1.5}L${x + 5} ${y - 1.2}L${x + 2.4} ${y + 1.2}L${x + 3.2} ${y + 5}L${x} ${y + 3}L${x - 3.2} ${y + 5}L${x - 2.4} ${y + 1.2}L${x - 5} ${y - 1.2}L${x - 1.6} ${y - 1.5}Z" fill="#ffe27a" stroke="${LINE}" stroke-width=".8"/>`
      )
      .join('');
  return svgTile(
    `<rect x="6" y="6" width="28" height="28" rx="5" fill="#6f7f8f" stroke="${LINE}" stroke-width="2"/>${m}`,
    cls
  );
}
