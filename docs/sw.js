// Service worker: the second visit opens from the device, also offline.
// Pages: network first (always fresh), assets: cache first. Video is never cached here.
const CACHE = 'madrid-712d4e44d8';
const CORE = ["./", "de/", "assets/fonts/archivo.woff2", "assets/js/main.js?v=712d4e44d8", "assets/js/core.js", "assets/js/features/configurator.js", "assets/js/features/launch-model.js", "assets/js/features/launch.js", "assets/js/features/menu.js", "assets/js/features/player.js", "assets/js/features/simulator.js", "assets/js/features/stage.js", "assets/js/features/viewer.js"];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((key) => key.startsWith('madrid-') && key !== CACHE).map((key) => caches.delete(key))))
    .then(() => self.clients.claim()));
});

async function store(request, response) {
  if (response.ok && response.status === 200) (await caches.open(CACHE)).put(request, response.clone());
  return response;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin || url.pathname.includes('/video/')) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then((response) => store(request, response)).catch(() => caches.match(request, { ignoreSearch: true })));
  } else {
    event.respondWith(caches.match(request).then((hit) => hit || fetch(request).then((response) => store(request, response))));
  }
});
