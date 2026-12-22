// Cache only the public home page and its installation assets.
// The cards app owns its own nested scope. Never handle API or chat requests.
const root = self.registration.scope
const cacheName = 'again-home-v1'
const assets = ['','manifest.webmanifest','icon180.png','icon192.png','icon512.png'].map(path => root + path)
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(cacheName)
  await cache.addAll(assets.map(url => new Request(url, {cache:'reload'})))
  await self.skipWaiting()
})()))
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()))
self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  const path = url.origin + url.pathname
  const home = request.mode === 'navigate' && (path === root || path === root + 'index.html')
  if (!home && !assets.slice(1).includes(path)) return
  const key = home ? root : path
  event.respondWith((async () => {
    try {
      const response = await fetch(request)
      if (response.ok && !response.redirected && !url.search &&
          (!home || response.headers.get('content-type')?.includes('text/html'))) {
        const copy = response.clone()
        try { await (await caches.open(cacheName)).put(key, copy) } catch {}
      }
      if (response.status < 500) return response
      return (await caches.match(key, {cacheName})) || response
    } catch {
      return (await caches.match(key, {cacheName})) || Response.error()
    }
  })())
})
