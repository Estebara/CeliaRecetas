/* Primero internet; si no hay, lo último que se vio. Así funciona en el súper sin cobertura. */
const C = 'mi-cocina-con-carino';
const BASE = ['./', 'index.html', 'estilos.css', 'dibujos.js', 'pildoras.js', 'app.js', 'editor.js', 'datos/recetas.js', 'fuentes/playpen.woff2', ...['normal', 'parpadeo', 'guino', 'feliz', 'amor', 'sorpresa', 'pensando', 'abrazo', 'chef'].map(x => `img/avatar/${x}.webp`)];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(BASE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  const k = u.origin + u.pathname;
  /* no-cache: pregunta siempre a GitHub si hay versión nueva */
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.type !== 'basic' || r.redirected) return r; if (r.ok) { const x = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(k, x))); } const h = new Headers(r.headers); h.set('Cache-Control', 'no-cache'); return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h }); }).catch(async () => (await (await caches.open(C)).match(k)) || Response.error()));
});
