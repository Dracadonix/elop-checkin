// Caches the app's own files so it opens with no internet. It never touches student data
// (that lives in the browser's local storage on each device, not in any file here).
const CACHE = "elop-checkin-v15";
const FILES = ["./", "index.html", "manifest.webmanifest",
  "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png",
  "vendor/qrcode.js", "vendor/jsQR.js"];
// The photo reader (about 7 MB) is saved in the background after install, so "Import from photo"
// also works offline. If this download is interrupted, it's saved the first time the reader is used online.
const OCR_FILES = ["vendor/ocr/tesseract.min.js", "vendor/ocr/worker.min.js", "vendor/ocr/eng.traineddata.gz",
  "vendor/ocr/tesseract-core-simd-lstm.wasm.js", "vendor/ocr/tesseract-core-lstm.wasm.js"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
  // Not awaited on purpose: the app keeps working while this downloads.
  caches.open(CACHE).then(c => Promise.all(OCR_FILES.map(f => c.match(f).then(hit => hit || c.add(f).catch(() => {})))));
});
// Serve from cache right away, then quietly grab any update for next time.
// The photo reader's big files never change within a version, so once saved they aren't downloaded again.
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, {ignoreSearch: true});
    if (hit && url.pathname.includes("/vendor/ocr/")) return hit;
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
