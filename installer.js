(()=>{
const $=i=>document.getElementById(i),b=$('inst'),x=$('instx');
const local=['localhost','127.0.0.1'].includes(location.hostname);
if(!('serviceWorker' in navigator)||self!==top||/(^|\.)claude(usercontent)?\.(ai|com)$/.test(location.hostname)||(location.protocol!=='https:'&&!local))return;
const tete=(r,h)=>{const l=document.createElement('link');l.rel=r;l.href=h;document.head.append(l)};
tete('manifest','manifest.json');tete('apple-touch-icon','icones/180.png');
const m=document.createElement('meta');m.name='theme-color';m.content='#14273F';document.head.append(m);
Promise.race([window.IMSApp.pret,new Promise(r=>setTimeout(r,15000))]).then(()=>navigator.serviceWorker.register('sw.js')).catch(()=>{});
if(matchMedia('(display-mode: standalone)').matches||navigator.standalone)return;
const dire=t=>{x.textContent=t;x.hidden=false};let ev=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;b.hidden=false});
addEventListener('appinstalled',()=>{b.hidden=true;dire('L\'application IMS est installée. Vous la trouverez parmi vos applications.')});
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
if(ios)b.hidden=false;
b.onclick=async()=>{if(ev){const e=ev;ev=null;e.prompt();const c=await e.userChoice;if(c.outcome==='accepted')b.hidden=true;else ev=null;return}
 dire(ios?'Dans Safari, touchez Partager, puis « Sur l\'écran d\'accueil ».':'Ouvrez le menu du navigateur, puis « Installer l\'application ».')};
})();
