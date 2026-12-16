self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('abyss-shell-'))await caches.delete(k);await self.clients.claim();})()));

// ABYSS Organic palette v1.2

// ABYSS v1.3 commercial editors
