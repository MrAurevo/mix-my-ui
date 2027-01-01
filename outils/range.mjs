/* Étape 4 : jette les pièces vides ou en double, donne catégories et couleur, écrit biblio/<type>.js ; les crédits viennent ensuite de credits.mjs
   node range.mjs <dossier des sources> */
import fs from'fs';
const S=process.argv[2],B=new URL('../biblio/',import.meta.url),P=JSON.parse(fs.readFileSync(S+'/pieces.json')),M=JSON.parse(fs.readFileSync(S+'/mesures.json'));
const T=(p,re)=>p.tags.some(t=>re.test(t));
const ENT=/^(Bootstrap|Bootswatch|PatternFly|SAP|Primer|GOV|Tabler|Foundation|UIkit|Bulma|Halfmoon|Italia|Fomantic|Spectre|Pure|Blaze|Materialize|Fluent|Carbon)/i,MIN=/^(Pico|Milligram|Simple|Sakura|water|MVP|Chota|mini|awsm|new\.css|LaTeX|Holiday|Pure|Spectre|Primer)/i,RET=/^(98|XP|7\.css|system|NES|Terminal|Tui)/i;
const DAISY={synthwave:'futur ia',cyberpunk:'futur fou',dracula:'futur',night:'futur',valentine:'fun',cupcake:'fun',bumblebee:'fun',retro:'retro',halloween:'fou',garden:'nature',forest:'nature',aqua:'nature',autumn:'nature',lemonade:'nature',luxury:'luxe',corporate:'entreprise',business:'entreprise',lofi:'minimal',black:'minimal',wireframe:'minimal',winter:'minimal',nord:'minimal',emerald:'nature',pastel:'fun',fantasy:'ia',acid:'fou',cmyk:'fun',coffee:'nature',dim:'minimal',sunset:'futur',light:'minimal',dark:'minimal'};
const teinte=h=>h<14||h>=345?'rouge':h<44?'orange':h<68?'jaune':h<160?'vert':h<196?'turquoise':h<252?'bleu':h<292?'violet':'rose';
function cats(p,m){const k=new Set,c=p.c,kf=(c.match(/@keyframes/g)||[]).length,n=(p.h.match(/</g)||[]).length,degr=/gradient\(/.test(c);
 if(p.src!=='Uiverse'&&p.tags.includes('kit')){if(ENT.test(p.src))k.add('entreprise');if(MIN.test(p.src))k.add('minimal');if(RET.test(p.src))k.add('retro');if(/Paper|sketchy/i.test(p.src))k.add('main');if(/quartz/i.test(p.src))k.add('glassy');if(/vapor|cyborg/i.test(p.src))k.add('futur');if(/morph/i.test(p.src))k.add('relief');if(/lux/i.test(p.src))k.add('luxe');if(/^7\.css|XP/.test(p.src))k.add('glassy');const d=p.src.match(/^daisyUI (\w+)/)?.[1];if(d)for(const x of(DAISY[d]||'minimal').split(' '))k.add(x);if(!k.size)k.add('minimal');return[...k]}
 if(T(p,/minimal|simple|clean|flat|basic/)||(c.length<1100&&!degr&&!kf))k.add('minimal');
 if(T(p,/material|corporate|business|dashboard|professional|bootstrap/)||(k.has('minimal')&&!degr&&!kf&&/bleu|gris/.test(m.teinte)&&c.length<1500))k.add('entreprise');
 if(T(p,/glass|blur|frost/)||/backdrop-filter:[^;}]*blur/.test(c))k.add('glassy');
 if(T(p,/neon|futur|cyber|glow|space|sci|glitch|tech|robot|galaxy|matrix|hologra/))k.add('futur');
 if(T(p,/cartoon|sticker|comic|cute|kawaii|brutal|character|animal|cat\b|dog\b|ghost|pokemon|mario|emoji/)||/border:[2-6](\.\d+)?px solid (#000|black|#111|#222|#323232)/.test(c)&&/box-shadow:-?\d+(\.\d+)?(px|em|rem)? -?\d+(\.\d+)?(px|em|rem)?( 0(px)?)?( 0(px)?)? ?(#|black|var|rgb)/.test(c))k.add('cartoon');
 if(T(p,/fun|game|creative|playful|candy|colou?rful|bubble|party|emoji|toy|heart|rainbow|cute|gift/))k.add('fun');
 if(T(p,/3d|neumorph|skeuo|realistic|cube|emboss|clay|depth|isometric/)||/box-shadow:inset[^;}]*,[^;}]*inset/.test(c))k.add('relief');
 if(T(p,/retro|pixel|vintage|80s|90s|terminal|windows|old|arcade|vhs|brutal/))k.add('retro');
 if(T(p,/hand|paper|sketch|draw|note|pencil|craft/))k.add('main');
 if(T(p,/gold|premium|luxur|elegant|royal|diamond|silver|metal/))k.add('luxe');
 if(T(p,/nature|leaf|flower|water|sea|ocean|tree|weather|cloud|rain|fire|moon|sun|plant|wave|snow|fish|earth|bird/))k.add('nature');
 if(degr&&/violet|rose/.test(m.teinte)&&m.nt>1||T(p,/aurora|gradient border|ai\b/))k.add('ia');
 if(T(p,/flashy|crazy|weird|insane|extravag|advanced|complex/)||kf>3||n>70||c.length>7000)k.add('fou');
 return[...k]}
const rates={},rate=r=>{rates[r]=(rates[r]||0)+1},OUT={},EMP={},SRC={};
for(const p of P){const m=M[p.id];if(!m||m.err){rate('pas mesurée');continue}
 const c=m.c?.n||0,s=m.s?.n||0,mx=Math.max(c,s),tous=p.t==='infobulle'?.0008:.0015;if(!m.w||mx<tous){rate('invisible');continue}if(m.w>2200||m.h>2200){rate('démesurée');continue}
 const g=c>=s*.6||s<tous?m.c:m.s;m.teinte=(g.sat||0)<.06||g.t==null?'gris':teinte(g.t);m.nt=g.nt||0;
 /* quasi-doublons entre kits : même image à l'œil */
 if(p.tags.includes('kit')){const E=EMP[p.t]??=[];if(E.some(e=>{let d=0;for(let i=0;i<432;i++){d+=Math.abs(e[i]-m.e[i]);if(d>216)return false}return true})){rate('déjà vue dans un autre kit');continue}E.push(m.e)}
 const f=p.t==='fond'?(g.l<.5?'sombre':'clair'):c<s*.45?'sombre':s<c*.45?'clair':'',mots=[p.src,p.par,...p.tags,m.teinte].join(' ').toLowerCase();
 (OUT[p.t]??=[]).push({id:p.id,nom:p.src==='Uiverse'?'Uiverse, '+p.par:p.src,src:p.src,par:p.par,lic:p.lic,h:p.h,c:p.c,w:m.w,H:m.h,x:m.x,y:m.y,cats:cats(p,m),teinte:m.teinte,mots,...(p.t==='fond'?{ton:f}:f?{f}:{}),...(p.mots?{mots2:p.mots}:{}),...(p.attr?{attr:p.attr}:{}),...(p.fixe?{fixe:p.fixe}:{})});
 (SRC[p.src.split(' ')[0]]??={l:p.lic,n:0,a:new Set}).n++;if(p.par)SRC[p.src.split(' ')[0]].a.add(p.par)}
fs.rmSync(B,{recursive:true,force:true});fs.mkdirSync(B);let tot=0;
for(const[t,L]of Object.entries(OUT)){/* ordre mélangé mais fixe, pour ne pas voir 30 cousins d'affilée */const muet=p=>t==='bouton'&&!p.h.includes('¤');/* les boutons sans mot (icône seule, texte dessiné) à la fin */L.sort((a,b)=>muet(a)-muet(b)||parseInt(a.id.slice(1),36)*7919%6101-parseInt(b.id.slice(1),36)*7919%6101);
 fs.writeFileSync(new URL(t+'.js',B),`range('${t}',${JSON.stringify(L.map(({mots2,...o})=>({...o,cles:o.mots,mots:mots2})))});\n`);tot+=L.length}
fs.writeFileSync(new URL('compte.js',B),`/* nombre de pièces libres par rayon, écrit par outils/range.mjs */\nconst LIBRES=${JSON.stringify(Object.fromEntries(Object.entries(OUT).map(([t,L])=>[t,L.length])))};\n`);
const k={};for(const L of Object.values(OUT))for(const o of L)for(const c of o.cats.length?o.cats:['(aucune)'])k[c]=(k[c]||0)+1;
console.log(tot,Object.fromEntries(Object.entries(OUT).map(([t,L])=>[t,L.length])),rates,k);
