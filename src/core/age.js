// Age groups. Older children get their own games with their own look (Explorer for 5–8, Mission lab
// for 8–12, see data/bandgoals.js); the shared games also get harder (more things to find,
// longer chains, counting on and adding) and their own stories (losing a game, a new pupil at
// lunch, a test tomorrow). A grown-up chooses the group; without a choice it follows the child's age.
import { localize } from './i18n.js';
export const BANDS = [
  { id: '3-5', name: '3–5', about: 'Short, simple games with lots of pictures' },
  { id: '5-8', name: '5–8', about: 'Explorer games with their own look, plus harder versions of the others' },
  {
    id: '8-12',
    name: '8–12',
    about: 'Mission lab games with their own look, plus harder versions of the others'
  }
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
localize(BANDS, ['about']);
