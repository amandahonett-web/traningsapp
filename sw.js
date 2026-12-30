const CACHE = "traningsapp-v2";
const FILES = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./assets/assisted-pullup.svg",
  "./assets/back-extension.svg",
  "./assets/bicep-curl.svg",
  "./assets/bike.svg",
  "./assets/bird-dog.svg",
  "./assets/cable-kickback.svg",
  "./assets/calf-raise.svg",
  "./assets/chest-press.svg",
  "./assets/curl-up.svg",
  "./assets/dead-bug.svg",
  "./assets/elliptical.svg",
  "./assets/food-falafel.svg",
  "./assets/food-kvarg.svg",
  "./assets/food-omelette.svg",
  "./assets/food-patties.svg",
  "./assets/food-salad.svg",
  "./assets/food-soup.svg",
  "./assets/food-wok.svg",
  "./assets/glute-bridge.svg",
  "./assets/hip-abduction.svg",
  "./assets/hip-thrust-machine.svg",
  "./assets/lat-pulldown.svg",
  "./assets/lateral-raise.svg",
  "./assets/leg-curl.svg",
  "./assets/leg-extension.svg",
  "./assets/leg-press.svg",
  "./assets/pallof.svg",
  "./assets/pec-deck.svg",
  "./assets/plank-knee.svg",
  "./assets/row.svg",
  "./assets/rowing-machine.svg",
  "./assets/shoulder-press.svg",
  "./assets/side-plank.svg",
  "./assets/treadmill.svg",
  "./assets/tricep-pushdown.svg"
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
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
      const copy = response.clone();
      caches.open(CACHE).then(cache => cache.put(event.request, copy));
      return response;
    }).catch(() => caches.match("./index.html")))
  );
});
