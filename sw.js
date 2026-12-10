// Minimal service worker: makes the site installable as an app.
// Only touches same-origin GET requests; Firebase calls go straight to the network untouched.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(fetch(req).catch(() => new Response('Offline', { status: 503 })));
});
