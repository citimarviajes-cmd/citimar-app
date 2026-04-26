// sw.js
// Service worker base. Se activará en la fase PWA.
self.addEventListener("install", event => {
  self.skipWaiting();
});
