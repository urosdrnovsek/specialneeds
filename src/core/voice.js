// Speaks instructions, words and praise. A grown-up's own recording (made on this device) is used
// when one exists for the phrase; otherwise the browser's voice. Nothing is sent anywhere.
import { getMedia, getState } from './store.js';

let current = null;
const key = text =>
  'voice:' +
  String(text)
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, '')
    .trim();
export const voiceKey = key;

export function stop() {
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
  return new Promise(resolve => {
    const u = new SpeechSynthesisUtterance(String(text));
    u.lang = 'en-GB';
    u.rate = child.rate || 0.9;
    u.pitch = 1.05;
    u.onend = u.onerror = () => resolve();
    try {
      synth.speak(u);
    } catch {
      resolve();
    }
    setTimeout(resolve, 6000); // never wait forever on a missing voice
  });
}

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
