/* Assemble une page complète avec les pièces choisies. L'aperçu et le code copié sortent de la même fonction : ils sont donc identiques. */
const IC={accueil:'M4 11 12 4l8 7M6 9.500V20h12V9.500M10 20v-6h4v6',nettoyage:'M14 4l6 6M12 8l4 4-7 8H4l-1-3zM8 12l4 4',disque:'M4 5h16v14H4zM4 14h16M16.500 16.500h.01',memoire:'M6 6h12v12H6zM10 10h4v4h-4zM9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3',reglages:'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4',
reseau:'M3 9.500a13 13 0 0 1 18 0M6.500 13a8 8 0 0 1 11 0M10 16.500a3 3 0 0 1 4 0M12 19.500h.01',jeux:'M8 7h8a5 5 0 0 1 5 5v2.500a2.500 2.500 0 0 1-4.500 1.500L15 14.500H9L7.500 16A2.500 2.500 0 0 1 3 14.500V12a5 5 0 0 1 5-5zM8 9.500v3M6.500 11h3M15.500 11h.01',securite:'M12 3.500l7 2.500v5.500c0 4.500-3 7.500-7 9-4-1.500-7-4.500-7-9V6zM9 12l2.200 2.200L15.200 10',demarrage:'M12 4v8M7.500 6.800a7 7 0 1 0 9 0',pilotes:'M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8',batterie:'M3 8h15v8H3zM21 11v2M6 11v2M9 11v2M12 11v2',historique:'M12 7.500V12l3 2M4.500 9A8 8 0 1 1 4 12.500M4 5v4h4',plus:'M4.4 12a.6.6 0 1 0 1.2 0 .6.6 0 1 0-1.2 0M11.4 12a.6.6 0 1 0 1.2 0 .6.6 0 1 0-1.2 0M18.4 12a.6.6 0 1 0 1.2 0 .6.6 0 1 0-1.2 0'};
/* les écrans de l'exemple : Accueil d'abord, Réglages toujours en dernier */
const ECRANS=[['Accueil','accueil'],['Nettoyage','nettoyage'],['Disque','disque'],['Mémoire','memoire'],['Réseau','reseau'],['Jeux','jeux'],['Sécurité','securite'],['Démarrage','demarrage'],['Pilotes','pilotes'],['Batterie','batterie'],['Historique','historique'],['Réglages','reglages']];
/* les apps d'exemple : titre, écrans, contenu ; les autres sont dans apps.js */
/* SON : l'ensemble de sons choisi, vide = silence */
let SON='';const APPS={};let APP='systeme';const appli=k=>{if(APPS[k])APP=k};
/* D'où vient une pièce : un nombre = faite à la main ici, u… = sortie de la fabrique, b… = bibliothèque libre (dossier biblio) */
const AJOUTS=[['case','Case à cocher'],['chargement','Chargement'],['champ','Champ de texte'],['barre','Groupe de boutons'],['notification','Notification'],['infobulle','Infobulle'],['carte','Carte'],['formulaire','Formulaire'],['tableau','Tableau'],['deroule','Liste déroulante'],['calendrier','Calendrier'],['dialogue','Fenêtre de dialogue'],['graphique','Graphique'],['avatar','Avatar et badge'],['pagination','Pagination'],['lecteur','Lecteur audio']],TOUT=[...SECTIONS,...ANIMS,...AJOUTS],estAnim=t=>ANIMS.some(a=>a[0]===t),bouge=c=>ANIMS.some(([t])=>c[t]);
const BIBLIO={},genre=n=>!n?'':n[0]==='u'?'u':n[0]==='b'?'b':n[0]==='a'?'a':'m',num=n=>+String(n).slice(1),lib=(t,n)=>BIBLIO[t]?.get(n);
const range=(t,L)=>{if(t==='bouton')L=L.map(retouche);BIBLIO[t]=new Map(L.map(p=>[p.id,p]))};
const nomDe=(t,n)=>{const g=genre(n);return estAnim(t)?n?ANIM.nom(t,n):t2('Aucune','None'):g==='u'?TRX(USINE.nom(num(n))):g==='b'?lib(t,n)?.nom||n:TRX(NOMS[n])||t2('Aucun','None')};
/* les licences des pièces libres demandent de garder leur texte avec la pièce : le code copié dit où il est */
const droits=()=>`<!-- ${t2('Textes des licences des pièces libres','Licence texts of the free pieces')}${t2(' :',':')} ${SITE}third-party-licenses.txt -->`;
const origine=(t,n)=>{const p=genre(n)==='b'&&lib(t,n);return p?`${p.src}${p.par?t2(', par ',', by ')+p.par:''}, ${t2('licence '+p.lic,p.lic+' licence')}`:t2('créé ici','made here')};
const placeDe=n=>APPS[APP].tel?'bas':APPS[APP].site?'haut':genre(n)==='u'?USINE.place(USINE.style(num(n))):PLACE[n],placeNee=n=>genre(n)==='u'?USINE.place(USINE.style(num(n))):PLACE[n],tonFond=(n,r)=>{const K=couls(r),g=genre(n);if(g==='u')return USINE.avecCouleurs(K,()=>USINE.ton(USINE.style(num(n))));const t=g==='b'?lib('fond',n).ton:TON[n];if(!K||anime(n))return t;const l=REPEINT.clarte(peinte('fond',n,K));return l==null?t:l>.3?'clair':l<.14?'sombre':t};
/* COUR : les pièces en cours, pour que chaque morceau de page prenne le bon HTML */
let COUR={},serie=0;const avec=(c,f)=>{const a=COUR;COUR=c;try{return f()}finally{COUR=a}};
const ech=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
/* une pièce de la bibliothèque : on met le bon mot, la bonne valeur, et un numéro unique à ses identifiants */
const PLACEMAX={bouton:[340,110],choix:[340,120],jauge:[9999,64],slider:[9999,64],inter:[150,64],case:[110,56]};
function pose(t,n,o={}){if(genre(n)==='u'){let h=enHTML(USINE.html(t,num(n)),'p',t).replaceAll('§','-'+(++serie));if(o.on)h=h.replace('data-c=""','data-c="" checked=""');if(o.nom)h=h.replace('data-c=""',`data-c="" aria-label="${ech(o.nom)}"`);return `<div class="pl ${n}" data-p="${t}">${h}</div>`}
 const p=lib(t,n);let h=enHTML(p.h,'b').replaceAll('§','-'+(++serie)).replaceAll('~V',o.v??60);
 if(t==='slider'&&o.max!=null)h=h.replace(/min="0" max="100"/g,`min="${o.min}" max="${o.max}" data-u="${o.u}" aria-label="${o.nom}"`);
 if(o.on)h=h.replaceAll('data-c=""','data-c="" checked=""');if(o.nom&&/data-c=""/.test(h))h=h.replaceAll('data-c=""',`data-c="" aria-label="${o.nom}"`);
 if(p.mots){const d=document.createElement('template');d.innerHTML=h;const T=[],W=document.createTreeWalker(d.content,4);while(W.nextNode())if(/^¤\d$/.test(W.currentNode.data.trim()))T.push(W.currentNode);
  for(const x of T){const i=+x.data.trim().slice(1);if(!o.l||i<o.l.length){x.data=o.l?.[i]??(LG==='en'&&traduit(p.mots[i],'b')||p.mots[i]);continue}
   let e=x.parentNode;const f=e.closest?.('label')?.getAttribute('for'),q=f&&[...d.content.querySelectorAll('input')].find(y=>y.id===f);while(e.parentNode!==d.content&&!T.some(y=>y!==x&&e.parentNode.contains(y)))e=e.parentNode;if(q&&!e.contains(q))q.remove();e.remove()}
  h=d.innerHTML}
 else if(o.mot)h=h.replaceAll('¤',ech(o.mot));
 if(p.attr)h=`<div class="${n}" ${p.attr}>${h}</div>`;
 /* trop grande pour sa place dans l'app : réduite */
 const m=o.z&&PLACEMAX[t],z=m?Math.min(1,m[0]/p.w,m[1]/p.H):1,st=(o.mot?`--mot:'${ech(o.mot).replace(/'/g,'’')}';`:'')+(z<.97?`zoom:${z.toFixed(2)}`:'');
 return `<div class="pl ${n}" data-p="${t}"${st?` style="${st}"`:''}>${h}</div>`}
const enPlus=c=>AJOUTS.filter(([t])=>t!=='case'&&c[t]).map(s=>s[0]);
const ecrans=n=>{const E=APPS[APP].ecrans,l=E.slice(0,Math.min(n,E.length)-1);return[...l,...(enPlus(COUR).length?[['En plus','plus']]:[]),E.at(-1)]};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]}"/></svg>`;
/* l'unité d'un curseur, collée au nombre en anglais */
const uni=u=>LG!=='en'||!u?u:({' %':'%',' €':' €',' j':' d',' fois':' times'})[u]||u;
const H={
get fen(){return enHTML('<div class="fen"><button aria-label="Réduire"><svg viewBox="0 0 11 11"><path d="M0 5.500h11"/></svg></button><button aria-label="Agrandir"><svg viewBox="0 0 11 11"><path d="M.7.7h9.600v9.600H.7z"/></svg></button><button aria-label="Fermer"><svg viewBox="0 0 11 11"><path d="M0 0l11 11M11 0 0 11"/></svg></button></div>')},
menu:(n=5)=>ecrans(n).map(([t,k],i)=>`<button data-vue="${i}" style="--n:${i}"${i?'':' aria-current="page"'}>${ic(k)}<span>${TX(t,APP)}</span></button>`).join(''),
plus:()=>`<button class="plus" popovertarget="liste">${ic('plus')}<span>${TX('Plus')}</span></button>`,
chiffre:(v,u)=>`<div class="chiffre"><span class="val">${TX(v,APP)}</span><small>${TX(u,APP)}</small></div>`,
bouton:t=>(t=TX(t,APP),genre(COUR.bouton)==='b'?pose('bouton',COUR.bouton,{mot:t,z:1}):`<button class="bouton"><span>${t}</span></button>`),
choix:(l,on=0)=>(l=l.map(t=>TX(t,APP)),genre(COUR.choix)==='b'?pose('choix',COUR.choix,{l,z:1}):`<div class="choix" role="group">${l.map((t,i)=>`<button aria-pressed="${i===on}">${t}</button>`).join('')}</div>`),
jauge:(v,k=0)=>genre(COUR.jauge)==='b'?pose('jauge',COUR.jauge,{v,z:1}):`<span class="jauge k${k}" style="--v:${v/100}"><i></i></span>`,
slider:(n,v,u=' %',min=0,max=100)=>(n=TX(n,APP),u=uni(u),genre(COUR.slider)==='b'?pose('slider',COUR.slider,{z:1,v,u,min,max,nom:n}):`<span class="slider" style="--v:${(v-min)/(max-min)}"><i class="rail"></i><i class="plein"></i><i class="rond"></i><input type="range" min="${min}" max="${max}" value="${v}" data-u="${u}" aria-label="${n}"></span>`),
inter:(n,on)=>(n=TX(n,APP),genre(COUR.inter)==='b'?pose('inter',COUR.inter,{z:1,on,nom:n}):`<button class="inter" role="switch" aria-checked="${!!on}" aria-label="${n}"><i></i></button>`),
ligne:(n,s,v,p,k)=>`<div class="ligne"><span><strong>${TX(n,APP)}</strong><small>${TX(s,APP)}</small></span><b${/%$/.test(v)?' class="pc"':''}>${TX(v,APP)}</b>${H.jauge(p,k)}</div>`,
coche:(n,s,v,on)=>`<div class="ligne coche" data-go="${v}">${COUR.case?pose('case',COUR.case,{z:1,on,nom:TX(n,APP)}):H.inter(n,on)}<span><strong>${TX(n,APP)}</strong><small>${TX(s,APP)}</small></span><b>${TX(String(v).replace('.',',')+' Go')}</b></div>`,
reg:(n,v,u,min,max)=>`<div class="reg"><strong>${TX(n,APP)}</strong>${H.slider(n,v,u,min,max)}<output>${v}${uni(u??' %')}</output></div>`,
oui:(n,on)=>`<div class="reg seul"><strong>${TX(n,APP)}</strong>${H.inter(n,on)}</div>`,
vue:(i,t,s,c,l,b,d)=>`<section class="vue"${i?' hidden':''}${b==='Nettoyer'?' data-somme':''}><div class="tete"><h2 class="ttl">${TX(t,APP)}</h2><p class="sub">${TX(s,APP)}</p>${H.chiffre(...c)}<p class="leg">${TX(l,APP)}</p>${H.bouton(b)}</div><div class="droite">${d}</div></section>`};
const VUES=[
 ()=>H.vue(0,'Ton PC va bien','Vérifié il y a deux minutes',['7,9','Go'],'de fichiers inutiles à enlever','Nettoyer',H.choix(['Calme','Normal','À fond'],1)+H.ligne('Processeur','Ryzen 7, 8 cœurs','23 %',23,0)+H.ligne('Mémoire','19,5 Go sur 32','61 %',61,1)+H.ligne('Disque C:','874 Go sur 1 To','87 %',87,2)+H.reg('Ventilateurs',45)+H.oui('Nettoyage chaque semaine',1)),
 ()=>H.vue(1,'Nettoyage','Coche ce que tu veux enlever',['7,9','Go'],'seront libérés','Nettoyer',H.choix(['Rapide','Complet'])+H.coche('Fichiers temporaires','Windows et les apps',3.1,1)+H.coche('Corbeille','214 fichiers',2.4,1)+H.coche('Caches des navigateurs','Chrome et Firefox',2.4,1)+H.coche('Vieux téléchargements','Plus de 90 jours',5.6,0)),
 ()=>H.vue(2,'Disques','Trois disques branchés',['412','Go'],'libres en tout','Analyser',H.ligne('C: Windows','874 Go sur 1 To','87 %',87,2)+H.ligne('D: Dev','498 Go sur 1 To','50 %',50,0)+H.ligne('F: Jeux','1,4 To sur 2 To','70 %',70,3)+H.reg('Prévenir à',90)),
 ()=>H.vue(3,'Mémoire','19,5 Go utilisés sur 32',['61','%'],'de la mémoire est prise','Libérer',H.ligne('Chrome','34 onglets','6,2 Go',62,0)+H.ligne('Visual Studio Code','3 fenêtres','2,8 Go',28,1)+H.ligne('Discord','En arrière-plan','1,1 Go',11,3)+H.oui('Libérer toute seule',0)),
 ()=>H.vue(4,'Réseau','Connecté au wifi de la maison',['94','Mb'],'reçus par seconde','Tester',H.choix(['Wifi','Câble'])+H.ligne('Réception','Film en cours','94 Mb/s',94,0)+H.ligne('Envoi','Sauvegarde','21 Mb/s',21,1)+H.oui('Bloquer les publicités',1)),
 ()=>H.vue(5,'Jeux','Douze jeux installés',['3','h'],'jouées cette semaine','Lancer',H.ligne('Processeur','En jeu','48 %',48,0)+H.ligne('Carte graphique','En jeu','91 %',91,2)+H.reg('Limite d’images',60,'',30,165)+H.oui('Couper les notifications',1)),
 ()=>H.vue(6,'Sécurité','Rien à signaler',['4','/ 4'],'protections actives','Vérifier',H.oui('Antivirus',1)+H.oui('Pare-feu',1)+H.oui('Mises à jour automatiques',1)+H.oui('Verrouillage de l’écran',1)+H.reg('Verrouiller après',5,' min',1,30)),
 ()=>H.vue(7,'Démarrage','Huit apps se lancent avec Windows',['14','s'],'pour démarrer','Accélérer',H.ligne('Discord','Se lance avec Windows','2,1 s',70,2)+H.ligne('Steam','Se lance avec Windows','1,4 s',46,1)+H.oui('Discord au démarrage',1)+H.oui('Steam au démarrage',0)),
 ()=>H.vue(8,'Pilotes','Vérifiés ce matin',['2','/ 9'],'à mettre à jour','Mettre à jour',H.ligne('Carte graphique','Mise à jour prête','60 %',60,1)+H.ligne('Son','Mise à jour prête','30 %',30,0)+H.oui('Chercher toute seule',1)),
 ()=>H.vue(9,'Batterie','Branchée sur secteur',['82','%'],'de charge','Économiser',H.choix(['Éco','Normal','Turbo'],1)+H.ligne('Santé','Deux ans d’usage','93 %',93,0)+H.reg('Arrêter la charge à',90)+H.oui('Mode éco sous 20 %',1)),
 ()=>H.vue(10,'Historique','Les 30 derniers jours',['31','Go'],'enlevés ce mois-ci','Exporter',H.ligne('Cette semaine','Trois nettoyages','7,9 Go',25,0)+H.ligne('Semaine passée','Deux nettoyages','12 Go',39,1)+H.ligne('Avant','Quatre nettoyages','11 Go',36,3)+H.oui('Garder l’historique',1)),
 ()=>H.vue(11,'Réglages','Pour cette app',['2','/ 3'],'options activées','Enregistrer',H.choix(['Français','English'])+H.oui('Démarrer avec Windows',1)+H.oui('Me prévenir des mises à jour',1)+H.oui('Sons',0)+H.reg('Taille du texte',100,' %',80,140)+H.reg('Vérifier toutes les',6,' h',1,24))];
const extras=()=>`<section class="vue extra" hidden>${enPlus(COUR).map(t=>pose(t,COUR[t])).join('')}</section>`;
APPS.systeme={nom:'Outil pour PC',titre:'Hub Système',ecrans:ECRANS,vues:VUES};
const CORPS=(n=5)=>{const A=APPS[APP],V=A.vues,x=()=>A.site?`<section class="cadre" id="plus">${extras().replace(/^<section/,'<div').replace(/<\/section>$/,'</div>').replace(' hidden>','>')}</section>`:extras(),h=[...V.slice(0,Math.min(n,V.length)-1),...(enPlus(COUR).length?[x]:[]),V.at(-1)].map(f=>f()).join('');return A.site?`<main>${h}</main>${A.pied()}`:h};
/* l'endroit où vont les écrans, et les classes de l'app */
const OUCORPS=()=>APPS[APP].site?'.page':'.cadre',genreApp=()=>APPS[APP].tel?' tel':APPS[APP].site?' site':'',neeDe=c=>APPS[APP].tel||APPS[APP].site?` data-nee="${placeNee(c.menu)}"`:'';

/* comportement de la maquette : menu, curseurs, choix, interrupteurs, nettoyage */
function vie(){const $=(s,e=document)=>[...e.querySelectorAll(s)],en=document.documentElement.lang==='en',fr=n=>en?n.toFixed(1):n.toFixed(1).replace('.',',');
 const somme=()=>$('.coche').reduce((t,l)=>t+(l.querySelector('[aria-checked=true],:checked')?+l.dataset.go:0),0),ecrit=n=>{for(const v of $('[data-somme] .val'))v.textContent=fr(n)};
 document.addEventListener('click',e=>{const c=e.target.closest('.choix button'),i=e.target.closest('.inter'),b=e.target.closest('.bouton,[data-p=bouton]');if(e.target.closest('.pl a'))e.preventDefault();
  if(c)$('button',c.parentNode).forEach(x=>x.setAttribute('aria-pressed',x===c));
  if(i){i.setAttribute('aria-checked',i.getAttribute('aria-checked')!=='true');if(i.closest('.coche'))ecrit(somme())}
  if(b?.closest('[data-somme]')){const n=$('.coche').length?somme():parseFloat(b.closest('.vue').querySelector('.val').textContent.replace(',','.')),t0=performance.now();if(!n)return;b.disabled=true;(function f(t){const k=Math.min(1,Math.max(0,(t-t0)/1400));ecrit(n*(1-k)**3);if(k<1)return requestAnimationFrame(f);b.disabled=false;$('.coche').forEach(l=>{if(l.querySelector('[aria-checked=true],:checked')){l.dataset.go=0;l.querySelector('b').textContent=en?'0 GB':'0 Go'}})})(t0)}});
 document.addEventListener('submit',e=>e.preventDefault());document.addEventListener('change',e=>{if(e.target.closest('.coche'))ecrit(somme())});
 document.addEventListener('input',e=>{const r=e.target;if(r.type!=='range')return;r.parentNode.style.setProperty('--v',(r.value-r.min)/(r.max-r.min));const o=r.closest('.reg')?.querySelector('output');if(o)o.textContent=r.value+(r.dataset.u||'')});
 addEventListener('pointermove',e=>{for(const c of $('.cadre')){const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}})}

/* le menu : il montre l'écran cliqué, et ce qui n'a pas la place passe dans « Plus » */
function adapte(){const m=document.querySelector('.menu'),l=document.querySelector('.liste'),p=document.querySelector('.plus');
 const tous=[...document.querySelectorAll('[data-vue]')].sort((a,b)=>a.dataset.vue-b.dataset.vue);p.hidden=true;l.append(p);m.append(...tous);
 const max=+getComputedStyle(m).getPropertyValue('--max'),cote=m.dataset.place==='gauche'&&innerWidth>700;
 const deborde=()=>{const v=[...m.children];m.style.setProperty('--t',v.length);v.forEach((b,i)=>b.style.setProperty('--n',i));return max?v.length>max:cote?m.scrollHeight>m.clientHeight+1:m.scrollWidth>m.clientWidth+1};
 for(let n=tous.length-1;n>0&&deborde();n--){p.hidden=false;m.append(p);l.prepend(tous[n])}
 if(l.querySelector('[aria-current]'))p.setAttribute('aria-current','true');else p.removeAttribute('aria-current')}
function menu(){const l=document.querySelector('.liste');
 document.addEventListener('click',e=>{const b=e.target.closest('[data-vue]');if(!b)return;document.querySelectorAll('[data-vue]').forEach(x=>x===b?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'));
  document.querySelectorAll('.vue').forEach((v,i)=>v.hidden=i!=b.dataset.vue);const p=document.querySelector('.plus');if(l.contains(b)){l.hidePopover();p.setAttribute('aria-current','true')}else p.removeAttribute('aria-current')});
 l.addEventListener('beforetoggle',()=>{const m=document.querySelector('.menu'),r=m.getBoundingClientRect(),q=document.querySelector('.plus span').getBoundingClientRect(),b=q.width?q:document.querySelector('.plus').getBoundingClientRect(),s=l.style,o=innerWidth>700?m.dataset.place:'bas';s.left=s.right=s.top=s.bottom='auto';
  if(o==='gauche'){s.left=r.right+10+'px';s.bottom=Math.max(20,innerHeight-b.bottom-20)+'px'}else{s.right=Math.max(20,innerWidth-b.right-30)+'px';if(o==='haut')s.top=r.bottom+10+'px';else s.bottom=innerHeight-r.top+10+'px'}});
 adapte();addEventListener('resize',adapte);document.fonts.ready.then(adapte);document.fonts.addEventListener('loadingdone',adapte)}

/* sur un site, le menu va à la partie choisie au lieu de changer d'écran */
const menuSite=()=>enCode(menu).replace("document.querySelectorAll('.vue').forEach((v,i)=>v.hidden=i!=b.dataset.vue);","(document.querySelectorAll('.vue')[b.dataset.vue]?.closest('section')||document.body).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});").replace("o=innerWidth>700?m.dataset.place:'bas'","o=m.dataset.place");

/* réglages : on tourne la teinte de chaque couleur et on multiplie les arrondis */
const tourne=(css,deg)=>!deg?css:css.replace(/(#|%23)([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![0-9a-z])/gi,(t,d,h)=>{const a=h.length===8?h.slice(6):h.length===4?h[3]:'';if(h.length<5)h=[...h.slice(0,3)].map(x=>x+x).join('');const[r,g,b]=[0,2,4].map(i=>parseInt(h.substr(i,2),16)/255),M=Math.max(r,g,b),m=Math.min(r,g,b),c=M-m;if(c<.02)return t;
 let H=M===r?(g-b)/c:M===g?2+(b-r)/c:4+(r-g)/c;H=((H*60+deg)%360+360)%360;const L=(M+m)/2,S=c/(1-Math.abs(2*L-1)),f=n=>{const k=(n+H/30)%12,q=S*Math.min(L,1-L);return Math.round(255*(L-q*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')};return d+f(0)+f(8)+f(4)+(a.length===1?a+a:a)});
const arrondi=(css,k)=>k===1?css:css.replace(/border-radius:([^;}]+)/g,(t,v)=>'border-radius:'+v.replace(/([\d.]+)px/g,(_,n)=>+(n*k).toFixed(1)+'px'));
/* au-delà de cette taille, une pièce de la bibliothèque est réduite pour tenir dans l'app */
const LIMITE={bouton:[330,84],inter:[92,46],case:[54,40],choix:[430,56],slider:[1e4,50],jauge:[1e4,34],chargement:[220,200],champ:[340,120],barre:[420,120],notification:[420,220],infobulle:[260,160],carte:[400,430],formulaire:[400,470]};
/* ---- couleur au choix : r.c = couleur donnée à cette pièce ; r.p = couleurs de la palette, déjà rangées pour elle ---- */
const couls=r=>r?.c?[r.c]:r?.p?.length?r.p:null;
/* la palette : la 1re couleur va derrière, la 2e sur ce qu'on touche, la 3e sur les détails ; s'il en manque une, on reprend la précédente */
const PARTAGE={fond:0,cadre:0,titre:0,menu:1,bouton:1,choix:1,inter:1,case:1,champ:1,barre:1,formulaire:1,deroule:1,calendrier:1,dialogue:1,pagination:1,carte:1,tableau:1,lecteur:1};
const partage=(t,pal)=>{const n=pal.length;if(!n)return null;const k=Math.min(PARTAGE[t]??2,n-1);return[...new Set([pal[k],...pal.slice(1).reverse(),pal[0]])]};
const effets=(r,pal=[],mode='')=>Object.fromEntries(TOUT.map(([t])=>[t,{...r[t],...(r[t]?.c||!pal.length?{}:{p:partage(t,pal)}),...(mode?{m:mode}:{})}]));
/* un style sans couleur (noir, blanc, encre) la reçoit quand même */
function force(t,css,K){const x=USINE.outils.deuxTons(K[0]);let q=css.replace(/(background(?:-color)?|border(?:-[a-z]+)?|box-shadow|outline|fill|stroke):([^;}]*)/g,(m,p,v)=>p+':'+v.replaceAll('var(--ink)',x)).replace(/light-dark\((#fff(?:fff)?),\s*(#1[0-9a-f]{2}(?:[0-9a-f]{3})?|#0[0-9a-f]{2}(?:[0-9a-f]{3})?)\)/g,(m,a,b)=>`light-dark(${USINE.outils.sur(USINE.outils.lis(K[0]))},${USINE.outils.sur(USINE.outils.lisN(K[0]))})`);
 if(q!==css)return q;
 if(t==='cadre'){const s=USINE.outils.sur(K[0]),n=s!=='#ffffff';return css+`.cadre{background-color:${K[0]};background-image:none;color-scheme:${n?'light':'dark'};--ink:${n?'#14161c':'#fff'};--doux:${n?'#2f3440':'#e6e9f0'}}`}
 q=REPEINT.peint(css,K);if(q!==css&&!/^(titre|menu|texte|chiffre)$/.test(t))return q;
 return css+({titre:`.titre{color:${x}}`,menu:`.menu [aria-current]{color:${x}}`,texte:`.ttl{color:${x}}`,chiffre:`.chiffre .val{color:${x}}`,jauge:`.jauge i{background:${x}}`,slider:`.slider .plein,.slider .rond{background:${x}}`,bouton:`.bouton{background:${K[0]};color:${USINE.outils.sur(K[0])}}`,choix:`.choix [aria-pressed=true]{background:${K[0]};color:${USINE.outils.sur(K[0])}}`,inter:`.inter[aria-checked=true]{background:${K[0]}}`,fond:`.fond{background:${K[0]}}`}[t]||'')}
const peinte=(t,n,K)=>{const g=genre(n);if(g==='a')return ANIM.css(t,n,K);if(g==='b'){const p=lib(t,n);return K?REPEINT.peint(p.c,K):p.c}
 const base=()=>(g==='u'?USINE.css(t,num(n)).replaceAll('.@',`.${n}[data-p=${t}]`):PIECES[t][n]).replaceAll('§','');if(!K)return base();
 const q=g==='u'?USINE.avecCouleurs(K,base):t==='cadre'?base():REPEINT.peint(base(),K);if(q!==base())return q;
 if(g==='m'&&t==='cadre'){const p=REPEINT.peint(q,K);return REPEINT.principale(q)&&p!==q&&REPEINT.colore(q)?p:force(t,q,K)}return anime(n)&&t==='fond'?q:force(t,q,K)};
/* r.m = clair ou sombre demandé : un fond dessiné par du code ou venu d'ailleurs est retourné d'un bloc, le reste couleur par couleur */
const retourne=(t,n,r)=>t==='fond'&&r.m&&(anime(n)||genre(n)==='b')&&tonFond(n,r)!==r.m;
const cssDe=(type,n,r={})=>{const q=cssNu(type,n,r);return retourne(type,n,r)?q+`.app .fond{filter:invert(1) hue-rotate(${180+(genre(n)==='b'?r.t||0:0)}deg)}`:q};
const cssNu=(type,n,r)=>{if(!n)return'';const K=couls(r),css=r.m&&genre(n)!=='b'&&!(type==='fond'&&anime(n))?BASCULE.css(type,peinte(type,n,K),r.m,type==='fond'?tonFond(n,r):''):peinte(type,n,K);if(genre(n)==='b'){const p=lib(type,n),L=LIMITE[type],k=L?Math.min(1,L[0]/p.w,L[1]/p.H):1;return arrondi(css,r.a??1)+(k<.99?`.pl.${n}{zoom:${k.toFixed(3)}}`:'')+(r.t?`.pl.${n}{filter:hue-rotate(${r.t}deg)}`:'')}
 return arrondi(tourne(enCSS(css),r.t||0),r.a??1)};
/* la couleur que montre une pièce en ce moment */
const couleurDe=(t,n,r={})=>{if(!n)return null;const K=couls(r);if(K)return K[0];if(anime(n)&&t==='fond')return REPEINT.principale('x{background:'+(String(window['fond'+n]).match(/#[0-9a-f]{6}/gi)||['#888888']).join(' ')+'}');return REPEINT.principale(peinte(t,n,null))||'#888888'};
const RE_POL=Object.keys(POLICES).map(k=>[k,new RegExp('(?<![\\w-])'+k+(/\w$/.test(k)?'(?![\\w-])(?! [A-Z])':''))]);
const polices=css=>{const f=RE_POL.filter(k=>k[1].test(css)).map(k=>'family='+POLICES[k[0]]);return f.length?`https://fonts.googleapis.com/css2?${f.join('&')}&display=swap`:''};
const tonDe=(c,r={})=>r.fond?.m||tonFond(c.fond,r.fond),anime=n=>+n>30,verre=n=>+n>30&&+n<35;
const moteurFond=(n,r={})=>anime(n)?`(()=>{const souris={x:.5,y:.5,X:.5,Y:.5};addEventListener('pointermove',e=>{souris.X=e.clientX/innerWidth;souris.Y=e.clientY/innerHeight});\nconst coul=${coul};\n${gpu}\n${boucle}\n${tourne(couls(r)?REPEINT.teinte(''+window['fond'+n],couls(r)[0]):''+window['fond'+n],r.t||0)}\nfond${n}(document.querySelector('.fond'))})();`:'';
const moteurVerre=n=>verre(n)&&!APPS[APP].site?`${lentille}\n{const f=()=>lentille(document.querySelector('.cadre'));f();addEventListener('resize',f)}`:'';
const fondHTML=n=>genre(n)==='b'?`<div class="fond pl ${n}" data-p="fond">${lib('fond',n).h.replaceAll('§','-f')}</div>`:anime(n)?'<canvas class="fond"></canvas>':'<div class="fond"></div>';
const cssTout=(c,r)=>TOUT.map(([t])=>cssDe(t,c[t],r[t])).join('');
const LISTE=()=>`<div class="liste" id="liste" popover>${H.plus().replace('class=','hidden class=')}</div>`;
/* la mise en page : une app de téléphone est toujours en une colonne ; les autres y passent sous 700 px de large */
const structure=()=>{const l=STRUCTURE.trimEnd().split('\n'),t=l.filter(x=>x.startsWith('.app.tel')),n=l.filter(x=>!x.startsWith('.app.tel'));return APPS[APP].site?[...n.filter(x=>!x.startsWith('html,body')),CSS_SITE].join('\n'):APPS[APP].tel?l.join('\n'):[...n,'@media(max-width:700px){','.titre b{position:static!important;translate:none!important;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.titre .fen{flex:none}',...t.map(x=>x.replace('.app.tel .fen{display:none}','').replaceAll('.app.tel','.app:not(.tel)').replaceAll('data-nee','data-place')),'}'].join('\n')};
function page(c,r,nb=5,titre=TX(APPS[APP].titre,APP)){return avec(c,()=>{const fin='</scr'+'ipt>';
 return `<!doctype html><html lang="${LG}"${SON?` data-son="${SON}"`:''}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${titre}</title>
${TOUT.some(([t])=>genre(c[t])==='b')?droits()+'\n':''}<link id="polices" rel="stylesheet" href="${polices(cssTout(c,r)).replace(/&/g,'&amp;')}">
<style>
${structure()}
</style>
${TOUT.filter(([t])=>c[t]).map(([t,n])=>`<style id="s-${t}">/* ${TRX(n)}${t2(' :',':')} ${c[t]}, ${nomDe(t,c[t])}, ${origine(t,c[t])} */
${cssDe(t,c[t],r[t]).replace(/}(?=[^}])/g,'}\n')}</style>`).join('\n')}
${APPS[APP].site?`<style id="plat">${aPlat(c)}</style>`:''}</head><body>${+c.chiffre===32?FILTRE32:''}
<div class="app ${tonDe(c,r)}${genreApp()}">${fondHTML(c.fond)}
<header class="titre"><b>${titre}</b>${APPS[APP].site?'':H.fen}</header>
<div class="corps ${placeDe(c.menu)}">
<nav class="menu" data-place="${placeDe(c.menu)}"${neeDe(c)} aria-label="Menu">${H.menu(nb)}</nav>
${APPS[APP].site?`<div class="page txt">\n${CORPS(nb)}\n</div>`:`<main class="cadre txt">\n${CORPS(nb)}\n</main>`}</div>${LISTE()}</div>
<script>
${enCode(vie)}
${enCode(adapte)}
${APPS[APP].site?menuSite()+'\n'+enCode(site):enCode(menu)}
vie();menu();${APPS[APP].site?'site();':''}${SON?`
${enCode(sons)}
sons();`:''}${bouge(c)?`
${enCode(gestes)}
gestes();`:''}
${fin}
${anime(c.fond)?`<script>\n${enCode(moteurFond(c.fond,r.fond))}\n${fin}\n`:''}${verre(c.cadre)?`<script>\n${enCode(moteurVerre(c.cadre))}\n${fin}\n`:''}</body></html>`})}
/* un écran pleine largeur, avec les pièces choisies : il part avec la consigne */
const large=c=>avec(c,()=>{let t=c.tableau?pose('tableau',c.tableau):'';if(t){const d=document.createElement('template');d.innerHTML=t;const x=d.content.querySelector('table');if(x&&!x.closest('.defile')){const b=document.createElement('div');b.className='defile';x.replaceWith(b);b.append(x)}t=d.innerHTML}
 return `<section class="vue large" hidden>
<div><h2 class="ttl">${TX('Programmes')}</h2><p class="sub">${TX('Ce qui est installé sur ce PC')}</p></div>
${H.choix(['Tous','Récents','Gros','Jeux','Outils','Cachés','Système','À mettre à jour'])}
<div class="barre">${H.bouton('Actualiser')}${H.bouton('Ouvrir le dossier')}</div>
${t||`<div class="defile">${['Navigateur','Éditeur de texte','Lecteur vidéo'].map(n=>`<div class="ligne"><span><strong>${TX(n)}</strong><small>${TX('Installé cette année')}</small></span><b>${TX('1,2 Go')}</b></div>`).join('')}</div>`}
</section>`});
/* la consigne qui accompagne le code */
const consigneFR=(c,html)=>`Voici le modèle d'interface que je veux dans mon app. Reproduis-le à l'identique, puis remplace les textes et les chiffres d'exemple par les vrais.

Règles :
- Garde les couleurs, les polices, les ombres, les arrondis et les animations exactement comme dans le code. N'ajoute aucun autre style.
- Chaque type de pièce a sa classe et son bloc <style>. Pour un nouvel écran, réutilise ces classes au lieu d'en inventer :
${TOUT.filter(([t])=>c[t]&&!estAnim(t)).map(([t,n])=>`  .${genre(c[t])==='b'||AJOUTS.some(a=>a[0]===t)?`pl.${c[t]}`:t==='texte'?'txt et .ttl':t} : ${n.toLowerCase()} (${nomDe(t,c[t])}, ${origine(t,c[t])})`).join('\n')}
- Un bloc de classe « pl » est une pièce complète : recopie tout son HTML, change seulement les mots, et donne un nouveau numéro à ses id, for et name à chaque copie.${TOUT.some(([t])=>genre(c[t])==='b')?"\n- Garde les commentaires qui citent l'auteur et la licence des pièces libres.":''}
- Le menu se place ${{gauche:'à gauche',haut:'en haut',bas:'en bas'}[placeDe(c.menu)]} (classe « ${placeDe(c.menu)} » sur .corps, data-place sur .menu).
- Le menu s'adapte au nombre d'écrans. Pour chaque écran de mon app : un <button data-vue="0, 1, 2…"> avec une icône et un <span> dans .menu, et une <section class="vue"> dans le même ordre. Ne change pas le CSS du menu : la fonction adapte() range dans « Plus » ce qui n'a pas la place. Rappelle-la si tu ajoutes un écran en cours de route.
- Sous 700 px de large, le modèle passe en une seule colonne avec le menu en bas : c'est le bloc @media(max-width:700px). Garde-le, même pour une app de bureau.
- Les couleurs en light-dark() s'adaptent au fond et au cadre : garde les classes clair ou sombre de .app et le color-scheme du cadre.
- Un curseur ou une jauge se règle avec la variable --v, de 0 à 1.
${SON?"- Les sons viennent de la fonction sons(), sans fichier. L'attribut data-son de <html> choisit l'ensemble ; vide = silence.\n":''}${bouge(c)?`- Les animations choisies : ${ANIMS.filter(([t])=>c[t]).map(([t,n])=>`${n.toLowerCase()} (${nomDe(t,c[t])})`).join(' ; ')}. Chacune a son bloc <style>. La fonction gestes() ajoute les calques de lumière <u class="fx">, la classe « appui » au clic et la classe « arrive » à l'écran qui s'ouvre (dès qu'une .vue perd son attribut hidden) : garde-la et appelle-la une seule fois, elle suit aussi les pièces ajoutées plus tard.\n`:''}- Garde l'accès au clavier, les aria-label et le respect de « réduire les animations ».

Pour que ça tienne avec le vrai contenu :
- Un écran avec beaucoup de contenu (liste longue, tableau, onglets) ne rentre pas dans les deux colonnes : utilise <section class="vue large">, montré après le modèle. Les deux colonnes restent pour les écrans qui ont un chiffre important à montrer.
- Des onglets dans un écran = la pièce .choix. À partir de six, elle passe seule à la ligne si la place manque.
- Un tableau ou une liste longue va dans <div class="defile"> : c'est lui qui défile, jamais le cadre ni la page. Pour une longue colonne .droite, ajoute-lui la classe defile.
- Plusieurs boutons côte à côte vont dans <div class="barre">.
- Ne mets jamais une pièce dans un bloc « pl » : ce bloc efface les styles de ce qu'il contient.
- Un formulaire, un champ ou une carte a une largeur fixe dans le modèle. Si tu l'élargis, donne-lui width:100% et box-sizing:border-box, sinon il déborde.
- Une liste déroulante ouverte passe par-dessus la page (position:absolute) : elle ne doit pas pousser ce qui est dessous.
- Les vrais textes sont plus longs que ceux de l'exemple. Essaie chaque écran avec les textes les plus longs, dans chaque langue de l'app et à la plus petite taille de fenêtre : rien ne doit être coupé, se chevaucher ou sortir du cadre.
- La fonction vie() joue la démonstration (chiffres qui descendent, cases qui changent le total) : remplace-la par les vraies fonctions. Garde seulement ce qui règle --v, --mx, --my, aria-pressed et aria-checked.
${APPS[APP].tel?'':`- Si l'app dessine elle-même sa fenêtre, toute la barre .titre doit la déplacer, sauf les boutons, et un double-clic l'agrandit. Electron : app-region:drag sur .titre et no-drag sur ses boutons. Tauri : data-tauri-drag-region sur .titre et sur son <b>. pywebview : classe pywebview-drag-region sur .titre. Branche aussi Réduire, Agrandir et Fermer, et garde le redimensionnement par les bords. Si c'est un site, ou si Windows affiche déjà sa barre, retire .titre.
`}${html.includes('fonts.googleapis.com')?`- Les polices viennent de Google Fonts. Si l'app doit marcher sans Internet ou bloque les adresses extérieures, télécharge les .woff2 et remplace le <link> par des @font-face locaux.
`:''}- Avant de dire que c'est fini, ouvre chaque écran, compare-le au modèle, et vérifie que la fenêtre se déplace.

\`\`\`html
${html}
\`\`\`

Un écran pleine largeur, avec les mêmes pièces (à mettre dans .cadre, avec les autres sections) :

\`\`\`html
${large(c)}
\`\`\`
`;
const consigneEN=(c,html)=>`Here is the interface model I want in my app. Reproduce it exactly, then replace the sample texts and numbers with the real ones.

Rules:
- Keep the colours, fonts, shadows, rounded corners and animations exactly as they are in the code. Add no other style.
- The class names are in French. Keep them as they are: the styles and the scripts depend on them.
- Each type of piece has its own class and its own <style> block. For a new screen, reuse these classes instead of inventing new ones:
${TOUT.filter(([t])=>c[t]&&!estAnim(t)).map(([t,n])=>`  .${genre(c[t])==='b'||AJOUTS.some(a=>a[0]===t)?`pl.${c[t]}`:t==='texte'?'txt and .ttl':t}: ${TRX(n).toLowerCase()} (${nomDe(t,c[t])}, ${origine(t,c[t])})`).join('\n')}
- A block with the class "pl" is a complete piece: copy all of its HTML, change only the words, and give its id, for and name attributes a new number in each copy.${TOUT.some(([t])=>genre(c[t])==='b')?"\n- Keep the comments that credit the author and the licence of the free pieces.":''}
- The menu sits ${{gauche:'on the left',haut:'at the top',bas:'at the bottom'}[placeDe(c.menu)]} (class "${placeDe(c.menu)}" on .corps, data-place on .menu).
- The menu adapts to the number of screens. For each screen of my app: one <button data-vue="0, 1, 2…"> with an icon and a <span> inside .menu, and one <section class="vue"> in the same order. Do not change the menu's CSS: the adapte() function moves whatever does not fit into "More". Call it again if you add a screen later.
- Below 700 px wide, the model switches to a single column with the menu at the bottom: that is the @media(max-width:700px) block. Keep it, even for a desktop app.
- Colours in light-dark() follow the background and the panel: keep the class clair (light) or sombre (dark) on .app, and the panel's color-scheme.
- A slider or a gauge is set with the --v variable, from 0 to 1.
${SON?"- Sounds come from the sons() function, with no audio file. The data-son attribute on <html> picks the set; empty = silence.\n":''}${bouge(c)?`- The chosen animations: ${ANIMS.filter(([t])=>c[t]).map(([t,n])=>`${TRX(n).toLowerCase()} (${nomDe(t,c[t])})`).join('; ')}. Each has its own <style> block. The gestes() function adds the light layers <u class="fx">, the class "appui" on click and the class "arrive" on the screen that opens (as soon as a .vue loses its hidden attribute): keep it and call it only once, it also follows pieces added later.\n`:''}- Keep keyboard access, the aria-labels and the support for "reduce motion".

To make it hold with real content:
- A screen with a lot of content (long list, table, tabs) does not fit in the two columns: use <section class="vue large">, shown after the model. Keep the two columns for screens that have one important number to show.
- Tabs inside a screen = the .choix piece. From six tabs on, it wraps by itself when there is not enough room.
- A table or a long list goes inside <div class="defile">: that block scrolls, never the panel or the page. For a long .droite column, add the class defile to it.
- Several buttons side by side go inside <div class="barre">.
- Never put a piece inside a "pl" block: that block clears the styles of whatever it contains.
- A form, a field or a card has a fixed width in the model. If you widen it, give it width:100% and box-sizing:border-box, otherwise it overflows.
- An open dropdown goes over the page (position:absolute): it must not push what is below it.
- Real texts are longer than the samples. Try every screen with the longest texts, in every language of the app and at the smallest window size: nothing may be cut off, overlap or leave the panel.
- The vie() function plays the demo (numbers counting down, boxes changing the total): replace it with the real functions. Keep only what sets --v, --mx, --my, aria-pressed and aria-checked.
${APPS[APP].tel?'':`- If the app draws its own window, the whole .titre bar must move it, except the buttons, and a double-click maximises it. Electron: app-region:drag on .titre and no-drag on its buttons. Tauri: data-tauri-drag-region on .titre and on its <b>. pywebview: class pywebview-drag-region on .titre. Also connect Minimise, Maximise and Close, and keep resizing from the edges. If it is a website, or if the system already shows its own bar, remove .titre.
`}${html.includes('fonts.googleapis.com')?`- The fonts come from Google Fonts. If the app must work offline or blocks outside addresses, download the .woff2 files and replace the <link> with local @font-face rules.
`:''}- Before saying it is finished, open every screen, compare it with the model, and check that the window can be moved.

\`\`\`html
${html}
\`\`\`

A full-width screen, with the same pieces (to put inside .cadre, with the other sections):

\`\`\`html
${large(c)}
\`\`\`
`;
const consigne=(c,html)=>APPS[APP].site?consigneSite(c,html):t2(consigneFR,consigneEN)(c,html);
const EX={fond:n=>fondHTML(n),cadre:()=>'<main class="cadre">…</main>',titre:()=>`<header class="titre"><b>${TX('Mon app')}</b>${H.fen}</header>`,menu:(n,nb)=>`<nav class="menu" data-place="${placeNee(n)}" aria-label="Menu">${H.menu(nb)}</nav>\n${LISTE()}\n<script>\n${enCode(adapte)}\n${enCode(menu)}\nmenu();\n</scr`+'ipt>',texte:()=>`<div class="txt"><h2 class="ttl">${TX('Titre')}</h2><p>${TX('Texte')}</p></div>`,chiffre:()=>H.chiffre('7,9','Go'),bouton:()=>H.bouton('Nettoyer'),choix:()=>H.choix(['Calme','Normal','À fond'],1),slider:()=>H.slider('Volume',45),jauge:()=>H.jauge(60),inter:()=>H.inter('Sons',1)};
/* une seule pièce, avec juste ce qu'il lui faut */
function consignePiece(t,n,r={},nb=5){if(estAnim(t))return consigneAnim(t,n,r);const css=cssDe(t,n,r),b=genre(n)==='b'||!EX[t],base=STRUCTURE.split('\n').filter(l=>b?l.startsWith('.pl')||(t==='fond'&&l.startsWith('.fond')):l.startsWith('*{')||l.startsWith('button')||l.startsWith('svg.ic')||(t==='titre'&&l.startsWith('.fen'))||l.startsWith('.'+t)||(t==='menu'&&l.startsWith('.liste'))).join('\n'),nom=TOUT.find(s=>s[0]===t)[1];
 return `${t2(`Ajoute cette pièce à mon app, à l'identique : ${nom.toLowerCase()}, modèle ${n} (${nomDe(t,n)}, ${origine(t,n)}).
Garde les couleurs, la police, les ombres et les animations exactement comme dans le code.${b?' Recopie tout le HTML du bloc et change seulement les mots.':''}${!b&&(t==='slider'||t==='jauge')?' La valeur se règle avec la variable --v, de 0 à 1.':''}${!b&&t==='slider'?' À chaque changement du champ range, recopie sa valeur dans --v.':''}${t==='menu'?' Mets un <button data-vue> par écran de mon app, et une <section class="vue"> par écran dans le même ordre. La fonction adapte() range dans « Plus » ce qui n’a pas la place.':''}`,
`Add this piece to my app, exactly as it is: ${TRX(nom).toLowerCase()}, model ${n} (${nomDe(t,n)}, ${origine(t,n)}).
Keep the colours, the font, the shadows and the animations exactly as in the code. The class names are in French: keep them.${b?' Copy all the HTML of the block and change only the words.':''}${!b&&(t==='slider'||t==='jauge')?' The value is set with the --v variable, from 0 to 1.':''}${!b&&t==='slider'?' Each time the range input changes, copy its value into --v.':''}${t==='menu'?' Put one <button data-vue> per screen of my app, and one <section class="vue"> per screen in the same order. The adapte() function moves whatever does not fit into “More”.':''}`)}

\`\`\`html
${genre(n)==='b'?droits()+'\n':''}${polices(css)?`<link rel="stylesheet" href="${polices(css)}">\n`:''}<style>
/* ${nomDe(t,n)}, ${origine(t,n)} */
:root{color-scheme:light dark;--ink:light-dark(#14161c,#fff);--doux:light-dark(#3a3f4b,#d3d9e2)}
${base}
${css}
</style>
${t==='chiffre'&&+n===32?FILTRE32+'\n':''}${avec({[t]:n},()=>t==='fond'?`<div class="app ${r.m||tonFond(n,r)}">${fondHTML(n)}</div>`:EX[t]?EX[t](n,nb):pose(t,n))}
${t==='fond'&&anime(n)?`<script>\n${enCode(moteurFond(n,r))}\n</scr`+'ipt>\n':''}\`\`\`
`}

/* une animation seule : ses règles, et la fonction qui la fait vivre */
function consigneAnim(t,n,r){const nom=ANIMS.find(a=>a[0]===t)[1];return `${t2(`Ajoute cette animation à mon app, à l'identique : ${nom.toLowerCase()}, « ${nomDe(t,n)} », modèle ${n}.
- Mets la classe app sur le bloc qui contient toute l'app.
- Elle vise ces classes : .bouton, .menu button, .choix button, .inter, .chiffre, .jauge, et .vue pour un écran (avec .tete à gauche et .droite pour les lignes). Mets-les sur mes éléments, ou remplace-les dans le CSS et dans gestes() par les miennes.
- Ne change ni les durées, ni les courbes, ni les couleurs. Appelle gestes() une seule fois, quand la page est prête.
- Garde le respect de « réduire les animations ».`,`Add this animation to my app, exactly as it is: ${TRX(nom).toLowerCase()}, "${nomDe(t,n)}", model ${n}.
- Put the class app on the block that holds the whole app.
- It targets these classes (their names are in French): .bouton (button), .menu button, .choix button (tabs), .inter (switch), .chiffre (big number), .jauge (gauge), and .vue for a screen (with .tete on the left and .droite for the rows). Put them on my elements, or replace them with mine in the CSS and in gestes().
- Do not change the durations, the curves or the colours. Call gestes() only once, when the page is ready.
- Keep the support for "reduce motion".`)}

\`\`\`html
<style>
/* ${nomDe(t,n)}, ${origine(t,n)} */
${cssDe(t,n,r).replace(/}(?=[^}])/g,'}\n')}
</style>
<div class="app">…</div>
<script>
${enCode(gestes)}
gestes();
</scr`+`ipt>
\`\`\`
`}

/* ---- la feuille CSS seule, avec les couleurs en tête : on en change une, la pièce suit ---- */
function feuilleCSS(c,r){const V=[],hors=/url\("[^"]*"\)|@property[^{]+\{[^}]*\}|#[0-9a-f]{3,8}(?![0-9a-z_-])/gi,long=h=>(h.length<6?'#'+[...h.slice(1)].map(x=>x+x).join(''):h).toLowerCase();
 const corps=TOUT.filter(([t])=>c[t]).map(([t,n])=>{let css=cssDe(t,c[t],r[t]);const L=new Map;for(const m of css.matchAll(hors))if(m[0][0]==='#'&&!/^#(.)\1*$/.test(m[0])){const h=long(m[0]);if(h.length===7&&REPEINT.hsl(REPEINT.lit(h)).c>.05)L.set(h,(L.get(h)||0)+1)}
  const top=[...L].sort((a,b)=>b[1]-a[1]).slice(0,3).map((x,i)=>[x[0],`--${t}-${i+1}`]);V.push(...top.map(([h,v])=>[v,h,n]));const M=new Map(top);css=css.replace(hors,m=>m[0]==='#'&&M.has(long(m))?`var(${M.get(long(m))})`:m);
  return`/* ===== ${TRX(n)}${t2(' :',':')} ${c[t]}, ${nomDe(t,c[t])}, ${origine(t,c[t])} ===== */\n${css.replace(/}(?=[^}])/g,'}\n')}`}),tout=cssTout(c,r),P=polices(tout),base=structure();
 return`${P?`@import url("${P}");\n`:''}${t2(`/* Mélange fait avec ${NOM}.
   Mets la classe « app ${tonDe(c,r)} » sur le bloc qui contient toute l'app. Les classes sont celles du HTML copié.
   Pour changer une couleur, change-la ici : la pièce suit. Les nuances calculées à partir d'elle gardent leur valeur.${anime(c.fond)?'\n   Le fond animé est dessiné par du code : il est dans « Enregistrer le HTML », pas ici.':''}${bouge(c)?'\n   Les animations ont besoin de la fonction gestes(), dans « Enregistrer le HTML ».':''} */`,`/* Mix made with ${NOM}.
   Put the class "app ${tonDe(c,r)}" on the block that holds the whole app. The classes are those of the copied HTML, and their names are in French.
   To change a colour, change it here: the piece follows. Shades computed from it keep their value.${anime(c.fond)?'\n   The animated background is drawn by code: it is in "Save the HTML", not here.':''}${bouge(c)?'\n   The animations need the gestes() function, found in "Save the HTML".':''} */`)}
:root{
${V.map(([v,h,n],i)=>`  ${v}:${h};${i&&V[i-1][2]===n?'':` /* ${TRX(n)} */`}`).join('\n')}
}

/* ===== Structure ===== */
${base}
${corps.join('\n')}
`}
