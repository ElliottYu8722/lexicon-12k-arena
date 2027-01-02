const CACHE_NAME = 'lexicon-arena-v13';
const ASSET_VER = '2027.01.02-v13';
const CORE_ASSETS = [
  './',
  './index.html',
  `./styles.css?v=${ASSET_VER}`,
  `./themes.js?v=${ASSET_VER}`,
  `./firebase-service.js?v=${ASSET_VER}`,
  `./app.js?v=${ASSET_VER}`,
  `./data/test-bank.js?v=${ASSET_VER}`,
  './manifest.json',
  './icon.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.all(
        CORE_ASSETS.map(async (asset) => {
          try {
            const req = new Request(asset, { cache: 'reload' });
            const res = await fetch(req);
            if (res && res.ok) await cache.put(asset, res.clone());
          } catch {}
        })
      );
    })
  );
  // Do NOT auto skipWaiting: let the UI prompt the user to save progress and update cleanly.
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  // Never cache Firebase Hosting internal init scripts
  if (url.pathname.startsWith('/__/')) return;

  // Always check version.json and sw.js directly against network so update detection is never stale
  if (
    url.pathname.endsWith('/version.json') ||
    url.pathname.endsWith('version.json') ||
    url.pathname.endsWith('/sw.js') ||
    url.pathname.endsWith('sw.js')
  ) {
    event.respondWith(fetch(req.url, { cache: 'no-store' }).catch(() => caches.match(req)));
    return;
  }

  // Navigation requests (HTML): always revalidate against network, store under clean URL without _u
  if (req.mode === 'navigate') {
    const cleanUrl = url.origin + url.pathname;
    event.respondWith(
      fetch(req.url, { cache: 'no-cache' })
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(cleanUrl, clone)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(cleanUrl).then((r) => r || caches.match('./index.html') || caches.match('./')))
    );
    return;
  }

  // Static app assets & data: network-first with HTTP revalidation, offline cache fallback
  event.respondWith(
    fetch(req.url, { cache: 'no-cache' })
      .then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }))
  );
});
