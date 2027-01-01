/* Vérifie l'anglais : passe toutes les pièces et toutes les apps d'exemple, et liste les textes sans traduction.   node outils/langue.mjs */
import fs from'fs';import vm from'vm';import path from'path';import{fileURLToPath}from'url';
const R=path.join(path.dirname(fileURLToPath(import.meta.url)),'..')+'/',page=fs.readFileSync(R+'index.html','utf8'),F=[...page.matchAll(/script src="([^"]+)"/g)].map(m=>m[1]).filter(f=>!/\/plus\.js$/.test(f));
const x={console,performance,window:{},document:{}};vm.createContext(x);const B=fs.readdirSync(R+'biblio').filter(f=>/\.js$/.test(f)&&f!=='compte.js').map(f=>'biblio/'+f);
vm.runInContext([...F,...B].map(f=>fs.readFileSync(R+f,'utf8')).join('\n')+`;LG='en';globalThis.X={USINE,BIBLIO,TOUT,CATS,NOMS,APPS,MANQUE,DICO,TRX,TX,enHTML,enCSS,appli,INCONNUS}`,x);
const{USINE:U,BIBLIO,TOUT,CATS,NOMS,APPS,MANQUE,DICO,TRX,TX,enHTML,enCSS,appli,INCONNUS}=x.X,noms=new Set,ok=s=>{if(!DICO.r.has(s))noms.add(s)};
for(const[,n]of TOUT)ok(n);for(const k of CATS)ok(k[1]);for(const n of Object.values(NOMS))ok(n);for(const f of U.familles)ok(f);for(const m of fs.readFileSync(R+"commun/plus.js","utf8").match(/SONS=\{([^}]*)\}/)[1].matchAll(/["']([^"']+)["']/g))ok(m[1]);
const css=new Set,exemples=[];
for(const t in U.DESSIN)for(const q of U.liste(t)){if(q.forme)ok(q.forme);const nm=TRX(q.nom);if(Math.random()<.0004)exemples.push(nm);const r=U.DESSIN[t](U.style(+q.id.slice(1)));if(r[2])enHTML(r[2],'p',t);for(const m of enCSS(r[1]).matchAll(/content:"([^"\\]*[A-Za-zÀ-ÿ]{2}[^"\\]*)"/g))css.add(m[1])}
for(const a in APPS){appli(a);TX(APPS[a].nom);TX(APPS[a].titre,a);for(const e of APPS[a].ecrans)TX(e[0],a);for(const v of APPS[a].vues)v()}
const fr=new Set;for(const t in BIBLIO)for(const p of BIBLIO[t].values())for(const s of[...enHTML(p.h,'b').matchAll(/>([^<>]+)</g)].map(m=>m[1]))if(/[éèêàùçœ]|\b(utilisés|libres|Terminé|Disque|Chercher|Nettoy|Mise)\b/i.test(s))fr.add(s.trim());
console.log('Noms sans anglais :',[...noms].join(' | ')||'aucun');console.log('Mots posés par le CSS :',[...css].join(' | '));console.log('Textes laissés tels quels ('+MANQUE.size+') :\n'+[...MANQUE].join(' | '));console.log('Français restant dans la bibliothèque :',[...fr].join(' | ')||'aucun');
console.log('Mots de description inconnus :',[...INCONNUS].map(x=>x.join(' < ')).join(' | ')||'aucun');console.log('Exemples :\n'+exemples.join('\n'));
