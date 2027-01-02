window.IMSApp=(()=>{
const $=i=>document.getElementById(i),one=s=>s.replace(/\s+/g,' '),v=i=>$(i).value.trim();
const SV={exp:['Exploration, géologie et caractérisation du gisement','Cartographie, puits et sondages, prélèvements, analyses de laboratoire.',['PR','AESI','AEA']],
etu:['Études, mise en œuvre et mise en valeur du projet','Faisabilité, plan d\'exploitation, chiffrage, organisation du démarrage, en mine comme en carrière.',['AESI','AECI','AECA']],
fin:['Montage du dossier de financement','Plan d\'affaires, besoins chiffrés et pièces à présenter à un financeur.',[]],
ces:['Recherche de partenaire financier et technique','Présentation de votre projet à des partenaires, avec votre accord écrit.',['PR','PE']],
equ:['Équipements et installations de concassage, de lavage et de traitement pour les mines et carrières','Choix, fourniture, montage, mise en service et maintenance.',['AECI','AXCI','PE']],
del:['Exploitation déléguée','IMS conduira l\'exploitation de votre site comme sous-traitant minier, là où la loi du pays le permet. Vous restez titulaire et responsable de votre titre, et vous restez propriétaire de la production, que vous vendez par les circuits agréés.',['AECI']],
reh:['Réhabilitation du site minier ou de la carrière','Sécurisation, remodelage du terrain, remise en végétation.',['PE']],
ren:['Renouvellement et conformité','Rapport d\'activité, dossier de renouvellement, obligations environnementales.',['*']]};
const ET=[['Connaître','Que contient mon site ?',['exp'],'une géologie décrite, des teneurs mesurées et un volume estimé.',['Relevés de terrain et carte géologique du titre','Puits, tranchées ou sondages selon le matériau','Prélèvements suivis et analyses en laboratoire','Estimation du volume et de la teneur, ou de la qualité pour une carrière'],'Exploration, géologie, analyses'],
['Concevoir','Comment l\'exploiter, et à quel coût ?',['etu'],'un plan d\'exploitation chiffré et un calendrier.',['Étude de faisabilité','Méthode, phasage et plan d\'exploitation','Investissement et coût de production','Organisation du démarrage'],'Études et mise en valeur'],
['Financer','Avec quels moyens, et avec qui ?',['fin','ces'],'un dossier complet à présenter et des partenaires identifiés.',['Plan d\'affaires et trésorerie prévisionnelle','Dossier destiné au financeur','Recherche d\'un partenaire financier ou technique','Présentation du projet, avec votre accord écrit à chaque fois'],'Dossier de financement, partenaires'],
['Équiper','Avec quel matériel ?',['equ'],'une installation montée, réglée et prête à produire.',['Choix de l\'installation selon le matériau et la cadence','Carrières : concassage, criblage, lavage du sable et des granulats','Mines : concassage, broyage, débourbage, lavage et traitement du minerai','Fourniture, montage et mise en service','Pièces et maintenance'],'Concassage, lavage, traitement'],
['Exploiter','Qui conduit le chantier ?',['del'],'un site en production, des comptes rendus mensuels et une facturation claire.',['Organisation du chantier et du personnel','Sécurité et entretien du matériel','Suivi de la production et des coûts'],'Exploitation déléguée'],
['Réhabiliter','Comment rendre le terrain ?',['reh'],'un site sécurisé et remis en état.',['Mise en sécurité des fosses et des bassins','Remodelage du terrain et gestion des eaux','Remise en végétation','Suivi après travaux'],'Remise en état du site']];
const KS=[...ET.flatMap(e=>e[2]),'ren'];
const copy=(t,b)=>{const o=b.dataset.o||(b.dataset.o=b.textContent),done=m=>{b.textContent=m;setTimeout(()=>b.textContent=o,2200)};try{navigator.clipboard.writeText(t).then(()=>done('Copié')).catch(()=>done('Copie refusée : sélectionnez le texte'))}catch(e){done('Copie impossible')}};
const doux=()=>matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',
aller=(e,block='start')=>e.scrollIntoView({block,behavior:doux()}),haut=()=>scrollTo({top:0,behavior:doux()});
function nav(rendre){let n=0,ici=null,prem=true,pos={};const CLE='ims_pos';try{history.scrollRestoration='manual'}catch(e){}try{pos=JSON.parse(sessionStorage.getItem(CLE)||'{}')}catch(e){}
 const note=()=>{if(ici)pos[ici]=Math.round(scrollY)};
 const va=()=>{if(!prem){note();document.body.classList.add('bouge')}let k=null;try{k=history.state&&history.state.k}catch(e){}const y=k&&pos[k]!=null?pos[k]:null;
  if(!k){k=Date.now().toString(36)+'_'+n++;try{history.replaceState({k},'')}catch(e){}}ici=k;rendre({prem,meme:false,y});prem=false};
 addEventListener('hashchange',va);addEventListener('pagehide',()=>{note();try{sessionStorage.setItem(CLE,JSON.stringify(Object.fromEntries(Object.entries(pos).slice(-40))))}catch(e){}});
 document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||e.ctrlKey||e.metaKey||a.getAttribute('href')!==location.hash)return;e.preventDefault();rendre({prem:false,meme:true,y:null})});
 va()}
let fini;const pret=new Promise(r=>fini=r);
if($('avb')){
const avT=()=>['AVIS SUR LA BÊTA IMS, '+document.body.dataset.p,'Page : '+(location.hash||'#'),'Trouvé : '+$('a1').value,'Pas clair ou pas juste : '+(one(v('a2'))||'rien'),'Il manque : '+(one(v('a3'))||'rien')].join('\n'),avL=()=>$('a4').href='https://wa.me/2250799565360?text='+encodeURIComponent(avT());
const avC=()=>{$('avp').hidden=true;$('avb').focus()};$('avb').onclick=()=>{$('avp').hidden=false;avL();$('a1').focus()};$('a6').onclick=avC;$('a5').onclick=e=>copy(avT(),e.currentTarget);$('avp').addEventListener('input',avL);$('avp').addEventListener('click',e=>{if(e.target===$('avp'))avC()});addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('avp').hidden)avC()});
}
return{$,one,v,SV,ET,KS,copy,doux,aller,haut,nav,pret,fini};
})();
