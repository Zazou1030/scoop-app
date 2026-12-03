/* =========================================================
   SCOOP! — service worker
   Pensez à incrémenter CACHE_VERSION à chaque mise en ligne.
   ========================================================= */

const CACHE_VERSION = 'scoop-v8';

// Chemins relatifs à l'emplacement de sw.js (compatible GitHub Pages)
const PRECACHE_URLS = [
  './',
  './index.html',
  './css/style.css',
  './js/data.js',
  './js/app.js',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  // Photos du dossier (WebP optimisés, ~1,1 Mo au total) : lecture hors ligne
  './images/victor/yacht.webp',
  './images/victor/soiree.webp',
  './images/victor/casino.webp',
  './images/victor/vente-voiture.webp',
  './images/victor/golf.webp',
  './images/victor/intrusion.webp',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_VERSION).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  // Navigation : réseau d'abord, cache en secours (hors ligne)
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
          return response;
        })
        .catch(() => caches.match(request).then((r) => r || caches.match('./index.html')))
    );
    return;
  }

  // Ressources statiques : cache d'abord, puis réseau
  event.respondWith(
    caches.match(request).then((cached) => cached || fetch(request).then((response) => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
      }
      return response;
    }))
  );
});
