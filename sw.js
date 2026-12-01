/* Ovrin Sentinel service worker: the app opens offline (airplane mode, no internet, home power cut).
   - App shell (page, scripts, map data, fonts, icons): cached at install, served network-first with the cached
     copy when offline (so an update shows on the first visit). A new VERSION replaces the cache.
   - live.js (the Sentinel feed): network-first, so the newest data shows when online and the last copy when
     offline. The page itself says how old that data is.
   - Only same-origin GET requests are handled; nothing else is cached or sent anywhere.
   Sources: MDN "Using Service Workers" (secure context; scope = this folder) and "Offline and background
   operation" (Cache API + fetch event), fetched 2026-11-27. */
const VERSION = 'ovrin-2026-12-02-2';
const SHELL = ['./', 'index.html', 'editions.js', 'services-data.js', 'escape.js', 'escape-data.js', 'kit.js', 'shop.js', 'buy.js', 'intel.js', 'videos.js', 'video-intel.js',
  'early.js', 'feed.js', 'feed-keys.js', 'setup.js', 'pwa.js', 'sharefile.js', 'plain.js', 'guide.js', 'ovrin-talk.js', 'four.js', 'areas.js', 'app.js', 'manifest.webmanifest', 'fonts/Geist-Variable.woff2', 'fonts/GeistMono-Variable.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png'];
const LIVE = 'live.js';
const SIGNED = 'live.signed.json';   // the signed feed: same rule as live.js, newest when online, last copy offline

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })));
    try { await c.put(LIVE, await fetch(LIVE, { cache: 'no-store' })); } catch (x) { /* no feed yet: the app shows sample data */ }
    // The hosted app reads only the signed feed: keep it from the first visit too, so a phone that loses the
    // internet after one visit still has the last data. Only an ok answer is kept.
    try { const r = await fetch(SIGNED, { cache: 'no-store' }); if (r.ok && /application\/json/.test(r.headers.get('content-type') || '')) await c.put(SIGNED, r); } catch (x) { /* none yet */ }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSION) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  const path = url.pathname.slice(new URL(self.registration.scope).pathname.length);
  if (path === LIVE || path === SIGNED) {
    e.respondWith((async () => {
      const c = await caches.open(VERSION);
      try {
        const r = await fetch(req, { cache: 'no-store' });
        if (r.ok && (path !== SIGNED || /application\/json/.test(r.headers.get('content-type') || ''))) await c.put(path, r.clone());
        return r;
      } catch (x) {
        return (await c.match(path)) || Response.error();
      }
    })());
    return;
  }
  // App files: network first as well (the browser's own HTTP cache keeps this cheap), so a new version shows on
  // the first visit and the page never runs against older scripts; the worker's copy is used only when offline.
  e.respondWith((async () => {
    const c = await caches.open(VERSION);
    try {
      // 'no-cache' asks the server every time (a tiny 304 when unchanged), so a copy the browser kept under an older
      // cache header can never hold back an update.
      const r = await fetch(req, { cache: 'no-cache' });
      if (r.ok && SHELL.includes(path || './')) await c.put(path || './', r.clone());
      return r;
    } catch (x) {
      return (await c.match(req, { ignoreSearch: true })) || (req.mode === 'navigate' ? await c.match('index.html') : null) || Response.error();
    }
  })());
});
