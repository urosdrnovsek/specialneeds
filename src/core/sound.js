// Short, soft sounds made with Web Audio (no files). Off when the grown-up turns sounds off.
import { getState } from './store.js';

let ctx = null;
function tone(notes, { dur = 0.14, gap = 0.08, type = 'sine', gain = 0.12 } = {}) {
  if (!getState().child.sounds) return;
  try {
    ctx ||= new (globalThis.AudioContext || globalThis.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    notes.forEach((f, i) => {
      const o = ctx.createOscillator(),
        g = ctx.createGain(),
        t = ctx.currentTime + i * gap;
      o.type = type;
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(gain, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + dur + 0.03);
    });
  } catch {}
}
// A pentatonic scale, so any notes played together sound pleasant (used by the music circle).
export const SCALE = [262, 294, 330, 392, 440, 523, 587, 659, 784, 880];
export const sound = {
  tap: () => tone([660], { dur: 0.05, gain: 0.05, type: 'triangle' }),
  right: () => tone([523, 659, 784], { dur: 0.16, gap: 0.07 }),
  again: () => tone([392, 349], { dur: 0.14, gap: 0.1, gain: 0.07, type: 'triangle' }),
  token: () => tone([784, 1047], { dur: 0.12, gap: 0.06 }),
  finish: () => tone([523, 659, 784, 1047, 1319], { dur: 0.22, gap: 0.09 }),
  pop: () => tone([900 + Math.random() * 300], { dur: 0.06, gain: 0.08, type: 'triangle' }),
  note: i => tone([SCALE[i % SCALE.length]], { dur: 0.35, gain: 0.1, type: 'triangle' })
};
