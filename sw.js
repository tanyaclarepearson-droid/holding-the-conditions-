const CACHE = "holding-conditions-site-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./assets/00_silent_entry.jpg",
  "./assets/01_cover.jpg",
  "./assets/02_orientation.jpg",
  "./assets/03_classrooms.jpg",
  "./assets/04_systems.jpg",
  "./assets/05_communities.jpg",
  "./assets/06_leadership.jpg",
  "./assets/07_integration.jpg",
  "./assets/08_silent_exit.jpg"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});