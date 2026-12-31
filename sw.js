const V='ims-41',IMG='ims-img-1',MAX=60;
const BASE=['./','index.html','application.js','anime.js','commun.js','commun.css','parc.js','pieces.js','situer.js','installer.js','manifest.json','icones/192.png','img/logo_ligne.webp'];
const LOURD=['lib/leaflet.js','lib/leaflet.css','afrique.json','villes.json','site/index.html','site/contenu.js','site/site.js','site/anime.js','site/commun.js','site/commun.css','site/img/logo_ligne.webp','site/img/meandres.webp','site/img/meandres-tel.webp','site/img/fleuve.webp','site/img/ph-carottes-p.webp','site/img/ph-carriere-p.webp','site/img/ph-concassage-p.webp','site/img/ph-foreuse-p.webp','site/img/ph-gisement-3d-g.webp','site/img/ph-goniometre-p.webp','site/img/ph-microscope-p.webp','site/img/ph-pesee-p.webp','site/img/ph-preparation-p.webp','site/img/ph-scanner-carottes-p.webp','site/img/ph-talus-p.webp','site/img/ph-tombereau-p.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(async c=>{await c.addAll(BASE);await Promise.allSettled(LOURD.map(u=>c.add(u)))}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('ims-')&&n!==V&&n!==IMG).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const borne=async c=>{const k=await c.keys();for(const r of k.slice(0,Math.max(0,k.length-MAX)))await c.delete(r)};
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 if(/\/(hd|sat)\/[^/]+\.(webp|jpg)$/.test(u.pathname)&&!u.pathname.endsWith('/ci_b.jpg')){ // images : le cache d'abord
  e.respondWith(caches.open(IMG).then(async c=>{const h=await c.match(r);if(h)return h;const n=await fetch(r);if(n.ok){await c.put(r,n.clone());await borne(c)}return n}));return}
 e.respondWith(caches.open(V).then(async c=>{try{const net=fetch(r).then(async n=>{if(n.ok)await c.put(r,n.clone());return n});
  if(r.mode==='navigate'||/\.(js|css)$/.test(u.pathname)){const g=await c.match(r,{ignoreSearch:true});if(g){net.catch(()=>{});e.waitUntil(net.catch(()=>{}));return await Promise.race([net,new Promise(k=>setTimeout(()=>k(g),1500))])}}
  return await net}catch(x){const h=await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'&&await c.match('index.html'));if(h)return h;throw x}}))});
