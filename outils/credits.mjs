/* Écrit credits.html et third-party-licenses.txt à partir de la bibliothèque et de credits.json.   node outils/credits.mjs */
import fs from'node:fs';
const R=new URL('../',import.meta.url),lit=f=>fs.readFileSync(new URL(f,R),'utf8'),D=JSON.parse(lit('outils/credits.json')),N={},A=new Map;let tot=0;
for(const f of fs.readdirSync(new URL('biblio/',R)))if(f!=='compte.js')new Function('range',lit('biblio/'+f))((t,l)=>{for(const p of l){const k=D.collections.find(c=>p.src===c.nom||p.src.startsWith(c.nom+' '))?.nom||D.collections.find(c=>p.src.startsWith(c.nom))?.nom;if(!k)throw Error('collection sans licence : '+p.src);N[k]=(N[k]||0)+1;tot++;if(k==='Uiverse')A.set(p.par,(A.get(p.par)||0)+1)}});
const C=D.collections.filter(c=>N[c.nom]).sort((a,b)=>N[b.nom]-N[a.nom]),e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),sans=s=>s.replace(/\s*[<(][^<>()\s]*(@|https?:)[^<>()\s]*[>)]/g,'').replace(/^[#*\s]*copyright\s*(\(c\)|©)?\s*/i,'').replace(/^©\s*/,'').trim(),bi=(fr,en)=>`<span lang="fr">${fr}</span><span lang="en">${en}</span>`,nb=n=>bi(n.toLocaleString('fr-BE'),n.toLocaleString('en-GB'));
const barre='\n\n'+'='.repeat(78)+'\n\n';
fs.writeFileSync(new URL('third-party-licenses.txt',R),`UI Shaker: third-party licences

The free pieces in biblio/ come from the projects below. They were adapted: each
piece was extracted, its styles were isolated under its own class, scripts and
outside addresses were removed, and sample words were replaced. Every piece keeps
the name of its collection and, for Uiverse, of its author.`+barre+C.map(c=>`${c.nom} (${c.lic})\n${c.gh?'https://github.com/'+c.gh+'\n':''}\n${c.texte}`).join(barre)+barre+`Fonts in polices/ and commun/ (SIL Open Font License 1.1)\n\n${D.polices.map(p=>p.nom+': '+p.cop).join('\n')}\n\n${D.ofl}\n`);
fs.writeFileSync(new URL('credits.html',R),`<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'">
<meta name="referrer" content="no-referrer">
<title>Credits, UI Shaker</title>
<meta name="description" content="The authors, projects and licences behind the free pieces of UI Shaker.">
<meta name="theme-color" content="#0a0a0c">
<link rel="icon" href="icon.svg"><link rel="stylesheet" href="credits.css"><script src="credits.js"></script>
</head><body>
<!-- écrit par outils/credits.mjs -->
<header><a href="./" id="retour"><img src="icon.svg" alt="" width="34" height="34">UI Shaker</a><div role="group" aria-label="Language"><button data-l="fr" lang="fr">FR</button><button data-l="en" lang="en">EN</button></div></header>
<main>
<h1>${bi('Crédits','Credits')}</h1>
<p>${bi(`UI Shaker est fait par Mr-Aurevo. ${nb(tot)} de ses pièces viennent de projets libres, faits par d’autres. Merci à eux.`,`UI Shaker is made by Mr-Aurevo. ${nb(tot)} of its pieces come from free projects made by other people. Thank you to them.`)}</p>
<p>${bi('Tu peux utiliser ces pièces, même dans une app payante. Garde seulement la ligne qui cite l’auteur et la licence : elle est déjà dans le code que tu copies.','You can use these pieces, even in a paid app. Just keep the line that credits the author and the licence: it is already in the code you copy.')}</p>
<p>${bi('Les styles faits ici sont libres : utilise-les où tu veux, sans citer personne. L’outil lui-même est un logiciel libre, sous licence GPL 3 ou plus récente.','The styles made here are free: use them anywhere, no credit needed. The tool itself is free software, under the GPL, version 3 or later.')} <a href="https://github.com/MrAurevo/ui-shaker">${bi('Code source','Source code')}</a></p>
<p><a href="third-party-licenses.txt">${bi('Lire le texte complet des licences','Read the full licence texts')}</a></p>
<h2>${bi('Projets','Projects')}</h2>
<div class="large"><table><thead><tr><th>${bi('Projet','Project')}</th><th>${bi('Droits','Copyright')}</th><th>${bi('Licence','Licence')}</th><th class="n">${bi('Pièces','Pieces')}</th></tr></thead><tbody>
${C.map(c=>`<tr><td>${c.gh?`<a href="https://github.com/${e(c.gh)}">${e(c.nom)}</a>`:e(c.nom)}</td><td>${e(sans(c.cop[0]))}</td><td>${e(c.lic)}</td><td class="n">${nb(N[c.nom])}</td></tr>`).join('\n')}
</tbody></table></div>
<p class="petit">${bi('Ces projets n’ont pas de lien avec UI Shaker et ne le recommandent pas. Leurs noms et leurs marques restent à eux.','These projects are not affiliated with UI Shaker and do not endorse it. Their names and trademarks remain theirs.')}</p>
<h2>${bi(`Les ${nb(A.size)} auteurs d’Uiverse`,`The ${nb(A.size)} Uiverse authors`)}</h2>
<ul>${[...A].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).map(([n,k])=>`<li>${e(n)}${k>1?` <small>${k}</small>`:''}</li>`).join('')}</ul>
<h2>${bi('Polices','Fonts')}</h2>
<p>${bi('Toutes sont sous licence libre SIL Open Font License 1.1.','All of them are under the free SIL Open Font License 1.1.')}</p>
<div class="large"><table><tbody>${D.polices.map(p=>`<tr><td>${e(p.nom)}</td><td>${e(sans(p.cop))}</td></tr>`).join('\n')}</tbody></table></div>
<h2>${bi('Tes données','Your data')}</h2>
<p>${bi('Aucun compte, aucun suivi, rien n’est envoyé. Tes mélanges et tes favoris restent dans ton navigateur ; un lien copié contient le mélange lui-même.','No account, no tracking, nothing is sent. Your mixes and favourites stay in your browser; a copied link contains the mix itself.')}</p>
<p>${bi('Le site est hébergé par GitHub Pages, qui voit les adresses IP comme tout hébergeur.','The site is hosted by GitHub Pages, which sees IP addresses like any host.')}</p>
</main></body></html>
`);
console.log(tot,'pièces',C.length,'projets',A.size,'auteurs ; sans pièce :',D.collections.filter(c=>!N[c.nom]).map(c=>c.nom).join(', ')||'aucun');
