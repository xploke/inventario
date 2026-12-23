// Guarda la app en el móvil para que abra al momento, también sin conexión o con mala cobertura.
// Cambia la versión cuando subas cambios para que todos reciban la nueva.
const V = 'despensa-v32';
const SHELL = ['./', 'index.html', 'config.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];
// Librerías externas: van en una caché aparte que no se borra al cambiar V.
// Si cambias la versión de alguna en index.html, cámbiala también aquí.
const LIB = 'despensa-lib';
const FB = 'https://www.gstatic.com/firebasejs/10.14.1/';
const SDK = [FB + 'firebase-app-compat.js', FB + 'firebase-auth-compat.js', FB + 'firebase-firestore-compat.js'];
const EXTRA = [
  'https://unpkg.com/@zxing/library@0.21.3/umd/index.min.js',
  'https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700&family=Inter:wght@400;500;600&display=swap'
];
const esLib = u => ['www.gstatic.com', 'unpkg.com', 'fonts.googleapis.com', 'fonts.gstatic.com'].includes(u.hostname);
const guardaLib = async url => { const c = await caches.open(LIB); if (!await c.match(url)) await c.add(url); };

self.addEventListener('install', e => {
  // Hasta que no esté todo lo imprescindible, sigue funcionando la versión anterior
  e.waitUntil(Promise.all([
    caches.open(V).then(c => c.addAll(SHELL.map(u => new Request(u, {cache: 'reload'})))),
    ...SDK.map(guardaLib)
  ]).then(() => self.skipWaiting()));
  EXTRA.forEach(u => guardaLib(u).catch(() => {})); // el escáner y las letras, si se puede
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== V && k !== LIB) await caches.delete(k);
    // quita versiones antiguas de las librerías
    const c = await caches.open(LIB);
    for (const r of await c.keys()) if (/gstatic\.com\/firebasejs|unpkg\.com/.test(r.url) && !SDK.includes(r.url) && !EXTRA.includes(r.url)) await c.delete(r);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  const own = u.origin === location.origin;
  if (!own && !esLib(u)) return; // Firestore y login van siempre por la red
  const red = async () => {
    const r = await fetch(e.request, own ? {cache: 'no-cache'} : {});
    if (r.ok || r.type === 'opaque') { const c = r.clone(); await (await caches.open(own ? V : LIB)).put(e.request, c); }
    return r;
  };
  // Primero lo guardado, sin esperar a la red. Lo de la app se renueva por detrás para la próxima vez;
  // las librerías llevan la versión en la dirección y no cambian.
  const guardado = caches.match(e.request, {ignoreSearch: own});
  const nuevo = guardado.then(m => m && !own ? null : red());
  e.waitUntil(nuevo.catch(() => {}));
  e.respondWith(guardado.then(m => m || nuevo.catch(async err => {
    const i = e.request.mode === 'navigate' && await caches.match('index.html');
    if (i) return i;
    throw err;
  })));
});
