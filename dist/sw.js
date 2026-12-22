'use strict';
// Offline support. The app shell (every file index.html and classic.html reference, with its ?v= stamp)
// is cached on install, so both pages open and play without a connection. Word pictures are cached the first time
// they are shown. VERSION and ASSETS are rewritten by `npm run stamp`, so every release updates the cache.
const VERSION = '532671080a';
const ASSETS = ["next.css?v=d09d43618d","app-storage.js?v=ed407b4dae","vocabulary-data.js?v=8f25b3f468","next.js?v=96f8556fc2","style.css?v=dde4ea930a","friendly.css?v=a83b7cf158","pathways.css?v=abb9b3123c","calm.css?v=f43898d074","focus.css?v=050adcd4a0","playroom.css?v=3209ee5c33","skill-library.css?v=30837d3000","touch-play.css?v=8c8d4a70ab","quick-play.css?v=8d7b412744","world.css?v=c3d2ecf0ea","vocabulary.css?v=de51993189","course-flow.css?v=7f0c6d2e47","reading.css?v=3b10a3e8c4","reading-more.css?v=9b5159a0e2","reading-adventures.css?v=61414a52f1","purposeful-play.css?v=4e353303e2","reading-word-games.css?v=8f7235d6d3","studio.css?v=c951288e27","studio-design.css?v=e3bd67da68","studio-missions.css?v=13f6a9cf80","design-system.css?v=7627d1e99d","play-plus.css?v=96aa9c2e13","prefs.js?v=c6d456a11d","router.js?v=ecad08ce64","app.js?v=634f456c7f","interactive.js?v=c03a6417cc","learning-data.js?v=4877a769e3","learning-art.js?v=d9b57bb7a4","adult-data.js?v=a9c756603b","adult-art.js?v=6c24eea991","adult-games.js?v=565723ac81","learning.js?v=585f967d62","friendly-art.js?v=a37818ae48","picture-library.js?v=8cef9c1db8","friendly-ui.js?v=f3d02b4b86","vocabulary-variety.js?v=2db9b82547","pathways-data.js?v=76d4c46a85","pathways.js?v=8ad650b411","calm-data.js?v=2cfa4ae1fe","calm.js?v=377e184d3a","focus-data.js?v=284f098547","focus.js?v=f17dc1941c","playroom-data.js?v=186e7ff795","playroom-art.js?v=1b535ba26c","playroom.js?v=15e5090444","world-art.js?v=b4642658db","skill-library-data.js?v=cf0701393b","vocabulary-course.js?v=2e7b6c7f65","world-course.js?v=664ccf6d0b","touch-play.js?v=c037631b54","world-play.js?v=8698ac7c7b","vocabulary-library.js?v=f32dff79dc","reading-data.js?v=1396e3fafa","reading-more-data.js?v=fc4dfd7422","reading-word-data.js?v=749ffb75d7","reading-word-quests-data.js?v=2a129a816e","reading-paths-data.js?v=1996625514","reading-art.js?v=99e707cce7","reading.js?v=61b537d3c1","reading-adventures.js?v=884d65e3c2","reading-more.js?v=b94ffbbf1d","reading-word-games.js?v=b641f73b64","reading-word-quests.js?v=aa414049cc","purposeful-play.js?v=33486de033","skill-library.js?v=0c82a92937","play-adventures.js?v=ec1d0c854c","course-drag.js?v=4e3263b104","quick-play.js?v=df1347b9f5","course-flow.js?v=a960c14757","design-covers.js?v=0ac9eb71a7","studio-pilots.js?v=0a9aa9c837","studio-research.js?v=dd3126ebf7","studio-core.js?v=29fbeedcab","studio-research-view.js?v=043e4a867c","studio-design.js?v=3a0b30450c","studio-missions-core.js?v=acbe117509","studio-extra-missions.js?v=23a068e7fd","studio-missions.js?v=7d5fae2d2b","studio-device-core.js?v=e303b2062e","studio-device.js?v=dbf43d9f78","reading-sequence.js?v=a1920aa5f2","studio-content.js?v=9806742c42","studio-review.js?v=eca7b86433","studio.js?v=c6e3efa8e9","up-next.js?v=7335cc0ec1","studio-visits.js?v=364e46a130","design-shell.js?v=d82ad403c1","play-plus.js?v=2946103060","site-plus.js?v=2c20c721c3","privacy-i18n.js?v=05278af0bc","classic.html","privacy.html","manifest.webmanifest","de.html","es.html","fr.html","hr.html","ro.html","sk.html","sl.html","manifest.de.webmanifest","manifest.es.webmanifest","manifest.fr.webmanifest","manifest.hr.webmanifest","manifest.ro.webmanifest","manifest.sk.webmanifest","manifest.sl.webmanifest","icon.svg","icon-192.png","icon-512.png","apple-touch-icon.png","locales/de.json?v=813d674453","locales/es.json?v=cc33cc1fe9","locales/fr.json?v=dbd53edfa7","locales/hr.json?v=e060e66b91","locales/ro.json?v=32c3bbf9fe","locales/sk.json?v=e10f85d593","locales/sl.json?v=ec570b626b"];
const SHELL = 'spotmatch-shell-' + VERSION;
// The app's pages by file name, and the address each is saved under ('' is the folder itself).
// Each other language's own page (sl.html …) is saved under its own name too.
const PAGES = { '': './', 'index.html': './', 'classic.html': 'classic.html', 'privacy.html': 'privacy.html' };
// v2: pictures saved by earlier versions are dropped, in case a save was interrupted and a damaged copy kept.
const PICTURES = 'spotmatch-pictures-v2';

self.addEventListener('install', event => {
  event.waitUntil(
    caches
      .open(SHELL)
      .then(cache => cache.addAll(['./', ...ASSETS]))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches
      .keys()
      .then(keys =>
        Promise.all(
          keys
            .filter(k => (k.startsWith('spotmatch-shell-') && k !== SHELL) || (k.startsWith('spotmatch-pictures-') && k !== PICTURES))
            .map(k => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  // Pages: network first so updates arrive, cached copy when offline. Each of the app's pages is saved
  // under its own address only (the app, the classic library, the privacy notice). Any other page, an
  // error page or a redirect is never saved, so opening one online cannot change what the app opens
  // offline. Offline, an unknown address opens the app.
  if (request.mode === 'navigate') {
    const name = url.pathname.slice(url.pathname.lastIndexOf('/') + 1);
    const page = PAGES[name] || (/^[a-z]{2}\.html$/.test(name) && ASSETS.includes(name) ? name : undefined);
    event.respondWith(
      fetch(request)
        .then(response => {
          if (page && response.ok && !response.redirected && response.type === 'basic') {
            const copy = response.clone();
            caches.open(SHELL).then(cache => cache.put(page, copy));
          }
          return response;
        })
        .catch(() => caches.match(page || './'))
    );
    return;
  }
  // Word pictures: cache on first use. A saved copy is used only if it is a whole picture; a damaged one
  // is fetched again. A picture that cannot be fetched or checked is not saved.
  if (url.pathname.includes('/vocabulary/pictures/')) {
    event.respondWith(picture(event, request));
    return;
  }
  // Versioned shell files never change under the same URL: cache first.
  event.respondWith(caches.match(request).then(hit => hit || fetch(request)));
});

async function picture(event, request) {
  const cache = await caches.open(PICTURES);
  const hit = await cache.match(request);
  if (hit && (await whole(hit.clone()))) return hit;
  try {
    const response = await fetch(request.url, { cache: hit ? 'reload' : 'default' });
    if (response.ok && (await whole(response.clone())))
      event.waitUntil(cache.put(request, response.clone()).catch(() => {}));
    else if (hit) event.waitUntil(cache.delete(request));
    return response;
  } catch (error) {
    if (hit) return hit;
    throw error;
  }
}

// A picture is whole when it is a complete SVG document (the word pictures are all SVG).
async function whole(response) {
  try {
    const text = (await response.text()).trim();
    return text.startsWith('<svg') && text.endsWith('</svg>');
  } catch {
    return false;
  }
}
