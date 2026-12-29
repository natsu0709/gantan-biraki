// つながるときは最新版、つながらないときは保存した画面を使う
const C='gantan-v3', F=['./','style.css','cards.js','config.js','fb.js','app.js','fx.js','editor.js','icon-192.png','manifest.webmanifest'];
self.addEventListener('install',e=>{ self.skipWaiting(); e.waitUntil(caches.open(C).then(c=>c.addAll(F))) });
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('gantan-')).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin) return;
  e.respondWith(fetch(e.request).then(r=>{ if(r.ok&&!u.search){ const k=r.clone(); e.waitUntil(caches.open(C).then(c=>c.put(e.request,k))) } return r }).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
