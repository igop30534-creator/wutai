self.addEventListener("install", e => {
  e.waitUntil(
    caches.open("wutai").then(c =>
      c.addAll([
        "./",
        "index.html",
        "style.css",
        "app.js",
        "manifest.json",
        "data/kaohsiung-rent.json"
      ])
    )
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
