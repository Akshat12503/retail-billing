// Service Worker for Retail Billing & Inventory PWA
const CACHE_NAME = 'retail-billing-v1';
const ASSETS = [
    '/',
    '/index.html',
    '/manifest.json'
];

// Install event: cache essential assets
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS).catch(() => {
                // Silently fail if network is unavailable during install
                console.log('Could not cache assets during install');
            });
        })
    );
    self.skipWaiting(); // Activate immediately
});

// Activate event: clean up old caches
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) {
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
    self.clients.claim(); // Control all pages immediately
});

// Fetch event: serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
    // Only handle GET requests
    if (event.request.method !== 'GET') {
        return;
    }

    event.respondWith(
        caches.match(event.request).then((response) => {
            // Return cached response if available
            if (response) {
                return response;
            }

            // Try fetching from network
            return fetch(event.request).then((networkResponse) => {
                // Cache successful GET requests
                if (networkResponse.ok) {
                    const cache = caches.open(CACHE_NAME);
                    cache.then((c) => {
                        c.put(event.request, networkResponse.clone());
                    });
                }
                return networkResponse;
            }).catch(() => {
                // Return cached response even if stale, or offline page
                return caches.match(event.request).then((cachedResponse) => {
                    return cachedResponse || new Response(
                        'You are offline and this page is not cached.',
                        { status: 503, statusText: 'Service Unavailable', headers: new Headers({ 'Content-Type': 'text/plain' }) }
                    );
                });
            });
        })
    );
});

// Handle messages from clients
self.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});
