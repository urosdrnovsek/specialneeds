// Small helpers shared by the engine and the screens.
export const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
export const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
/** A pause for a person to look (a finished scene, the "Next" card). Browser tests set
 * `window.__pace` (between 0 and 1) to shorten these pauses; it can never make them longer. */
export const pause = ms =>
  sleep(ms * (typeof window !== 'undefined' && window.__pace > 0 && window.__pace < 1 ? window.__pace : 1));
export const reducedMotion = () =>
  document.documentElement.dataset.motion === 'reduce' ||
  (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches);

/** Seeded random numbers, so a session can be rebuilt the same way in tests. */
export function rng(seed = Date.now()) {
  let x = (Math.abs(Math.floor(seed)) % 2147483646) + 1;
  const next = () => (x = (x * 16807) % 2147483647) / 2147483647;
  return {
    next,
    int: n => Math.floor(next() * n),
    pick: list => list[Math.floor(next() * list.length)],
    shuffle(list) {
      const a = [...list];
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(next() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    }
  };
}

export const today = (t = Date.now()) => new Date(t).toISOString().slice(0, 10);
export const unique = list => [...new Set(list)];
