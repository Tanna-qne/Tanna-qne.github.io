const cacheName="again-think-ielts-v1"
const home=self.registration.scope
self.addEventListener("install",event=>event.waitUntil(caches.open(cacheName).then(c=>c.addAll(["./","./study.css","./study.js","./app.webmanifest"]))))
self.addEventListener("activate",event=>event.waitUntil(self.clients.claim()))
self.addEventListener("fetch",event=>{
 const req=event.request
 if(req.method!=="GET"||!req.url.startsWith(home))return
 event.respondWith(fetch(req).catch(async()=>{
 const c=await caches.open(cacheName)
 return (await c.match(req.mode==="navigate"?home:req))||Response.error()
 }))
})
