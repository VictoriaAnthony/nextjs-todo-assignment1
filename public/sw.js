// Very small service worker to allow offline page shell caching and a simple "sync" event stub.
const CACHE = 'todo-shell-v1'
const OFFLINE_URLS = ['/','/styles.css']

self.addEventListener('install', ev => {
  ev.waitUntil(
    caches.open(CACHE).then(c => c.addAll(OFFLINE_URLS))
  )
  self.skipWaiting()
})

self.addEventListener('fetch', ev => {
  ev.respondWith(
    caches.match(ev.request).then(r => r || fetch(ev.request))
  )
})

// Note: background sync in production would require server + sync event registration.
