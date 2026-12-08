// CarsUAE service worker (2026-12-09): makes the site installable as an app
// (Google Play TWA + "Add to home screen"). Deliberately minimal: it does NOT
// cache pages, API calls or photos (the Cloudflare worker already caches), so
// visitors never see stale listings. It only keeps a small offline page.
const OFFLINE_CACHE = "carsuae-offline-v1";
const OFFLINE_URL = "/offline.html";

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(OFFLINE_CACHE).then((c) => c.addAll([OFFLINE_URL, "/icon-192.png"])));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== OFFLINE_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  // Only full page loads; everything else goes straight to the network as before.
  if (event.request.mode !== "navigate") return;
  event.respondWith(fetch(event.request).catch(() => caches.match(OFFLINE_URL)));
});
