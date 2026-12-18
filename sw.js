/* SIPUES CO service worker — network-first shell, versioned cache. */
var CACHE_VERSION = 'sipues-v2';
var PRECACHE = ['/', '/index.html', '/offline.html', '/services.html', '/work.html',
  '/pricing.html', '/estimator.html', '/start.html', '/contact.html',
  '/assets/styles.css?v=1', '/assets/app.js?v=1', '/assets/config.js?v=1',
  '/assets/chat-widget.js?v=1', '/assets/img/icon-192.png', '/manifest.webmanifest'];
self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE_VERSION).then(function(c){ return c.addAll(PRECACHE); })
    .then(function(){ return self.skipWaiting(); }));
});
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){ return k !== CACHE_VERSION; })
      .map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener('fetch', function(e){
  if(e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(function(res){
      var copy = res.clone();
      caches.open(CACHE_VERSION).then(function(c){ c.put(e.request, copy); });
      return res;
    }).catch(function(){
      return caches.match(e.request).then(function(hit){
        if(hit) return hit;
        if(e.request.mode === 'navigate') return caches.match('/offline.html');
        return new Response('', {status: 504, statusText: 'Offline'});
      });
    })
  );
});
