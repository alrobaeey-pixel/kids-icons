const CACHE_NAME = 'numbers-game-cache-v1';
const urlsToCache = [
    './kids_numbers_game.html',
    './manifest.json',
    './app_icon.png',
    'https://fonts.googleapis.com/css2?family=Tajawal:wght@700;900&display=swap'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                return cache.addAll(urlsToCache);
            })
    );
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                if (response) {
                    return response; // Return from cache if found
                }
                return fetch(event.request).catch(() => {
                    console.log('You are offline and the resource is not cached.');
                });
            })
    );
});
