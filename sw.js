/* Primero internet; si no hay, lo último que se vio. Así funciona en el súper sin cobertura. */
const C = 'mi-cocina-con-carino';
const BASE = ['./', 'index.html', 'estilos.css', 'dibujos.js', 'app.js', 'editor.js', 'datos/recetas.js', 'fuentes/playpen.woff2', ...['normal', 'parpadeo', 'guino', 'feliz', 'amor', 'sorpresa', 'pensando', 'abrazo', 'chef'].map(x => `img/avatar/${x}.webp`)];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(BASE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  const k = u.origin + u.pathname;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const x = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(k, x))); } return r; }).catch(async () => (await (await caches.open(C)).match(k)) || Response.error()));
});
