const C='satzbuch-v10',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
  const save=n=>{if(n.ok&&(new URL(q.url).origin===location.origin||/fonts\.(googleapis|gstatic)/.test(q.url))){const cp=n.clone();caches.open(C).then(c=>c.put(q,cp))}return n};
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(save).catch(()=>caches.match(q).then(r=>r||caches.match('./'))));return}
  e.respondWith(caches.match(q).then(r=>r||fetch(q).then(save)))});
