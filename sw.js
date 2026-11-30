// 日文天國 離線快取：有網路時抓最新版，沒網路時用快取
// 每次更新網站時把 VERSION 改一下（例如 v2 → v3）
const VERSION='nihongo-v2';
const FILES=['./','index.html','manifest.json','apple-touch-icon.png','icon-192.png','icon-512.png','data/kana.json',
 ...['N5','N4','N3','N2','N1'].flatMap(l=>['data/v'+l+'.json','data/g'+l+'.json'])];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith((async()=>{
  const cache=await caches.open(VERSION);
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
