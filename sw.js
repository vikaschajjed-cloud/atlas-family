const root=new URL('./',self.location.href).href,prefix='atlas:'+root+':',nameAtlas=prefix+'1cb30255e5f4ff',assets=["Atlas.gs.txt","atlas.css","atlas.js","atlas.js.LEGAL.txt","favicon.svg","hills.svg","icon192.png","icon512.png","index.html","manifest.webmanifest"].map(file=>root+file)
self.addEventListener('message',e=>{
 if(e.data?.type==='ATLAS_INSTALL_UPDATE')e.waitUntil(self.skipWaiting())
})
self.addEventListener('install',e=>e.waitUntil(caches.open(nameAtlas).then(c=>c.addAll(assets.map(url=>new Request(url,{cache:'reload'}))))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==nameAtlas)await caches.delete(k);await self.clients.claim()})()))
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url)
 if(e.request.method!=='GET'||url.origin!==location.origin)return
 const clean=url.origin+url.pathname, path=clean===root?root+'index.html':clean
 if(!assets.includes(path))return
 e.respondWith(caches.open(nameAtlas).then(c=>c.match(path)).then(r=>r||fetch(e.request)))
})