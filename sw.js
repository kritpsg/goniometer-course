// Keeps the game on the device: the copy from the first visit opens at once, a newer one is fetched whole and takes over at the next start.
const NAME = "goniometer-5fa6c4cbe473", FILES = ["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-square.png"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES))));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((n) => n.startsWith("goniometer-") && n !== NAME).map((n) => caches.delete(n))))));
self.addEventListener("fetch", (e) => { if (e.request.method === "GET") e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request))); });
