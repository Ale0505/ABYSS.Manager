self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('abyss-shell-'))await caches.delete(k);await self.clients.claim();})()));
// V2.4: network-first by default; no fetch handler, no authentication or data cache.
