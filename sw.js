const cacheName="viatge-xina-guide-20261203-1";
const assets=["./","index.html","style.css","guide.js","pequin.webp","xangai.webp","yiwu.webp","canton.webp"];
self.addEventListener("install",event=>{
  event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(assets)).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("viatge-xina-guide-")&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",event=>{
  if(event.request.method!=="GET" || !event.request.url.startsWith(self.registration.scope))return;
  event.respondWith(caches.open(cacheName).then(async cache=>{
    const url=new URL(event.request.url);
    const key=event.request.mode==="navigate"?new URL("./",self.registration.scope).href:url.href;
    return await cache.match(key) || fetch(event.request);
  }));
});
