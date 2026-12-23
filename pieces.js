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
const F={};let dit={};
const liste=()=>PAR[$('fq').selectedIndex],a=k=>F[k]||[],taille=n=>n<Mo?Math.max(1,Math.round(n/1024))+'\u00a0Ko':(n/Mo).toFixed(1).replace('.',',')+'\u00a0Mo';
const total=()=>liste().reduce((s,d)=>s+a(d[0]).reduce((t,f)=>t+f.f.size,0),0);
async function genre(f){const o=new Uint8Array(await f.slice(0,5).arrayBuffer()),h=[...o].map(x=>x.toString(16).padStart(2,'0')).join('');return h.startsWith('255044462d')?['pdf','application/pdf']:h.startsWith('ffd8ff')?['jpg','image/jpeg']:h.startsWith('89504e47')?['png','image/png']:null}
function dessine(){const L=liste(),ob=L.filter(d=>!d[3]),n=ob.filter(d=>a(d[0]).length).length;
 $('jn').textContent=n===ob.length?'Statut justifié : toutes les pièces demandées sont là.':`${n} pièce${n>1?'s':''} sur ${ob.length} pour justifier votre statut.`;
 const ul=$('jl');ul.textContent='';
 for(const [k,t,x,fac] of L){const li=document.createElement('li'),d=document.createElement('div');li.className=a(k).length?'ok':'';
  const b=document.createElement('b');b.textContent=t+(fac?' (facultatif)':'');const s=document.createElement('span');s.textContent=x;d.append(b,s);
  a(k).forEach((f,i)=>{const p=document.createElement('p'),e=document.createElement('span'),r=document.createElement('button');e.textContent=`${f.f.name}, ${taille(f.f.size)}`;r.type='button';r.className='lien';r.textContent='Retirer';r.setAttribute('aria-label','Retirer '+f.f.name);r.onclick=()=>{F[k].splice(i,1);dit={};change();const j=$('j_'+k);if(j)j.focus()};p.append(e,r);d.append(p)});
  if(dit[k]){const p=document.createElement('p');p.className='non';p.setAttribute('role','alert');p.textContent=dit[k];d.append(p)}
  const l=document.createElement('label'),i=document.createElement('input');l.className='aj';l.htmlFor=i.id='j_'+k;i.type='file';i.multiple=true;i.accept='application/pdf,image/jpeg,image/png';i.setAttribute('aria-label',(a(k).length?'Ajouter un autre fichier : ':'Ajouter : ')+t);
  i.onchange=()=>ajoute(k,[...i.files]);l.append(i,document.createTextNode(a(k).length?'Ajouter un fichier':'Ajouter'));li.append(d,l);ul.append(li)}}
async function ajoute(k,fs){dit={};const non=[];
 for(const f of fs){const g=await genre(f).catch(()=>null);
  if(!g)non.push(`« ${f.name} » n'est ni un PDF, ni une photo JPG ou PNG.`);
  else if(f.size>MAX)non.push(`« ${f.name} » dépasse 10 Mo.`);
  else if(a(k).length>=NB)non.push(`Quatre fichiers au plus pour cette pièce.`);
  else if(total()+f.size>TOT)non.push('L\'ensemble dépasse 25 Mo : réduisez les photos ou retirez un fichier.');
  else if(!a(k).some(o=>o.f.name===f.name&&o.f.size===f.size))(F[k]=a(k)).push({f,g})}
 if(non.length)dit[k]=[...new Set(non)].join(' ');change();const j=$('j_'+k);if(j)j.focus({preventScroll:true})}
function change(){$('out').hidden=true;dessine()}
$('fq').addEventListener('change',()=>{dit={};change()});
const joints=()=>liste().flatMap(([k])=>a(k).map((o,i,t)=>new File([o.f],k+(t.length>1?'-'+(i+1):'')+'.'+o.g[0],{type:o.g[1]})));
window.IMSApp.pieces={
 pays(h){RC[1]=h?'Certificat d\'immatriculation de la société':'Extrait du RCCM';PAR[3][2][2]=h?'Ou certificat d\'immatriculation si le titulaire est une société.':'Ou extrait du RCCM si le titulaire est une société.';dessine()},
 lignes(){const L=liste(),oui=L.filter(d=>a(d[0]).length),man=L.filter(d=>!d[3]&&!a(d[0]).length);return[oui.length&&'Justificatifs joints : '+oui.map(d=>d[1]+(a(d[0]).length>1?` (${a(d[0]).length} fichiers)`:'')).join(' ; '),man.length&&'Justificatifs à fournir : '+man.map(d=>d[1]).join(' ; ')]},
 envoi(){const J=joints();let peut=false;try{peut=!!(J.length&&navigator.canShare&&navigator.canShare({files:J}))}catch(e){}
  $('ev').hidden=!J.length;$('pt').hidden=!peut;$('ee').textContent='';
  $('et').textContent=peut?'Touchez le bouton, choisissez WhatsApp ou votre messagerie, puis le contact IMS (+225 07 99 56 53 60). Le message et les pièces partent ensemble.':'Ce navigateur ne peut pas joindre les fichiers à votre place. Envoyez le message ci-dessous, puis ajoutez dans la même conversation : '+liste().filter(d=>a(d[0]).length).map(d=>a(d[0]).map(o=>o.f.name).join(', ')).join(', ')+'.'},
 raz(){for(const k in F)delete F[k];dit={};dessine()}};
$('pt').onclick=async()=>{try{await navigator.share({files:joints(),text:$('txt').value,title:'Demande d\'accompagnement, IMS'});$('ee').textContent='Partage ouvert. Vérifiez dans WhatsApp ou votre messagerie que les pièces sont bien parties.'}
 catch(e){if(e.name!=='AbortError')$('ee').textContent='Le partage n\'a pas fonctionné. Envoyez le message, puis ajoutez vos pièces dans la conversation.'}};
dessine();
})();
