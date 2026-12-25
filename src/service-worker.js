/* The build replaces the version and asset list. See vite.config.ts. */
const CACHE = 'portfolio-' + '__VERSION__';
const ASSETS = ['__ASSETS__'];
const SHELL = './';

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) =>
        cache.addAll([new Request(SHELL, { cache: 'reload' }), './favicon.svg', ...ASSETS]),
      )
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('portfolio-') && key !== CACHE)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  // Pages: always check for a newer version, and use the saved copy when offline.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request, { cache: 'no-cache' }).catch(() => caches.match(SHELL, { ignoreVary: true })),
    );
    return;
  }

  // Asset file names are hashed, so a cached copy is never out of date.
  // Vary is ignored because files are saved without the headers a page sends later.
  event.respondWith(
    caches.match(request, { ignoreVary: true }).then((cached) => cached ?? fetch(request)),
  );
});
