const CACHE_NAME = 'e-comm-v2';
const ASSETS = [
    'index.html',
    'app.js',
    'css/style.css'
];

// Install & Cache
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
    );
});

// Activate & Cleanup
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys => Promise.all(
            keys.map(key => key !== CACHE_NAME ? caches.delete(key) : null)
        ))
    );
});

// 1. FETCH EVENT: Network first, fallback to cache
self.addEventListener('fetch', event => {
    event.respondWith(
        fetch(event.request).catch(() => caches.match(event.request))
    );
});

// 2. SYNC EVENT: Triggered when connectivity is restored
self.addEventListener('sync', event => {
    if (event.tag === 'order-sync') {
        console.log('SW: Syncing data (e.g., sending offline orders)...');
        
        if (self.Notification && self.Notification.permission === 'granted') {
            event.waitUntil(
                self.registration.showNotification('Order Processed', {
                    body: 'Your offline order was successfully synced!',
                    icon: 'images/logo.png'
                })
            );
        } else {
            console.warn('SW: Sync event occurred, but notification permission is not granted.');
        }
    }
});

// 3. PUSH EVENT: Triggered by a server-sent notification
self.addEventListener('push', event => {
    const data = event.data ? event.data.text() : 'Default push message';
    
    if (self.Notification && self.Notification.permission === 'granted') {
        event.waitUntil(
            self.registration.showNotification('New Product Alert!', {
                body: data,
                icon: 'images/logo.png'
            })
        );
    } else {
        console.warn('SW: Push event received, but notification permission is not granted.');
    }
});
