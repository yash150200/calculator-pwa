self.addEventListener("install", event => {
    event.waitUntil(
        caches.open("scientific-calc").then(cache => {
            return cache.addAll([
                "index.html",
                "manifest.json"
            ]);
        })
    );
});
