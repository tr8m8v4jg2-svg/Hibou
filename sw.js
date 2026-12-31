const CACHE = 'hibou-0.26123102';
const BASE = ['./', 'index.html', 'style.css', 'app.js', 'js/qrcode.js', 'manifest.webmanifest', 'icons/icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // Réseau d'abord (missives fraîches), le cache seulement hors connexion.
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
// À 6 h 30 : le hibou prévient que les missives sont prêtes. Un toucher ouvre l'appli sur la lettre du jour.
self.addEventListener('push', e => {
  let m = {}; try { m = e.data.json(); } catch (x) {}
  e.waitUntil(self.registration.showNotification(m.titre || 'Le hibou est arrivé', { body: m.texte || 'Vos missives du jour vous attendent. Touchez pour les lire.', lang: 'fr', tag: 'missives', icon: 'icons/icon-192.png' }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const but = new URL('./#matin', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(async l => {
    if (!l.length) return self.clients.openWindow(but);
    l[0].postMessage('matin'); return l[0].focus();
  }));
});
