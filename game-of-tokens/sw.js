// Scoped cache: does not intercept the parent EigenBytes site or third-party downloads.
const CACHE='eigenbytes-game-of-tokens-v1.3.0-1';
const scope=new URL(self.registration.scope);
const files=['./','./index.html','./style.css','./app.js','./engine.js','./levels.js','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png'].map(p=>new URL(p,scope).href);
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('eigenbytes-game-of-tokens-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const r=event.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;
 if(r.mode==='navigate'){
  event.respondWith(fetch(r).then(response=>response.ok?response:Promise.reject()).catch(()=>caches.open(CACHE).then(c=>c.match(new URL('./index.html',scope).href))));
  return;
 }
 if(!files.includes(u.href))return;
 event.respondWith(caches.open(CACHE).then(async c=>{const old=await c.match(r);if(old)return old;const res=await fetch(r);if(res.ok)await c.put(r,res.clone());return res;}));
});
