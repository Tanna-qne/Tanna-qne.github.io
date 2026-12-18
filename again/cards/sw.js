const cacheName="again-think-ielts-v2"
const home=self.registration.scope
self.addEventListener("install",event=>event.waitUntil(caches.open(cacheName).then(c=>c.addAll(["./","./study.css?v=2","./study.js?v=2","./app.webmanifest"]))))
self.addEventListener("activate",event=>event.waitUntil(self.clients.claim()))
self.addEventListener("fetch",event=>{
 const req=event.request
 if(req.method!=="GET"||!req.url.startsWith(home))return
 event.respondWith(fetch(req).catch(async()=>{
 const c=await caches.open(cacheName)
 return (await c.match(req.mode==="navigate"?home:req))||Response.error()
 }))
})
self.addEventListener("activate",event=>event.waitUntil(caches.delete("again-think-ielts-v1")))
