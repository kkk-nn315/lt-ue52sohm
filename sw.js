// 오프라인용: 화면과 소리를 저장해 둔다
const PAGE='page-v1',AUDIO='audio-v1';
const CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(PAGE).then(c=>c.addAll(CORE)));});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const busy=new Map();
function save(url){ // 파일 전체를 받아 저장 (같은 파일은 한 번만)
 if(busy.has(url))return busy.get(url);
 const p=(async()=>{const r=await fetch(url,{cache:'no-cache'});if(r.status!==200)throw new Error('http '+r.status);
  const b=await r.arrayBuffer();const res=new Response(b,{headers:{'Content-Type':'audio/mpeg','Content-Length':String(b.byteLength)}});
  let ok=true;try{await (await caches.open(AUDIO)).put(url,res.clone());}catch(e){ok=false;}
  return {b,ok};})().finally(()=>busy.delete(url));
 busy.set(url,p);return p;
}
function answer(b,range,saved){
 const h={'Content-Type':'audio/mpeg','X-Saved':saved?'1':'0'};
 const m=range&&/bytes=(\d+)-(\d*)/.exec(range);
 if(!m)return new Response(b,{status:200,headers:h});
 const a=+m[1],z=Math.min(m[2]?+m[2]:b.byteLength-1,b.byteLength-1);
 h['Content-Range']='bytes '+a+'-'+z+'/'+b.byteLength;h['Accept-Ranges']='bytes';
 return new Response(b.slice(a,z+1),{status:206,headers:h});
}
self.addEventListener('fetch',e=>{
 const q=e.request,u=new URL(q.url);
 if(q.method!=='GET'||u.origin!==location.origin)return;
 if(/\/audio\/[^/]+\.mp3$/.test(u.pathname)){
  e.respondWith((async()=>{
   const range=q.headers.get('Range');
   const hit=await (await caches.open(AUDIO)).match(q.url);
   if(hit)return answer(await hit.arrayBuffer(),range,true);
   if(range){const res=fetch(q);e.waitUntil(save(q.url).catch(()=>{}));return res;}
   const {b,ok}=await save(q.url);return answer(b,null,ok);
  })());
  return;
 }
 const scope=new URL(self.registration.scope).pathname;
 if(u.pathname===scope||u.pathname===scope+'index.html'||CORE.includes(u.pathname.slice(scope.length))){
  e.respondWith((async()=>{
   const c=await caches.open(PAGE);const key=u.pathname===scope?scope+'index.html':u.pathname;
   const hit=await c.match(key);
   const net=fetch(key,{cache:'no-cache'}).then(async r=>{if(r.ok)await c.put(key,r.clone());return r;});
   if(hit){e.waitUntil(net.catch(()=>{}));return hit;}
   return net;
  })());
 }
});
