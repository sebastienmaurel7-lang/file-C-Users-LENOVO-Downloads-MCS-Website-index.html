(()=>{
const {$}=window.IMSApp,Mo=1048576,MAX=10*Mo,TOT=25*Mo,NB=4;
const ID=['identite','Pièce d\'identité','CNI, passeport ou carte de résident en cours de validité, recto et verso.'],
 TI=q=>['titre','Titre minier ou autorisation','Arrêté, décret ou décision d\'octroi au nom '+q+'.'],
 RC=['rccm','Extrait du RCCM','Le plus récent possible.'];
const PAR=[[ID,TI('du titulaire')],
 [ID,RC,['pouvoir','Statuts ou procès-verbal de nomination','Le document qui vous autorise à signer pour la société.'],TI('de la société')],
 [ID,['cooperative','Immatriculation de la coopérative','Registre des sociétés coopératives, avec les statuts.'],['designation','Procès-verbal de désignation','Le document qui vous désigne comme responsable.'],TI('de la coopérative')],
 [ID,['mandat','Mandat ou procuration signé','Avec le nom du titulaire et ce que vous pouvez faire en son nom.'],['identite-titulaire','Pièce d\'identité du titulaire','Ou extrait du RCCM si le titulaire est une société.'],TI('du titulaire')],
 [ID,['recepisse','Récépissé de demande de titre','Si vous avez déjà déposé une demande.',1]]];
const F={},CO={};let dit={}; // CO : pièces cochées, avec ou sans fichier
const liste=()=>PAR[$('fq').selectedIndex],a=k=>F[k]||[],taille=n=>n<Mo?Math.max(1,Math.round(n/1024))+'\u00a0Ko':(n/Mo).toFixed(1).replace('.',',')+'\u00a0Mo';
const total=()=>liste().reduce((s,d)=>s+a(d[0]).reduce((t,f)=>t+f.f.size,0),0);
async function genre(f){const o=new Uint8Array(await f.slice(0,5).arrayBuffer()),h=[...o].map(x=>x.toString(16).padStart(2,'0')).join('');return h.startsWith('255044462d')?['pdf','application/pdf']:h.startsWith('ffd8ff')?['jpg','image/jpeg']:h.startsWith('89504e47')?['png','image/png']:null}
const dj=k=>k==='titre'&&!a(k).length&&a('d0').length,la=k=>a(k).length||dj(k);
const el=(n,t,c)=>{const e=document.createElement(n);if(t)e.textContent=t;if(c)e.className=c;return e};
const pe=k=>k==='titre'&&DO?DO.a(0):!!CO[k],coche=(k,v)=>{if(k==='titre'&&DO)DO.coche(0,v);else if(v)CO[k]=1;else delete CO[k]};
function caze(k,id,on,dire){const c=el('input');c.type='checkbox';c.id=id;c.checked=on||!!la(k);c.onchange=()=>{if(!c.checked&&la(k)){dit={[k]:a(k).length?'Retirez d\'abord le fichier de cette pièce.':'Cette pièce est dans votre dossier : retirez-la là-bas.'};dessine();const j=$(id);if(j)j.focus({preventScroll:true});return}dire(c.checked)};return c}
function rang(k,t,x,fac,case_){const li=el('li','',la(k)?'ok':''),d=el('div'),b=el('b',t+(fac?' (facultatif)':'')),s=el('span',x),l0=el('label','','ca'),z=el('span');
 z.append(b,s);l0.htmlFor=case_.id;l0.append(case_,z);d.append(l0);
 a(k).forEach((f,i)=>{const p=el('p'),r=el('button','Retirer','lien');r.type='button';r.setAttribute('aria-label','Retirer '+f.f.name);r.onclick=()=>{F[k].splice(i,1);dit={};note(k);change();const j=$('j_'+k);if(j)j.focus()};p.append(el('span',`${f.f.name}, ${taille(f.f.size)}`),r);d.append(p)});
 if(dj(k))d.append(el('p','Déjà dans votre dossier.'));
 if(dit[k]){const p=el('p',dit[k],'non');p.setAttribute('role','alert');d.append(p)}
 const l=el('label','','aj'),i=el('input');l.htmlFor=i.id='j_'+k;i.type='file';i.multiple=true;i.accept='application/pdf,image/jpeg,image/png';i.setAttribute('aria-label',(a(k).length?'Ajouter un autre fichier : ':'Ajouter : ')+t);
 i.onchange=()=>ajoute(k,[...i.files]);l.append(i,document.createTextNode(a(k).length?'Ajouter un fichier':'Ajouter le fichier'));li.append(d,l);return li}
function dessine(){const L=liste(),ob=L.filter(d=>!d[3]),n=ob.filter(d=>la(d[0])).length,c=L.filter(d=>pe(d[0])&&!la(d[0])).length,foc=(document.activeElement||{}).id;
 $('jn').textContent=(n===ob.length?'Statut justifié : toutes les pièces demandées sont là.':`${n} pièce${n>1?'s':''} sur ${ob.length} pour justifier votre statut.`)+(c?` ${c} cochée${c>1?'s':''} sans fichier pour l'instant.`:'');
 $('jl').replaceChildren(...L.map(([k,t,x,fac])=>rang(k,t,x,fac,caze(k,'k_'+k,pe(k),v=>{coche(k,v);dit={};change()}))));if(/^k_/.test(foc||'')&&$(foc))$(foc).focus({preventScroll:true});dossier()}
const NOM=['titre-minier','plan-bornage','statuts','environnement','accords-terrain','etude-geologique','plan-exploitation','releves-production','taxes-redevances','photos-site'],TOTD=60*Mo;
let DO=null,garde=true;const nf=()=>NOM.filter((_,i)=>a('d'+i).length).length;
const base=new Promise(r=>{try{const q=indexedDB.open('ims-dossier',1);q.onupgradeneeded=()=>q.result.createObjectStore('f');q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)}catch(e){r(null)}});
const range=(m,f)=>base.then(b=>new Promise((o,n)=>{if(!b)return n(Error('sans stockage'));const t=b.transaction('f',m),q=f(t.objectStore('f'));t.oncomplete=()=>o(q&&q.result);t.onerror=t.onabort=()=>n(t.error)}));
const note=k=>{if(k[0]==='d'&&NOM[k.slice(1)])range('readwrite',s=>a(k).length?s.put(a(k),k):s.delete(k)).catch(perdu)};
const perdu=()=>{garde=false;avis()},avis=()=>{$('dg').textContent=garde?'Vos fichiers sont gardés sur cet appareil, et nulle part ailleurs, jusqu\'à ce que vous les retiriez. IMS les reçoit seulement si vous les envoyez. Le navigateur peut les effacer après quelques jours sans visite : gardez vos originaux. Sur un téléphone partagé, retirez-les après l\'envoi.':'Ce navigateur ne garde pas les fichiers : ils disparaissent si vous fermez la page. Envoyez votre demande avant de la quitter.'};
function dossier(){if(!DO)return;const foc=document.activeElement&&document.activeElement.id;
 $('dp').replaceChildren(...DO.noms().map(([t,x],i)=>{const k='d'+i;return rang(k,t,x,0,caze(k,'d_'+i,DO.a(i),v=>{DO.coche(i,v);if(!i)dessine()}))}));
 if(/^d_\d$/.test(foc||''))$(foc).focus({preventScroll:true});DO.vu()}
base.then(b=>b?range('readonly',s=>{NOM.forEach((_,i)=>{const q=s.get('d'+i);q.onsuccess=()=>{if(Array.isArray(q.result)&&!a('d'+i).length)F['d'+i]=q.result}})}).then(()=>{if(nf()){coches();dessine()}},perdu):perdu());
const coches=()=>{if(DO)NOM.forEach((_,i)=>{if(a('d'+i).length&&!DO.a(i))DO.coche(i,true)})};
async function ajoute(k,fs){dit={};const non=[],do_=k[0]==='d'&&NOM[k.slice(1)];
 for(const f of fs){const g=await genre(f).catch(()=>null),T=do_?NOM.reduce((s,_,i)=>s+a('d'+i).reduce((t,o)=>t+o.f.size,0),0):total();
  if(!g)non.push(`« ${f.name} » n'est ni un PDF, ni une photo JPG ou PNG.`);
  else if(f.size>MAX)non.push(`« ${f.name} » dépasse 10 Mo.`);
  else if(a(k).length>=NB)non.push(`Quatre fichiers au plus pour cette pièce.`);
  else if(T+f.size>(do_?TOTD:TOT))non.push(`L'ensemble dépasse ${do_?60:25} Mo : réduisez les photos ou retirez un fichier.`);
  else if(!a(k).some(o=>o.f.name===f.name&&o.f.size===f.size))(F[k]=a(k)).push({f,g})}
 if(non.length)dit[k]=[...new Set(non)].join(' ');if(do_){note(k);coches()}change();const j=$('j_'+k);if(j)j.focus({preventScroll:true})}
function change(){$('out').hidden=true;dessine()}
$('fq').addEventListener('change',()=>{dit={};change()});
const nomme=(k,n)=>a(k).map((o,i,t)=>new File([o.f],n+(t.length>1?'-'+(i+1):'')+'.'+o.g[0],{type:o.g[1]}));
const joints=()=>[...liste().flatMap(([k])=>nomme(k,k)),...NOM.flatMap((n,i)=>nomme('d'+i,'dossier-'+String(i+1).padStart(2,'0')+'-'+n))];
const lots=()=>{const L=[[]];let t=0;for(const f of joints()){if(L.at(-1).length>=10||L.at(-1).length&&t+f.size>TOT){L.push([]);t=0}L.at(-1).push(f);t+=f.size}return L};
let nl=0;const bouton=()=>{const n=lots().length;$('pt').textContent=(nl?'Envoyer la suite des pièces':'Envoyer le message et les pièces')+(n>1?` (${nl+1} sur ${n})`:'')};
window.IMSApp.pieces={
 pays(h){RC[1]=h?'Certificat d\'immatriculation de la société':'Extrait du RCCM';PAR[3][2][2]=h?'Ou certificat d\'immatriculation si le titulaire est une société.':'Ou extrait du RCCM si le titulaire est une société.';dessine()},
 dossier(o){DO=o;avis();coches();dossier()},refait(){dossier()},nf,
 ligne(){const N=DO.noms();return nf()?'Fichiers du dossier joints : '+N.map((d,i)=>[d[0],a('d'+i).length]).filter(d=>d[1]).map(d=>d[0]+(d[1]>1?` (${d[1]} fichiers)`:'')).join(' ; '):''},
 lignes(){const L=liste(),oui=L.filter(d=>la(d[0])),peut=L.filter(d=>pe(d[0])&&!la(d[0])),man=L.filter(d=>!d[3]&&!la(d[0])&&!pe(d[0]));return[oui.length&&'Justificatifs joints : '+oui.map(d=>d[1]+(a(d[0]).length>1?` (${a(d[0]).length} fichiers)`:'')).join(' ; '),peut.length&&'Justificatifs que je peux envoyer : '+peut.map(d=>d[1]).join(' ; '),man.length&&'Justificatifs à fournir : '+man.map(d=>d[1]).join(' ; ')]},
 envoi(){const J=joints(),n=lots().length;let peut=false;try{peut=!!(J.length&&navigator.canShare&&navigator.canShare({files:lots()[0]}))}catch(e){}nl=0;bouton();
  $('ev').hidden=!J.length;$('pt').hidden=!peut;$('ee').textContent='';
  $('et').textContent=peut?'Touchez le bouton, choisissez WhatsApp ou votre messagerie, puis le contact IMS (+225 07 99 56 53 60). '+(n>1?`Vos ${J.length} fichiers partent en ${n} envois : touchez le bouton après chaque envoi.`:'Le message et les pièces partent ensemble.'):'Ce navigateur ne peut pas joindre les fichiers à votre place. Envoyez le message ci-dessous, puis ajoutez dans la même conversation : '+[...liste().map(d=>d[0]),...NOM.map((_,i)=>'d'+i)].flatMap(k=>a(k).map(o=>o.f.name)).join(', ')+'.'},
 raz(){for(const k in F)delete F[k];for(const k in CO)delete CO[k];dit={};range('readwrite',s=>s.clear()).catch(()=>{});dessine()}};
$('pt').onclick=async()=>{const L=lots();try{await navigator.share({files:L[nl],text:nl?`Suite des pièces, envoi ${nl+1} sur ${L.length}, demande de ${$('fn').value.trim()}`:$('txt').value,title:'Demande d\'accompagnement, IMS'});nl++;const s=nl<L.length;if(!s)nl=0;bouton();$('ee').textContent=(s?`Il reste ${L.length-nl} envoi${L.length-nl>1?'s':''} : touchez de nouveau le bouton. `:'Partage ouvert. ')+'Vérifiez dans WhatsApp ou votre messagerie que les pièces sont bien parties.'}
 catch(e){if(e.name!=='AbortError')$('ee').textContent='Le partage n\'a pas fonctionné. Envoyez le message, puis ajoutez vos pièces dans la conversation.'}};
dessine();
})();
