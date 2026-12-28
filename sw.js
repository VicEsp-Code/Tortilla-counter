const C='tortilla-v1',B=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(B)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tortilla-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 const letra=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(u.origin!==location.origin&&!letra)return;
 const red=()=>fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)))}return x});
 e.respondWith(letra?caches.match(r).then(x=>x||red()):red().catch(()=>caches.match(r).then(x=>x||(r.mode==='navigate'?caches.match('./'):Response.error()))))});
