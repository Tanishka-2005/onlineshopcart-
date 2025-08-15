const CACHE = 'op-pro-v1';
const ASSETS = ['/', '/index.html', '/src/styles/styles.css', '/src/app.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(res => res || fetch(e.request).catch(()=>caches.match('/index.html'))));
});
