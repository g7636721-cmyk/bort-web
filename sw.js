self.__BORT_CACHE__ = 'bort-c6e7f70e02';
self.__BORT_PRECACHE__ = ["/assets/index-B9xRVuwA.css","/assets/index-D0LxNcZG.js","/assets/manrope-cyrillic-wght-normal-Dvxsihut.woff2","/assets/manrope-greek-wght-normal-DL7QRZyv.woff2","/assets/manrope-latin-ext-wght-normal-Ch3YOpNY.woff2","/assets/manrope-latin-wght-normal-DHIcAJRg.woff2","/assets/manrope-vietnamese-wght-normal-usUDDRr7.woff2","/assets/oswald-cyrillic-ext-wght-normal-DLWmRmaW.woff2","/assets/oswald-cyrillic-wght-normal-C8sJyxwB.woff2","/assets/oswald-latin-ext-wght-normal-Dj_1K-Kw.woff2","/assets/oswald-latin-wght-normal-CzS3kehr.woff2","/assets/oswald-vietnamese-wght-normal-Tdf5mmdl.woff2","/favicon.svg","/font-licenses.txt","/icons/icon-192.png","/icons/icon-512.png","./images/gashapon-machine.webp","/index.html","/manifest.webmanifest","/"];
const CACHE = self.__BORT_CACHE__ || 'bort-v1';
const PRECACHE = self.__BORT_PRECACHE__ || ['/', '/manifest.webmanifest', '/favicon.svg'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(PRECACHE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('bort-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin || new URL(event.request.url).pathname.startsWith('/api/')) return;
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request).then(response => {
      if (response.ok) { const copy = response.clone(); void caches.open(CACHE).then(cache => cache.put('/', copy)); }
      return response;
    }).catch(() => caches.match('/', { ignoreVary: true }).then(response => response || Response.error())));
    return;
  }
  event.respondWith(caches.match(event.request, { ignoreVary: true }).then(cached => cached || fetch(event.request).then(response => {
    if (response.ok) { const copy = response.clone(); void caches.open(CACHE).then(cache => cache.put(event.request, copy)); }
    return response;
  })));
});
