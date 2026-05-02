/* ============================================================
   Brico Gombo — Service Worker
   Stratégie : Cache First pour assets, Network First pour API
   ============================================================ */

const CACHE_NAME = 'brico-gombo-v1';
const OFFLINE_URL = '/offline.html';

// Assets à mettre en cache immédiatement
const PRECACHE_ASSETS = [
    '/',
    '/index.html',
    '/offline.html',
    '/manifest.json',
    '/icons/icon-192.png',
    '/icons/icon-512.png',
    // Fonts Google (si disponibles hors-ligne)
    'https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap'
];

/* ── INSTALL : précache des assets statiques ── */
self.addEventListener('install', event => {
    console.log('[SW] Install');
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(PRECACHE_ASSETS).catch(err => {
                console.warn('[SW] Précache partiel :', err);
            });
        })
    );
    self.skipWaiting();
});

/* ── ACTIVATE : suppression des anciens caches ── */
self.addEventListener('activate', event => {
    console.log('[SW] Activate');
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(
                keys
                    .filter(key => key !== CACHE_NAME)
                    .map(key => {
                        console.log('[SW] Suppression ancien cache :', key);
                        return caches.delete(key);
                    })
            )
        )
    );
    self.clients.claim();
});

/* ── FETCH : stratégie de récupération ── */
self.addEventListener('fetch', event => {
    const { request } = event;
    const url = new URL(request.url);

    // Ignorer les requêtes non-GET et les extensions navigateur
    if (request.method !== 'GET') return;
    if (url.protocol === 'chrome-extension:') return;

    // Requêtes Firebase Firestore / Auth → Network First
    if (url.hostname.includes('firestore.googleapis.com') ||
        url.hostname.includes('identitytoolkit.googleapis.com') ||
        url.hostname.includes('firebase') ||
        url.hostname.includes('googleapis.com')) {
        event.respondWith(networkFirst(request));
        return;
    }

    // Assets statiques → Cache First
    event.respondWith(cacheFirst(request));
});

/* Cache First : tente le cache, puis réseau si absent */
async function cacheFirst(request) {
    const cached = await caches.match(request);
    if (cached) return cached;

    try {
        const response = await fetch(request);
        if (response.ok) {
            const cache = await caches.open(CACHE_NAME);
            cache.put(request, response.clone());
        }
        return response;
    } catch {
        // Hors-ligne : retourner la page offline
        const offline = await caches.match(OFFLINE_URL);
        return offline || new Response('<h1>Hors-ligne</h1>', {
            headers: { 'Content-Type': 'text/html' }
        });
    }
}

/* Network First : réseau d'abord, cache en fallback */
async function networkFirst(request) {
    try {
        const response = await fetch(request);
        if (response.ok) {
            const cache = await caches.open(CACHE_NAME);
            cache.put(request, response.clone());
        }
        return response;
    } catch {
        const cached = await caches.match(request);
        return cached || new Response(JSON.stringify({ error: 'offline' }), {
            headers: { 'Content-Type': 'application/json' }
        });
    }
}

/* ── PUSH NOTIFICATIONS (futur) ── */
self.addEventListener('push', event => {
    if (!event.data) return;
    const data = event.data.json();
    const options = {
        body: data.body || 'Nouvelle notification Brico Gombo',
        icon: '/icons/icon-192.png',
        badge: '/icons/icon-96.png',
        vibrate: [100, 50, 100],
        data: { url: data.url || '/' },
        actions: [
            { action: 'open', title: 'Ouvrir' },
            { action: 'close', title: 'Fermer' }
        ]
    };
    event.waitUntil(
        self.registration.showNotification(data.title || 'Brico Gombo', options)
    );
});

self.addEventListener('notificationclick', event => {
    event.notification.close();
    if (event.action === 'open' || !event.action) {
        event.waitUntil(clients.openWindow(event.notification.data.url));
    }
});

/* ── BACKGROUND SYNC (futur demandes hors-ligne) ── */
self.addEventListener('sync', event => {
    if (event.tag === 'sync-pending-requests') {
        event.waitUntil(syncPendingRequests());
    }
});

async function syncPendingRequests() {
    // TODO : récupérer les demandes en attente dans IndexedDB et les envoyer
    console.log('[SW] Background sync : envoi des demandes en attente');
}
