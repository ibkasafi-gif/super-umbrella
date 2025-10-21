const cacheName = "teenjobs-cache-v1";
const assetsToCache = [
  "/",
  "/index.html",
  "/style.css",
  "/script.js"
];

// Установка и кеширование
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(cacheName).then(cache => cache.addAll(assetsToCache))
  );
});

// Запросы через кеш
self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(resp => resp || fetch(event.request))
  );
});
