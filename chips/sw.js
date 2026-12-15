/* Die Online-Version liegt jetzt im Root (/). Dieser Service Worker meldet den alten unter /chips/ ab
   und lädt offene Seiten neu, die dann auf / weitergeleitet werden. */
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.registration.unregister()
 .then(()=>self.clients.matchAll({type:"window"})).then(cs=>cs.forEach(c=>c.navigate(c.url).catch(()=>{})))));
