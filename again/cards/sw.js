const key="again-think-ielts-v5",home=self.registration.scope
const assets=["./","./study.css?v=4","./study.js?v=5","./app.webmanifest","./daily.json"]
self.addEventListener("install",e=>e.waitUntil(caches.open(key).then(c=>c.addAll(assets.map(a=>new Request(new URL(a,home),{cache:"reload"})))).then(()=>self.skipWaiting())))
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()))
self.addEventListener("fetch",e=>{
 const r=e.request
 if(r.method!=="GET"||!r.url.startsWith(home))return
 e.respondWith((async()=>{
 const c=await caches.open(key)
 const dest=r.mode==="navigate"?home:r.url
 try{
 const res=await fetch(r)
 if(res.ok){
 if(r.url===home+"daily.json"&&Array.isArray(await res.clone().json()))await c.put(dest,res.clone())
 return res
 }
 }catch{}
 return (await c.match(dest))||Response.error()
 })())
})
