/* Essai en masse, à lancer dans la page du mélangeur : tire des mélanges au hasard, ouvre chaque écran et relève ce qui dépasse ou reste en français.
   essaiMasse({n:60,lg:'en'}) ; le résultat est dans window.RES. Ne touche pas au mélange affiché. */
async function essaiMasse({n=40,lg='en',par=4,graine=1,taille=[1180,780],fixe=null,ecrans=99}={}){
 let g=graine*7919;const al=()=>(g=(g*1103515245+12345)&0x7fffffff)/0x7fffffff,pr=a=>a[Math.floor(al()*a.length)];
 const TYPESX=['fond','cadre','titre','menu','texte','chiffre','bouton','choix','slider','jauge','inter'],PLUSX=['case','chargement','champ','barre','notification','infobulle','carte','formulaire','tableau','deroule','calendrier','dialogue','graphique','avatar','pagination','lecteur','survol','clic','entree','continu'];
 await Promise.all([...TYPESX,...PLUSX].map(ESSAI.charger));
 const apps=Object.keys(APPS),RES=window.RES={fait:0,n,fin:false,pb:[],err:[]},FR=/[éèêàùçœ]|\b(de|du|des|les|une?|sur|avec|pour|dans|ton|tes|ta|Accueil|Nettoyage|Réglages|Fermer|Valider|Annuler|Go|Mo|heures?|jours?)\b/;
 const todo=Array.from({length:n},(_,i)=>{const c={};for(const t of TYPESX)c[t]=pr(ESSAI.liste(t)).id;for(const t of PLUSX)if(al()<.35)c[t]=pr(ESSAI.liste(t)).id;Object.assign(c,fixe?fixe(i,al):{});const num=v=>/^\d+$/.test(v)?+v:v;for(const t in c)c[t]=num(c[t]);return{i,c,app:apps[i%apps.length],nb:pr([3,5,8,10])}});
 const une=async(f,x)=>{const a0=APP,l0=LG;let h;try{appli(x.app);LG=lg;h=page(x.c,{},x.nb)}catch(e){RES.err.push([x.i,String(e.stack).slice(0,300),x.c]);return}finally{appli(a0);LG=l0}
  await new Promise(ok=>{f.onload=ok;f.srcdoc=h});const d=f.contentDocument,w=f.contentWindow;await new Promise(r=>setTimeout(r,250));
  const note=(k,e,t,plus)=>RES.pb.push({i:x.i,app:x.app,nb:x.nb,k,t:String(t).trim().slice(0,60),cl:String(e.className?.baseVal??e.className).slice(0,50),plus,c:x.c});
  const vis=(e)=>{for(let p=e;p&&p!==d.body;p=p.parentElement){const s=w.getComputedStyle(p);if(s.visibility==='hidden'||s.display==='none'||+s.opacity<.05)return 0}return 1};
  const vues=[...d.querySelectorAll('.menu [data-vue],#plus [data-vue],[data-vue]')],ids=[...new Set(vues.map(b=>b.dataset.vue))].slice(0,ecrans);
  for(const v of ids){const b=[...d.querySelectorAll(`[data-vue="${v}"]`)][0];b?.click();await new Promise(r=>setTimeout(r,60));const cadre=d.querySelector('.cadre')?.getBoundingClientRect(),t=d.createTreeWalker(d.body,4);
   for(let q;q=t.nextNode();){const s=q.data.trim();if(!s||q.parentElement.closest('script,style,noscript,option'))continue;const r=d.createRange();r.selectNodeContents(q);const z=r.getBoundingClientRect();if(!z.width||!z.height)continue;const e=q.parentElement;
    if(lg==='en'&&FR.test(s)&&!/^(Français|Léa|Liège|Noé|Naya)|Léa |Noé |Liège|Français/.test(s))note('français',e,s);
    const bt=e.closest('button,.menu [data-vue]');if(!vis(e))continue;
    if(z.right>w.innerWidth+2||z.left<-2)note('hors fenêtre',e,s,Math.round(z.right-w.innerWidth));
    else if(cadre&&e.closest('.vue')&&(z.right>cadre.right+2||z.left<cadre.left-2))note('hors cadre',e,s,Math.round(Math.max(z.right-cadre.right,cadre.left-z.left)));
    if(bt&&!e.closest('.pl')&&e.offsetWidth>3&&w.getComputedStyle(e).maxWidth!=='0px'){const k=bt.getBoundingClientRect();if(k.width>24&&s.length>2&&(z.right>k.right+2||z.left<k.left-2))note('dépasse du bouton',e,s,Math.round(Math.max(z.right-k.right,k.left-z.left)))}
   }
   for(const j of d.querySelectorAll('.vue .jauge')){const a=w.getComputedStyle(j,'::after'),b2=w.getComputedStyle(j,'::before');void a;void b2}
   for(const e of d.querySelectorAll('.vue .ligne b,.vue .ligne strong,.vue .ligne small,.vue output,.vue .ttl,.vue .sub,.vue .leg')){if(e.textContent.trim()&&e.offsetWidth&&e.scrollWidth>e.clientWidth+2&&w.getComputedStyle(e).display!=='inline'&&w.getComputedStyle(e).overflowX!=='visible')note('texte coupé',e,e.textContent)}
   const col=[...d.querySelectorAll('.vue .droite,.vue .gauche,.cadre')].filter(e=>e.offsetWidth&&e.scrollWidth>e.clientWidth+4&&!/visible/.test(w.getComputedStyle(e).overflowX));for(const e of col)note('défile en largeur',e,e.className,e.scrollWidth-e.clientWidth)}
  RES.fait++};
 const cs=Array.from({length:par},()=>{const f=document.createElement('iframe');f.style.cssText=`position:fixed;left:-5000px;top:0;width:${taille[0]}px;height:${taille[1]}px`;document.body.append(f);return f});
 await Promise.all(cs.map(async f=>{while(todo.length){const x=todo.shift();try{await une(f,x)}catch(e){RES.err.push([x.i,String(e.stack).slice(0,300),x.c])}}f.remove()}));RES.fin=true}
