const CACHE = 'pantera-1798258471131';
const HOME = '/pantera/app/';
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.add(HOME))); self.skipWaiting(); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || !url.pathname.startsWith(HOME)) return;
  const keep = (res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request.mode === 'navigate' ? HOME : e.request, copy)); } return res; };
  e.respondWith(
    e.request.mode === 'navigate'
      ? fetch(e.request).then((res) => (res.ok ? keep(res) : caches.match(HOME))).catch(() => caches.match(HOME))
      : caches.match(e.request).then((hit) => hit || fetch(e.request).then(keep)),
  );
});
