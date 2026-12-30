// Works offline: page from the network when online, saved copy otherwise.
const V='balance-f36463d0',F=['./','manifest.webmanifest','icons/192.png','icons/512.png','fonts/atkinson-hyperlegible-latin-400-normal.woff2','fonts/atkinson-hyperlegible-latin-700-normal.woff2'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(F)))});
// other apps can share this address, so only this app's old copies are removed
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('balance-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(registration.scope))return;
 if(q.mode==='navigate')e.respondWith(fetch(q).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put('./',c)))}return r}).catch(()=>caches.match('./')));
 else e.respondWith(caches.match(q).then(r=>r||fetch(q)))});
