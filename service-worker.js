importScripts("./offline-manifest.js");

// La versión se calcula en scripts/build_offline_docs.py a partir del contenido
// de los documentos y de los archivos de la aplicación: no hace falta editarla.
const CACHE_NAME = `nticx-offline-${self.NTICX_OFFLINE_VERSION}`;
const PRECACHE = [...self.NTICX_APP_SHELL, ...self.NTICX_OFFLINE_ASSETS];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const base = self.registration.scope;
    await cache.addAll(PRECACHE.map(path => new URL(path, base)));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const cacheNames = await caches.keys();
    await Promise.all(cacheNames
      .filter(name => name.startsWith("nticx-offline-") && name !== CACHE_NAME)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);

    if (request.mode === "navigate") {
      try {
        const response = await fetch(request);
        if (response.ok) await cache.put(request, response.clone());
        return response;
      } catch {
        const fallback = await cache.match(request, { ignoreSearch: true })
          || await cache.match(new URL("index.html", self.registration.scope));
        if (fallback) return fallback;
        throw new Error("No hay una página guardada para esta navegación.");
      }
    }

    const cached = await cache.match(request);
    if (cached) return cached;

    const response = await fetch(request);
    if (response.ok) await cache.put(request, response.clone());
    return response;
  })());
});
