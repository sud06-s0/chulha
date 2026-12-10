// sw.js
// Offline cache for Chulha POS. Bump VERSION whenever you change any file.
const VERSION = 'chulha-v1.0.2';
const FILES = [
  './', './index.html', './manifest.json', './apple-touch-icon.png',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-192.png', './icons/icon-maskable-512.png', './icons/favicon-32.png',
  './libs/qrcode.js', './libs/html2canvas.min.js', './libs/jspdf.umd.min.js',
  './libs/fonts/inter-latin-wght-normal.woff2', './libs/fonts/inter-latin-ext-wght-normal.woff2',
  './libs/fonts/hind-siliguri-bengali-400-normal.woff2', './libs/fonts/hind-siliguri-bengali-500-normal.woff2',
  './libs/fonts/hind-siliguri-bengali-600-normal.woff2', './libs/fonts/hind-siliguri-bengali-700-normal.woff2'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // Pages: serve the cached app shell instantly, refresh it in the background.
  if (req.mode === 'navigate') {
    e.respondWith(caches.open(VERSION).then(async c => {
      const cached = await c.match('./index.html');
      const fresh = fetch(req).then(r => { if (r.ok) c.put('./index.html', r.clone()); return r; }).catch(() => null);
      return cached || (await fresh) || new Response('Offline', { status: 503 });
    }));
    return;
  }
  // Everything else: cache first, then network (and keep a copy).
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
    return r;
  })));
});
