/* WeldWalk: хранит приложение в телефоне, чтобы оно открывалось без сети. Версия меняется при каждой сборке. */
const VERSION = "ww-92-c5522a2a";
const ASSETS = ["./", "index.html", "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS.map(u => new Request(u, {cache: "reload"})))));
});
self.addEventListener("message", e => { if(e.data === "skip") self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request;
  if(r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  if(r.mode === "navigate"){ e.respondWith(caches.match("index.html").then(c => c || fetch(r))); return; }
  e.respondWith(caches.match(r, {ignoreSearch: true}).then(c => c || fetch(r)));
});
