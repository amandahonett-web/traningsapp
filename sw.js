const CACHE = "traningsapp-v1";
const FILES = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./assets/bike.svg",
  "./assets/leg-press.svg",
  "./assets/chest-press.svg",
  "./assets/row.svg",
  "./assets/lat-pulldown.svg",
  "./assets/hip-abduction.svg",
  "./assets/pallof.svg",
  "./assets/shoulder-press.svg",
  "./assets/leg-curl.svg",
  "./assets/bird-dog.svg",
  "./assets/food-soup.svg",
  "./assets/food-salad.svg",
  "./assets/food-patties.svg",
  "./assets/food-falafel.svg",
  "./assets/food-wok.svg",
  "./assets/food-omelette.svg",
  "./assets/food-kvarg.svg"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
      const copy = response.clone();
      caches.open(CACHE).then(cache => cache.put(event.request, copy));
      return response;
    }).catch(() => caches.match("./index.html")))
  );
});
