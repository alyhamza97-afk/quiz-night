// Offline copy of the whole app. Only this app's own caches (qn-…) are touched: the chess and bridge apps share the same web address.
const V='qn-c44df9c7',SHELL=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','photo.json','photo.bin'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('qn-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  // page: newest version when online, saved copy when offline or slow
  if(r.mode==='navigate'){e.respondWith(Promise.race([fetch(r),new Promise((_,no)=>setTimeout(no,4000))]).then(res=>{if(!res.ok)throw 0;const c=res.clone();e.waitUntil(caches.open(V).then(x=>x.put('index.html',c)));return res}).catch(()=>caches.match('index.html',{cacheName:V}).then(h=>h||fetch(r))));return}
  e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true}).then(h=>h||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}))))});
