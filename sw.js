/* Cafe Analyst offline cache and Android "share to app" receiver.
   Bump CACHE (and APP_VERSION in index.html) whenever you publish a new version.
   Pages are network first so updates show up; the cache is the offline fallback. */
const CACHE='cafe-analyst-1.4.0',SHARE='cafe-analyst-share';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('cafe-analyst-')&&k!==CACHE&&k!==SHARE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method==='POST'&&u.origin===location.origin&&u.pathname.endsWith('/share-target')){
    e.respondWith((async()=>{
      const scope=self.registration.scope;
      try{
        const fd=await r.formData(),files=fd.getAll('posfiles').filter(f=>f&&f.name);
        const c=await caches.open(SHARE);
        for(const k of await c.keys())await c.delete(k);
        let i=0;
        for(const f of files)await c.put(scope+'shared/'+(i++)+'/'+encodeURIComponent(f.name),new Response(f,{headers:{'Content-Type':f.type||'application/octet-stream'}}));
        return Response.redirect(scope+'?shared='+files.length,303);
      }catch(err){return Response.redirect(scope+'?shared=0',303)}
    })());
    return;
  }
  if(r.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(
    fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res})
      .catch(()=>caches.match(r).then(m=>m||(r.mode==='navigate'?caches.match('./index.html'):Response.error())))
  );
});
