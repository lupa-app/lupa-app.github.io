const C='lupa-v15';
const F=['./','index.html','manifest.webmanifest','fig-ris33.jpg','fig-ris34.jpg','tf-rizon.jpg','tf-rizon2.jpg','tf-penrose.jpg','tf-shell.jpg','tf-podgot.jpg','tf-socio.jpg','sl-ris8.jpg','sl-uttem.jpg','sl-crm.jpg','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 const page=r.mode==='navigate'||/\/(index\.html)?$/.test(new URL(r.url).pathname);
 if(page){ /* страница: сначала сеть (свежая версия), без сети — из кеша */
  e.respondWith(fetch(r).then(x=>{const cp=x.clone();caches.open(C).then(c=>c.put('index.html',cp));return x}).catch(()=>caches.match('index.html',{ignoreSearch:true}).then(x=>x||caches.match('./'))));return}
 e.respondWith(caches.open(C).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>{const n=fetch(r).then(x=>{if(x&&(x.ok||x.type==='opaque'))c.put(r,x.clone());return x}).catch(()=>hit);return hit||n})))});
