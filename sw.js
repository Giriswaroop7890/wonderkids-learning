const CACHE_NAME = 'wonderkids-v5';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './manifest.json',
  './icon.svg',
  './js/audio.js',
  './js/data.js',
  './js/math-data.js',
  './js/shapes-scenes.js',
  './js/science-data.js',
  './js/svg-art.js',
  './js/app.js',
  './js/games/explorer.js',
  './js/games/phonics.js',
  './js/games/tracing.js',
  './js/games/bubble-pop.js',
  './js/games/memory-match.js',
  './js/games/alphabet-train.js',
  './js/games/sound-safari.js',
  './js/games/math-tracing.js',
  './js/games/math-shapes.js',
  './js/games/math-puzzles.js',
  './js/games/math-counting.js',
  './js/games/math-addition.js',
  './js/games/sci-space.js',
  './js/games/sci-plants.js',
  './js/games/sci-animals.js',
  './js/games/sci-vehicles.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
