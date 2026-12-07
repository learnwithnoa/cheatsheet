/* Cheat Sheet offline support: always try the network first (so updates show up right away),
   and fall back to the last saved copy when there's no internet. */
const CACHE = "cs-offline-v3";
const CORE = ["./", "./index.html", "./comfort.css?v=17", "./comfort.js?v=19", "./buddy.js?v=33", "./ios-sound.js?v=2", "./manifest.webmanifest", "./icon-192.png?v=3", "./icon-512.png?v=3", "./apple-touch-icon.png?v=3"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("cs-offline-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const same = url.origin === self.location.origin;
  const font = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!same && !font) return; /* sign-in, saving and AI always go straight to the internet */
  /* Hibi's pieces (js/h-<hash>.js, m-<hash>.js) never change once made: use the saved copy if there is one */
  if (same && /\/((js\/h|m)-[0-9a-f]{12}\.js|css\/s-[0-9a-f]{12}\.css)$/.test(url.pathname)) {
    e.respondWith((async () => {
      const c = await caches.open(CACHE), hit = await c.match(req);
      if (hit) return hit;
      const res = await fetch(req); if (res && res.ok) c.put(req, res.clone()).catch(() => {});
      return res;
    })());
    return;
  }
  e.respondWith((async () => {
    try {
      const res = await fetch(req);
      if (res && (res.ok || res.type === "opaque")) { const c = await caches.open(CACHE); c.put(req, res.clone()).catch(() => {});
        /* a fresh Hibi page: forget saved pieces it doesn't use anymore (keeps the phone's storage small) */
        if (req.mode === "navigate" && res.ok) res.clone().text().then(async html => {
          const used = new Set((html.match(/(js\/h|m)-[0-9a-f]{12}\.js|css\/s-[0-9a-f]{12}\.css/g) || []));
          if (!used.size) return;
          for (const k of await c.keys()) { const m = new URL(k.url).pathname.match(/(js\/h|m)-[0-9a-f]{12}\.js$|css\/s-[0-9a-f]{12}\.css$/); if (m && !used.has(m[0])) c.delete(k); }
        }).catch(() => {}); }
      return res;
    } catch (err) {
      const hit = await caches.match(req, { ignoreSearch: req.mode === "navigate" });
      if (hit) return hit;
      if (req.mode === "navigate") { const home = await caches.match("./index.html") || await caches.match("./"); if (home) return home; }
      throw err;
    }
  })());
});
