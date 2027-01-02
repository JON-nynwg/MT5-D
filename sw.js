const CACHE='mt5-desk-v34-android';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','mt5-logo.png','fonts/roboto-latin-400-normal.woff2','fonts/roboto-latin-500-normal.woff2','fonts/roboto-latin-700-normal.woff2','fonts/roboto-condensed-latin-400-normal.woff2','fonts/roboto-condensed-latin-500-normal.woff2','fonts/roboto-condensed-latin-700-normal.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Network first so updates arrive; cached shell works offline. Never cache the Deriv relay.
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/deriv-rest/'))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
