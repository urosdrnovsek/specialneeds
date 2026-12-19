// The shared visual vocabulary for the actions every game has: the same drawn picture and the same word
// wherever the action appears, so a child who learns Break in one game finds it at once in the next.
// The toolbar keeps them in the same places: Help, Again, Break and Finished always first and in that
// order; Change my answer and Something else follow them in games where they make sense.
import { localize } from '../core/i18n.js';
import { html, raw } from '../core/html.js';

const INK = '#2e3a3f';
const pic = body => `<svg viewBox="0 0 32 32" aria-hidden="true" class="action-pic">${body}</svg>`;

export const ACTIONS = {
  help: {
    word: 'Help',
    // A raised open hand.
    pic: pic(
      `<path d="M11 29C8 27.5 7 25.5 5.6 22.4L3.7 18.6C3.1 17.3 4.5 15.9 5.8 16.7L9 19V8.6C9 6.7 12 6.7 12 8.6V15V5.6C12 3.7 15 3.7 15 5.6V15V6.6C15 4.7 18 4.7 18 6.6V15.5V9.2C18 7.3 21 7.3 21 9.2V20C21 25 18.6 29 15 29Z" fill="#f6d3b3" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`
    )
  },
  again: {
    word: 'Again',
    // A circle arrow: go round once more.
    pic: pic(
      `<path d="M25.5 16.5A9.5 9.5 0 1 1 22 8.8" fill="none" stroke="#2c5aa8" stroke-width="3.6" stroke-linecap="round"/><path d="M24.6 3.6L23.6 10.2L17.2 9.4" fill="none" stroke="#2c5aa8" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`
    )
  },
  break: {
    word: 'Break',
    // A soft cloud.
    pic: pic(
      `<path d="M8.5 25H24A5.2 5.2 0 0 0 24.4 14.6A7.4 7.4 0 0 0 10.4 12.6A6.2 6.2 0 0 0 8.5 25Z" fill="#fff" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 20H20" stroke="#9ec9e8" stroke-width="2" stroke-linecap="round"/>`
    )
  },
  change: {
    word: 'Change my answer',
    // A curved arrow going back.
    pic: pic(
      `<path d="M9 13H20A7 7 0 0 1 20 27H13" fill="none" stroke="#b5561c" stroke-width="3.6" stroke-linecap="round"/><path d="M14 7L8 13L14 19" fill="none" stroke="#b5561c" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`
    )
  },
  else: {
    word: 'Something else',
    // A speech bubble with three dots: “not these, something else”.
    pic: pic(
      `<path d="M5 7.5A3.5 3.5 0 0 1 8.5 4H23.5A3.5 3.5 0 0 1 27 7.5V18.5A3.5 3.5 0 0 1 23.5 22H14L8 27.5V22H8.5A3.5 3.5 0 0 1 5 18.5Z" fill="#e9e2fb" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><circle cx="10.5" cy="13" r="2" fill="#6a4fb5"/><circle cx="16" cy="13" r="2" fill="#6a4fb5"/><circle cx="21.5" cy="13" r="2" fill="#6a4fb5"/>`
    )
  },
  finished: {
    word: 'Finished',
    // A tick in a green circle.
    pic: pic(
      `<circle cx="16" cy="16" r="13" fill="#4f9d4a" stroke="${INK}" stroke-width="2"/><path d="M9.5 16.5L14 21L22.5 11.8" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`
    )
  }
};

export const actionPic = name => raw(ACTIONS[name].pic);
/** The picture and the word, for a button's content. */
export const actionLabel = name => html`${raw(ACTIONS[name].pic)}<span>${ACTIONS[name].word}</span>`;
localize(ACTIONS, ['word']);
