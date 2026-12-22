/* 夢夢戰爭Online service worker — 版本化快取，更新時換 CACHE 名即可
   策略：核心檔＋art-data.js(Q版26人base64內嵌約1.34MB)安裝時全部precache，離線開game即有圖；
   之後請求network-first更新快取，斷網fallback快取。 */
const CACHE = "mengmeng-war-v7";
const ASSETS = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg", "./icon-maskable.svg", "./presentation.css", "./art-data.js", "./presentation.js", "./systems.css"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then(async (c) => { await c.addAll(ASSETS); }).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
