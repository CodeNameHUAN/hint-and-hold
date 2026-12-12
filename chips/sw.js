const C="hhc-v9";const F=["./","app.js","fb.js","firebase-config.js","fonts/alfa-slab-one-latin-400-normal.woff2","fonts/figtree-latin-400-normal.woff2","fonts/figtree-latin-600-normal.woff2","fonts/figtree-latin-800-normal.woff2","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","index.html","questions/questions.json","questions/packs.json","manifest.webmanifest"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("hhc-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* Seite, Code und Fragen: zuerst Netz (immer aktuell), offline aus dem Cache. Schriften/Bilder: zuerst Cache. */
self.addEventListener("fetch",e=>{
 const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 const fresh=r.mode==="navigate"||/\.(js|json|html|webmanifest)$/.test(new URL(r.url).pathname);
 if(fresh)e.respondWith(fetch(r,{cache:"no-cache"}).then(res=>{if(res.ok){const c=res.clone();caches.open(C).then(x=>x.put(r,c))}return res}).catch(()=>caches.match(r,{ignoreSearch:true})));
 else e.respondWith(caches.match(r,{ignoreSearch:true}).then(x=>x||fetch(r)));
});
