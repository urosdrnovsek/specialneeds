// Short words that games keep in their data as plain English names (colours, shapes, sizes, parts…)
// and also show or say. term(x) shows one in the app's language; the list below puts every such word
// in the list of texts to translate (scripts/i18n.cjs reads N('…')).
import { tr, N } from '../core/i18n.js';

export const term = x => (x === undefined || x === null ? '' : tr(String(x)));

// prettier-ignore
export const TERMS = [
  // colours
  N('red'), N('blue'), N('green'), N('yellow'), N('purple'), N('orange'), N('pink'), N('teal'), N('amber'),
  N('grey'), N('white'), N('brown'), N('black'),
  // shapes and things in the sorting and pattern games
  N('star'), N('moon'), N('heart'), N('ball'), N('circle'), N('square'), N('triangle'), N('diamond'),
  N('stripes'), N('dots'), N('empty'), N('circles'), N('squares'), N('triangles'), N('diamonds'),
  // sizes
  N('big'), N('small'), N('long'), N('short'),
  // directions
  N('left'), N('right'), N('up'), N('down'),
  // feelings
  N('happy'), N('sad'), N('angry'), N('scared'), N('surprised'), N('calm'), N('worried'), N('tired'),
  // body parts
  N('legs'), N('face'), N('chest'), N('tummy'), N('hands'), N('eyes'), N('mouth'), N('horns'), N('smile'),
  N('teeth'), N('hat'),
  // party budget
  N('food'), N('drink'), N('decoration'), N('game'),
  // lost property
  N('bottle'), N('backpack'), N('cap'), N('stars'),
  // building together and barrier games
  N('block'), N('carriage'), N('on top'), N('next to'), N('yes'), N('change it'),
  // where Teddy looks
  N('ball'), N('car'), N('cookie'), N('basket'), N('box'), N('headphones'), N('water bottle'), N('sketchbook'),
  // puppet show (the targets of ages 5–12)
  N('chases'), N('pushes'), N('tickles'), N('hugs'), N('splashes'), N('washes'),
  // where Teddy looks: the toy moves twice
  N('twice')
];
