// Keeps TORQ Ride working without signal. With signal it always loads the newest version
// (network first, 4 s limit); the saved copy is only used offline.
const C = 'torq-ride-v3-silverstar', FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', '../../favicon.svg', '../star.png', '../text.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== C).map(n => caches.delete(n))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(C).then(async c => {
    const net = fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    const slow = new Promise(res => setTimeout(res, 4000));
    try { const r = await Promise.race([net, slow]); if (r) return r; } catch (err) {}
    return (await c.match(e.request)) || net;
  }));
});
