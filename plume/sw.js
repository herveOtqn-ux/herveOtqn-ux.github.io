// Plume : garde l'appli sur l'appareil pour marcher sans Internet.
const CACHE='plume-1';
const FILES=['./','manifest.webmanifest','icone-192.png','icone-512.png','icone-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('plume-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Ouvre tout de suite la copie gardée, puis va chercher la nouvelle version pour la fois suivante.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin) return;
  const cle=e.request.mode==='navigate'?new URL('./',self.registration.scope).href:e.request.url;
  const neuf=fetch(cle,{cache:'no-cache'}).then(async r=>{ if(r.ok) await (await caches.open(CACHE)).put(cle,r.clone()); return r; });
  e.waitUntil(neuf.catch(()=>{}));
  e.respondWith(caches.open(CACHE).then(c=>c.match(cle)).then(r=>r||neuf));
});
