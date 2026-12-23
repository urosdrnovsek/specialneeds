// Languages. The play app is written in English; every other language is a file of translations
// (dist/locales/<code>.json, built from i18n/<code>/*.tsv by scripts/build-next.cjs) loaded when that
// language is chosen. The eight languages are the ones offered across urosedu.com.
//
//   tr('Well done!')                       a fixed text
//   tr('Hello, {name}!', { name })         a text with named values
//   tr`Teddy has ${a} and wants ${b}.`     the same, written as a template (key "Teddy has {0} and wants {1}.")
//   trn(n, '{n} star', '{n} stars')        a count: each language chooses its own plural form
//   N('…')                                 marks a text that is stored in English and shown with tr(value)
//   localize(TABLE, ['title', 'why'])      translates those fields of a data table in place, now and
//                                          whenever the language changes (the English is kept)
//
// A text with no translation yet is shown in English. scripts/i18n.cjs lists every text, and
// tests/i18n.cjs checks that each language has all of them.
import { Raw, esc, flatten } from './html.js';

// The version stamp of each finished language file, written in by the build (see
// scripts/build-next.cjs). A language whose translation is not finished has none and is not offered.
// eslint-disable-next-line no-undef
const STAMPS = {
  ...(typeof __LOCALES__ !== 'undefined' ? __LOCALES__ : {}),
  // tests/i18n-browser.cjs offers a language before its translation is finished
  ...(globalThis.__testLocales || {})
};

const ALL_LANGS = [
  // tts: false — the browsers' built-in voices for this language do not sound good enough yet, so the
  // app does not use a computer voice in it (a grown-up's own recordings still play).
  { code: 'sl', name: 'Slovenščina', voice: 'sl-SI', tts: false },
  { code: 'en', name: 'English', voice: 'en-GB' },
  { code: 'de', name: 'Deutsch', voice: 'de-DE' },
  { code: 'fr', name: 'Français', voice: 'fr-FR' },
  { code: 'es', name: 'Español', voice: 'es-ES' },
  { code: 'ro', name: 'Română', voice: 'ro-RO', tts: false },
  { code: 'sk', name: 'Slovenčina', voice: 'sk-SK', tts: false },
  { code: 'hr', name: 'Hrvatski', voice: 'hr-HR', tts: false }
];
/** The languages offered: English and every language whose translation is finished. */
export const LANGS = ALL_LANGS.filter(l => l.code === 'en' || STAMPS[l.code]);
export const isLang = code => LANGS.some(l => l.code === code);

let current = 'en',
  texts = {},
  words = {},
  natural = {},
  forms = {},
  missed = null,
  rules = null;
const listeners = new Set();

export const lang = () => current;
export const langInfo = (code = current) => ALL_LANGS.find(l => l.code === code) || ALL_LANGS[1];
/** False in a language whose computer voices are not good enough to use (see ALL_LANGS). */
export const computerVoice = (code = current) => langInfo(code).tts !== false;
/** The privacy notice, in the app's language. */
export const privacyHref = () => 'privacy.html?lang=' + current;
/** True in English, where the reading games (built on English spelling) are offered. */
export const english = () => current === 'en';

/**
 * The language a visit starts in: ?lang=xx, then the saved one, then the page's own (sl.html and the
 * other languages' pages), then the browser's languages, then English.
 */
export function startLang(saved) {
  const asked = /[?&]lang=([a-z]{2})\b/.exec(globalThis.location?.search || '')?.[1];
  if (asked && isLang(asked)) return asked;
  if (saved && isLang(saved)) return saved;
  const page = globalThis.document?.documentElement?.lang;
  if (page && page !== 'en' && isLang(page)) return page;
  const prefs = globalThis.navigator?.languages || [globalThis.navigator?.language || ''];
  for (const p of prefs) {
    const code = String(p).slice(0, 2).toLowerCase();
    if (isLang(code)) return code;
  }
  return 'en';
}

function fill(text, values) {
  if (!values) return text;
  let markup = false;
  const parts = String(text).split(/\{(\w+)\}/);
  const out = parts.map((part, i) => {
    if (i % 2 === 0) return part;
    const v = values[part];
    if (v === undefined) return '{' + part + '}';
    if (v instanceof Raw || Array.isArray(v)) markup = true;
    return v;
  });
  if (!markup) return out.map((p, i) => (i % 2 && (p === null || p === false) ? '' : p)).join('');
  // A value given as markup (raw() or html``) keeps its markup; the words around it are escaped.
  return new Raw(out.map((p, i) => (i % 2 === 0 ? esc(p) : flatten(p))).join(''));
}

// ---------- sentences built around a word ----------
// "Find the {0}." cannot be put into most languages word for word: the word itself changes (sl žoga →
// "Poišči žogo", de Ball → "Finde den Ball"). i18n/<code>/natural/sentences.tsv holds the natural sentence with
// the form it needs ({0:acc}), and natural/forms.tsv the forms of each word. If a word has no such
// form, the plain translation ("Poišči: žoga") is used instead, so a sentence is never half right.
// A form name with a capital ({0:Acc}) starts the sentence with a capital letter.
const FORM = /^((?:\s*<[^>]*>)*\s*)([^<>]*?)((?:\s*<\/\w+>)*\s*)$/;
function inflect(value, form) {
  const m = FORM.exec(value instanceof Raw ? flatten(value) : String(value ?? ''));
  if (!m) return null;
  const w = m[2].replace(/\u00ad/g, '');
  // {0:Word}: the word as it is, with a capital at the start of a sentence.
  const known = forms[w] || forms[w.toLowerCase()] || forms[w.slice(0, 1).toLowerCase() + w.slice(1)];
  let out = form === 'Word' ? w : known?.[form[0].toLowerCase() + form.slice(1)];
  if (!out) return null;
  if (form[0] !== form[0].toLowerCase()) out = out[0].toUpperCase() + out.slice(1);
  return value instanceof Raw ? new Raw(m[1] + esc(out) + m[3]) : m[1] + out + m[3];
}
/**
 * A word after a number ("5 apples"): the form it takes there (`xone`, `xtwo`, `xfew`, `xother`), or null.
 * object: the counted things are the object of the sentence (sl "imaš 1 žogo"): `yone`… where that differs.
 */
export function counted(n, value, object = false) {
  if (current === 'en') return null;
  rules ||= new Intl.PluralRules(current);
  const count = rules.select(n);
  const got = (object ? inflect(value, 'y' + count) : null) ?? inflect(value, 'x' + count);
  if (got === null) missed?.('{n} {thing}', 'x' + count, value);
  return got;
}
/** The same, with the word as it is when it has no such form. */
export const countWord = (n, value, object) => counted(n, value, object) ?? value;
/** The natural sentence for this text, or null if there is none or a word in it has no such form. */
function sentence(key, values) {
  const text = natural[key];
  if (!text) return null;
  const all = { ...values };
  let whole = true;
  const plain = text.replace(/\{(\w+):(\w+)\}/g, (_, name, form) => {
    const got = inflect(all[name], form);
    if (got === null) {
      whole = false;
      missed?.(key, form, all[name]);
    }
    all[name + '_' + form] = got;
    return '{' + name + '_' + form + '}';
  });
  return whole ? fill(plain, all) : null;
}
/** For tests: calls fn(text, form, word) whenever a word has no form a natural sentence needs. */
export const watchForms = fn => (missed = fn);

/** The text in the current language. Also usable as a template tag: tr`Find the ${thing}`. */
export function tr(text, values) {
  if (Array.isArray(text) && text.raw) {
    const strings = text,
      args = [...arguments].slice(1),
      key = strings.reduce((k, s, i) => k + s + (i < args.length ? '{' + i + '}' : ''), '');
    return sentence(key, args) ?? fill(texts[key] ?? key, Object.assign({}, args));
  }
  const found = texts[text];
  return sentence(text, values) ?? fill(typeof found === 'string' ? found : text, values);
}

let back = null;
/**
 * The English a shown text was translated from (the text itself in English, or when it is not a
 * translation). For lookups that are written in English, such as the picture for a task's name.
 */
export function sourceOf(text) {
  if (current === 'en' || typeof text !== 'string') return text;
  if (!back) {
    back = new Map();
    for (const [en, t] of Object.entries(texts)) if (typeof t === 'string' && !back.has(t)) back.set(t, en);
  }
  return back.get(text) ?? text;
}

/** A name used inside a sentence: its first letter in lower case (German keeps its capitals). */
export const lowerFirst = w => (!w || current === 'de' ? w || '' : w[0].toLowerCase() + w.slice(1));

/** Marks a text for the list of translations where it is kept in English and translated later, with
 * tr(value), when it is shown (for example a reason the code also compares). */
export const N = text => text;

/** A count. In English the first form is for 1; other languages pick their own forms (one, two, few…). */
export function trn(n, one, other, values = {}) {
  const all = { n, ...values },
    found = texts[other];
  if (found && typeof found === 'object') {
    rules ||= new Intl.PluralRules(current);
    const form = rules.select(n);
    return fill(found[form] ?? found.other, all);
  }
  return fill(n === 1 ? one : other, all);
}

/** A word picture's name in the current language (the English label when it has no translation). */
export const word = (id, english) => words[id] || english;

// ---------- data tables ----------
/** A string in a table that reads as words to show or say (not an id, class name or drawing). */
export const isProse = s =>
  typeof s === 'string' &&
  /\p{L}{2}/u.test(s) &&
  !/[<>=\\]|^\s*[.#\[]|^M[\d.-]|https?:/.test(s) &&
  !/[{}]/.test(s.replace(/\{\w+\}/g, '')) &&
  !/^[a-z]+[A-Z]\w*$/.test(s) &&
  // lower-case words: a phrase ("under the bed", "top shelf"), not an id ("top-shelf")
  (!/^[a-z0-9][a-z0-9-]*(\s[a-z0-9][a-z0-9-]*)*$/.test(s.trim()) ||
    (/\s/.test(s.trim()) && (PHRASE.test(s) || /^[a-z]+( [a-z]+)+$/.test(s.trim()))));
const PHRASE =
  /(?<![\w-])(the|a|an|to|of|in|on|under|behind|next|and|or|is|are|it|my|your|his|her|their|with|for|at|up|out|into|from|by|not|no|me|you|we|they|this|that|some|more|one|two|three)(?![\w-])/;
// In a table localized with '*', these fields are words to show even when they are one short word.
export const NAMES = ['name', 'one', 'many', 'title', 'label', 'word', 'text', 'the', 'noun'];
const tables = [];
function apply(entry) {
  const { table, fields, originals, skip } = entry;
  if (skip === true) return;
  const walk = (node, path) => {
    if (Array.isArray(node)) node.forEach((x, i) => visit(node, i, x, path));
    else if (node && typeof node === 'object') {
      if (typeof skip === 'function' && skip(node)) return;
      for (const k of Object.keys(node)) visit(node, k, node[k], path);
    }
  };
  const visit = (parent, key, shown, path) => {
    const here = typeof key === 'number' ? path : key;
    // Whether a string is translated is decided by its English, not by what an earlier language put there
    // (fr "gourde", one short word, does not read as words to show; "water bottle" does).
    const value = originals.get(parent)?.[key] ?? shown;
    if (typeof value === 'string') {
      // '#1': the second item of each list (for tables of [id, name, about] rows).
      if (
        fields === '*'
          ? !isProse(value) && !NAMES.includes(here)
          : !fields.includes(here) && !(typeof key === 'number' && fields.includes('#' + key))
      )
        return;
      if (!originals.has(parent)) originals.set(parent, {});
      const saved = originals.get(parent);
      if (!(key in saved)) saved[key] = value;
      const en = saved[key];
      const found = texts[en];
      parent[key] = typeof found === 'string' ? found : en;
    } else if (value && typeof value === 'object') walk(value, here);
  };
  walk(table, '');
}
/**
 * Translates the named fields of a data table in place (fields '*': every string that reads as words) (at any depth; a list under a named field counts
 * as that field; '#1' names the second item of every list, for tables of [id, name, about] rows). Called once when the table is defined; it is translated again whenever the language
 * changes. The English is kept, so switching back restores it.
 * skip: true for a table only the English-only reading games use, or a test (entry => true) for the
 * entries that stay in English (they are not offered in other languages).
 */
export function localize(table, fields, { skip } = {}) {
  const entry = { table, fields, skip, originals: new WeakMap() };
  // scripts/i18n.cjs reads where each table was localized, to tell translators where its texts are used.
  if (typeof __I18N_EXTRACT__ !== 'undefined') entry.stack = new Error().stack;
  tables.push(entry);
  if (current !== 'en') apply(entry);
  return table;
}
/** Every data table and its fields, for scripts/i18n.cjs. */
export const localizedTables = () =>
  tables.map(({ table, fields, skip, stack }) => ({ table, fields, skip, stack }));

// ---------- loading a language ----------
export function onLangChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** Uses these translations (for tests and for the loader below). */
export function useTexts(code, data = {}) {
  current = isLang(code) ? code : 'en';
  texts = current === 'en' ? {} : data.texts || {};
  words = current === 'en' ? {} : data.words || {};
  natural = current === 'en' ? {} : data.natural || {};
  forms = current === 'en' ? {} : data.forms || {};
  rules = null;
  back = null;
  for (const entry of tables) apply(entry);
  try {
    document.documentElement.lang = current;
  } catch {}
  for (const fn of listeners) fn(current);
}

/**
 * Loads and switches to a language. Resolves once the texts are in use. If the file cannot be loaded
 * (offline before it was saved, say), the app stays in English and resolves false.
 */
export async function setLang(code) {
  if (!isLang(code) || code === 'en') {
    useTexts('en');
    return true;
  }
  try {
    const stamp = STAMPS[code];
    const res = await fetch(`locales/${code}.json${stamp ? '?v=' + stamp : ''}`);
    if (!res.ok) throw Error(res.status);
    useTexts(code, await res.json());
    return true;
  } catch {
    useTexts('en');
    return false;
  }
}
