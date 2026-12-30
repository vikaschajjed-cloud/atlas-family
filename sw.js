const buildId="e435d1896d3c0f",files=["Atlas.gs.txt","DM-Sans-OFL.txt","atlas.css","atlas.js","atlas.js.LEGAL.txt","dm-400Regular.woff","dm-700Bold.woff","favicon.svg","hills.svg","horizon.webp","icon192.png","icon512.png","index.html","manifest.webmanifest","pine.png"]
const root=new URL('./',self.location.href).href
const prefix='atlas:'+root+':',nameAtlas=prefix+buildId
const assets=files.map(file=>root+file)
self.addEventListener('message',event=>{
 if(event.data?.type==='ATLAS_INSTALL_UPDATE')event.waitUntil(self.skipWaiting())
 if(event.data?.type==='ATLAS_VERSION')event.ports[0]?.postMessage({build:buildId,version:13})
})
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const existing=await caches.keys()
 const cache=await caches.open(nameAtlas)
 // A new cache is ready only after every asset downloads successfully.
 await cache.addAll(assets.map(url=>new Request(url+'?release='+buildId,{cache:'reload'})))
 // Release 1 has no update button. Switch its worker without interrupting
 // open documents, editing any profiles or forcing a reload of an active form.
 if(existing.includes(prefix+'768c13be87e076')){
  await self.skipWaiting()
 }
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==nameAtlas)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 if(event.request.method!=='GET'||url.origin!==self.location.origin)return
 const clean=url.origin+url.pathname,path=clean===root?root+'index.html':clean
 if(!assets.includes(path))return
 event.respondWith(caches.open(nameAtlas).then(cache=>cache.match(path+'?release='+buildId)).then(r=>r||fetch(event.request)))
})
