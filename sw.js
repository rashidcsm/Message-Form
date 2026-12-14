// Keeps a copy of the form in Chrome so it opens without internet
var CACHE = 'message-form-v1';
self.addEventListener('install', function (event) {
  event.waitUntil(caches.open(CACHE).then(function (cache) { return cache.addAll(['./', './index.html']); }));
  self.skipWaiting();
});
self.addEventListener('activate', function (event) { event.waitUntil(self.clients.claim()); });
// Newest page when online, saved copy when offline
self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET' || !event.request.url.startsWith(self.registration.scope)) return;
  event.respondWith(fetch(event.request).then(function (response) {
    if (response.ok) {
      var copy = response.clone();
      caches.open(CACHE).then(function (cache) { cache.put(event.request, copy); });
    }
    return response;
  }).catch(function () { return caches.match(event.request, { ignoreSearch: true }); }));
});
