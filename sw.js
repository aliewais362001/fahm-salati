const C='fahm-salati-v106';
const AC='fahm-salati-audio';
const CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png',
'd_meta.json','d_new.json','d_quiz.json','d_steps.json','d_videos.json','d_p2.json','n1map.json','tafix.json','tafmap.json',
'qtext1.json','qtext2.json','qtext3.json','qtext4.json',
'fonts/p1.woff2','fonts/p2.woff2','fonts/p3.woff2',
'photos/44-1-rug.webp','photos/54-2-mihrab.webp','photos/46-3-quran.webp','photos/47-4-tasbih.webp','photos/48-5-wudu.webp','photos/49-6-fajr.webp','photos/50-7-masjid.webp','photos/51-10-wudu1.webp','photos/52-11-wudu2.webp','photos/53-12-jamaa.webp','photos/1-13-takbir.webp','photos/2-14-qiyam.webp','photos/3-15-ruku.webp','photos/4-16-sujud.webp','photos/5-17-tash.webp','photos/6-18-hands.webp','photos/7-19-tasbih.webp'];
const PAGES=[];for(let i=1;i<=31;i++)PAGES.push('pg/pg'+String(i).padStart(2,'0')+'.json');
const FONTCSS='https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Tajawal:wght@400;500;700;800&display=swap';
function put(c,url){return fetch(url,{cache:'reload'}).then(r=>{if(r&&(r.status===200||r.type==='opaque'))return c.put(url,r);}).catch(()=>{})}
self.addEventListener('install',e=>{
 e.waitUntil(caches.open(C).then(async c=>{
  await Promise.all(CORE.map(u=>put(c,u)));
  await put(c,FONTCSS);
  try{const css=await c.match(FONTCSS);if(css){const t=await css.text();const urls=[...new Set((t.match(/https:\/\/fonts\.gstatic\.com\/[^)'"]+/g)||[]))];await Promise.all(urls.map(u=>put(c,u)))}}catch(err){}
  await Promise.all(PAGES.map(u=>put(c,u)));
 }).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==AC).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const OFF='<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>فاهم صلاتي</title><style>body{font-family:system-ui,sans-serif;background:#fdf8f3;color:#3a2b3f;margin:0;display:flex;min-height:100vh;align-items:center;justify-content:center;text-align:center;padding:24px;line-height:1.9}div{max-width:420px}h1{font-size:1.2em;color:#5e3566}p{font-size:1em}</style></head><body><div><h1>لا يوجد اتصال بالإنترنت</h1><p>لم تُحمَّل نسخة التطبيق بعد على هذا الجهاز. اتصل بالإنترنت مرة واحدة ليُحفظ التطبيق، وبعدها يفتح دون اتصال.</p></div></body></html>';
self.addEventListener('fetch',e=>{
 const req=e.request;const u=new URL(req.url);
 if(req.method!=='GET')return;
 if(u.hostname.endsWith('islamhouse.com')||u.hostname.endsWith('archive.org'))return;
 if(/\.mp3(\?|$)/.test(u.pathname)){
  e.respondWith(caches.open(AC).then(async c=>{
   const hit=await c.match(req.url);
   if(hit)return hit;
   const r=await fetch(req);
   if(r&&(r.status===200||r.type==='opaque')){
    c.put(req.url,r.clone()).then(()=>c.keys()).then(k=>{if(k.length>400)return Promise.all(k.slice(0,k.length-400).map(x=>c.delete(x)))}).catch(()=>{})}
   return r}));
  return}
 const same=u.origin===location.origin;
 const fonty=u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'||u.hostname==='cdn.jsdelivr.net';
 if(!same&&!fonty)return;
 if(req.mode==='navigate'){
  e.respondWith(caches.open(C).then(async c=>{
   const hit=await c.match('index.html');
   const net=fetch(req).then(r=>{if(r&&r.status===200)c.put('index.html',r.clone());return r}).catch(()=>null);
   if(hit){e.waitUntil(net);return hit}
   const r=await net;if(r)return r;
   return new Response(OFF,{headers:{'Content-Type':'text/html; charset=utf-8'}});
  }));
  return}
 e.respondWith(caches.open(C).then(async c=>{
  const hit=await c.match(req,{ignoreSearch:true});
  const net=fetch(req).then(r=>{if(r&&(r.status===200||r.type==='opaque'))c.put(req,r.clone());return r});
  if(hit){e.waitUntil(net.catch(()=>{}));return hit}
  try{return await net}catch(err){
   const alt=await c.match(req);
   if(alt)return alt;
   return new Response('',{status:503,statusText:'offline'})}
 }));
});
