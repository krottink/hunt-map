// Hunt Stand Map service worker: keeps the app and saved satellite tiles available offline.
const APP = 'hsm-app-v19';
const TILES = 'hsm-tiles';
const SHELL = ['./', './index.html', './config.js', './manifest.webmanifest', './icon-192.png', './icon-512.png',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js', 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(APP).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== APP && k !== TILES).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Satellite tiles: saved copy first, otherwise the network.
  if (url.hostname === 'server.arcgisonline.com') {
    e.respondWith(caches.open(TILES).then(c => c.match(req.url)).then(hit => hit || fetch(req)));
    return;
  }
  // GitHub backup calls always go to the network.
  if (url.hostname === 'api.github.com') return;
  // Firebase code is kept for offline use; its sign-in and database calls go to the network.
  if (url.hostname === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/')) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => { if (res.ok) { const copy = res.clone(); caches.open(APP).then(c => c.put(req, copy)); } return res; })));
    return;
  }
  // Google Maps can't be stored offline; leave it to the network.
  if (/googleapis\.com|gstatic\.com|google\.com/.test(url.hostname) && url.hostname !== 'fonts.googleapis.com' && url.hostname !== 'fonts.gstatic.com') return;

  // The app itself: newest from the network, saved copy when offline.
  if (req.mode === 'navigate' || url.origin === location.origin) {
    // no-cache: always ask GitHub for the newest copy instead of reusing one from the browser's 10-minute cache.
    const fresh = req.mode === 'navigate' ? new Request(req.url, { cache: 'no-cache', credentials: 'same-origin' }) : new Request(req, { cache: 'no-cache' });
    e.respondWith(fetch(fresh).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(APP).then(c => c.put(req.mode === 'navigate' ? './index.html' : req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || caches.match('./index.html'))));
    return;
  }

  // Libraries and fonts: saved copy first.
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(APP).then(c => c.put(req, copy)); }
    return res;
  })));
});
