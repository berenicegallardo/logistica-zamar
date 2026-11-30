const V = "zamar-e2d0913de5";
const FILES = ["./", "apple-touch-icon.png", "data.enc", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "img/apagado.jpg", "img/conexion.jpg", "img/encendido.jpg", "index.html", "jspdf.umd.min.js", "manifest.webmanifest", "poppins-400.woff2", "poppins-500.woff2", "poppins-600.woff2", "poppins-700.woff2"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;
  const fresh = u.pathname.endsWith("/") || u.pathname.endsWith("index.html") || u.pathname.endsWith("data.enc");
  if (fresh) {
    e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => { const cp = r.clone(); caches.open(V).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
  } else {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
  }
});
