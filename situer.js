(()=>{
const A=window.IMSApp,{$,etat:T}=A,PO=A.PORTAILS||{},NOM=new Map(A.NOMS),E=window.IMSParc.E;
const lit=n=>A.DATA&&A.DATA[n]?Promise.resolve(A.DATA[n]):fetch(n).then(r=>{if(!r.ok)throw 0;return r.json()});
const outil=()=>window.L?Promise.resolve():new Promise((ok,ko)=>{const c=document.createElement('link'),s=document.createElement('script');c.rel='stylesheet';c.href='lib/leaflet.css';s.src='lib/leaflet.js';s.onload=ok;s.onerror=()=>{s.remove();ko()};document.head.append(c,s)});
let m,pays,G,V,noms,rep,d,pos=null;
const dans=(la,lo,g)=>{let r=false;for(const p of g.type==='Polygon'?[g.coordinates]:g.coordinates){let o=false;for(const a of p)for(let i=0,j=a.length-1;i<a.length;j=i++){const [x,y]=a[i],[u,w]=a[j];if((y>la)!==(w>la)&&lo<(u-x)*(la-y)/(w-y)+x)o=!o}if(o)r=true}return r};
const ou=(la,lo)=>{const f=G.features.find(f=>dans(la,lo,f.geometry));return f&&f.properties.i};
const km=(a,b,c,e)=>{const r=Math.PI/180,s=Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((e-b)*r/2)**2;return 12742*Math.asin(Math.sqrt(s))};
const proche=(la,lo,k)=>{let v=null,q=1e9;for(const x of V[k]||[]){const z=km(la,lo,x[0],x[1]);if(z<q){q=z;v=x}}return v&&{n:v[2],k:q}};
const dist=k=>k<1?'moins d\'un kilomètre':(k<10?k.toFixed(1).replace('.',','):Math.round(k))+' km',c4=(x,p,n)=>Math.abs(x).toFixed(4).replace('.',',')+'° '+(x<0?n:p);
const de=n=>(/^[aeiouéèêàâîôù]/i.test(n)?'d\'':'de ')+n;
const style=f=>{const s=f.properties.i===T.pays;return{color:s?'#F7C948':'#8fb0d3',weight:s?2.5:.8,fillColor:s?'#1E3A5F':'#35587f',fillOpacity:1}};
function ecrit(){noms.clearLayers();const b=m.getBounds(),z=m.getZoom(),k=T.pays,pris=[],t=m.getSize(),L_=window.L;
 const met=(la,lo,n,c)=>{if(!b.contains([la,lo]))return;const p=m.latLngToContainerPoint([la,lo]),w=n.length*6.8+12,r=[p.x-w/2,p.y-(c==='pn'?9:24),p.x+w/2,p.y+(c==='pn'?9:5)];if(r[0]<0||r[2]>t.x||r[1]<0||pris.some(q=>r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1]))return;pris.push(r);
  noms.addLayer(L_.marker([la,lo],{interactive:false,keyboard:false,icon:L_.divIcon({className:c,html:'<b>'+E(n)+'</b>',iconSize:[0,0]})}))};
 if(!k||z<4.5){for(const f of G.features)if(!k||f.properties.i!==k)met(f.properties.c[0],f.properties.c[1],f.properties.n,'pn');return}
 for(const v of V[k]||[]){if(pris.length>45)break;met(v[0],v[1],v[2],'vn')}}
function dit(x){const p=pos,k=T.pays;$('sitv').hidden=$('site').hidden=!p;$('sita').hidden=!k;const o=$('sitp'),q=PO[k];o.hidden=!q;if(q)o.innerHTML=`Titres accordés : <a href="${E(q[0])}" target="_blank" rel="noopener">carte officielle</a> (${E(q[1])}).`;
 $('sitt').innerHTML=x?E(x):!k?'<b>Touchez votre pays.</b>':!p?`<b>${E(NOM.get(k)||'')} : touchez l'emplacement de votre site.</b> Rapprochez la carte pour être plus précis.`:`<b>${E(p.t)}</b><br>${c4(p.la,'N','S')} ; ${c4(p.lo,'E','O')}${p.v?`<br>À ${dist(p.d)} ${E(de(p.v))}, à vol d'oiseau`:''}${p.pr?`. Précision du téléphone : ${p.pr} m`:''}${p.h?`<br><b>Ce point semble hors du pays choisi${NOM.get(p.h)?' ('+E(NOM.get(p.h))+')':''}.</b> Vérifiez.`:''}`}
function marque(){rep.clearLayers();if(pos)rep.addLayer(L.circleMarker([pos.la,pos.lo],{radius:15,color:'#F7C948',weight:3,fill:false,interactive:false})).addLayer(L.circleMarker([pos.la,pos.lo],{radius:6,color:'#000',weight:2,fillColor:'#F7C948',fillOpacity:1,interactive:false}))}
function pose(la,lo,pr){const i=ou(la,lo),k=T.pays,v=i===k?proche(la,lo,k):null;pos={k,la:+la.toFixed(5),lo:+lo.toFixed(5),v:v?v.n:'',d:v?+v.k.toFixed(1):0,t:!v?'Site placé sur la carte':v.k<1?'Site à '+v.n:v.k<=15?'Site près '+de(v.n):'Site à '+Math.round(v.k)+' km '+de(v.n),pr:pr||0,h:i!==k?i||'x':''};marque();dit();m.invalidateSize({pan:false});m.panInside([la,lo],{padding:[40,50]})}
const cadre=()=>{const f=G.features.find(f=>f.properties.i===T.pays);if(pos)m.setView([pos.la,pos.lo],Math.max(m.getZoom()||0,8));else if(f)m.fitBounds(L.geoJSON(f).getBounds(),{padding:[14,14]});else m.fitBounds([[-35,-18],[37.5,51.5]])};
const choisit=i=>{T.pays=i;pos=null;pays.setStyle(style);marque();dit();cadre()};
let voulu=false,encours=false;
async function ouvre(e){if(e)d=e.currentTarget||null;$('sit').hidden=false;document.documentElement.style.overflow='hidden';$('sitf').focus();
 if(!m){$('sitt').textContent=voulu?'La carte se charge, votre position suivra…':'La carte se charge…';encours=true;try{[,G,V]=await Promise.all([outil(),lit('afrique.json'),lit('villes.json')])}catch(x){$('sitt').textContent='La carte ne s\'est pas chargée. Vérifiez votre connexion, puis rouvrez-la.';voulu=false;return}finally{encours=false}
  if(m)return;const aire=f=>{const b=L.geoJSON(f).getBounds();return(b.getEast()-b.getWest())*(b.getNorth()-b.getSouth())};G.features.sort((a,b)=>aire(b)-aire(a));m=L.map('sitc',{zoomSnap:.25,minZoom:2,maxZoom:14,maxBounds:[[-48,-42],[50,75]],maxBoundsViscosity:.8,preferCanvas:true,zoomControl:false});m.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>').addAttribution('Natural Earth, GeoNames (CC BY 4.0)');
  L.control.zoom({position:'topright',zoomInTitle:'Rapprocher',zoomOutTitle:'Éloigner'}).addTo(m);pays=L.geoJSON(G,{style}).addTo(m);rep=L.layerGroup().addTo(m);noms=L.layerGroup().addTo(m);
  m.on('moveend resize',ecrit);m.on('click',x=>{const{lat:la,lng:lo}=x.latlng;if(!T.pays){const i=ou(la,lo);if(i)choisit(i);return}pose(la,lo)})}
 pos=T.pos;m.invalidateSize();pays.setStyle(style);marque();dit();cadre();if(voulu){voulu=false;$('sitg').onclick()}}
const ferme=()=>{voulu=false;$('sit').hidden=true;document.documentElement.style.overflow='';if(d&&d.isConnected)d.focus()};
$('sitf').onclick=ferme;addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('sit').hidden)ferme()});
$('sitv').onclick=()=>{T.pos=pos;ferme()};$('site').onclick=()=>{pos=null;T.pos=null;marque();dit()};$('sita').onclick=()=>{if(m)choisit('')};
$('sitg').onclick=()=>{if(!m){voulu=true;if(encours)$('sitt').textContent='La carte se charge, votre position suivra…';else ouvre();return}if(!navigator.geolocation)return dit('Ce navigateur ne donne pas la position. Touchez la carte.');dit('Recherche de votre position…');
 navigator.geolocation.getCurrentPosition(g=>{const{latitude:la,longitude:lo,accuracy:p}=g.coords,i=ou(la,lo);if(!T.pays){if(!i)return dit('Vous semblez être hors d\'Afrique. Touchez votre pays sur la carte.');choisit(i)}pose(la,lo,Math.round(p));m.setView([la,lo],11)},
  x=>dit(x.code===1?'Position refusée par le téléphone. Autorisez-la dans les réglages, ou touchez la carte.':'Position introuvable pour l\'instant. Touchez la carte.'),{enableHighAccuracy:true,timeout:15000,maximumAge:60000})};
document.querySelectorAll('[data-sit]').forEach(b=>b.onclick=ouvre);
})();
