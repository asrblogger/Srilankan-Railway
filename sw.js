/* keeps the game playable without internet after the first visit */
const V='slrf-32',CORE=['./','index.html','logo.webp','voice.mp3','people.mp3','ballast_c.webp','ballast_n.webp','bush.webp','clay_c.webp','clay_n.webp','frond.webp','grass.webp','leaf.webp','models.json','need.webp','pave_c.webp','pave_n.webp','rho.webp','stone_c.webp','stone_n.webp','tar_c.webp','tar_n.webp','tea_c.webp','tea_n.webp','tul.webp','turf_c.webp','turf_n.webp','wall_c.webp','zinc_c.webp','zinc_n.webp','real.json','r_barrel0.webp','r_bask0.webp','r_bench90.webp','r_bike0.webp','r_bould10.webp','r_bould20.webp','r_car90.webp','r_cow90.webp','r_crate0.webp','r_dog90.webp','r_fcart0.webp','r_fern0.webp','r_gclump0.webp','r_pplant0.webp','r_scoot0.webp','r_shrub10.webp','r_shrub20.webp','r_suitc0.webp','r_suitc1.webp','r_tuk90.webp','icon.png','icon-round.png','manifest.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const OK=u=>u.origin===location.origin||/(^|\.)(jsdelivr\.net|googleapis\.com|gstatic\.com)$/.test(u.hostname);
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||!OK(u))return;
 const net=()=>fetch(q).then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();if(r.status!==206)caches.open(V).then(s=>s.put(q,c)).catch(()=>{})}return r});
 if(q.mode==='navigate'||u.pathname.endsWith('index.html')||/voice-(human|real)\.\w+$/.test(u.pathname))e.respondWith(net().catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
 else e.respondWith(caches.match(q).then(r=>r||net()))});
