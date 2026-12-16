// Service worker de Vendora: permite instalar la app y abrirla aunque falle el internet.
// Siempre intenta traer lo más nuevo de internet; si no hay conexión, usa la última copia guardada.
// Nunca guarda nada de /api (sesión, pagos, datos), ni de otros sitios.
const CACHE = 'vendora-v1';
const BASE = ['/app', '/', '/manifest.webmanifest', '/iconos/icono-192.png', '/iconos/icono-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).catch(() => {}).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.startsWith('/api') || url.pathname.startsWith('/video/') || ['/login', '/logout', '/callback', '/entrar'].some(p => url.pathname.startsWith(p))) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok && res.type === 'basic') { const copia = res.clone(); caches.open(CACHE).then(c => c.put(req, copia)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: req.mode === 'navigate' }).then(r => r || (req.mode === 'navigate' ? caches.match('/app') : undefined)))
  );
});
