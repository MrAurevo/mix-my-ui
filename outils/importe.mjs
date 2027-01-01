/* Étape 2 : lit les collections libres, enlève tout ce qui n'est pas du HTML/CSS, enferme chaque pièce dans sa classe. Sortie : pieces.json
   node importe.mjs <dossier des sources> */
import fs from'fs';import path from'path';import{createRequire}from'module';
const S=process.argv[2],rq=createRequire(S+'/outils/package.json'),postcss=rq('postcss'),sel=rq('postcss-selector-parser'),tw=rq('tailwindcss'),p5=rq('parse5'),sass=rq('sass');
const PRIS=new Set('menu slider plus titre cadre choix fond liste corps app vue txt ttl sub leg tete droite ligne reg seul coche chiffre bouton jauge inter rail plein rond fen ic clair sombre gauche haut bas val lib in vig boite on extra'.split(' '));
const PRE='*,::before,::after{box-sizing:border-box;border:0 solid #e5e7eb}h1,h2,h3,h4,p,ul,ol,figure{margin:0;padding:0;font-size:inherit;font-weight:inherit;list-style:none}a{color:inherit;text-decoration:inherit}button,input,textarea,select{font:inherit;color:inherit;margin:0;padding:0}button{background:transparent;cursor:pointer}svg,img{display:block;vertical-align:middle}svg{max-width:100%}';
const TYPES={Buttons:'bouton','Toggle-switches':'inter',Checkboxes:'case','Radio-buttons':'choix',Inputs:'champ',loaders:'chargement',Cards:'carte',Forms:'formulaire',Notifications:'notification',Tooltips:'infobulle',Patterns:'fond'};
const out=[],rates={},rate=r=>{rates[r]=(rates[r]||0)+1};let no=0;
const parc=(n,f)=>{f(n);for(const c of n.childNodes||[])parc(c,f);if(n.content)parc(n.content,f)};
const at=(n,k)=>n.attrs?.find(a=>a.name===k)?.value;
const met=(n,k,v)=>{const a=n.attrs.find(a=>a.name===k);if(a)a.value=v;else n.attrs.push({name:k,value:v})};
const ote=(n,k)=>{n.attrs=n.attrs.filter(a=>a.name!==k)};

async function tailwind(html){const r=await postcss([tw({content:[{raw:html,extension:'html'}],corePlugins:{preflight:false},darkMode:'class'})]).process('@tailwind base;@tailwind utilities;',{from:undefined});
 const u=r.root;let n=0;u.walkRules(q=>{if(!/^\*|::backdrop/.test(q.selector))n++});u.walkRules(q=>{if(/::backdrop/.test(q.selector))q.remove()});
 if(!n)return'';const s=u.toString();/* on ne garde que les variables --tw utiles */const util=new Set([...s.matchAll(/var\((--tw-[\w-]+)/g)].map(m=>m[1]));u.walkDecls(/^--tw-/,d=>{if(!util.has(d.prop))d.remove()});u.walkRules(q=>{if(!q.nodes.length)q.remove()});return u.toString()}
const court=c=>c.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\s+/g,' ').replace(/ ?([{};,]) ?/g,'$1').replace(/;}/g,'}').replace(/: /g,':').trim();

async function ajoute(type,html,css,m){
 const d=p5.parseFragment(html);let ext=0,txt=[],chk=[],radios=[],boutons=0,elts=0;
 const jette=[];parc(d,n=>{if(n.nodeName==='style'){css+='\n'+(n.childNodes[0]?.value||'');jette.push(n)}else if(['script','link','meta','title','iframe','object','embed','#comment','base','video','audio'].includes(n.nodeName))jette.push(n)});
 for(const n of jette)n.parentNode.childNodes=n.parentNode.childNodes.filter(x=>x!==n);
 css=css.replace(/<\/?style[^>]*>/g,'').replace(/@import[^;]+;/g,'').replace(/@charset[^;]+;/g,'');
 parc(d,n=>{if(n.attrs){elts++;n.attrs=n.attrs.filter(a=>!/^on/i.test(a.name));const h=at(n,'href')??at(n,'xlink:href');if(n.nodeName==='a'||n.nodeName==='form'){if(at(n,'href'))met(n,'href','#');ote(n,'target');ote(n,'action')}else if(h&&!h.startsWith('#'))ext++;for(const k of['src','srcset','poster','data'])if(at(n,k)&&!at(n,k).startsWith('data:'))ext++;
   if(n.nodeName==='input'){const t=at(n,'type');if(t==='checkbox')chk.push(n);if(t==='radio')radios.push(n)}if(n.nodeName==='button'||n.nodeName==='a'||(n.nodeName==='input'&&/^(submit|button)$/.test(at(n,'type'))))boutons++}
  if(n.nodeName==='#text'&&n.value.trim())txt.push(n)});
 if(!elts)return rate('vide');if(ext)return rate('image externe');
 const h0=p5.serialize(d);
 if(m.tw){const t=await tailwind(h0).catch(()=>'');if(t)css=(m.style?'':PRE)+t+css;else if(!m.style)return rate('sans style')}
 if(!css.trim()&&!/style=/.test(h0))return rate('sans style');
 let R;try{R=postcss.parse(css)}catch(e){return rate('css cassé')}
 R.walkAtRules(a=>{if(/^(font-face|import|charset|namespace|tailwind|apply)$/.test(a.name))a.remove();else if(/^layer$/.test(a.name)&&a.nodes)a.replaceWith(a.nodes);else if(a.name==='layer')a.remove()});
 R.walkDecls(x=>{if(/url\(\s*['"]?(https?:|\/\/|\.|\/|[a-z0-9_-]+\.(png|jpe?g|gif|svg|webp))/i.test(x.value))x.remove()});
 /* le type exact, selon ce que la pièce contient vraiment */
 if(type==='bouton'){if(chk.length||radios.length)type=chk.length===1?'inter':'';else if(boutons>1)type='barre'}
 if(type==='inter'||type==='case'){if(chk.length!==1)return rate('pas une case unique')}
 if(type==='choix'&&!m.kit&&radios.length<2)type=chk.length===1?'case':'';
 if(!type)return rate('mélange');
 if(type==='champ'&&/type="range"/.test(h0))type='slider';
 const id='b'+(++no).toString(36),X='.'+id;
 const cles={};R.walkAtRules(/keyframes$/,a=>{const k=a.params.trim().replace(/['"]/g,'');cles[k]=id+'-'+k;if(/^-(webkit|moz|o)-/.test(a.name))a.remove();else a.params=cles[k]});
 const kk=Object.keys(cles).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')),reK=kk.length&&new RegExp('(?<![\\w-])('+kk.join('|')+')(?![\\w-])','g');
 const ids=new Set(),dansUrl=new Set([...css.matchAll(/url\(\s*['"]?#([^)'"]+)/g)].map(x=>x[1]));
 R.walkDecls(x=>{if(reK&&(/animation(-name)?$/.test(x.prop)||x.prop.startsWith('--')))x.value=x.value.replace(reK,(t,k)=>cles[k]);if(/^-(moz|ms|o)-/.test(x.prop)||(/^-webkit-/.test(x.prop)&&!/(text-fill|text-stroke|background-clip|appearance|mask|line-clamp|box-orient|box-reflect|tap)/.test(x.prop)))x.remove();if(x.prop==='position'&&x.value==='fixed')x.value='absolute'});
 try{R.walkRules(q=>{if(q.parent.type==='atrule'&&/keyframes$/.test(q.parent.name))return;
  const imbr=q.parent.type==='rule'||(q.parent.type==='atrule'&&q.parent.parent?.type==='rule');
  q.selector=sel(r=>{r.each(s=>{s.walkClasses(c=>{if(PRIS.has(c.value))c.value+='-u'});
   s.walkIds(i=>{ids.add(i.value);i.replaceWith(sel.pseudo({value:`:is([data-i="${i.value}"],#_)`}))});
   if(imbr)return;let racine=false;s.walk(n=>{if((n.type==='pseudo'&&(n.value===':root'||n.value===':host'))||(n.type==='tag'&&/^(html|body)$/i.test(n.value))){n.replaceWith(sel.className({value:id}));racine=true}});
   if(!racine){s.first.spaces.before='';s.prepend(sel.combinator({value:' '}));s.prepend(sel.className({value:id}))}})}).processSync(q.selector).replaceAll(`${X} ${X}`,X).replace(/\s+/g,' ')})}catch(e){return rate('sélecteur')}
 parc(d,n=>{if(!n.attrs)return;const c=at(n,'class');if(c)met(n,'class',c.split(/\s+/).filter(Boolean).map(k=>PRIS.has(k)?k+'-u':k).join(' '));
  const i=at(n,'id');if(i!=null){if(ids.has(i))met(n,'data-i',i);if(!dansUrl.has(i))met(n,'id',i+'§')}
  for(const k of['for','name','aria-labelledby','aria-describedby','list'])if(at(n,k))met(n,k,at(n,k)+'§');
  for(const a of n.attrs){if(/url\(#/.test(a.value))a.value=a.value.replace(/url\((['"]?)#([^)'"]+)/g,(t,q,i)=>dansUrl.has(i)?t:`url(${q}#${i}§`);if(/^(xlink:)?href$/.test(a.name)&&a.value.length>1&&a.value[0]==='#'&&!dansUrl.has(a.value.slice(1)))a.value+='§'}});
 /* le mot du bouton devient remplaçable */
 let fixe=0,mot='';if(type==='bouton'){const L=txt.map(t=>t.value.trim()).filter(t=>/[\p{L}]/u.test(t));const n=[...new Set(L)];mot=n.sort((a,b)=>b.length-a.length)[0]||'';
  if(L.length>3&&L.every(t=>t.length<2)){fixe=1;mot=L.join('')}
  else if(mot){for(const t of txt)if(t.value.trim()===mot)t.value='¤';parc(d,n=>{for(const a of n.attrs||[])if(a.value.trim()===mot&&/^(data-|value|title|aria-label)/.test(a.name))a.value='¤'});
   R.walkDecls('content',x=>{if(x.value.replace(/['"]/g,'').trim().toLowerCase()===mot.toLowerCase())x.value='var(--mot)'})}
  else{const v=[];parc(d,n=>{if(n.nodeName==='input'&&at(n,'value')){v.push(1);met(n,'value','¤')}});if(!v.length)fixe=2}}
 /* choix : un mot par option, donc remplaçable */
 let mots;if(type==='choix'){const L=txt.filter(t=>/[\p{L}\d]/u.test(t.value)),n=radios.length||boutons;if(n>1&&L.length===n){mots=L.map(t=>t.value.trim());L.forEach((t,i)=>t.value='¤'+i)}}
 if(type==='inter'||type==='case'){ote(chk[0],'checked');ote(chk[0],'disabled');met(chk[0],'data-c','')}
 if(type==='slider')parc(d,n=>{if(n.nodeName==='input'){for(const k of['min','max','value','step'])ote(n,k);met(n,'min','0');met(n,'max','100');met(n,'value','~V')}});
 let c=court(R.toString());const h=p5.serialize(d).replace(/\s+/g,' ').replace(/> </g,'> <').trim();
 if(c.length+h.length>40000)return rate('trop lourde');
 const cle=type+(c+h).replaceAll(id,'').replace(/\s/g,'');if(vus.has(cle))return rate('doublon exact');vus.add(cle);
 /* un kit habille d'habitude toute la page : on ôte à l'enveloppe ses marges, et son fond quand la pièce a le sien */
 if(m.kit)c+=`.${id}{padding:0!important;margin:0!important;border:0!important;box-shadow:none!important;min-height:0!important;height:auto!important;max-width:100%!important;${/^(jauge|slider)$/.test(type)?'':'width:fit-content!important;'}${/^(bouton|jauge|slider|inter|case|champ|chargement)$/.test(type)?'background:none!important':''}}${/^(jauge|slider)$/.test(type)?`.${id} .${id}{width:100%!important}`:''}`;
 out.push({id,t:type,h,c,src:m.src,par:m.par||'',lic:m.lic||'MIT',tags:m.tags||[],fixe,mot,mots,attr:m.attr||''});}
const vus=new Set();

/* Uiverse Galaxy */
for(const[dos,type]of Object.entries(TYPES))for(const f of fs.readdirSync(`${S}/galaxy/${dos}`)){const s=fs.readFileSync(`${S}/galaxy/${dos}/${f}`,'utf8'),m=s.match(/From Uiverse\.io by ([^\s*]+)\s*(?:- Tags: ([^*\n]*?))?\s*(\*\/|-->)/);
 await ajoute(type,s,'',{src:'Uiverse',par:m?.[1]||f.split('_')[0],tags:(m?.[2]||'').split(',').map(x=>x.trim().toLowerCase().replace(/^#/,'')).filter(Boolean),style:/<style/.test(s),tw:!/<style/.test(s)||/tailwind/.test(m?.[2]||'')})}
console.log('uiverse',out.length,JSON.stringify(rates));
/* MoreToggles */
{const c=fs.readFileSync(S+'/moretoggles/output/moretoggles.min.css','utf8'),n=[...new Set(c.match(/\.mt-[a-z0-9-]+/g))].map(x=>x.slice(1)),R=postcss.parse(c);
 for(const k of n){const re=new RegExp('\\.'+k+'(?![\\w-])');let o='';R.each(q=>{if(q.type==='rule'&&re.test(q.selector))o+=q.selectors.filter(x=>re.test(x)).join(',')+q.toString().slice(q.toString().indexOf('{'))+'\n'});R.walkAtRules(/keyframes/,a=>{if(o.includes(a.params))o+=a+'\n'});if(o)await ajoute('inter',`<div class="${k}"><input id="m" type="checkbox"><label for="m"></label></div>`,o,{src:'MoreToggles',par:'JNKKKK',tags:[k]})}}
/* chargements */
const purge=(c,h)=>{const R=postcss.parse(c),n=new Set([...h.matchAll(/class="([^"]+)"/g)].flatMap(x=>x[1].split(/\s+/)));let o='';R.each(q=>{if(q.type==='rule'){const s=q.selectors.filter(x=>[...x.matchAll(/\.([\w-]+)/g)].every(m=>n.has(m[1])));if(s.length)o+=s.join(',')+q.toString().slice(q.toString().indexOf('{'))+'\n'}});R.walkAtRules(/^keyframes/,a=>{if(new RegExp('(?<![\\w-])'+a.params+'(?![\\w-])').test(o))o+=a+'\n'});return o};
{const s=fs.readFileSync(S+'/spinkit/examples.html','utf8'),c=fs.readFileSync(S+'/spinkit/spinkit.css','utf8');for(const x of s.split('<div class="example">').slice(1)){const h=x.slice(0,x.lastIndexOf('</div>')).replace(/<\/body>[\s\S]*/,'');await ajoute('chargement',h,':root{--sk-size:40px;--sk-color:#2b6cff}'+purge(c,h),{src:'SpinKit',par:'tobiasahlin',tags:['simple']})}}
for(let i=1;i<9;i++)await ajoute('chargement',`<div class="load${i}"><div class="loader">.</div></div>`,fs.readFileSync(`${S}/lukehaas/css/load${i}.css`,'utf8').replace(/margin: ?[\d.]+(px|em) auto/g,'margin:20px').replace(/#ffffff|#fff\b/gi,'#2b6cff'),{src:'css-loaders',par:'lukehaas'});
{const c=fs.readFileSync(S+'/threedots/dist/three-dots.css','utf8');for(const k of new Set(c.match(/\.dot-[a-z]+/g))){const h=`<div class="${k.slice(1)}"></div>`;await ajoute('chargement',h,purge(c,h),{src:'three-dots',par:'nzbin',tags:['simple']})}}
for(const w of JSON.parse(fs.readFileSync(S+'/whirl/src/whirl.config.json')).whirls){const f=`${S}/whirl/src/whirls/${w.className}.scss`;if(!fs.existsSync(f)){rate('whirl absent');continue}let c;try{c=sass.compile(f,{logger:sass.Logger.silent,loadPaths:[S+'/whirl/src/whirls',S+'/whirl/src',S+'/stub']}).css}catch(e){rate('whirl sass');if(rates['whirl sass']<3)console.log(w.className,String(e.message).slice(0,400));continue}
 const[a,b]=w.requiredElements,h=`<div class="${w.className}">${a?`${'<div>'.repeat(1)}</div>`.repeat(b||a):''}</div>`;await ajoute('chargement',h,':root{--primary:#2b6cff}'+c,{src:'whirl',par:'jh3y'})}
for(const g of fs.readdirSync(S+'/vineeth/src/loaders'))if(fs.statSync(`${S}/vineeth/src/loaders/${g}`).isDirectory())for(const f of fs.readdirSync(`${S}/vineeth/src/loaders/${g}`)){if(!f.endsWith('.css'))continue;const c=fs.readFileSync(`${S}/vineeth/src/loaders/${g}/${f}`,'utf8');await ajoute('chargement','<span class="loader"></span>',c.replace(/--color-1: ?#fff(fff)?\b/gi,'--color-1:#2b6cff'),{src:'css-loader',par:'vineethtrv',tags:[g]})}
console.log('avec chargements',out.length,JSON.stringify(rates));
/* kits */
if(fs.existsSync(S+'/kits.json'))for(const k of JSON.parse(fs.readFileSync(S+'/kits.json')))await ajoute(k.t,k.html,k.css,{src:k.src,lic:k.lic,kit:1,attr:k.attr,style:1,tags:['kit']});
fs.writeFileSync(S+'/pieces.json',JSON.stringify(out));
const n={};for(const o of out)n[o.t]=(n[o.t]||0)+1;console.log(out.length,JSON.stringify(n),JSON.stringify(rates),'octets',out.reduce((a,o)=>a+o.h.length+o.c.length,0));
