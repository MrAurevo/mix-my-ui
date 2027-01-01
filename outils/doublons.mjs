/* Cherche, rayon par rayon, les numéros de la fabrique qui refont un dessin déjà vu (même à une couleur près).
   Écrit commun/doublons.js. À relancer après tout changement de forme :  node outils/doublons.mjs */
import fs from'fs';import vm from'vm';import path from'path';import{fileURLToPath}from'url';import{Worker,isMainThread,parentPort,workerData}from'worker_threads';
const ici=fileURLToPath(import.meta.url),racine=path.join(path.dirname(ici),'..');
if(!isMainThread){
 const page=fs.readFileSync(path.join(racine,'index.html'),'utf8'),F=[...page.matchAll(/script src="(commun\/[^"]+)"/g)].map(m=>m[1]).filter(f=>!/assemble|apps|\/plus\.js|doublons/.test(f)),x={console,performance,window:{},document:{}};
 vm.createContext(x);vm.runInContext(F.map(f=>fs.readFileSync(path.join(racine,f),'utf8')).join('\n')+';globalThis.U=USINE',x);const U=x.U;
 parentPort.on('message',t=>{if(!t)return parentPort.close();if(t==='?')return parentPort.postMessage(Object.keys(U.DESSIN));
  const L=U.liste(t),garde=new Set(L.map(q=>+q.id.slice(1))),d=[];let n=0,faux=[];
  for(let i=1;i<=U.max(t);i++)if(!garde.has(i)){d.push((i-n).toString(36));n=i}
  for(const i of garde){const r=U.DESSIN[t](U.style(i)),s=r[1]+(r[2]||'');if(/undefined|NaN|\[object|=>/.test(s)||s.split('{').length!==s.split('}').length||!r[3]&&!L.find(q=>q.id==='u'+i).forme)faux.push('u'+i+' '+r[0])}
  parentPort.postMessage({t,n:L.length,d:d.join(' '),faux})});
}else{
 const N=4,W=Array.from({length:N},()=>new Worker(ici)),R={};let file;
 file=await new Promise(ok=>{W[0].once('message',ok);W[0].postMessage('?')});const tous=[...file];file.sort(t=>t==='jauge'?-1:0);
 await Promise.all(W.map(w=>new Promise(ok=>{const suite=()=>{const t=file.shift();if(t)w.postMessage(t);else{w.postMessage(null);ok()}};w.on('message',r=>{R[r.t]=r;console.log(r.t.padEnd(13),r.n,r.faux.length?'À REVOIR '+r.faux.slice(0,3).join(' ; '):'ok');suite()});suite()})));
 fs.writeFileSync(path.join(racine,'commun/doublons.js'),`/* Écrit par outils/doublons.mjs : numéros à sauter dans chaque rayon (écarts en base 36). */\nconst DOUBLES=${JSON.stringify(Object.fromEntries(tous.map(t=>[t,R[t].d])))};\n`);
 console.log('total',tous.reduce((a,t)=>a+R[t].n,0))}
