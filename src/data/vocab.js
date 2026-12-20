// Word pictures: the 1,136-picture library (dist/vocabulary-data.js) plus the grown-up's own photos.
import { html } from '../core/html.js';
import { getMedia } from '../core/store.js';
import { word } from '../core/i18n.js';

// vocabulary-data.js declares a top-level const, which lives in the global scope but not on window.
// eslint-disable-next-line no-undef
const data = () =>
  (typeof vocabularyData !== 'undefined' ? vocabularyData : globalThis.vocabularyData) || {
    objects: [],
    categories: []
  };
let byId = null;
const index = () => (byId ||= new Map(data().objects.map(o => [o.id, o])));

export const exists = id => index().has(id);
/** A word picture's name, in the app's language. */
export const label = id => word(id, (index().get(id)?.label || String(id)).replace(/-/g, ' '));
export const photoKey = id => 'photo:' + id;
export const hasPhoto = id => !!getMedia()[photoKey(id)];

/** The picture of a word. With `photo` true and a photo saved, the child's own photo is shown. */
export function picture(id, { photo = false, cls = '' } = {}) {
  const own = photo && getMedia()[photoKey(id)];
  if (own) return html`<img class="pic photo ${cls}" src="${own}" alt="${label(id)}" draggable="false" />`;
  const o = index().get(id);
  if (!o) return html`<span class="pic missing ${cls}">${label(id)}</span>`;
  return html`<img
    class="pic ${cls}"
    src="${o.image}?v=${o.revision || 1}"
    alt="${label(id)}"
    draggable="false"
    width="240"
    height="240"
  />`;
}

/** The address of a word's picture (for drawing it inside a scene). */
export function pictureUrl(id) {
  const o = index().get(id);
  return o ? `${o.image}?v=${o.revision || 1}` : '';
}

export function categoryIds(categoryId) {
  const c = data().categories.find(x => x.id === categoryId);
  return c ? [...new Set(c.entries.map(e => e.objectId))] : [];
}

/** Library search for the grown-up's target editor. */
export function search(query, limit = 40) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return data()
    .objects.filter(
      o =>
        o.label.toLowerCase().includes(q) ||
        // a translated name may hold soft hyphens (where it breaks on a phone)
        label(o.id)
          .replace(/\u00ad/g, '')
          .toLowerCase()
          .includes(q) ||
        o.aliases?.some(a => a.toLowerCase().includes(q))
    )
    .slice(0, limit)
    .map(o => o.id);
}
