const CACHE_VERSION = 'v1';
const STATIC_CACHE = `static-${CACHE_VERSION}`;
const RUNTIME_CACHE = `runtime-${CACHE_VERSION}`;
const APP_SHELL = ['/', '/index.html', '/offline.html', '/styles.css', '/app.js', '/manifest.webmanifest', '/icons/icon-192.png', '/icons/icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(STATIC_CACHE).then(cache => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  const allowed = [STATIC_CACHE, RUNTIME_CACHE];
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => !allowed.includes(key)).map(key => caches.delete(key)))));
  self.clients.claim();
});

async function networkFirst(request) {
  const cache = await caches.open(RUNTIME_CACHE);
  try {
    const response = await fetch(request);
    if (response.ok) await cache.put(request, response.clone());
    return response;
  } catch (_error) {
    const cached = await cache.match(request);
    return cached || new Response(JSON.stringify({ offline: true, items: [] }), { status: 503, headers: { 'Content-Type': 'application/json' } });
  }
}

async function staleWhileRevalidate(request, event) {
  const cache = await caches.open(RUNTIME_CACHE);
  const cached = await cache.match(request);
  const update = fetch(request).then(response => {
    if (response.ok) return cache.put(request, response.clone()).then(() => response);
    return response;
  }).catch(() => undefined);
  if (cached) {
    event.waitUntil(update);
    return cached;
  }
  const response = await update;
  if (response) return response;
  return new Response(JSON.stringify({ offline: true, items: [] }), { status: 503, headers: { 'Content-Type': 'application/json' } });
}

async function cacheFirst(request) {
  const cache = await caches.open(STATIC_CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok) await cache.put(request, response.clone());
  return response;
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok) return response;
        return response;
      } catch (_error) {
        const cached = await caches.match(request);
        return cached || await caches.match('/offline.html');
      }
    })());
    return;
  }
  if (url.pathname === '/api/news') {
    event.respondWith(networkFirst(request));
    return;
  }
  if (url.pathname === '/api/tips') {
    event.respondWith(staleWhileRevalidate(request, event));
    return;
  }
  if (request.destination === 'style' || request.destination === 'script' || request.destination === 'image' || request.destination === 'font' || url.pathname === '/manifest.webmanifest') {
    event.respondWith(cacheFirst(request));
  }
});