/* Les quatre rayons d'animation : au survol, au clic, arrivée des écrans, en continu. À charger avant assemble.js.
   Un style = un mouvement + une lumière + un rythme + une force + une couleur, et son numéro dit lesquels : a x mm ll r f c.
   Les listes ne font que s'allonger : changer l'ordre changerait les mélanges déjà enregistrés. */
const ANIMS=[['survol','Animation au survol'],['clic','Animation au clic'],['entree','Arrivée des écrans'],['continu','Animation en continu']];
const ANIM=(()=>{
const TOUS='entreprise minimal glassy ia futur cartoon fun relief retro main nature luxe fou',CAL='entreprise minimal glassy ia luxe nature main retro futur',GAI='cartoon fun fou relief main retro nature',TEC='futur ia retro fou glassy';
const COUL=[['','',''],['rouge','red','#ff3b4e'],['orange','orange','#ff8a1f'],['jaune','yellow','#ffce2e'],['vert','green','#37c864'],['turquoise','teal','#19c8b9'],['bleu','blue','#3d8bff'],['violet','purple','#8f5bff'],['rose','pink','#ff5cae']];
const CHUTE='linear(0,.22 18%,1 36%,.76 50%,1 66%,.93 76%,1 86%,.98 93%,1)';
const RYT=[['','',.3,'cubic-bezier(.2,.8,.2,1)'],['vif','quick',.17,'ease-out'],['lent','slow',.62,'cubic-bezier(.35,0,.1,1)'],['à ressort','springy',.75,RESSORT],['qui rebondit','bouncy',.7,CHUTE],['par à-coups','stepped',.42,'steps(5,jump-end)']];
/* en continu, le rythme est celui d'une boucle ; le dernier nombre est la part du temps où ça bouge */
const BOUCLE=[['','',2.4,'ease-in-out',1],['vif','quick',1.1,'ease-in-out',1],['lent','slow',4.6,'ease-in-out',1],['avec des pauses','with pauses',4,'ease-in-out',.3],['par à-coups','stepped',2,'steps(3,jump-end)',1]];
const FORCE=[['léger','light',.55],['','',1],['fort','strong',1.75]];
const n2=x=>+x.toFixed(3),px=x=>n2(x)+'px',dg=x=>n2(x)+'deg';
/* étapes d'une animation ; p = part du temps utilisée, le reste est une pause */
const kf=(nom,E,p=1)=>`@keyframes ${nom}{${E.map(([t,c])=>`${n2(t*p)}%{${c}}`).join('')}${p<1?`100%{${E.at(-1)[1]}}`:''}}`;
const alterne=(f,V)=>V.map((v,i)=>[i*100/(V.length-1),f(v)]);

/* ---------------- mouvements du survol : tenu (T) ou joué (J) ---------------- */
const T=f=>a=>({tenu:f(a)}),J=(f,V,plus='')=>a=>({pas:alterne(v=>f(v*a,v),V),plus});
const SUR=[
 ['Reste en place','Stays put',TOUS,'Sur place',()=>({})],
 ['Monte','Rises',TOUS,'Déplacement',T(a=>`translate:0 ${px(-4*a)};scale:1`)],
 ['Descend','Sinks',TOUS,'Déplacement',T(a=>`translate:0 ${px(3*a)};scale:1`)],
 ['Glisse à droite','Slides right',TOUS,'Déplacement',T(a=>`translate:${px(6*a)};scale:1`)],
 ['Glisse à gauche','Slides left',CAL,'Déplacement',T(a=>`translate:${px(-6*a)};scale:1`)],
 ['Grandit','Grows',TOUS,'Taille',T(a=>`scale:${n2(1+.05*a)};translate:0`)],
 ['Rétrécit','Shrinks',TOUS,'Taille',T(a=>`scale:${n2(1-.045*a)};translate:0`)],
 ['S’élargit','Widens',TOUS,'Taille',T(a=>`scale:${n2(1+.06*a)} 1;translate:0`)],
 ['S’étire en hauteur','Stretches up',GAI,'Taille',T(a=>`scale:1 ${n2(1+.11*a)};translate:0`)],
 ['S’aplatit','Flattens',GAI,'Taille',T(a=>`scale:${n2(1+.05*a)} ${n2(1-.09*a)};translate:0`)],
 ['Monte et grandit','Rises and grows',TOUS,'Déplacement',T(a=>`translate:0 ${px(-3*a)};scale:${n2(1+.035*a)}`)],
 ['Penche à gauche','Tilts left',GAI,'Rotation',T(a=>`rotate:${dg(-2.6*a)};translate:0;scale:1`)],
 ['Penche à droite','Tilts right',GAI,'Rotation',T(a=>`rotate:${dg(2.6*a)};translate:0;scale:1`)],
 ['Saute de travers','Hops askew',GAI,'Rotation',T(a=>`rotate:${dg(-3*a)};translate:0 ${px(-4*a)};scale:${n2(1+.04*a)}`)],
 ['Bascule vers l’arrière','Leans back',CAL+' relief','En relief',T(a=>`transform:perspective(420px) rotateX(${dg(17*a)})`)],
 ['Bascule vers l’avant','Leans forward',CAL+' relief','En relief',T(a=>`transform:perspective(420px) rotateX(${dg(-17*a)})`)],
 ['Tourne comme une porte','Swings like a door',CAL+' relief','En relief',T(a=>`transform:perspective(420px) rotateY(${dg(15*a)})`)],
 ['S’avance','Comes forward','glassy ia futur relief luxe fou','En relief',T(a=>`transform:perspective(420px) translateZ(${px(24*a)}) rotateX(${dg(7*a)})`)],
 ['Prend du biais','Slants','futur cartoon fun retro fou','En relief',T(a=>`transform:skewX(${dg(-7*a)})`)],
 ['Tremble','Shivers','cartoon fun fou retro futur','Secousse',J(v=>`translate:${px(v)}`,[0,-3,3,-3,3,-2,0])],
 ['Gelée','Jelly',GAI,'Secousse',J(v=>`scale:${n2(1+v)} ${n2(1-v)}`,[0,.12,-.09,.06,-.03,0])],
 ['Fait un bond','Jumps',GAI,'Secousse',J(v=>`translate:0 ${px(v)}`,[0,-11,0,-5,0])],
 ['Se balance','Swings',GAI+' luxe','Secousse',J(v=>`rotate:${dg(v)}`,[0,4,-3.4,2.3,-1.2,0])],
 ['Bat comme un cœur','Beats like a heart','cartoon fun fou nature ia','Secousse',J(v=>`scale:${n2(1+v)}`,[0,.08,0,.08,0],'boucle')],
 ['Flotte','Floats','glassy ia nature luxe futur fun minimal','Déplacement',J(v=>`translate:0 ${px(v)}`,[0,-5,0],'boucle')],
 ['Ondule','Wobbles',GAI+' ia','Secousse',J(v=>`transform:skewX(${dg(v)})`,[0,-9,7,-5,3,0])],
 ['Se dérègle','Glitches','futur retro fou ia','Secousse',J((v,o)=>`translate:${px(v)} ${px(-v/2)};filter:hue-rotate(${Math.round(o*22)}deg)`,[0,-4,3,-2,5,0])],
 ['Dit non','Shakes its head','cartoon fun fou','Secousse',J(v=>`rotate:${dg(v/2)};translate:${px(v)}`,[0,-5,5,-4,4,0])],
 ['Tourne sur lui-même','Spins around','cartoon fun fou futur','Rotation',()=>({pas:[[0,'transform:perspective(600px) rotateX(0)'],[100,'transform:perspective(600px) rotateX(360deg)']]})]
];
/* ---------------- lumières posées dessus : u.fx, ajouté par gestes() ----------------
   b = le calque, bs = le calque quand on survole, p = son dessin, ps = son dessin quand on survole */
const bord=(e)=>`padding:${e};mask:linear-gradient(#000 0 0) exclude,linear-gradient(#000 0 0) content-box`;
const LUM=[
 ['','',TOUS,0,()=>({})],
 ['reflet','shine',TOUS,1,k=>({p:`inset:-20% auto -20% -60%;width:45%;background:linear-gradient(100deg,#0000,${k||'#fff'} 50%,#0000);opacity:.55;transform:skewX(-18deg);transition:left 0s`,ps:'left:130%;transition:left .65s ease-out'})],
 ['double reflet','double shine','glassy ia futur luxe cartoon relief fou',1,k=>({p:`inset:-20% auto -20% -80%;width:60%;background:linear-gradient(100deg,#0000,${k||'#fff'} 30%,#0000 48%,${k||'#fff'} 62%,#0000 70%);opacity:.5;transform:skewX(-18deg);transition:left 0s`,ps:'left:130%;transition:left .8s ease-out'})],
 ['s’éclaire','lights up',TOUS,1,k=>({p:`inset:0;background:${k||'#fff'};opacity:0;transition:opacity .25s`,ps:'opacity:.2'})],
 ['s’assombrit','darkens',CAL+' cartoon relief',0,()=>({p:'inset:0;background:#000;opacity:0;transition:opacity .25s',ps:'opacity:.2'})],
 ['halo','glow','glassy ia futur luxe fun fou nature relief',1,(k,a)=>({b:'overflow:visible;transition:box-shadow .35s',bs:`box-shadow:0 0 ${px(18*a)} ${px(2*a)} ${k||'currentColor'}`})],
 ['grand halo','wide glow','glassy ia futur fou',1,(k,a)=>({b:'overflow:visible;transition:box-shadow .5s',bs:`box-shadow:0 0 ${px(12*a)} ${k||'currentColor'},0 0 ${px(42*a)} ${px(5*a)} ${k||'currentColor'}`})],
 ['contour','outline',TOUS,1,k=>({b:'transition:box-shadow .25s',bs:`box-shadow:inset 0 0 0 2px ${k||'currentColor'}`})],
 ['contour qui s’écarte','outline moving out','minimal entreprise glassy ia futur luxe cartoon fun fou',1,(k,a)=>({b:`overflow:visible;outline:2px solid ${k||'currentColor'};outline-offset:-2px;opacity:0;transition:outline-offset .35s,opacity .2s`,bs:`outline-offset:${px(4*a+1)};opacity:1`})],
 ['remplissage de gauche à droite','fill from the left',TOUS,1,k=>({p:`inset:0;background:${k||'currentColor'};opacity:.28;scale:0 1;transform-origin:0 50%;transition:scale .4s ease-out`,ps:'scale:1'})],
 ['remplissage du bas','fill from below',TOUS,1,k=>({p:`inset:0;background:${k||'currentColor'};opacity:.28;scale:1 0;transform-origin:50% 100%;transition:scale .35s ease-out`,ps:'scale:1'})],
 ['remplissage en rond','round fill',TOUS,1,k=>({p:`left:50%;top:50%;width:110%;aspect-ratio:1;border-radius:50%;translate:-50% -50%;background:${k||'currentColor'};opacity:.28;scale:0;transition:scale .45s ease-out`,ps:'scale:1'})],
 ['trait dessous','underline',CAL+' cartoon',1,k=>({p:`left:0;right:0;bottom:0;height:3px;background:${k||'currentColor'};scale:0 1;transform-origin:0 50%;transition:scale .35s ease-out`,ps:'scale:1'})],
 ['trait depuis le milieu','line from the middle',CAL+' fun',1,k=>({p:`left:0;right:0;bottom:0;height:3px;background:${k||'currentColor'};scale:0 1;transition:scale .35s ease-out`,ps:'scale:1'})],
 ['deux traits','two lines','minimal entreprise luxe futur retro glassy',1,k=>({p:`inset:0;border:solid ${k||'currentColor'};border-width:2px 0;scale:0 1;transition:scale .4s ease-out`,ps:'scale:1'})],
 ['lampe sous la souris','light under the pointer','glassy ia futur minimal luxe nature',1,k=>({p:`inset:0;background:radial-gradient(70px circle at var(--sx,50%) var(--sy,50%),${k||'#fff'},#0000);opacity:0;transition:opacity .3s`,ps:'opacity:.55'})],
 ['lumière qui tourne autour','light running round','ia futur glassy fou luxe',1,k=>({b:bord('2.5px')+';opacity:0;transition:opacity .3s',bs:'opacity:1',p:`left:50%;top:50%;width:200%;aspect-ratio:1;translate:-50% -50%;background:conic-gradient(#0000 55%,${k||'currentColor'} 92%,#0000)`,ps:'animation:survol-t 1.5s linear infinite',kf:'@keyframes survol-t{to{rotate:360deg}}'})],
 ['arc-en-ciel autour','rainbow border','ia fun fou cartoon futur',0,()=>({b:bord('3px')+';opacity:0;transition:opacity .3s',bs:'opacity:1',p:'left:50%;top:50%;width:200%;aspect-ratio:1;translate:-50% -50%;background:conic-gradient(#ff3b4e,#ffce2e,#37c864,#3d8bff,#8f5bff,#ff3b4e)',ps:'animation:survol-t 2s linear infinite',kf:'@keyframes survol-t{to{rotate:360deg}}'})],
 ['rayures qui défilent','moving stripes','cartoon fun retro fou relief',1,k=>({p:`inset:0 -40px;background:repeating-linear-gradient(-45deg,${k||'currentColor'} 0 10px,#0000 10px 20px);opacity:0;transition:opacity .2s`,ps:'opacity:.24;animation:survol-t .8s linear infinite',kf:'@keyframes survol-t{to{translate:28.284px}}'})],
 ['étincelles','sparkles','luxe ia fun cartoon nature fou',1,k=>({p:`inset:0;background:${[[14,26],[82,18],[64,76],[30,80],[92,62],[48,14]].map(([x,y],i)=>`radial-gradient(circle,${k||'#fff'} 0 1px,#0000 2.5px) ${x}% ${y}%/${9+i%3*5}px ${9+i%3*5}px no-repeat`).join(',')};opacity:0`,ps:'animation:survol-t .9s ease-in-out infinite',kf:'@keyframes survol-t{0%,100%{opacity:0;scale:.9}50%{opacity:1;scale:1}}'})],
 ['coins qui se posent','corner brackets','futur minimal entreprise retro luxe',1,k=>({b:'overflow:visible;border-radius:0',p:`inset:8px;background:${['0 0','100% 0','0 100%','100% 100%'].flatMap(q=>[`linear-gradient(${k||'currentColor'} 0 0) ${q}/11px 2px`,`linear-gradient(${k||'currentColor'} 0 0) ${q}/2px 11px`]).join(',')};background-repeat:no-repeat;opacity:0;transition:inset .25s,opacity .2s`,ps:"inset:1px;opacity:1"})],
 ['néon qui grésille','flickering neon','futur retro fou',1,k=>({b:'overflow:visible',bs:`box-shadow:0 0 6px ${k||'currentColor'},0 0 22px ${k||'currentColor'},inset 0 0 9px ${k||'currentColor'};animation:survol-t .7s steps(1)`,kf:'@keyframes survol-t{0%,18%,30%{opacity:0}10%,24%{opacity:1}60%{opacity:.5}70%,100%{opacity:1}}'})],
 ['ombre dure','hard shadow','cartoon fun retro fou main',1,(k,a)=>({b:'overflow:visible;transition:box-shadow .18s',bs:`box-shadow:${px(5*a)} ${px(5*a)} 0 ${k||'#14161c'}`})],
 ['ombre douce','soft shadow','entreprise minimal glassy relief nature main luxe cartoon',0,(k,a)=>({b:'overflow:visible;transition:box-shadow .35s',bs:`box-shadow:0 ${px(9*a)} ${px(22*a)} ${px(-5)} #0009`})],
 ['ligne qui balaye','scanning line','futur retro ia',1,k=>({p:`left:0;right:0;top:-3px;height:3px;background:${k||'currentColor'};box-shadow:0 0 9px ${k||'currentColor'};opacity:0`,ps:'opacity:.9;animation:survol-t 1.1s linear infinite',kf:'@keyframes survol-t{to{top:100%}}'})],
 ['bulles qui montent','rising bubbles','fun cartoon nature glassy fou',1,k=>({p:`inset:0 0 -100%;background:${[[12,8],[34,5],[55,9],[74,6],[90,7]].map(([x,r],i)=>`radial-gradient(circle,#0000 ${r-2}px,${k||'#fff'} ${r-1.5}px ${r-.5}px,#0000 ${r}px) ${x}% ${[70,95,80,100,88][i]}%/20px 20px no-repeat`).join(',')};opacity:0`,ps:'opacity:.75;animation:survol-t 1.5s linear infinite',kf:'@keyframes survol-t{to{translate:0 -100%}}'})]
];
/* ---------------- le clic ---------------- */
const CLI=[
 ['Reste en place','Stays put',TOUS,'Sur place',()=>({})],
 ['S’enfonce','Presses in',TOUS,'Déplacement',J(v=>`translate:0 ${px(v)}`,[0,5,0])],
 ['Recule','Steps back',TOUS,'Taille',J(v=>`scale:${n2(1-v)}`,[0,.08,0])],
 ['Gonfle','Swells',TOUS,'Taille',J(v=>`scale:${n2(1+v)}`,[0,.08,0])],
 ['Recule puis gonfle','Shrinks then swells',TOUS,'Taille',J(v=>`scale:${n2(1+v)}`,[0,-.09,.07,-.02,0])],
 ['S’écrase','Squashes',GAI,'Taille',J(v=>`scale:${n2(1+v/2)} ${n2(1-v)}`,[0,.22,-.1,.05,0])],
 ['Gelée','Jelly',GAI,'Secousse',J(v=>`scale:${n2(1+v)} ${n2(1-v)}`,[0,.14,-.11,.08,-.05,.02,0])],
 ['Fait un bond','Jumps',GAI,'Secousse',J(v=>`translate:0 ${px(v)}`,[0,4,-13,0,-4,0])],
 ['Tremble','Shivers','cartoon fun fou retro futur entreprise','Secousse',J(v=>`translate:${px(v)}`,[0,-5,5,-4,4,-2,0])],
 ['Se balance','Swings',GAI,'Rotation',J(v=>`rotate:${dg(v)}`,[0,-5,4,-3,1.5,0])],
 ['Bascule','Tips over',CAL+' relief','En relief',J(v=>`transform:perspective(420px) rotateX(${dg(v)})`,[0,24,-9,0])],
 ['Pivote','Pivots',CAL+' relief','En relief',J(v=>`transform:perspective(420px) rotateY(${dg(v)})`,[0,22,-9,0])],
 ['Fait un tour','Flips over','cartoon fun fou futur relief','Rotation',()=>({pas:[[0,'transform:perspective(600px) rotateX(0)'],[100,'transform:perspective(600px) rotateX(360deg)']]})],
 ['Se dérègle','Glitches','futur retro fou ia','Secousse',J((v,o)=>`translate:${px(v)} ${px(-v/2)};filter:hue-rotate(${Math.round(o*22)}deg)`,[0,-5,4,-3,5,-2,0])],
 ['Part en avant','Lunges',CAL+' fun','Déplacement',J(v=>`translate:${px(v)}`,[0,-3,9,0])],
 ['Deux coups','Double tap','cartoon fun fou nature ia minimal','Taille',J(v=>`scale:${n2(1-v)}`,[0,.07,0,.07,0])],
 ['Prend du biais','Slants','futur cartoon fun retro fou','En relief',J(v=>`transform:skewX(${dg(v)})`,[0,-14,9,-4,0])],
 ['S’étire','Stretches',GAI+' ia','Taille',J(v=>`scale:${n2(1+v)} ${n2(1-v*.7)}`,[0,-.08,.11,-.03,0])]
];
/* des points qui s'écartent du centre : positions de départ et d'arrivée d'un même fond */
const gerbe=(n,ray,forme,T,ecart=0)=>{const P=Array.from({length:n},(_,i)=>{const g=i/n*6.2832+ecart,r=ray*(.72+.28*((i*7)%5)/4);return[Math.cos(g)*r*1.5,Math.sin(g)*r]});
 return{fond:P.map((_,i)=>forme(i)).join(','),de:P.map(([x,y])=>`calc(50% + ${px(x*.25)}) calc(50% + ${px(y*.25)})`).join(','),a:P.map(([x,y])=>`calc(50% + ${px(x)}) calc(50% + ${px(y)})`).join(','),td:P.map((_,i)=>T(i)).join(',')}};
const eclate=(g,d,lent='ease-out')=>({b:'overflow:visible',dehors:1,p:`inset:-110px;background-image:${g.fond};background-repeat:no-repeat;animation:clic-l ${d}s ${lent} both`,kf:`@keyframes clic-l{0%{background-position:${g.de};background-size:${g.td};opacity:1}60%{opacity:1}100%{background-position:${g.a};background-size:${g.td.replace(/[\d.]+px/g,'2px')};opacity:0}}`});
const FETE=['#ff3b4e','#ffce2e','#37c864','#3d8bff','#8f5bff','#ff5cae'];
const anneau=(k,s,d,forme='')=>`inset:0;border:${s} solid ${k||'currentColor'};border-radius:inherit;${forme};animation:clic-l ${d}s ease-out both`;
const ECL=[
 ['','',TOUS,0,()=>({})],
 ['onde','ripple',TOUS,1,k=>({p:`left:var(--cx,50%);top:var(--cy,50%);width:220%;aspect-ratio:1;border-radius:50%;translate:-50% -50%;background:${k||'currentColor'};animation:clic-l .6s ease-out both`,kf:'@keyframes clic-l{0%{scale:0;opacity:.45}100%{scale:1;opacity:0}}'})],
 ['ondes dans l’eau','water rings','nature glassy ia fun minimal luxe',1,k=>({p:`left:var(--cx,50%);top:var(--cy,50%);width:220%;aspect-ratio:1;border-radius:50%;translate:-50% -50%;background:repeating-radial-gradient(circle,#0000 0 9%,${k||'currentColor'} 10% 12%,#0000 13% 16%);animation:clic-l .9s ease-out both`,kf:'@keyframes clic-l{0%{scale:0;opacity:.7}100%{scale:1;opacity:0}}'})],
 ['éclair','flash',TOUS,1,k=>({p:`inset:0;background:${k||'#fff'};animation:clic-l .4s ease-out both`,kf:'@keyframes clic-l{0%{opacity:.75}100%{opacity:0}}'})],
 ['anneau qui s’ouvre','opening ring',TOUS,1,(k,a)=>({b:'overflow:visible',dehors:1,p:anneau(k,'2px',.55),kf:`@keyframes clic-l{0%{inset:0;opacity:.9}100%{inset:${px(-20*a)};opacity:0;border-radius:calc(var(--rayon,12px) + ${px(20*a)})}}`})],
 ['deux anneaux','two rings','glassy ia futur minimal luxe fun fou nature',1,(k,a)=>({b:'overflow:visible',dehors:1,p:anneau(k,'2px',.55),q:anneau(k,'2px',.55)+';animation-delay:.16s',kf:`@keyframes clic-l{0%{inset:0;opacity:.9}100%{inset:${px(-24*a)};opacity:0;border-radius:calc(var(--rayon,12px) + ${px(24*a)})}}`})],
 ['gros anneau','thick ring','cartoon fun fou relief ia retro',1,(k,a)=>({b:'overflow:visible',dehors:1,p:anneau(k,'9px',.5),kf:`@keyframes clic-l{0%{inset:0;opacity:.85}100%{inset:${px(-26*a)};border-width:0;opacity:0;border-radius:calc(var(--rayon,12px) + ${px(26*a)})}}`})],
 ['halo qui explose','bursting glow','glassy ia futur luxe fou nature',1,(k,a)=>({b:'overflow:visible',dehors:1,p:`inset:0;border-radius:inherit;animation:clic-l .6s ease-out both`,kf:`@keyframes clic-l{0%{box-shadow:0 0 0 0 ${k||'currentColor'};opacity:.8}100%{box-shadow:0 0 ${px(50*a)} ${px(26*a)} ${k||'currentColor'};opacity:0}}`})],
 ['confettis','confetti','cartoon fun fou',0,(k,a)=>eclate(gerbe(18,62*Math.min(1.3,a+.2),i=>`linear-gradient(${FETE[i%6]} 0 0)`,i=>i%2?'5px 9px':'9px 5px'),.85,'cubic-bezier(.1,.8,.3,1)')],
 ['billes','beads','cartoon fun fou nature glassy ia',1,(k,a)=>eclate(gerbe(12,54*Math.min(1.4,a+.1),()=>`radial-gradient(circle closest-side,${k||'currentColor'} 92%,#0000)`,i=>i%2?'9px 9px':'6px 6px'),.65)],
 ['étincelles','sparks','luxe futur ia fou cartoon retro',1,(k,a)=>eclate(gerbe(16,64*Math.min(1.3,a+.1),()=>`radial-gradient(circle closest-side,#fff 30%,${k||'#fff3c4'} 60%,#0000)`,i=>i%3?'5px 5px':'8px 8px',.2),.5,'cubic-bezier(0,.7,.3,1)')],
 ['pixels','pixels','retro futur fun fou',1,(k,a)=>({...eclate(gerbe(14,58*Math.min(1.4,a+.1),()=>`linear-gradient(${k||'currentColor'} 0 0)`,i=>i%2?'8px 8px':'6px 6px'),.6,'steps(6)')})],
 ['bulles','bubbles','fun cartoon nature glassy',1,(k,a)=>eclate(gerbe(11,52*Math.min(1.4,a+.1),()=>`radial-gradient(circle closest-side,#0000 68%,${k||'currentColor'} 72% 92%,#0000)`,i=>['16px 16px','10px 10px','22px 22px'][i%3]),.8)],
 ['rayons','rays','cartoon fun retro fou luxe relief',1,(k,a)=>({b:'overflow:visible',dehors:1,p:`left:50%;top:50%;width:calc(100% + ${px(90*a)});aspect-ratio:1;border-radius:50%;translate:-50% -50%;background:repeating-conic-gradient(${k||'currentColor'} 0 4deg,#0000 4deg 30deg);mask:radial-gradient(closest-side,#0000 var(--creux,40%),#000 calc(var(--creux,40%) + 1%) 100%,#0000);animation:clic-l .5s ease-out both`,kf:'@keyframes clic-l{0%{scale:.5;opacity:1}100%{scale:1;opacity:0}}'})],
 ['vague de lumière','wave of light',TOUS,1,k=>({p:`inset:-20% auto -20% -60%;width:50%;background:linear-gradient(100deg,#0000,${k||'#fff'},#0000);opacity:.7;transform:skewX(-18deg);animation:clic-l .5s ease-out both`,kf:'@keyframes clic-l{to{left:130%}}'})],
 ['se remplit puis se vide','fills then empties',TOUS,1,k=>({p:`inset:0;background:${k||'currentColor'};opacity:.35;animation:clic-l .7s ease-in-out both`,kf:'@keyframes clic-l{0%{clip-path:inset(0 100% 0 0)}50%{clip-path:inset(0)}100%{clip-path:inset(0 0 0 100%)}}'})],
 ['rideau','curtain','minimal entreprise luxe retro futur main',1,k=>({p:`inset:0;background:${k||'currentColor'};opacity:.35;animation:clic-l .5s ease-in-out both`,kf:'@keyframes clic-l{0%{clip-path:inset(0 50%)}50%{clip-path:inset(0)}100%{clip-path:inset(50% 0)}}'})],
 ['cible','target','futur retro fun minimal',1,k=>({p:`left:var(--cx,50%);top:var(--cy,50%);width:60px;height:60px;translate:-50% -50%;border-radius:50%;background:linear-gradient(${k||'currentColor'} 0 0) 50%/100% 2px no-repeat,linear-gradient(${k||'currentColor'} 0 0) 50%/2px 100% no-repeat,radial-gradient(closest-side,#0000 72%,${k||'currentColor'} 76% 96%,#0000);animation:clic-l .55s ease-out both`,kf:'@keyframes clic-l{0%{scale:1.8;opacity:0}45%{scale:.6;opacity:1}100%{scale:.5;opacity:0}}'})],
 ['tache d’encre','ink blot','main nature cartoon retro fou',1,k=>({p:`left:var(--cx,50%);top:var(--cy,50%);width:180%;aspect-ratio:1;translate:-50% -50%;border-radius:42% 58% 63% 37%/45% 38% 62% 55%;background:${k||'currentColor'};animation:clic-l .8s ease-out both`,kf:'@keyframes clic-l{0%{scale:0;rotate:0deg;opacity:.5}60%{opacity:.35}100%{scale:1;rotate:80deg;opacity:0}}'})],
 ['arc-en-ciel','rainbow','fun fou ia cartoon',0,()=>({p:'left:var(--cx,50%);top:var(--cy,50%);width:240%;aspect-ratio:1;translate:-50% -50%;border-radius:50%;background:radial-gradient(closest-side,#0000 40%,#8f5bff,#3d8bff,#37c864,#ffce2e,#ff3b4e,#0000);animation:clic-l .7s ease-out both',kf:'@keyframes clic-l{0%{scale:0;opacity:.9}100%{scale:1;opacity:0}}'})]
];
/* ---------------- l'arrivée d'un écran : d'où il vient ; --s vaut 1 ou -1 selon le côté ---------------- */
const X=(v,u='px')=>`calc(${n2(v)}${u}*var(--s,1))`;
const ENT=[
 ['Apparaît','Fades in',TOUS,'Fondus',()=>'opacity:0'],
 ['Monte','Rises',TOUS,'Glissements',a=>`opacity:0;translate:0 ${X(26*a)}`],
 ['Descend','Comes down',TOUS,'Glissements',a=>`opacity:0;translate:0 ${X(-26*a)}`],
 ['Vient de la gauche','Comes from the left',TOUS,'Glissements',a=>`opacity:0;translate:${X(-44*a)}`],
 ['Vient de la droite','Comes from the right',TOUS,'Glissements',a=>`opacity:0;translate:${X(44*a)}`],
 ['Vient en diagonale','Comes in diagonally',TOUS,'Glissements',a=>`opacity:0;translate:${X(-32*a)} ${X(26*a)}`],
 ['Grandit','Grows',TOUS,'Zooms',a=>`opacity:0;scale:${n2(1-.11*a)}`],
 ['Rétrécit','Shrinks into place',TOUS,'Zooms',a=>`opacity:0;scale:${n2(1+.11*a)}`],
 ['Arrive de loin','Comes from afar','glassy ia futur fun cartoon fou luxe','Zooms',a=>`opacity:0;scale:${n2(.52/a)}`],
 ['S’étire en hauteur','Stretches tall',GAI+' futur','Zooms',a=>`opacity:0;scale:1 ${n2(.5/a)}`],
 ['S’étire en largeur','Stretches wide',GAI+' futur minimal','Zooms',a=>`opacity:0;scale:${n2(.5/a)} 1`],
 ['Se relève','Stands up',CAL+' relief','Bascules',a=>`opacity:0;transform:perspective(900px) rotateX(${X(-38*a,'deg')});transform-origin:50% 100%`],
 ['Se rabat','Folds down',CAL+' relief','Bascules',a=>`opacity:0;transform:perspective(900px) rotateX(${X(38*a,'deg')});transform-origin:50% 0`],
 ['S’ouvre comme une porte','Opens like a door',CAL+' relief','Bascules',a=>`opacity:0;transform:perspective(900px) rotateY(${X(42*a,'deg')});transform-origin:0 50%`],
 ['Tourne la page','Turns the page','main retro luxe nature relief cartoon','Bascules',a=>`opacity:0;transform:perspective(1200px) rotateY(${X(-55*a,'deg')});transform-origin:100% 50%`],
 ['Penche puis se redresse','Tilts then straightens',GAI,'Bascules',a=>`opacity:0;rotate:${X(-5*a,'deg')};translate:0 ${px(14*a)}`],
 ['Arrive en tournant','Spins in','cartoon fun fou','Bascules',a=>`opacity:0;rotate:${X(-28*a,'deg')};scale:.6`],
 ['Prend le virage','Takes the bend','futur cartoon fun retro fou','Bascules',a=>`opacity:0;transform:skewX(${X(-13*a,'deg')});translate:${X(-50*a)}`],
 ['Se dévoile de gauche à droite','Revealed from the left',TOUS,'Ouvertures',()=>'clip-path:inset(0 100% 0 0)','clip-path:inset(-60px)'],
 ['Se dévoile de haut en bas','Revealed from the top',TOUS,'Ouvertures',()=>'clip-path:inset(0 0 100%)','clip-path:inset(-60px)'],
 ['Se dévoile de bas en haut','Revealed from below',TOUS,'Ouvertures',()=>'clip-path:inset(100% 0 0)','clip-path:inset(-60px)'],
 ['S’ouvre depuis le milieu','Opens from the middle',TOUS,'Ouvertures',()=>'clip-path:inset(0 50%)','clip-path:inset(-60px)'],
 ['S’ouvre en rond','Opens in a circle',GAI+' glassy ia futur luxe','Ouvertures',()=>'clip-path:circle(0)','clip-path:circle(130%)'],
 ['S’ouvre en losange','Opens in a diamond','luxe retro futur cartoon fun minimal','Ouvertures',()=>'clip-path:polygon(50% 50%,50% 50%,50% 50%,50% 50%)','clip-path:polygon(50% -60%,160% 50%,50% 160%,-60% 50%)'],
 ['Coupe de biais','Slanted wipe','futur retro cartoon fou ia','Ouvertures',()=>'clip-path:polygon(0 0,0 0,-30% 100%,-30% 100%)','clip-path:polygon(0 0,140% 0,110% 100%,-30% 100%)'],
 ['Tombe','Drops in',GAI,'Glissements',a=>`opacity:0;translate:0 ${px(-90*a)}`],
 ['Saute','Hops in',GAI,'Rebonds',a=>[[0,`opacity:0;translate:0 ${px(30*a)}`],[45,`opacity:1;translate:0 ${px(-13*a)}`],[75,`translate:0 ${px(4*a)}`],[100,'translate:0']]],
 ['Pousse comme un ballon','Inflates','cartoon fun fou nature','Rebonds',a=>[[0,'opacity:0;scale:.4'],[50,`opacity:1;scale:${n2(1+.09*a)}`],[75,`scale:${n2(1-.04*a)}`],[100,'scale:1']]],
 ['Se balance en arrivant','Swings into place',GAI+' luxe','Rebonds',a=>[[0,`opacity:0;rotate:${dg(-9*a)};transform-origin:50% 0`],[40,`opacity:1;rotate:${dg(5*a)}`],[70,`rotate:${dg(-2.5*a)}`],[100,'rotate:0deg;transform-origin:50% 0']]],
 ['S’allume en grésillant','Flickers on','futur retro fou ia','Fondus',()=>[[0,'opacity:0'],[18,'opacity:.8'],[26,'opacity:.1'],[44,'opacity:.9'],[52,'opacity:.3'],[70,'opacity:1'],[100,'opacity:1']]],
 ['Arrive déréglé','Glitches in','futur retro fou','Rebonds',a=>[[0,`opacity:0;translate:${px(-24*a)}`],[20,`opacity:1;translate:${px(16*a)}`],[38,`translate:${px(-9*a)} ${px(4*a)}`],[56,`translate:${px(6*a)}`],[78,`translate:${px(-3*a)}`],[100,'translate:0']]]
];
const MODE=[['d’un bloc','all at once'],['en deux temps','in two beats'],['ligne par ligne','line by line'],['du bas vers le haut','from bottom to top'],['un côté puis l’autre','from alternate sides'],['dans le désordre','in no order']];
const FIN=[['','',TOUS,''],['sortie du flou','out of a blur','glassy ia futur luxe nature minimal fun','blur(9px)'],['éclat de lumière','burst of light','ia futur luxe fun cartoon fou glassy','brightness(2.4)'],['du gris à la couleur','from grey to colour','minimal entreprise luxe retro main nature','grayscale(1)'],['couleurs qui tournent','turning colours','fou fun ia futur cartoon','hue-rotate(170deg) saturate(1.8)']];
/* ---------------- en continu : ce qui bouge, comment, et sa lumière ---------------- */
const CIB=[['Bouton','button','.vue :is(.bouton,.pl[data-p=bouton]):not(:hover)'],['Gros chiffre','number','.vue .chiffre'],['Icônes du menu','menu icons','.menu button svg.ic'],['Jauge','gauges','.vue :is(.jauge,.pl[data-p=jauge])'],['Textes','title','.vue .ttl']];
const M=(f,V)=>a=>alterne(v=>f(v*a,v),V);
const CON=[
 ['Ne bouge pas','Stays still',TOUS,()=>null],
 ['Respire','Breathes',TOUS,M(v=>`scale:${n2(1+v)}`,[0,.035,0])],
 ['Flotte','Floats',TOUS,M(v=>`translate:0 ${px(v)}`,[0,-5,0])],
 ['Bat comme un cœur','Beats like a heart','cartoon fun fou nature ia','_c',],
 ['Se balance','Sways',GAI+' luxe',M(v=>`rotate:${dg(v)}`,[0,2,0,-2,0])],
 ['Va et vient','Drifts side to side',TOUS,M(v=>`translate:${px(v)}`,[0,4,0,-4,0])],
 ['Rebondit','Bounces',GAI,M(v=>`translate:0 ${px(v)}`,[0,-9,0,-4,0])],
 ['Gelée','Jelly',GAI,M(v=>`scale:${n2(1+v)} ${n2(1-v)}`,[0,.06,-.05,.03,0])],
 ['Tremble','Shivers','cartoon fun fou retro futur',M(v=>`translate:${px(v)} ${px(v/3)}`,[0,-2,2,-2,2,-1,0])],
 ['Dérive en rond','Circles slowly','glassy ia nature futur fun luxe minimal',M((v,o)=>'',[0])],
 ['Bascule','Rocks','relief glassy ia futur luxe cartoon',M(v=>`transform:perspective(420px) rotateX(${dg(v)})`,[0,12,0,-12,0])],
 ['Tourne comme une enseigne','Turns like a sign','relief luxe retro fun futur cartoon',M(v=>`transform:perspective(420px) rotateY(${dg(v)})`,[0,16,0,-16,0])],
 ['Ondule','Wobbles',GAI+' ia',M(v=>`transform:skewX(${dg(v)})`,[0,5,0,-5,0])],
 ['Se dérègle','Glitches','futur retro fou ia',M(v=>`translate:${px(v)} ${px(-v/2)}`,[0,0,-4,3,-2,0,0,0])],
 ['Fait signe','Waves hello','cartoon fun fou main',M(v=>`rotate:${dg(v)};translate:0 ${px(-Math.abs(v)/2)}`,[0,-4,4,-4,4,0])],
 ['Se tasse et se détend','Squats and springs',GAI,M(v=>`scale:${n2(1-v/2)} ${n2(1+v)}`,[0,-.08,.06,0])]
];
CON[3][3]=M(v=>`scale:${n2(1+v)}`,[0,.07,0,.07,0,0,0]);
CON[9][3]=a=>[[0,0],[25,1],[50,2],[75,3],[100,0]].map(([t,i])=>[t,`translate:${px([0,4,0,-4][i]*a)} ${px([-4,0,4,0][i]*a)}`]);
const clig=(a,b)=>p=>[[0,'filter:'+a],[50,'filter:'+b],[100,'filter:'+a]];
const LUI=[
 ['','',TOUS,0,()=>({})],
 ['brille par moments','brightens now and then',TOUS,0,()=>({f:clig('brightness(1)','brightness(1.35)')})],
 ['halo qui pulse','pulsing glow','glassy ia futur luxe fun fou nature relief cartoon',1,(k,a)=>({f:clig(`drop-shadow(0 0 1px ${k||'#fff'})`,`drop-shadow(0 0 ${px(9*a)} ${k||'#fff'})`)})],
 ['couleurs qui tournent','turning colours','ia fun fou futur cartoon',0,()=>({f:()=>[[0,'filter:hue-rotate(0deg)'],[100,'filter:hue-rotate(360deg)']]})],
 ['couleur qui glisse un peu','slightly shifting colour',TOUS,0,()=>({f:clig('hue-rotate(-14deg)','hue-rotate(16deg)')})],
 ['plus vif puis plus doux','bolder then softer',TOUS,0,()=>({f:clig('saturate(.75)','saturate(1.5)')})],
 ['ombre qui s’allonge','lengthening shadow','relief cartoon fun nature main entreprise minimal luxe retro',0,(k,a)=>({f:clig('drop-shadow(0 1px 1px #0006)',`drop-shadow(0 ${px(8*a)} ${px(6*a)} #0007)`)})],
 /* la suite a besoin d'un calque : boutons seulement */
 ['reflet qui passe','passing shine',TOUS,1,k=>({b:1,p:`inset:-20% auto -20% -60%;width:42%;background:linear-gradient(100deg,#0000,${k||'#fff'},#0000);opacity:.55;transform:skewX(-18deg)`,l:[[0,'left:-60%'],[45,'left:130%'],[100,'left:130%']]})],
 ['ondes autour','rings around','glassy ia futur fun cartoon fou minimal nature',1,(k,a)=>({b:'overflow:visible',p:`inset:0;border-radius:inherit;border:2px solid ${k||'currentColor'}`,l:[[0,'inset:0;opacity:.8'],[70,`inset:${px(-13*a)};opacity:0`],[100,`inset:${px(-13*a)};opacity:0`]]})],
 ['lumière qui fait le tour','light going round','ia futur glassy luxe fou',1,k=>({b:bord('2.5px'),p:`left:50%;top:50%;width:200%;aspect-ratio:1;translate:-50% -50%;background:conic-gradient(#0000 50%,${k||'#fff'} 92%,#0000)`,l:[[0,'rotate:0deg'],[100,'rotate:360deg']],lin:1})],
 ['rayures qui avancent','marching stripes','cartoon fun retro fou relief',1,k=>({b:1,p:`inset:0 -40px;background:repeating-linear-gradient(-45deg,${k||'currentColor'} 0 10px,#0000 10px 20px);opacity:.2`,l:[[0,'translate:0'],[100,'translate:28.284px']],lin:1})],
 ['contour qui clignote','blinking outline','retro futur fun cartoon minimal entreprise',1,k=>({b:1,p:`inset:0;border-radius:inherit;box-shadow:inset 0 0 0 2.5px ${k||'currentColor'}`,l:[[0,'opacity:0'],[50,'opacity:1'],[100,'opacity:0']]})]
];

/* ================= les cibles et le calque =================
   BT reçoit aussi un calque de lumière ; AUT ne fait que bouger */
const BT='.bouton,.menu button,.choix button,.liste button,.pl[data-p=bouton]',AUT='.inter,.pl[data-p=inter],.pl[data-p=case]',Z=`.app :is(${BT},${AUT})`,CALME='@media(prefers-reduced-motion:no-preference)';
const calque=(c,b='')=>`.app :where(${BT}){position:relative}.app u.fx.${c}{all:initial;display:block;position:absolute;inset:0;border-radius:inherit;overflow:hidden;pointer-events:none;color:inherit;${b}}.app u.fx.${c}::before,.app u.fx.${c}::after{position:absolute}`;
const NB={survol:[1,SUR,LUM,RYT],clic:[1,CLI,ECL,RYT],entree:[MODE.length,ENT,FIN,RYT],continu:[CIB.length,CON,LUI,BOUCLE]};
const lit=id=>{const d=/^a(\d)(\d\d)(\d\d)(\d)(\d)(\d)$/.exec(id);return d?d.slice(1).map(Number):null};
const code=(x,m,l,r,f,c)=>`a${x}${String(m).padStart(2,'0')}${String(l).padStart(2,'0')}${r}${f}${c}`;
const cat=(t,x,m,l)=>{const[,A,B]=NB[t],b=new Set(B[l][2].split(' '));return[...new Set(A[m][2].split(' '))].filter(k=>b.has(k))};
/* ce qui ne se verrait pas, ou ferait deux fois la même chose, n'existe pas */
function permis(t,[x,m,l,r,f,c]){const q=NB[t];if(!q||x>=q[0]||m>=q[1].length||l>=q[2].length||r>=q[3].length||f>=FORCE.length||c>=COUL.length||!cat(t,x,m,l).length)return false;
 if(t==='entree')return!c&&(f===1||!/^(opacity:0|clip-path:[^;]*)$/.test(typeof ENT[m][4](1)==='string'?ENT[m][4](1):'')&&ENT[m][0]!=='S’allume en grésillant');
 if(c&&!q[2][l][3])return false;
 if(t==='continu')return(m||l)&&(x===0||l<7)&&(m||f===1||l===2||l===6||l===8)&&!(x===3&&/^(Se balance|Fait signe|Dérive)/.test(CON[m][0]))&&!(l>=7&&r===4);
 if(!m&&!l)return false;
 const fixe=!m||/^(Tourne sur lui-même|Fait un tour)$/.test(q[1][m][0]),forte=new Set(t==='survol'?[5,6,8,22,23]:[4,5,6,7,8,9,10,11,12,13]).has(l);
 return(f===1||!fixe||forte)&&(m||!r)}
const existe=(t,id)=>{const p=lit(id);return!!p&&permis(t,p)};

/* un calque qui ne sert pas ne doit pas exister pour la mise en page */
const css=(t,id,K)=>lit(id)?'.app u.fx{display:none}'+regles(t,id,K):'';
function regles(t,id,K){const p=lit(id);const[x,m,l,r,f,c]=p,a=FORCE[f][2],k=K&&K[0]||COUL[c][2],[,A,B,Y]=NB[t],[,,d,e,part]=Y[r];
 if(t==='entree'){const g=A[m][4](a),fl=FIN[l][3],nom='entree-m',E=typeof g==='string'?[[0,g+(fl?`;filter:${fl}`:'')],...(A[m][5]?[[100,A[m][5]]]:[])]:g.map(([q,s],i)=>[q,s+(fl&&!i?`;filter:${fl}`:'')]),D=n2(Math.min(.95,d*1.5)),S=`.app .vue.arrive`,
  I=`${S}:not(.extra,.large)>.tete,${S} .droite>*,${S}:is(.extra,.large)>*`,pas=(f,n=9)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const qui=x===0?S:x===1?`${S}>*`:I,an=`{animation:${nom} ${D}s ${e} backwards}`;
  const retard=[()=>'',()=>`${S}>:nth-child(even){animation-delay:.16s}`,()=>pas(i=>`${S} .droite>:nth-child(${i+1}),${S}:is(.extra,.large)>:nth-child(${i+1}){animation-delay:${n2(.08+i*.07)}s}`),
   ()=>pas(i=>`${S} .droite>:nth-last-child(${i+1}),${S}:is(.extra,.large)>:nth-last-child(${i+1}){animation-delay:${n2(i*.07)}s}`)+`${S}>.tete{animation-delay:.4s}`,
   ()=>`${S} .droite>:nth-child(even),${S}:is(.extra,.large)>:nth-child(even){--s:-1}`+pas(i=>`${S} .droite>:nth-child(${i+1}),${S}:is(.extra,.large)>:nth-child(${i+1}){animation-delay:${n2(.06+i*.05)}s}`),
   ()=>pas(i=>`${S} .droite>:nth-child(${i+1}),${S}:is(.extra,.large)>:nth-child(${i+1}){animation-delay:${n2([.3,.05,.42,.16,.36,.1,.46,.22,.5][i])}s}`)][x]();
  return`${CALME}{${qui}${an}${retard}}${kf(nom,E)}`}
 if(t==='continu'){const g=A[m][3](a),L=B[l][4](k,a),S='.app '+CIB[x][2],q=part||1,an=[g&&`continu-m ${d}s ${e} infinite`,L.f&&`continu-l ${d*(l===3?2:1)}s ${l===3?'linear':'ease-in-out'} infinite`].filter(Boolean).join(',');
  return(L.p?calque('v',typeof L.b==='string'?L.b:'')+`.app u.fx.v{display:none}`:'')+`${CALME}{${an?`${S}{animation:${an}}`:''}${x===2&&an?`.app .menu button svg.ic{animation-delay:calc(var(--n,0)*.16s)}`:''}${L.p?`.app .vue u.fx.v{display:block}.app u.fx.v::before{content:"";${L.p};animation:continu-l ${d}s ${L.lin?'linear':'ease-in-out'} infinite}`:''}}${g?kf('continu-m',g,q):''}${L.f?kf('continu-l',L.f(),l===3?1:q):''}${L.l?kf('continu-l',L.l,L.lin?1:q):''}`}
 const V=A[m][4](a),L=B[l][4](k,a);
 if(t==='survol'){const H=':hover:not(:active)',D=V.plus==='boucle'?n2(d*3.4)+'s '+(r===3||r===4?'ease-in-out':e)+' infinite':n2(d*1.7)+`s ${r===3||r===4?'ease-out':e}`;
  return(l?calque('s',L.b):'')+`@media(hover:hover) and (prefers-reduced-motion:no-preference){${V.tenu?`${Z}{transition:${['translate','scale','rotate','transform'].map(q=>`${q} ${d}s ${e}`).join(',')},filter .25s,background-color .2s,color .2s,box-shadow .2s}${Z}${H}{${V.tenu}}`:''}${V.pas?`${Z}${H}{animation:survol-m ${D}}`:''}${L.p?`.app u.fx.s::before{content:"";${L.p}}`:''}${L.bs?`.app :is(${BT})${H}>u.fx.s{${L.bs}}`:''}${L.ps?`.app :is(${BT})${H}>u.fx.s::before{${L.ps}}`:''}}${V.pas?kf('survol-m',V.pas):''}${L.kf||''}`}
 return(L.p?calque('c',L.b)+(L.dehors?'.app{--dehors:1}.app>u.fx.c{position:fixed;z-index:9}':''):'')+`${CALME}{${V.pas?`${Z}.appui{animation:clic-m ${n2(d*1.35)}s ${r===3||r===4?'ease-out':e}}`:''}${L.p?`.app u.fx.c::before{content:"";${L.p}}`:''}${L.q?`.app u.fx.c::after{content:"";${L.q}}`:''}}${V.pas?kf('clic-m',V.pas):''}${L.kf||''}`}

function nom(t,id,en=LG==='en'){const p=lit(id);if(!p)return id;const[x,m,l,r,f,c]=p,i=en?1:0,[,A,B,Y]=NB[t],L=B[l][i],co=COUL[c][i];
 return[t==='continu'?(en?CIB[x][1][0].toUpperCase()+CIB[x][1].slice(1):CIB[x][0])+(m?(en?': ':' : ')+A[m][i].toLowerCase():''):A[m][i],t==='entree'?MODE[x][i]:'',L&&(co?(en?`${co} ${L}`:`${L}, ${co}`):L),Y[r][i],FORCE[f][i]].filter(Boolean).join(', ')}
/* la liste d'un rayon : un tirage régulier, toujours le même, parmi tout ce qui est possible */
const TAILLEL=5400,cache={},melange=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);h^=h>>>13;h=Math.imul(h,1540483477);return(h^h>>>15)>>>0};
function ids(t){if(cache[t])return cache[t];const[X0,A,B,Y]=NB[t],L=[];for(let x=0;x<X0;x++)for(let m=0;m<A.length;m++)for(let l=0;l<B.length;l++)for(let r=0;r<Y.length;r++)for(let f=0;f<3;f++)for(let c=0;c<9;c++)if(permis(t,[x,m,l,r,f,c])){const i=code(x,m,l,r,f,c);L.push([melange(t+i),i])}
 return cache[t]=L.sort((a,b)=>a[0]-b[0]).slice(0,TAILLEL).map(q=>q[1])}
const forme=(t,p)=>t==='continu'?CIB[p[0]][0]:NB[t][1][p[1]][3];
const liste=t=>ids(t).map(id=>{const p=lit(id);return{id,src:'a',cats:cat(t,p[0],p[1],p[2]),teinte:COUL[p[5]][0],forme:forme(t,p),nom:nom(t,id),mots:nom(t,id,false)+' '+nom(t,id,true)}});
const formes=t=>[...new Set(t==='continu'?CIB.map(q=>q[0]):NB[t][1].map(q=>q[3]))];
/* pour les vignettes : mêmes règles, mais déclenchées par une classe au lieu de la souris */
const vignette=s=>s.replaceAll('.app','.in').replaceAll(':hover:not(:active)','.dessus').replaceAll(':not(:hover)','').replace('(hover:hover) and ','');
return{css,nom,liste,existe,formes,vignette,nombre:t=>ids(t).length,ids}})();

/* dans la maquette et dans le code copié : pose les calques de lumière, joue le clic et l'arrivée des écrans */
function gestes(){const html=document.documentElement,app=document.querySelector('.app');if(html.dataset.gestes)return;html.dataset.gestes=1;
 const BT='.bouton,.menu button,.choix button,.liste button,.pl[data-p=bouton]',TOUS=BT+',.inter,.pl[data-p=inter],.pl[data-p=case]';
 /* une pièce « pl » est une boîte : la lumière se pose sur le vrai bouton qui est dedans */
 const coeur=e=>e.matches('.pl')?e.querySelector('button,a,[role=button],label')||e.firstElementChild||e:e;
 const ajuste=(e,u)=>{const q=coeur(e);if(q===e)return;const a=e.getBoundingClientRect(),b=q.getBoundingClientRect(),z=a.width/e.offsetWidth||1;if(!b.width)return;u.style.cssText=`left:${(b.left-a.left)/z}px;top:${(b.top-a.top)/z}px;right:auto;bottom:auto;width:${b.width/z}px;height:${b.height/z}px;border-radius:${getComputedStyle(q).borderRadius}`};
 const voile=(e,k)=>{const u=document.createElement('u');u.className='fx '+k;u.setAttribute('aria-hidden','true');e.append(u);ajuste(e,u);return u};
 const pose=()=>{for(const e of app.querySelectorAll(BT))for(const k of['s','v']){const u=e.querySelector(`:scope>.fx.${k}`);if(u)ajuste(e,u);else voile(e,k)}};
 /* l'écran qui vient de s'ouvrir reçoit la classe « arrive » le temps de son arrivée */
 let vu=-1,fin;const arrive=()=>{const V=[...app.querySelectorAll('.vue')],v=V[vu];clearTimeout(fin);V.forEach(x=>x.classList.remove('arrive'));if(!v)return;void v.offsetWidth;v.classList.add('arrive');fin=setTimeout(()=>v.classList.remove('arrive'),1700)};
 const regarde=()=>{pose();const n=[...app.querySelectorAll('.vue')].findIndex(v=>!v.hidden);if(n!==vu){vu=n;arrive()}};
 new MutationObserver(regarde).observe(app,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});regarde();
 /* « rejoue » : revoir l'arrivée de l'écran ; avec le détail « clic », l'effet du clic sur le premier bouton visible */
 document.addEventListener('rejoue',e=>{if(e.detail!=='clic')return arrive();const b=[...app.querySelectorAll('.bouton,.pl[data-p=bouton]')].find(x=>x.getClientRects().length);if(b)frappe(b)});
 app.addEventListener('pointermove',e=>{const b=e.target.closest(BT);if(!b)return;const u=b.querySelector(':scope>.fx.s');if(!u)return;const r=u.getBoundingClientRect();u.style.setProperty('--sx',e.clientX-r.left+'px');u.style.setProperty('--sy',e.clientY-r.top+'px')});
 const frappe=(b,x,y)=>{b.classList.remove('appui');void b.offsetWidth;b.classList.add('appui');clearTimeout(b.appui);b.appui=setTimeout(()=>b.classList.remove('appui'),1300);
  if(!b.matches(BT))return;const q=coeur(b),r=q.getBoundingClientRect(),dehors=getComputedStyle(app).getPropertyValue('--dehors').trim();b.querySelector(':scope>.fx.c')?.remove();const u=voile(dehors?app:b,'c');
  if(dehors)u.style.cssText=`left:${r.left}px;top:${r.top}px;right:auto;bottom:auto;width:${r.width}px;height:${r.height}px;border-radius:${getComputedStyle(q).borderRadius};color:${getComputedStyle(q).color};--rayon:${getComputedStyle(q).borderTopLeftRadius}`;
  /* au clavier, pas de souris : ça part du milieu */
  if(x||y){u.style.setProperty('--cx',x-r.left+'px');u.style.setProperty('--cy',y-r.top+'px')}setTimeout(()=>u.remove(),1100)};
 app.addEventListener('click',e=>{const b=e.target.closest(TOUS);if(b&&!b.disabled)frappe(b,e.clientX,e.clientY)})}
