// Short sounds and little instruments made with Web Audio (no files). Off when the grown-up turns
// sounds off. Phones only allow sound after a touch, so the first touch anywhere "unlocks" it. On
// iPhones and iPads, web sounds are silenced by the ring/silent switch unless the page says it plays
// media (navigator.audioSession, Safari 16.4+); older iPhones still follow the switch.
import { getState } from './store.js';

let ctx = null,
  out = null;
function audio() {
  if (ctx) {
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }
  const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
  if (!AC) return null;
  try {
    if (navigator.audioSession) navigator.audioSession.type = 'playback';
  } catch {}
  ctx = new AC();
  // A gentle compressor lets the instruments be louder without crackling when many play at once.
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -14;
  comp.ratio.value = 4;
  out = ctx.createGain();
  out.gain.value = 0.9;
  out.connect(comp).connect(ctx.destination);
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}

/** Called on the first touch or key press, so later sounds are allowed to play. */
export function unlockSound() {
  const c = audio();
  if (!c) return;
  try {
    const b = c.createBuffer(1, 1, 22050),
      s = c.createBufferSource();
    s.buffer = b;
    s.connect(c.destination);
    s.start(0);
  } catch {}
}
try {
  const once = () => {
    unlockSound();
    removeEventListener('pointerdown', once, true);
    removeEventListener('keydown', once, true);
  };
  addEventListener('pointerdown', once, true);
  addEventListener('keydown', once, true);
} catch {}

export const soundsOn = () => !!getState().child.sounds;

// One voice of an instrument: an oscillator (plus overtones) with a quick attack and a soft decay.
function voice(c, f, t, { type = 'sine', gain = 0.3, dur = 0.5, partials = [], sweep = 0 }) {
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  g.connect(out);
  [[1, 1], ...partials].forEach(([mult, level]) => {
    const o = c.createOscillator(),
      pg = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f * mult, t);
    if (sweep) o.frequency.exponentialRampToValueAtTime(Math.max(30, f * mult * sweep), t + dur);
    pg.gain.value = level;
    o.connect(pg).connect(g);
    o.start(t);
    o.stop(t + dur + 0.05);
  });
}

function noise(c, t, { dur = 0.12, gain = 0.25, freq = 1800 } = {}) {
  const len = Math.floor(c.sampleRate * dur),
    b = c.createBuffer(1, len, c.sampleRate),
    d = b.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const s = c.createBufferSource(),
    f = c.createBiquadFilter(),
    g = c.createGain();
  s.buffer = b;
  f.type = 'bandpass';
  f.frequency.value = freq;
  g.gain.value = gain;
  s.connect(f).connect(g).connect(out);
  s.start(t);
}

// The friends' instruments in the music circle. Each has its own sound, so the child can hear who
// is playing.
export const INSTRUMENTS = {
  marimba: (c, f, t) =>
    voice(c, f, t, {
      gain: 0.42,
      dur: 0.6,
      partials: [
        [4, 0.25],
        [10, 0.06]
      ]
    }),
  bell: (c, f, t) =>
    voice(c, f * 2, t, {
      gain: 0.24,
      dur: 1.4,
      partials: [
        [2.76, 0.35],
        [5.4, 0.15],
        [8.9, 0.06]
      ]
    }),
  flute: (c, f, t) => voice(c, f * 2, t, { type: 'sine', gain: 0.3, dur: 0.55, partials: [[2, 0.12]] }),
  guitar: (c, f, t) =>
    voice(c, f, t, {
      type: 'triangle',
      gain: 0.4,
      dur: 0.8,
      partials: [
        [2, 0.3],
        [3, 0.12]
      ]
    }),
  trumpet: (c, f, t) => voice(c, f, t, { type: 'sawtooth', gain: 0.12, dur: 0.5, partials: [[2, 0.3]] }),
  sax: (c, f, t) =>
    voice(c, f, t, {
      type: 'square',
      gain: 0.1,
      dur: 0.6,
      partials: [
        [2, 0.4],
        [3, 0.1]
      ]
    }),
  violin: (c, f, t) =>
    voice(c, f * 2, t, { type: 'sawtooth', gain: 0.09, dur: 0.8, partials: [[1.003, 0.8]] }),
  banjo: (c, f, t) =>
    voice(c, f * 2, t, {
      type: 'triangle',
      gain: 0.4,
      dur: 0.35,
      partials: [
        [3, 0.3],
        [5, 0.1]
      ]
    }),
  drum: (c, f, t) => {
    voice(c, 160, t, { gain: 0.7, dur: 0.35, sweep: 0.35 });
    noise(c, t, { dur: 0.08, gain: 0.18, freq: 900 });
  },
  piano: (c, f, t) =>
    voice(c, f, t, {
      type: 'triangle',
      gain: 0.42,
      dur: 0.9,
      partials: [
        [2, 0.4],
        [3, 0.15],
        [4, 0.08]
      ]
    })
};

function play(notes, inst = 'marimba', gap = 0.09) {
  if (!soundsOn()) return;
  const c = audio();
  if (!c) return;
  try {
    notes.forEach((f, i) => INSTRUMENTS[inst](c, f, c.currentTime + 0.02 + i * gap));
  } catch {}
}

// A pentatonic scale, so any notes played together sound pleasant (used by the music circle).
export const SCALE = [262, 294, 330, 392, 440, 523, 587, 659, 784, 880];
export const sound = {
  tap: () => play([880], 'flute'),
  right: () => play([523, 659, 784], 'marimba', 0.08),
  again: () => play([392, 330], 'guitar', 0.12),
  token: () => play([784, 1047], 'bell', 0.08),
  finish: () => play([523, 659, 784, 1047, 1319], 'marimba', 0.1),
  pop: () => play([700 + Math.random() * 500], 'flute'),
  note: (i, inst = 'marimba') => play([SCALE[((i % SCALE.length) + SCALE.length) % SCALE.length]], inst),
  instrument: (inst, f) => play([f], inst)
};
