const prefix='bizim-ev:'+self.registration.scope+':'
const name=prefix+'970fe6cd54371405'
const files=["index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"]
self.addEventListener('install',event=>event.waitUntil(caches.open(name).then(cache=>cache.addAll(files))))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==name)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 if(event.request.method!=='GET'||!url.href.startsWith(self.registration.scope))return
 const path=url.pathname.slice(new URL(self.registration.scope).pathname.length)||'index.html'
 if(!files.includes(path))return
 event.respondWith(caches.open(name).then(async cache=>(await cache.match(path))||fetch(event.request)))
})
