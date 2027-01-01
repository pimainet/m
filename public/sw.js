const CACHE_NAME = 'mam-tu-duy-v18';
const APP_SHELL = [
  '/',
  '/index.html',
  '/manifest.json',
  '/css/styles.css',
  '/js/app.js',
  '/js/api.js',
  '/js/sound.js',
  '/js/scene.js',
  '/js/mascot.js',
  '/js/speak.js',
  '/js/topic.js',
  '/js/celebrate.js',
  '/js/views/subscriptions.js',
  '/js/generator.js',
  '/js/views/practice.js',
  '/js/guides-data.js',
  '/js/views/guide.js',
  '/js/variant.js',
  '/js/engines/shuffle.js',
  '/js/icons.js',
  '/js/engines/index.js',
  '/js/engines/pattern.js',
  '/js/engines/classification.js',
  '/js/engines/reasoning.js',
  '/js/views/auth.js',
  '/js/views/home.js',
  '/js/views/children.js',
  '/js/views/games.js',
  '/js/views/play.js',
  '/js/views/history.js',
  '/js/views/admin.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (url.pathname.startsWith('/api/')) {
    return; // Always network-first for API; client JS handles offline queueing
  }
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fetchPromise = fetch(event.request)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
