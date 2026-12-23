// Guarda el juego para abrirlo sin internet. Con conexión busca primero la versión nueva.
const C = 'como-se-dice', A = ["./", "lexico.js", "textos.js", "musica.js", "sprites.js", "sprites-libres.js", "juego.js", "fuentes.css", "icono-192.png", "manifest.webmanifest"];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(A))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; }).catch(() => caches.open(C).then(c => c.match(e.request, { ignoreSearch: true }).then(m => m || c.match('./')))));
});
