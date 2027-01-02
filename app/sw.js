// POPメーカー（アプリ版）：いつも最新を出すための仕組み。版 20270102132901
// 方針：ネットにつながる時は必ずネットから最新を読む。つながらない時だけ前回の分を出す。
const C='popmaker-20270102132901';
self.addEventListener('install',e=>{ self.skipWaiting(); });
self.addEventListener('activate',e=>{ e.waitUntil((async()=>{ for(const k of await caches.keys()) if(k!==C) await caches.delete(k); await self.clients.claim(); })()); });
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET') return;
  const u=new URL(r.url); if(u.origin!==location.origin) return;   // 書体・外の部品はブラウザに任せる
  if(/\.(onnx|wasm|mjs|gz)$/.test(u.pathname)) return;               // 切り抜き・文字の読み取りの大きい部品はブラウザに任せる
  e.respondWith((async()=>{
    try{ const res=await fetch(r,{cache:'no-cache'}); if(res.ok){ const c=await caches.open(C); c.put(r,res.clone()); } return res; }
    catch(err){ const hit=await caches.match(r,{ignoreSearch:true}); if(hit) return hit; throw err; }
  })());
});
