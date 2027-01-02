(()=>{
const pano=document.getElementById('pano'),vues=[...document.querySelectorAll('svg[data-s]')];if(!pano||!('IntersectionObserver'in window))return;
const NS='http://www.w3.org/2000/svg',{sin,cos,PI,min,max,abs,hypot,atan2,acos}=Math,calme=matchMedia('(prefers-reduced-motion:reduce)'),
borne=x=>x<0?0:x>1?1:x,pas=(a,b,t)=>{const x=borne((t-a)/(b-a));return x*x*(3-2*x)},droit=(a,b,t)=>borne((t-a)/(b-a)),mel=(a,b,x)=>a+(b-a)*x,n1=x=>Math.round(x*100)/100,
at=(e,o)=>{for(const k in o)e.setAttribute(k,o[k])},va=(e,x,y,plus='')=>e.setAttribute('transform',`translate(${n1(x)} ${n1(y)})${plus}`),
cree=(p,t,o)=>{const e=document.createElementNS(NS,t);at(e,o);p.appendChild(e);return e},
autour=(e,x,y,sx,sy,r=0)=>e.setAttribute('transform',`translate(${x} ${y})${r?` rotate(${n1(r)})`:''} scale(${n1(sx)} ${n1(sy)}) translate(${-x} ${-y})`);
let num=0;

const ET=[
{deb:0,pose(n){n.or=n.or.map(e=>({e,d:hypot(e.getAttribute('cx')-140,e.getAttribute('cy')-372),r:+e.getAttribute('r')}));n.ecl=[0,1,2,3].map(()=>cree(n.tige2[0].parentNode,'circle',{r:2,fill:'#8FA9C2'}));n.car.forEach(e=>at(e,{pathLength:1,'stroke-dasharray':'1 1'}))},
 joue(n,T){const t=T%14,h=48*(droit(.5,3.4,t)-pas(3.5,4.2,t)+droit(4.3,7.2,t)-pas(7.3,8,t)),p=48*(droit(.5,3.4,t)+droit(4.3,7.2,t))-96*pas(12.4,13.6,t),f=t>.5&&t<3.4||t>4.3&&t<7.2,v=f?sin(T*38)*.7:0;
  va(n.tete[0],v,h);at(n.tige1[0],{d:`M140 ${n1(170+h)}V292`});at(n.tige2[0],{d:`M140 292V${n1(max(292,288+p))}`});va(n.pointe[0],0,p-96);
  for(const o of n.or){const a=4.6+o.d/110*2.6;at(o.e,{r:n1(o.r*(pas(a,a+.5,t)-pas(12.6,13.4,t)))})}
  n.car.forEach((e,i)=>at(e,{'stroke-dashoffset':n1(1-(i?pas(7.3,8.1,t):pas(3.5,4.3,t))),opacity:n1(1-pas(12.6,13.4,t))}));
  n.ecl.forEach((e,i)=>{const u=(T*1.5+i/4)%1,s=i%2?1:-1;at(e,{cx:n1(140+s*(10+u*22)),cy:n1(297-26*u*(1-u)*(i>1?1.5:1)),opacity:f?n1(1-u*u):0})})}},
{deb:0,pose(n,s){const id='lv'+(++num),c=cree(s,'clipPath',{id});n.cl=cree(c,'rect',{x:400,y:296,width:0,height:104});n.net=n.fosse.map(e=>{const k=e.cloneNode();at(k,{'clip-path':`url(#${id})`});e.after(k);at(e,{opacity:.35});return k})},
 joue(n,T){const t=T%11,x=mel(-46,46,pas(.4,4.8,t))-46*pas(5.2,6.4,t)-46*pas(9.6,10.9,t),dx=(mel(-46,46,pas(.4,4.8,t+.05))-46*pas(5.2,6.4,t+.05)-46*pas(9.6,10.9,t+.05)-x)/.05,y=sin(T*2.1)*2.5,c=500+x,g=max(410,c-70),d=min(590,c+70);
  va(n.drone[0],x,y,` rotate(${n1(dx*.16)} 500 118)`);at(n.fais[0],{d:`M${n1(c)} ${n1(128+y)}L${n1(g)} 292M${n1(c)} ${n1(128+y)}L${n1(d)} 292`});
  n.rot.forEach((e,i)=>autour(e,i?536:464,104,.62+.38*abs(cos(T*9+i)),1));at(n.cl,{width:n1(196*pas(.4,4.9,t))});n.net.forEach(e=>at(e,{opacity:n1(1-pas(9.4,10.6,t))}));drapeaux(n,T)}},
{deb:0,pose(n){n.bar=n.bar.map(e=>{const m=e.getAttribute('d').match(/M(\d+) (\d+)V(\d+)/);return{e,x:m[1],y:+m[2],h:m[2]-m[3]}})},
 joue(n,T){const t=T%12;n.bar.forEach((b,i)=>{const k=(1-(1-droit(.3+i*.28,1.5+i*.28,t))**3)*(1-pas(11,11.8,t));at(b.e,{d:`M${b.x} ${b.y}V${n1(b.y-b.h*k)}`,opacity:k>.01?1:0})});
  const u=pas(3.4,4.4,t)-pas(6.4,7.4,t);va(n.pli[0],mel(-5,5,u),-7*sin(PI*droit(3.4,4.4,t))-7*sin(PI*droit(6.4,7.4,t)));drapeaux(n,T)}},
{deb:0,pose(n){const p=n.crible[0].parentNode;n.pie=[[1048,253,-27,46,'#FAFAF5'],[1048,253,27,46,'#FAFAF5'],[1170,245,-27,51,'#527AA3'],[1170,245,24,51,'#527AA3']].flatMap((a,i)=>[0,.5].map(d=>({a,d:d+i*.21,e:cree(p,'circle',{r:2.6,fill:a[4]})})));n.br=n.signe[0].children[2]},
 joue(n,T){at(n.tapis[0],{'stroke-dashoffset':n1(-(T*26%10))});va(n.crible[0],1.5*cos(T*21),1.1*sin(T*21));va(n.exc[0],3.4*cos(T*5),3.4*sin(T*5));
  for(const {a,d,e}of n.pie){const u=(T*.62+d)%1,q=u*u;at(e,{cx:n1(a[0]+a[2]*q),cy:n1(a[1]+a[3]*q-2.4-3*abs(sin(u*9))*(1-u)),opacity:n1(min(1,u*8,(1-u)*6))})}
  at(n.br,{transform:`rotate(${n1(13*sin(T*1.9)-6)} 0 -30)`})}},
{deb:2.2,pose(n,s){const id='fo'+(++num),c=cree(s,'clipPath',{id}),p=n.camion[0];cree(c,'path',{d:'M1192 0V300L1210 348H1246L1264 397.5H1452L1470 348H1500V0z'});const g=cree(p.parentNode,'g',{'clip-path':`url(#${id})`});p.before(g);g.appendChild(p);
  n.plein=cree(n.godet[0].parentNode,'path',{d:'M1338 312q3 -8 8 -5q6 -4 8 5z',fill:'#527AA3'});n.jet=[0,1,2].map(()=>cree(n.godet[0].parentNode,'circle',{r:3,fill:'#527AA3'}))},
 joue(n,T){const C=16.5,t=T%C,D=1.7,P=3.7,k=min(2,Math.floor(max(0,t-D)/P)),u=t-D-k*P,travail=t>=D&&t<D+3*P,
  piv=travail?pas(1.1,1.9,u)-pas(2.8,3.6,u):0,creuse=travail?pas(0,1.1,u):0,vide=travail?pas(1.95,2.45,u)-pas(2.8,3.3,u):0,co=-cos(PI*piv),sg=co<0?-1:1,
  leve=travail?pas(1,1.6,u)-pas(2.9,3.6,u):0,X=mel(mel(1379,1371,creuse),1334,leve),Y=mel(mel(374,340,creuse),311,leve)-6*sin(PI*piv);
  const bx=1412,by=360,A=59.9,B=41.2,dx=X-bx,dy=Y-by,d=min(A+B-.5,hypot(dx,dy)),w=atan2(dy,dx)+acos((A*A+d*d-B*B)/(2*A*d)),ex=bx+A*cos(w),ey=by+A*sin(w),m=x=>1423+(x-1423)*co;
  autour(n.tour[0],1423,0,sg*max(.42,abs(co)),1);at(n.fleche[0],{d:`M${n1(m(bx))} ${by}L${n1(m(ex))} ${n1(ey)}L${n1(m(X))} ${n1(Y)}`});
  const r=mel(mel(-38,24,creuse),0,leve)-112*vide,g=` scale(${n1(sg*max(.5,abs(co)))} 1) rotate(${n1(r)}) translate(-1346 -316)`;va(n.godet[0],m(X),Y,g);
  const dans=travail&&u>.55&&u<2.25;va(n.plein,m(X),Y,g);at(n.plein,{opacity:dans?1:0});
  n.jet.forEach((e,i)=>{const q=droit(2.1+i*.1,2.55+i*.1,u);at(e,{cx:1322+i*7,cy:n1(mel(324,342,q*q)),opacity:travail&&q>0&&q<1?1:0})});
  const ch=travail?(k+pas(2.3,2.8,u))/3:t<D?0:1;at(n.charge[0],{transform:`translate(1317 344) scale(${n1(.55+.45*ch)} ${n1(ch)}) translate(-1317 -344)`,opacity:ch>.02?1:0});
  const F=D+3*P-.4,part=pas(F+.9,F+3.3,t),x=-190*(1-pas(0,D+.2,t))-190*part,to=cos(PI*pas(F,F+.8,t)),ts=(to<0?-1:1)*max(.4,abs(to));
  n.camion[0].setAttribute('transform',`translate(${n1(x)} ${n1(abs(x)>.5&&abs(x)<189?.7*sin(T*17):0)}) translate(1329 0) scale(${n1(ts)} 1) translate(-1329 0)`)}},
{deb:0,pose(n){n.pl=[[1560,299],[1586,289],[1612,280],[1636,277]];n.ar=[[1664,276],[1716,266],[1772,254]]},
 joue(n,t){n.plant.forEach((e,i)=>{const[x,y]=n.pl[i],u=droit(.4+i*.55,2+i*.55,t),k=1-(1-u)**3;autour(e,x,y,k,k,4*sin(t*1.7+i)*k)});
  n.arbre.forEach((e,i)=>{const[x,y]=n.ar[i],k=mel(.35,1,1-(1-droit(1+i*.4,4+i*.4,t))**3);autour(e,x,y,k,k,1.3*sin(t*1.1+i*1.4))});
  n.ois.forEach((e,i)=>{const a=t*.42+i*.8,x=i?1618:1577,y=i?124:150;e.setAttribute('transform',`translate(${n1(1650+(i?78:92)*cos(a+2.4))} ${n1(128+(i?16:24)*sin(a+2.4))}) scale(1 ${n1(.8+.35*sin(t*7+i*2))}) translate(${-x} ${-y})`)})}}];
function drapeaux(n,T){(n.dra||[]).forEach(e=>{const x=+e.getAttribute('d').match(/M(\d+)/)[1];autour(e,x,270,.88+.12*sin(T*4.2+x),1,2.5*sin(T*3.1+x))})}

let marche=!calme.matches,rq=0,avant=0;const S=vues.map(svg=>({svg,i:+svg.dataset.s,vu:false,n:null,t:null,v:1,accueil:!!svg.closest('#pg')}));
const prepare=s=>{const e=ET[s.i],n={};s.svg.textContent='';for(const g of pano.children)if(g.dataset.e==='f'||g.dataset.e.includes(s.i))s.svg.appendChild(g.cloneNode(true));s.svg.querySelectorAll('[data-a]').forEach(x=>(n[x.dataset.a]??=[]).push(x));e.pose(n,s.svg);s.n=n;s.t=e.deb-(s.accueil?s.i*.25:0)};
const image=h=>{rq=0;const dt=min(.05,(h-avant)/1000);avant=h;let vit=false;for(const s of S)if(s.vu){if(!s.n)prepare(s);else s.t+=dt*s.v;ET[s.i].joue(s.n,max(ET[s.i].deb,s.t));vit||=s.v>0}if(vit&&marche&&!document.hidden)rq=requestAnimationFrame(image)};
const lance=()=>{if(marche&&!rq&&!document.hidden&&S.some(s=>s.vu)){avant=performance.now();rq=requestAnimationFrame(image)}};
const vu=new IntersectionObserver(l=>{for(const x of l){const s=S.find(s=>s.svg===x.target);if(s)s.vu=x.isIntersecting}lance()},{rootMargin:'40px 0px'});vues.forEach(v=>vu.observe(v));
document.addEventListener('visibilitychange',lance);
const bt=[...document.querySelectorAll('[data-arret]')],dit=()=>bt.forEach(b=>{const t=marche?"Arrêter l'animation":"Lancer l'animation";if(b.dataset.arret){b.setAttribute('aria-label',t);b.classList.toggle('joue',!marche)}else b.textContent=t});
const regle=o=>{marche=o;if(!o&&rq){cancelAnimationFrame(rq);rq=0}dit();lance()};
bt.forEach(b=>b.onclick=()=>regle(!marche));calme.addEventListener?.('change',()=>regle(!calme.matches));dit();
const he=document.getElementById('he');if(he){const fin=()=>he.classList.remove('arr');he.classList.add('arr');setTimeout(fin,4200);addEventListener('hashchange',fin,{once:true})}
const suivre=svg=>{let s=S.find(s=>s.svg===svg);if(!s){S.push(s={svg,vu:false,v:1});vu.observe(svg)}Object.assign(s,{i:+svg.dataset.s,n:null,t:null});lance();return s};
const vitesse=(svg,v)=>{const s=S.find(s=>s.svg===svg);if(s){s.v=v;lance()}};
window.IMSAnime={S,ET,prepare,suivre,vitesse,regle,marche:()=>marche}
})();
