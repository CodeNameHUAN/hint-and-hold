const C="hhc-v14";const F=["./","app.js","fb.js","firebase-config.js","fonts/alfa-slab-one-latin-400-normal.woff2","fonts/figtree-latin-400-normal.woff2","fonts/figtree-latin-600-normal.woff2","fonts/figtree-latin-800-normal.woff2","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","index.html","questions/questions.json","questions/packs.json","manifest.webmanifest"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
/* Alte Caches löschen: frühere Online-Versionen (hhc-*) und der Cache der früheren Spieleabend-Version im Root (hh-*).
   War die alte Root-Version noch aktiv, offene Seiten einmal neu laden, damit sofort die neue Version erscheint. */
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>{const moved=k.some(x=>x.startsWith("hh-"));
 return Promise.all(k.filter(x=>(x.startsWith("hhc-")||x.startsWith("hh-"))&&x!==C).map(x=>caches.delete(x))).then(()=>self.clients.claim())
  .then(()=>moved&&self.clients.matchAll({type:"window"}).then(cs=>cs.forEach(c=>c.navigate(c.url).catch(()=>{}))))})));
/* Seite, Code und Fragen: zuerst Netz (immer aktuell), offline aus dem Cache. Schriften/Bilder: zuerst Cache. */
self.addEventListener("fetch",e=>{
 const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 const fresh=r.mode==="navigate"||/\.(js|json|html|webmanifest)$/.test(new URL(r.url).pathname);
 if(fresh)e.respondWith(fetch(r,{cache:"no-cache"}).then(res=>{if(res.ok){const c=res.clone();caches.open(C).then(x=>x.put(r,c))}return res}).catch(()=>caches.match(r,{ignoreSearch:true})));
 else e.respondWith(caches.match(r,{ignoreSearch:true}).then(x=>x||fetch(r)));
});
