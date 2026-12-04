'use strict';
// Offline support. The app shell (every file index.html and classic.html reference, with its ?v= stamp)
// is cached on install, so both pages open and play without a connection. Word pictures are cached the first time
// they are shown. VERSION and ASSETS are rewritten by `npm run stamp`, so every release updates the cache.
const VERSION = '3673f00440';
const ASSETS = ["next.css?v=7574b28a79","app-storage.js?v=c5e777426f","vocabulary-data.js?v=75e969247b","next.js?v=d25a930dfe","style.css?v=dde4ea930a","friendly.css?v=a83b7cf158","pathways.css?v=abb9b3123c","calm.css?v=f43898d074","focus.css?v=050adcd4a0","playroom.css?v=3209ee5c33","skill-library.css?v=688c302bea","touch-play.css?v=8c8d4a70ab","quick-play.css?v=8d7b412744","world.css?v=c3d2ecf0ea","vocabulary.css?v=310beb3e79","course-flow.css?v=7f0c6d2e47","reading.css?v=66b0a51370","reading-more.css?v=9b5159a0e2","reading-adventures.css?v=61414a52f1","purposeful-play.css?v=4e353303e2","reading-word-games.css?v=34c10d8725","studio.css?v=ffc97051cc","studio-design.css?v=e3bd67da68","studio-missions.css?v=bc772b7705","design-system.css?v=2910e55814","play-plus.css?v=89e2d615a5","prefs.js?v=8fdfbcb316","router.js?v=3ba0196f89","app.js?v=634f456c7f","interactive.js?v=c03a6417cc","learning-data.js?v=4877a769e3","learning-art.js?v=d9b57bb7a4","adult-data.js?v=a9c756603b","adult-art.js?v=6c24eea991","adult-games.js?v=565723ac81","learning.js?v=585f967d62","friendly-art.js?v=a37818ae48","picture-library.js?v=8cef9c1db8","friendly-ui.js?v=f3d02b4b86","vocabulary-variety.js?v=2db9b82547","pathways-data.js?v=76d4c46a85","pathways.js?v=8ad650b411","calm-data.js?v=2cfa4ae1fe","calm.js?v=377e184d3a","focus-data.js?v=284f098547","focus.js?v=f17dc1941c","playroom-data.js?v=186e7ff795","playroom-art.js?v=1b535ba26c","playroom.js?v=15e5090444","world-art.js?v=b4642658db","skill-library-data.js?v=cf0701393b","vocabulary-course.js?v=2e7b6c7f65","world-course.js?v=664ccf6d0b","touch-play.js?v=c037631b54","world-play.js?v=8698ac7c7b","vocabulary-library.js?v=f32dff79dc","reading-data.js?v=1396e3fafa","reading-more-data.js?v=fc4dfd7422","reading-word-data.js?v=749ffb75d7","reading-word-quests-data.js?v=2a129a816e","reading-paths-data.js?v=1996625514","reading-art.js?v=99e707cce7","reading.js?v=7f3f8fcdf3","reading-adventures.js?v=884d65e3c2","reading-more.js?v=b94ffbbf1d","reading-word-games.js?v=b641f73b64","reading-word-quests.js?v=26145934d8","purposeful-play.js?v=33486de033","skill-library.js?v=0c82a92937","play-adventures.js?v=ec1d0c854c","course-drag.js?v=4e3263b104","quick-play.js?v=df1347b9f5","course-flow.js?v=c1fc29406b","design-covers.js?v=0ac9eb71a7","studio-pilots.js?v=f9b4b8c8d2","studio-research.js?v=dd3126ebf7","studio-core.js?v=98e758a6a1","studio-research-view.js?v=043e4a867c","studio-design.js?v=3641412499","studio-missions-core.js?v=7953966fdd","studio-extra-missions.js?v=23a068e7fd","studio-missions.js?v=2dac629273","studio-device-core.js?v=bff4365671","studio-device.js?v=9a6c6dda1b","studio-content.js?v=b3c20d0def","studio-review.js?v=eca7b86433","studio.js?v=74a3f20dea","design-shell.js?v=154660c093","play-plus.js?v=685ec5601e","site-plus.js?v=38f8720d64","classic.html","manifest.webmanifest","icon.svg"];
const SHELL = 'spotmatch-shell-' + VERSION;
const PICTURES = 'spotmatch-pictures-v1';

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
          keys.filter(k => k.startsWith('spotmatch-shell-') && k !== SHELL).map(k => caches.delete(k))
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
  // Pages: network first so updates arrive, cached copy when offline.
  // Each page is cached under its own address, so the classic page never falls back to the new app.
  if (request.mode === 'navigate') {
    const page = url.pathname.endsWith('classic.html') ? 'classic.html' : './';
    event.respondWith(
      fetch(request)
        .then(response => {
          const copy = response.clone();
          caches.open(SHELL).then(cache => cache.put(page, copy));
          return response;
        })
        .catch(() => caches.match(page))
    );
    return;
  }
  // Word pictures: cache on first use.
  if (url.pathname.includes('/vocabulary/pictures/')) {
    event.respondWith(
      caches.open(PICTURES).then(cache =>
        cache.match(request).then(
          hit =>
            hit ||
            fetch(request).then(response => {
              if (response.ok) cache.put(request, response.clone());
              return response;
            })
        )
      )
    );
    return;
  }
  // Versioned shell files never change under the same URL: cache first.
  event.respondWith(caches.match(request).then(hit => hit || fetch(request)));
});
