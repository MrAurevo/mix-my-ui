/* Clair ou sombre, lisibilité, feuille CSS et sons : ce qui s'ajoute autour des pièces. À charger avant assemble.js. */

/* ================= clair ou sombre =================
   Les pièces qui portent une surface (fond, cadre, carte…) ont leur propre clarté. On la fait passer de l'autre côté :
   surfaces et encres changent, les couleurs vives des boutons et des accents restent. */
const BASCULE=(()=>{
const HEX=/(#|%23)([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![0-9a-z_-])/gi,h2=x=>Math.round(Math.max(0,Math.min(255,x))).toString(16).padStart(2,'0');
const SURFACES=new Set(['fond','cadre','titre','menu','carte','formulaire','tableau','deroule','calendrier','dialogue','graphique','pagination','lecteur']);
/* light-dark(a,b) suit déjà le color-scheme : on le met de côté */
function range(css){const G=[];let o='',i=0;for(;;){const k=css.indexOf('light-dark(',i);if(k<0)return[o+css.slice(i),G];let n=0,j=k+10;for(;j<css.length;j++){if(css[j]==='(')n++;else if(css[j]===')'&&!--n)break}G.push(css.slice(k,j+1));o+=css.slice(i,k)+`~${G.length-1}~`;i=j+1}}
const change=(v,f)=>v.replace(HEX,(t,d,h)=>{const c=REPEINT.lit(h),q=REPEINT.hsl(c),l=f(q);if(l===q.l)return t;const s=Math.min(q.s,q.c*1.8/Math.max(.02,1-Math.abs(2*l-1)));return d+REPEINT.hex(q.h,s,l).slice(1)+(c[3]<1?h2(c[3]*255):'')});
const FONDS={sombre:l=>l<=.26?l:.07+(1-l)*.3,clair:l=>l>=.8?l:.97-l*.25},ENCRES={sombre:l=>l>=.62?l:.98-l*.4,clair:l=>l<=.38?l:.3-(l-.38)*.35};
const vif=q=>q.c>.3&&q.l>.2&&q.l<.85;
/* barre de titre, menu et choix n'annoncent pas toujours leur clarté : on la lit dans leur encre, si elle est fixe et posée sur du papier */
const CORPS=(t,texte,sel)=>[...texte.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter(m=>m[1].split(',').some(x=>x.trim().replace(/^.*(?=\.)/,'')===sel)).map(m=>m[2]).join(';');
const premiere=v=>{for(const x of (v||'').matchAll(HEX)){const c=REPEINT.lit(x[2]);if(c[3]>.3)return REPEINT.hsl(c)}return null};
const fondDe=d=>premiere((d.match(/background(?:-color)?\s*:\s*((?:url\("[^"]*"\)|[^;])*)/)||[])[1]);
function implicite(t,texte){if(!/^(titre|menu|choix)$/.test(t))return null;const base=CORPS(t,texte,'.'+t),bt=t==='titre'?'':CORPS(t,texte,`.${t} button`),e=((bt.match(/(?:^|;)\s*color\s*:\s*(#[0-9a-f]+)/i)||base.match(/(?:^|;)\s*color\s*:\s*(#[0-9a-f]+)/i))||[])[1];if(!e)return null;
 const encre=REPEINT.hsl(REPEINT.lit(e)),f=fondDe(bt)||fondDe(base);if(!f||vif(f)||Math.abs(f.l-encre.l)<.3)return null;return{ton:f.l>encre.l?'clair':'sombre',encre:e}}
function css(t,texte,mode,ton){if(!SURFACES.has(t)&&t!=='choix')return texte;const fond=t==='fond',av=fond?ton:(texte.match(/color-scheme:(light|dark)(?=[;}])/)||[])[1],im=av?null:implicite(t,texte),de=im?im.ton:{light:'clair',dark:'sombre'}[av]||av;if(!de||de===mode)return texte;
 let[s,G]=im?[texte,[]]:range(texte);const F=FONDS[mode],E=ENCRES[mode],base=new RegExp('\\.'+t+'$'),opp=l=>mode==='sombre'?l<.3:l>.7,
  /* l'encre d'avant : elle reste sur les aplats vifs, qui ne changent pas */
  encre0=im?im.encre:fond?'':(texte.match(/--(?:ink|e)\s*:\s*(#[0-9a-f]{3,8})/i)||[])[1];
 s=s.replace(/([^{}]+)\{([^{}]*)\}/g,(m,sel,d)=>{if(im&&/\.fen/.test(sel))return m;const surf=!im&&(fond||/color-scheme:/.test(d)||sel.split(',').some(x=>base.test(x.trim()))),actif=/aria-(current|pressed|checked|selected)/.test(sel);let accent=false,plein=false;const socle=im&&sel.split(',').some(x=>base.test(x.trim()));
  if(!surf)for(const b of d.matchAll(/background(?:-color|-image)?\s*:\s*((?:url\("[^"]*"\)|"[^"]*"|[^;"])*)/g))for(const x of b[1].matchAll(HEX)){const c=REPEINT.lit(x[2]);if(c[3]>.5&&vif(REPEINT.hsl(c))){accent=true;if(!/color-mix\(/.test(b[1]))plein=true}}
  const f=actif&&!accent&&fondDe(d),envers=f&&opp(f.l),fonce=f&&!envers;
  let q=d.replace(/([a-z-]+)(\s*:\s*)((?:url\("[^"]*"\)|"[^"]*"|[^;"])*)/gi,(x,p,k,v)=>p==='color-scheme'?p+k+(mode==='clair'?'light':'dark'):/^background/.test(p)?p+k+(accent?v:change(v,q=>!surf&&vif(q)?q.l:envers?(mode==='sombre'?.94-q.l*.3:.06+(1-q.l)*.3):fonce?(mode==='sombre'?F(q.l)+.15:F(q.l)-.14):F(q.l))):/^(color|--ink|--doux|--e)$/.test(p)&&(!accent||socle)?p+k+change(v,q=>envers?(mode==='sombre'?.1:.97):E(q.l)):x);
  if(encre0&&plein&&!socle&&!/::|:hover/.test(sel)&&!/(?:^|;)\s*color\s*:/.test(d))q+=';color:'+encre0;
  return sel+'{'+q+'}'});
 return s.replace(/~(\d+)~/g,(m,i)=>G[i])}
return{css,SURFACES}})();

/* ================= lisibilité =================
   Pour chaque texte, on retrouve ce qui est peint dessous et on calcule l'écart de clarté (le « contraste » des règles WCAG). */
const LISIBLE=(()=>{
const cv=document.createElement?.('canvas'),cx=cv?.getContext('2d',{willReadFrequently:true}),memo=new Map;
const lire=s=>{let v=memo.get(s);if(v)return v;cx.clearRect(0,0,1,1);cx.fillStyle='#000';cx.fillStyle=s;cx.fillRect(0,0,1,1);const d=cx.getImageData(0,0,1,1).data;v=[d[0],d[1],d[2],d[3]/255];memo.set(s,v);return v};
const couleurs=t=>[...t.matchAll(/(?:rgba?|hsla?|color|oklab|oklch|lab|lch)\([^()]*\)|(?:#|%23)[0-9a-f]{3,8}(?![0-9a-z])/gi)].map(m=>lire(m[0].replace('%23','#')));
const sur=(c,f)=>[0,1,2].map(i=>c[i]*c[3]+f[i]*(1-c[3])),moy=L=>[0,1,2].map(i=>L.reduce((a,c)=>a+c[i],0)/L.length);
/* une couche posée sur les couleurs possibles : on garde la plus claire, la plus sombre et la moyenne */
const pose=(L,B)=>{if(!L.length)return B;const o=[];for(const c of L)for(const b of B)o.push(c[3]?sur(c,b):b);if(o.length<4)return o;o.sort((a,b)=>REPEINT.lum(a)-REPEINT.lum(b));return[o[0],moy(o),o.at(-1)]};
const coupe=t=>{const o=[];let n=0,d=0;for(let i=0;i<t.length;i++){if(t[i]==='(')n++;else if(t[i]===')')n--;else if(t[i]===','&&!n){o.push(t.slice(d,i).trim());d=i+1}}o.push(t.slice(d).trim());return o};
/* les couches d'un élément, du fond vers le dessus. Un petit motif répété, un coin ou une image de décor n'est pas un fond : on ne le compte pas */
const couches=(st,W,H)=>{const o=[],c=lire(st.backgroundColor);if(c[3])o.push([c]);if(st.backgroundImage==='none')return o;const I=coupe(st.backgroundImage),T=coupe(st.backgroundSize);
 I.map((g,i)=>[g,T[i%T.length]]).reverse().forEach(([g,t])=>{if(g.startsWith('url('))return;const z=t.split(' '),px=(v,m)=>!v||v==='auto'?m:v.endsWith('%')?parseFloat(v)/100*m:v.endsWith('px')?parseFloat(v):m;if(px(z[0],W)<W*.6||px(z[1],H)<H*.6)return;const L=couleurs(g);if(L.length)o.push(g.startsWith('repeating')?[[...moy(L),L.reduce((a,c)=>a+c[3],0)/L.length]]:L)});return o};
const PIECE=[['.bouton','bouton'],['.choix','choix'],['.menu,.liste','menu'],['.titre','titre'],['.chiffre','chiffre'],['.ttl','texte']];
const piece=e=>e.closest('[data-p]')?.dataset.p||PIECE.find(p=>e.closest(p[0]))?.[1]||'cadre';
/* image du fond animé, en petit */
const fondAnime=(w,c)=>new Promise(ok=>{const fin=setTimeout(()=>ok(null),600);w.requestAnimationFrame(()=>{clearTimeout(fin);try{const k=document.createElement('canvas');k.width=24;k.height=16;const x=k.getContext('2d',{willReadFrequently:true}),f=w.getComputedStyle(c).filter;if(f!=='none')x.filter=f;x.drawImage(c,0,0,24,16);ok(x.getImageData(0,0,24,16).data)}catch{ok(null)}})});
async function mesure(w){const d=w.document,app=d.querySelector('.app'),R=[];if(!app)return R;const cf=d.querySelector('canvas.fond'),img=cf&&await fondAnime(w,cf);if(!d.defaultView||!app.isConnected)return R;
 const st=d.createElement('style');st.textContent='*{pointer-events:auto!important;transition:none!important}u.fx{display:none!important}';d.head.append(st);d.querySelectorAll('.arrive').forEach(e=>e.classList.remove('arrive'));const V=[...d.querySelectorAll('.vue')],cache=V.map(v=>v.hidden),haut=w.scrollY,noms=[...d.querySelectorAll('[data-vue]')].sort((a,b)=>a.dataset.vue-b.dataset.vue).map(b=>b.textContent.trim()),vus=new Map,S=e=>{let s=vus.get(e);if(!s)vus.set(e,s=couchesDe(e));return s};
 const couchesDe=e=>{const q=w.getComputedStyle(e),o=q.backgroundClip==='text'||q.webkitBackgroundClip==='text'?[]:couches(q,e.clientWidth||9e3,e.clientHeight||9e3),W=e.clientWidth,H=e.clientHeight;for(const p of['::before','::after']){const a=w.getComputedStyle(e,p);if(a.content==='none'||a.content==='normal'||a.position!=='absolute'||a.maskImage!=='none'||a.opacity==='0')continue;if(parseFloat(a.width)>=W*.7&&parseFloat(a.height)>=H*.7)o.push(...couches(a,W,H).map(l=>l.map(c=>[c[0],c[1],c[2],c[3]*a.opacity])))}
  if(q.opacity!=='1')return o.map(l=>l.map(c=>[c[0],c[1],c[2],c[3]*q.opacity]));return o};
 const passe=(zone,ou)=>{const t=d.createTreeWalker(zone,4),r=d.createRange();for(let n;n=t.nextNode();){if(!n.data.trim())continue;const e=n.parentElement;if(/^(STYLE|SCRIPT|OPTION|TITLE)$/i.test(e.tagName))continue;if(!ou&&e.closest('.vue,.liste'))continue;
   const q=w.getComputedStyle(e),z=parseFloat(q.fontSize);if(z<5||q.visibility!=='visible')continue;r.selectNodeContents(n);const b=r.getClientRects()[0];if(!b||b.width<2||b.height<2)continue;let op=1;for(let p=e;p&&p!==app;p=p.parentElement)op*=w.getComputedStyle(p).opacity;if(op<.05)continue;
   const x=b.left+Math.min(b.width/2,60),y=b.top+b.height/2;/* le navigateur saute la ligne colorée d'un tableau : on la remet derrière sa cellule */
   let P=d.elementsFromPoint(x,y).flatMap(p=>/^T[DH]$/.test(p.tagName)?[p,p.parentElement,p.parentElement.parentElement]:[p]),i=P.indexOf(e);if(i<0){P=[];for(let p=e;p;p=p.parentElement)P.push(p);P.push(d.querySelector('.fond'));i=0}
   let B=[[255,255,255]];const bas=P.slice(i).reverse();
   for(const p of bas){if(!p)continue;if(p===cf){if(img){const g=[Math.max(0,Math.min(23,Math.floor(x/w.innerWidth*24))),Math.max(0,Math.min(15,Math.floor(y/w.innerHeight*16)))],k=(g[1]*24+g[0])*4;B=[[img[k],img[k+1],img[k+2]]]}continue}for(const l of S(p))B=pose(l,B)}
   const clip=(q.webkitBackgroundClip||q.backgroundClip)==='text',svg=e.namespaceURI.endsWith('svg');let fg=clip?couleurs(q.backgroundImage):[lire(svg?q.fill:q.webkitTextFillColor||q.color)];if(!fg.length)continue;fg=[...moy(fg),fg[0][3]*op];if(fg[3]<.05)continue;
   const note=f=>{const k=B.map(b=>REPEINT.con(sur(f,b),b));return Math.sqrt(Math.min(...k)*REPEINT.con(sur(f,moy(B)),moy(B)))};let k=note(fg);
   /* lettres cernées : le contour aide à lire */
   if(parseFloat(q.webkitTextStrokeWidth)>=1)k=Math.max(k,REPEINT.con(fg,lire(q.webkitTextStrokeColor)));else{const o=(q.textShadow.match(/0px(?=,|$)/g)||[]).length;if(o>=4){const c=couleurs(q.textShadow)[0];if(c?.[3]>.8)k=Math.max(k,REPEINT.con(fg,c))}}
   const gros=z>=24||z>=18.6&&+q.fontWeight>=700;if(k<(gros?3:4.5))R.push({e,k,dur:k<3,p:piece(e),mot:n.data.trim().slice(0,34),ou:ou?noms[V.indexOf(zone)]||'':'',vue:ou?V.indexOf(zone):-1})}};
 try{passe(app,false);V.forEach(v=>v.hidden=true);V.forEach((v,i)=>{v.hidden=false;vus.clear();passe(v,true);v.hidden=true})}finally{V.forEach((v,i)=>v.hidden=cache[i]);if(haut)w.scrollTo({top:haut,behavior:'instant'});st.remove()}
 return R.sort((a,b)=>a.k-b.k)}
return{mesure}})();

/* ================= sons d'interface =================
   Fabriqués par le navigateur, sans aucun fichier. Le réglage est l'attribut data-son de <html> ; vide = silence. */
const SONS={doux:'Doux',clic:'Clic',bois:'Bois',bulle:'Bulle',verre:'Verre',retro:'Rétro'};
function sons(){let ac;const html=document.documentElement;
 const note=(f,g,duree,forme,fort,quand=0)=>{const t=ac.currentTime+quand,o=ac.createOscillator(),v=ac.createGain();o.type=forme;o.frequency.setValueAtTime(f,t);if(g!==f)o.frequency.exponentialRampToValueAtTime(g,t+duree);v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(fort,t+.006);v.gain.exponentialRampToValueAtTime(.0001,t+duree);o.connect(v).connect(ac.destination);o.start(t);o.stop(t+duree+.02)};
 /* h = hauteur : 1 pour un bouton, plus haut quand on allume, plus bas quand on éteint */
 const JOUE={doux:h=>note(420*h,420*h,.16,'sine',.12),clic:h=>note(1900*h,700*h,.03,'square',.045),bois:h=>{note(340*h,190*h,.07,'triangle',.24);note(900*h,500*h,.03,'sine',.07)},bulle:h=>note(280*h,820*h,.11,'sine',.14),verre:h=>{note(1320*h,1320*h,.4,'sine',.07);note(2640*h,2640*h,.25,'sine',.03)},retro:h=>{note(440*h,440*h,.06,'square',.045);note(660*h,660*h,.08,'square',.045,.06)}};
 const joue=h=>{const f=JOUE[html.dataset.son];if(!f)return;ac??=new AudioContext;if(ac.state==='suspended')ac.resume();f(h)};let dernier=0;
 document.addEventListener('click',e=>{if(!e.isTrusted)return;const b=e.target.closest('button,summary,a');if(!b||e.target.closest('input'))return;const s=b.getAttribute('aria-checked');joue(s?(s==='true'?1.3:.8):b.matches('.bouton,[data-p=bouton] *')?1:1.12)},true);
 document.addEventListener('change',e=>{if(e.isTrusted&&/^(checkbox|radio)$/.test(e.target.type))joue(e.target.checked?1.3:.8)},true);
 document.addEventListener('input',e=>{const t=performance.now();if(!e.isTrusted||e.target.type!=='range'||t-dernier<70)return;dernier=t;joue(.8+.7*(e.target.value-e.target.min)/(e.target.max-e.target.min||1))},true);
 return joue}
