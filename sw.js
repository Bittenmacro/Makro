/* Offline: hent altid nyeste fra nettet, og brug gemt kopi uden net */
const CACHE='makro-v1';
const CORE=['./','https://cdn.jsdelivr.net/npm/@zxing/browser@0.1.5/umd/zxing-browser.min.js','https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(CORE.map(u=>c.add(u)))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const u=e.request.url;
 if(e.request.method!=='GET'||u.includes('openfoodfacts'))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r})
  .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())));
});
