const CACHE_NAME = "bassat1-v62-final-cache";
const CORE_ASSETS = [
  "./", "./index.html", "./manifest.json", "./og-image.jpg",
  "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png", "./favicon.png"
];
self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(CORE_ASSETS)).catch(() => {}));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => {
    if (r && (r.status === 200 || r.type === "opaque")) {
      const cp = r.clone();
      caches.open(CACHE_NAME).then(c => c.put(e.request, cp)).catch(() => {});
    }
    return r;
  }).catch(() => caches.match(e.request)));
});
