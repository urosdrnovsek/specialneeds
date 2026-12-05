// Age groups. The games stay the same games, but older children get harder versions (more things to
// find, longer chains, counting on and adding) and their own stories (losing a game, a new pupil at
// lunch, a test tomorrow). A grown-up chooses the group; without a choice it follows the child's age.
export const BANDS = [
  { id: '3-5', name: '3–5', about: 'Short, simple games with lots of pictures' },
  { id: '5-8', name: '5–8', about: 'More to find and remember, counting on, school stories' },
  { id: '8-12', name: '8–12', about: 'Harder puzzles, adding, and real-life moments for older children' }
];
export function bandOf(child = {}) {
  if (BANDS.some(b => b.id === child.band)) return child.band;
  const n = parseInt(child.age, 10);
  if (n >= 9) return '8-12';
  if (n >= 6) return '5-8';
  return '3-5';
}
/** 0 for 3–5, 1 for 5–8, 2 for 8–12: how much harder a game gets. */
export const bandStep = child => BANDS.findIndex(b => b.id === bandOf(child));
