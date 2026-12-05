const C='fahm-salati-v27';
const SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','d_steps.json','d_meta.json','d_new.json','d_quiz.json','d_p2.json','photos/1-rug.jpg','photos/2-mihrab.jpg','photos/3-quran.jpg','photos/4-tasbih.jpg','photos/5-wudu.jpg','photos/6-fajr.jpg','photos/7-masjid.jpg','photos/8-ruku.jpg','photos/9-tash.jpg','photos/10-wudu1.jpg','photos/11-wudu2.jpg','photos/12-jamaa.jpg','photos/1-13-takbir.webp','photos/2-14-qiyam.webp','photos/3-15-ruku.webp','photos/4-16-sujud.webp','photos/5-17-tash.webp','photos/6-18-hands.webp','photos/7-19-tasbih.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.headers.has('range'))return;
 const ok=u.origin===location.origin||u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
 if(!ok)return;
 e.respondWith(fetch(e.request).then(r=>{const x=r.clone();caches.open(C).then(c=>c.put(e.request,x));return r}).catch(()=>caches.match(e.request)))});
