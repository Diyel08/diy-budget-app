/* Offline support: keeps a copy of the app on the phone. Exchange-rate requests always go to the internet. */
const CACHE='budget-v100';
const SHELL=['./','./index.html','./manifest.webmanifest','./style.css?v=100','./script.js?v=100','./icons/icon-32.png','./icons/icon-180.png','./icons/icon-192.png','./icons/icon-512.png'];
/* one missing file (say, an icon not uploaded yet) must not stop the app from installing */
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>null)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('budget-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  /* the app page: try the internet first so updates arrive, fall back to the saved copy when offline */
  /* slow or flaky signal: after 4 seconds use the saved copy instead of a blank screen; a late reply still updates the copy */
  if(e.request.mode==='navigate'){const net=fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put('./index.html',c))}return r});
    e.respondWith(Promise.race([net.catch(()=>caches.match('./index.html')),new Promise(res=>setTimeout(()=>caches.match('./index.html').then(c=>c&&res(c)),4000))]).then(r=>r||net));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
