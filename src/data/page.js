// The page's own description, in every language: what a search result or a shared link says (one page per
// language, dist/<code>.html), what the installed app says about itself (dist/manifest.<code>.webmanifest)
// and the line shown without JavaScript. scripts/build-next.cjs writes those files from these texts.
// The app's name, Spot & Match, is the same in every language.
import { N } from '../core/i18n.js';

export const PAGE = {
  about: N(
    'Spot & Match: short, playful practice sessions for children with special needs, with a grown-up alongside. Everyday words, routines, asking, talking and calm.'
  ),
  app: N('Adult-led learning games and guidance for children with special educational needs.'),
  noscript: N('Spot & Match needs JavaScript.')
};
