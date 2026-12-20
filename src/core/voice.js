// Speaks instructions, words and praise. A grown-up's own recording (made on this device) is used
// when one exists for the phrase; otherwise one of the browser's voices that run on this device
// (never an online voice, which would send the words to its provider). Nothing is sent anywhere.
import { getMedia, getState } from './store.js';
import { lang, langInfo, onLangChange, computerVoice } from './i18n.js';

let current = null;
let ticket = 0; // a newer say() or stop() cancels speech that is still waiting for the voice list
// A recording is found by its words. English keys keep their original form (so recordings made before
// other languages arrived still play); other languages keep their own letters and carry the language.
// A soft hyphen (U+00AD) only marks where a long translated word may break on screen: it is never spoken
// and never part of a recording's name.
const plain = text => String(text).replace(/\u00ad/g, '');
const key = text =>
  lang() === 'en'
    ? 'voice:' +
      String(text)
        .toLowerCase()
        .replace(/[^a-z0-9 ]/g, '')
        .trim()
    : 'voice:' +
      lang() +
      ':' +
      String(text)
        .toLowerCase()
        .replace(/[^\p{L}\p{N} ]/gu, '')
        .trim();
export const voiceKey = key;

export function stop() {
  ticket++;
  try {
    current?.pause();
  } catch {}
  current = null;
  try {
    globalThis.speechSynthesis?.cancel();
  } catch {}
}

/** say('Find the cup!') — speaks if voice is on. Returns a promise that settles when speech ends. */
export function say(text, { force = false } = {}) {
  const child = getState().child;
  if (text) text = plain(text);
  if (!text || (!child.voice && !force)) return Promise.resolve();
  stop();
  const clip = getMedia()[key(text)];
  if (clip) {
    return new Promise(resolve => {
      const audio = new Audio(clip);
      current = audio;
      audio.onended = audio.onerror = () => resolve();
      audio.play().catch(() => resolve());
    });
  }
  const synth = globalThis.speechSynthesis;
  if (!synth || typeof SpeechSynthesisUtterance !== 'function') return Promise.resolve();
  // Browsers load their voice list late. Speaking before it arrives uses the device default, which is
  // often a man's voice, so wait for the list (briefly) and then choose.
  const mine = ticket;
  return voicesReady().then(
    () =>
      new Promise(resolve => {
        if (mine !== ticket) return resolve();
        const voice = chooseVoice();
        // No voice on this device: stay silent (the words are on the screen) rather than let the
        // browser pick its default, which can be an online voice.
        if (!voice) return resolve();
        const u = new SpeechSynthesisUtterance(String(text));
        u.voice = voice;
        u.lang = voice.lang;
        // A little slower than the browser default, at the voice's own pitch (a lowered pitch sounds odd).
        u.rate = child.rate || 0.95;
        u.pitch = 1;
        u.volume = 0.9;
        u.onend = u.onerror = () => resolve();
        try {
          synth.speak(u);
        } catch {
          resolve();
        }
        setTimeout(resolve, 9000); // never wait forever on a missing voice
      })
  );
}

/** Resolves when the browser's voice list is there, or after 1.5 s if it never comes. */
function voicesReady() {
  if (localVoices().length) return Promise.resolve();
  return new Promise(resolve => {
    const done = () => {
      clearTimeout(timer);
      globalThis.speechSynthesis?.removeEventListener?.('voiceschanged', done);
      resolve();
    };
    const timer = setTimeout(done, 1500);
    try {
      globalThis.speechSynthesis?.addEventListener?.('voiceschanged', done);
    } catch {}
  });
}

// ---------- choosing a calm, natural woman's voice ----------
// Only the device's own voices are used (see localVoices). The natural ("neural", "enhanced", "premium") women's voices
// sound far less robotic than the defaults, so they are chosen first. A grown-up can pick another
// voice in Child settings (child.voiceName).
const WOMEN =
  /female|woman|samantha|serena|kate|martha|libby|sonia|maisie|hazel|susan|jenny|aria|emma|ava|allison|karen|moira|tessa|fiona|victoria|zira|catherine|natasha|clara|joanna|amy|olivia|siri.*voice 2|google uk english female|google us english/i;
const MEN =
  /\bmale\b|daniel|alex\b|fred|arthur|oliver|rishi|george|ryan|guy|thomas|aaron|gordon|lee\b|james|david|mark|brian|eddy|reed|rocko|grandpa|ralph|albert|junior/i;
const NATURAL = /natural|neural|enhanced|premium|siri/i;
const NOVELTY =
  /bad news|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|organ|superstar|trinoids|whisper|zarvox|bahh|wobble/i;

/**
 * Voices for the app's language that run on this device. Only voices the browser marks as local
 * (`localService`) are used: some browsers also offer online voices (for example Google's in Chrome, or
 * Microsoft's "Online (Natural)" ones in Edge) that send the spoken text to the voice provider. Those
 * are never chosen, listed or used as a fallback. With no voice for the language, the app is silent.
 */
export function localVoices() {
  // Some languages have no computer voice in the app at all (see computerVoice in core/i18n.js).
  if (!computerVoice()) return [];
  const prefix = new RegExp('^' + lang() + '([-_]|$)', 'i');
  try {
    return (globalThis.speechSynthesis?.getVoices() || []).filter(
      v => v.localService === true && prefix.test(v.lang) && !NOVELTY.test(v.name)
    );
  } catch {
    return [];
  }
}

function score(v) {
  let n = 0;
  if (WOMEN.test(v.name)) n += 40;
  if (MEN.test(v.name)) n -= 100;
  if (NATURAL.test(v.name)) n += 30;
  // The language's own country first (en-GB, sl-SI, de-DE…), then the nearest English ones.
  if (v.lang.replace('_', '-').toLowerCase() === langInfo().voice.toLowerCase()) n += 8;
  else if (/^en[-_](us|au|ie|ca|nz)/i.test(v.lang)) n += 4;
  if (/google/i.test(v.name)) n += 6;
  if (/compact|espeak/i.test(v.name)) n -= 20;
  return n;
}

let cached = null;
function chooseVoice(wanted = getState().child.voiceName) {
  const voices = localVoices();
  if (!voices.length) return null;
  if (wanted) {
    const own = voices.find(v => v.name === wanted);
    if (own) return own;
  }
  if (cached && voices.includes(cached)) return cached;
  cached = [...voices].sort((a, b) => score(b) - score(a))[0];
  return cached;
}
/** The voice used when the grown-up has not chosen one. */
export const bestVoiceName = () => chooseVoice('')?.name || '';
try {
  globalThis.speechSynthesis?.addEventListener?.('voiceschanged', () => (cached = null));
} catch {}
onLangChange(() => (cached = null));

/** True if the grown-up has recorded any words in the current language. */
export const hasRecordings = () => {
  const own = lang() === 'en' ? /^voice:(?![a-z]{2}:)/ : new RegExp('^voice:' + lang() + ':');
  return Object.keys(getMedia()).some(k => own.test(k));
};
/** True if turning the voice on can make the app speak: a computer voice, or the grown-up's recordings. */
export const canBeHeard = () => computerVoice() || hasRecordings();

export const canSpeak = () => typeof SpeechSynthesisUtterance === 'function' && !!globalThis.speechSynthesis;

/** Records up to `seconds` of the grown-up's voice and returns a small data: URL. */
export async function record(seconds = 3) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const chunks = [];
  const recorder = new MediaRecorder(stream);
  recorder.ondataavailable = e => chunks.push(e.data);
  const done = new Promise(resolve => (recorder.onstop = resolve));
  recorder.start();
  setTimeout(() => recorder.stop(), seconds * 1000);
  await done;
  stream.getTracks().forEach(t => t.stop());
  const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
  return new Promise(resolve => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(blob);
  });
}
