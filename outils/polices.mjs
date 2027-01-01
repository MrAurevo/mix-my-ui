/* Télécharge les polices (sous-ensembles latin et latin étendu) dans polices/ et écrit polices/polices.css.  node outils/polices.mjs */
import fs from'node:fs';
const R=new URL('../',import.meta.url),P=new Function(fs.readFileSync(new URL('commun/pieces.js',R),'utf8').match(/const POLICES=\{.*?\};/s)[0]+'return POLICES')();
const UA={'user-agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36'};
const r=await fetch('https://fonts.googleapis.com/css2?'+Object.values(P).map(p=>'family='+p).join('&')+'&display=swap',{headers:UA});if(!r.ok)throw Error(r.status);
const css=await r.text(),D=new URL('polices/',R);fs.rmSync(D,{recursive:true,force:true});fs.mkdirSync(D);
let out='/* Polices libres (licence OFL), servies par le site : rien ne part chez Google. Écrit par outils/polices.mjs */\n';const vu=new Map,no={};let tot=0;
for(const[,sub,bloc]of css.matchAll(/\/\* ([\w-]+) \*\/\s*(@font-face \{[^}]*\})/g)){if(sub!=='latin'&&sub!=='latin-ext')continue;
 const u=bloc.match(/url\((.*?)\)/)[1],fam=bloc.match(/font-family: '(.*?)'/)[1];let n=vu.get(u);
 if(!n){const k=fam.toLowerCase().replace(/ /g,'-')+'-'+sub;no[k]=(no[k]||0)+1;n=k+(no[k]>1?'-'+no[k]:'')+'.woff2';vu.set(u,n);const b=Buffer.from(await(await fetch(u)).arrayBuffer());tot+=b.length;fs.writeFileSync(new URL(n,D),b)}
 out+=bloc.replace(u,n).replace(/\s+/g,' ')+'\n'}
fs.writeFileSync(new URL('polices.css',D),out);console.log(vu.size,'fichiers',Math.round(tot/1024),'Ko');
