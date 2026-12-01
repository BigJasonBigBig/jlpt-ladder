// 日文天國 離線快取：有網路時抓最新版，沒網路時用快取
// 每次更新網站時把 VERSION 改一下（例如 v4 → v5）
const VERSION='nihongo-v9';
const FONTS='nihongo-fonts';
const FILES=['./','index.html','manifest.json','apple-touch-icon.png','icon-192.png','icon-512.png','data/kana.json','data/kanji.json','data/rd.json',
 ...['N5','N4','N3','N2','N1'].flatMap(l=>['data/v'+l+'.json','data/g'+l+'.json'])];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION&&k!==FONTS).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);
 // 字體：先用快取（字體不會變），沒有才下載並存起來
 if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){
  e.respondWith(caches.open(FONTS).then(async c=>{const hit=await c.match(r);if(hit)return hit;try{const net=await fetch(r);if(net&&(net.ok||net.type==='opaque'))c.put(r,net.clone());return net}catch(err){return hit||Response.error()}}));
  return;
 }
 if(u.origin!==location.origin)return;
 e.respondWith((async()=>{
  const cache=await caches.open(VERSION);
  if(self.navigator&&self.navigator.onLine===false){const hit=await cache.match(r,{ignoreSearch:true})||(r.mode==='navigate'?await cache.match('index.html'):null);if(hit)return hit}
  try{
   const net=await Promise.race([fetch(r),new Promise((_,rej)=>setTimeout(()=>rej('timeout'),4000))]);
   if(net&&net.ok)cache.put(r,net.clone());
   return net;
  }catch(err){
   const hit=await cache.match(r,{ignoreSearch:true})||(r.mode==='navigate'?await cache.match('index.html'):null);
   return hit||Response.error();
  }
 })());
});
