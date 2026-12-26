// Keeps the Silverstar edition working without signal. With signal it always loads the newest version (network first, 4 s limit). The saved copy is only used offline.
const C = 'silverstar-ride-2-1-0', FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', '../../app/ride.js?v=2.1.0', 'ride.wasm?v=2.1.0', ...['behind_day.webp', 'behind_night.webp', 'parked_day.webp', 'parked_night.webp', 'xray.webp', 'xray.json'].map(f => '../../app/art/' + f), '../../favicon.svg?v=3', '../../fonts/outfit.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => (n.startsWith('silverstar-ride') || n.endsWith('-silverstar')) && n !== C).map(n => caches.delete(n))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(C).then(async c => {
    const net = fetch(e.request, {cache: 'no-cache'}).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }), slow = new Promise(res => setTimeout(res, 4000)); net.catch(() => {});
    try { const r = await Promise.race([net, slow]); if (r) return r; } catch (err) {} return (await c.match(e.request)) || net;
  }));
});
