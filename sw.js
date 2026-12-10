const C='fahm-salati-v45';
const AC='fahm-salati-audio';
const SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','d_steps.json','d_meta.json','d_new.json','d_quiz.json','d_p2.json','photos/44-1-rug.webp','photos/54-2-mihrab.webp','photos/46-3-quran.webp','photos/47-4-tasbih.webp','photos/48-5-wudu.webp','photos/49-6-fajr.webp','photos/50-7-masjid.webp','photos/51-10-wudu1.webp','photos/52-11-wudu2.webp','photos/53-12-jamaa.webp','photos/1-13-takbir.webp','photos/2-14-qiyam.webp','photos/3-15-ruku.webp','photos/4-16-sujud.webp','photos/5-17-tash.webp','photos/6-18-hands.webp','photos/7-19-tasbih.webp','fonts/16-amiri-400-ar.woff2','fonts/17-amiri-400-lat.woff2','fonts/18-amiri-400-other.woff2','fonts/19-amiri-700-ar.woff2','fonts/20-amiri-700-lat.woff2','fonts/21-amiri-700-other.woff2','fonts/22-tajawal-400-ar.woff2','fonts/23-tajawal-400-lat.woff2','fonts/24-tajawal-500-ar.woff2','fonts/25-tajawal-500-lat.woff2','fonts/26-tajawal-700-ar.woff2','fonts/27-tajawal-700-lat.woff2','fonts/28-tajawal-800-ar.woff2','fonts/29-tajawal-800-lat.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==AC).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
const u=new URL(e.request.url);if((u.hostname.endsWith('islamhouse.com')||u.hostname.endsWith('archive.org')))return;
 if(/\.mp3(\?|$)/.test(u.pathname)){
  e.respondWith(caches.open(AC).then(async c=>{
   const hit=await c.match(e.request.url);
   if(hit)return hit;
   const r=await fetch(e.request);
   if(r&&(r.status===200||r.type==='opaque')){
    c.put(e.request.url,r.clone()).then(()=>c.keys()).then(k=>{if(k.length>400)return Promise.all(k.slice(0,k.length-400).map(x=>c.delete(x)))}).catch(()=>{})}
   return r}));
  return}
 const ok=u.origin===location.origin||u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
 if(!ok)return;
 e.respondWith(fetch(e.request).then(r=>{const x=r.clone();caches.open(C).then(c=>c.put(e.request,x));return r}).catch(()=>caches.match(e.request)))});
