/* Couleur au choix : repeint le CSS d'une pièce autour d'une couleur donnée, et garde les textes lisibles. */
const REPEINT=(()=>{
const NOMSC={red:'ff0000',blue:'0000ff',green:'008000',yellow:'ffff00',orange:'ffa500',purple:'800080',pink:'ffc0cb',cyan:'00ffff',aqua:'00ffff',magenta:'ff00ff',lime:'00ff00',teal:'008080',navy:'000080',royalblue:'4169e1',dodgerblue:'1e90ff',tomato:'ff6347',crimson:'dc143c',gold:'ffd700',indigo:'4b0082',violet:'ee82ee',brown:'a52a2a',salmon:'fa8072',coral:'ff7f50',turquoise:'40e0d0',skyblue:'87ceeb',hotpink:'ff69b4',deeppink:'ff1493',limegreen:'32cd32',seagreen:'2e8b57',darkblue:'00008b',darkgreen:'006400',darkred:'8b0000',white:'ffffff',black:'000000'};
const h2=x=>Math.round(Math.max(0,Math.min(255,x))).toString(16).padStart(2,'0');
const lit=h=>{h=h.replace(/^(#|%23)/,'');if(h.length<5)h=[...h].map(x=>x+x).join('');return[0,2,4].map(i=>parseInt(h.substr(i,2),16)).concat(h.length===8?parseInt(h.slice(6),16)/255:1)};
const hsl=([r,g,b])=>{r/=255;g/=255;b/=255;const M=Math.max(r,g,b),m=Math.min(r,g,b),c=M-m,L=(M+m)/2;let H=!c?0:M===r?(g-b)/c:M===g?2+(b-r)/c:4+(r-g)/c;return{h:((H*60)%360+360)%360,s:c?c/(1-Math.abs(2*L-1)):0,l:L,c}};
const rgb=(h,s,l)=>{h=((h%360)+360)%360;const f=n=>{const k=(n+h/30)%12;return 255*(l-s*Math.min(l,1-l)*Math.max(-1,Math.min(k-3,9-k,1)))};return[f(0),f(8),f(4)]};
const lum=c=>{const[r,g,b]=c.slice(0,3).map(v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};
const con=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const ecart=(a,b)=>Math.abs((a-b+540)%360-180);
/* tout en hexadécimal : rgb(), hsl() et noms anglais des bibliothèques libres */
const hexa=css=>css.replace(/rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)(?:\s*[,/]\s*([\d.]+)(%?))?\s*\)/gi,(t,r,g,b,a,p)=>'#'+h2(r)+h2(g)+h2(b)+(a==null?'':h2(a*(p?2.55:255))))
 .replace(/hsla?\(\s*([\d.]+)(?:deg)?[\s,]+([\d.]+)%[\s,]+([\d.]+)%(?:\s*[,/]\s*([\d.]+)(%?))?\s*\)/gi,(t,h,s,l,a,p)=>'#'+rgb(+h,s/100,l/100).map(h2).join('')+(a==null?'':h2(a*(p?2.55:255))))
 .replace(/([:\s,(])([a-z]+)(?=[\s,;)}!]|$)/gi,(t,a,n)=>NOMSC[n.toLowerCase()]&&!/white|black/i.test(n)?a+'#'+NOMSC[n.toLowerCase()]:t);
const HEX=/(#|%23)([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![0-9a-z_-])/gi;
/* gris, ou presque noir, ou presque blanc : c'est de l'encre ou du papier, on n'y touche pas */
const encre=q=>q.c<.07||q.s<.12||((q.l<.25||q.l>.9)&&q.c<.14);
/* les couleurs qui comptent, de la plus présente à la moins présente */
function groupes(css){const G=[];let gris=null;
 for(const m of css.matchAll(/([a-z-]+)\s*:\s*((?:url\("[^"]*"\)|"[^"]*"|[^;{}"])*)/gi)){const p=m[1],w=/^background/.test(p)?4:/^(color|fill|stroke|border|outline)/.test(p)?1.2:/shadow/.test(p)?.3:.8,avant=css.slice(Math.max(0,m.index-160),m.index),ouvre=avant.lastIndexOf('{'),sel=avant.slice(avant.lastIndexOf('}',ouvre)+1,ouvre),k=/:hover|:active|:focus/.test(sel)?.3:1;
  for(const x of m[2].matchAll(HEX)){const c=lit(x[2]),q=hsl(c);if(c[3]<.12)continue;
   if(encre(q)){if(w===4&&k===1&&c[3]>.6&&!gris)gris={h:q.h,s:q.s,l:q.l,c};continue}
   const v=w*k*c[3]*(.25+q.c);let g=G.find(g=>ecart(g.h,q.h)<28);if(!g)G.push(g={h:q.h,v:0,top:0});g.v+=v;if(v>g.top){g.top=v;g.h=q.h;g.s=q.s;g.l=q.l}}}
 G.sort((a,b)=>b.v-a.v);return{G,gris}}
const vers=(q,s,t,fort)=>{const S=fort?Math.min(1,q.s*(s.s?t.s/s.s:1)):q.s,L=!fort?q.l:q.l<=s.l?q.l*(t.l/Math.max(.01,s.l)):1-(1-q.l)*((1-t.l)/Math.max(.01,1-s.l));return rgb(t.h+(fort?0:0)+((q.h-s.h+540)%360-180),S,Math.max(0,Math.min(1,L)))};
/* cibles : [principale, deuxième, troisième] */
function peint(css,cibles,textes=true){cibles=cibles.filter(Boolean).map(c=>hsl(lit(c)));if(!cibles.length)return css;css=hexa(css);const{G,gris}=groupes(css),neutre=!G.length&&gris;if(!G.length&&!gris)return css;
 const S=neutre?[gris]:G,duo=S.map((s,i)=>[s,i===0?cibles[0]:cibles[i]||{h:cibles[0].s<.08?s.h:cibles[0].h+(s.h-S[0].h),s:s.s,l:s.l}]);
 const conv=(t,d,h)=>{const c=lit(h),q=hsl(c);let r;
  if(neutre){if(Math.abs(q.l-gris.l)>.14||c[3]<.5)return t;r=rgb(cibles[0].h,cibles[0].s,Math.max(0,Math.min(1,cibles[0].l+(q.l-gris.l))))}
  else{if(q.c<.045||q.s<.08||(encre(q)&&(q.l<.25)))return t;let b=duo[0],e=999;for(const x of duo){const k=ecart(x[0].h,q.h);if(k<e){e=k;b=x}}r=vers(q,b[0],b[1],e<50)}
  return d+r.map(h2).join('')+(c[3]<1?h2(c[3]*255):'')};
 const neuf=css.replace(HEX,conv);if(!textes)return neuf;
 /* un texte posé sur un aplat devenu trop clair ou trop foncé passe en noir ou en blanc */
 const A=css.split('}'),B=neuf.split('}');if(A.length!==B.length)return neuf;
 const plein=v=>{const l=[...v.matchAll(HEX)].map(x=>lit(x[2])).filter(c=>c[3]>.55);return l.length?[0,1,2].map(i=>l.reduce((a,c)=>a+c[i],0)/l.length):null};
 let mA=null,mB=null;
 return B.map((r,i)=>{const fa=A[i].match(/[;{]\s*background(?:-color)?\s*:\s*((?:url\("[^"]*"\)|[^;])*)/),fb=r.match(/[;{]\s*background(?:-color)?\s*:\s*((?:url\("[^"]*"\)|[^;])*)/),a=fa&&!/light-dark|url\(/.test(fa[1])&&plein(fa[1]),b=fb&&a&&plein(fb[1]);if(a&&b&&!mA){mA=a;mB=b}
  const x=a&&b?a:null,y=b||null;if(!x)return r;
  return r.replace(/([;{]\s*color\s*:\s*)(#[0-9a-f]{3,8}|white|black)/i,(t,p,c)=>{const n=lit(NOMSC[c.toLowerCase()]||c),av=A[i].match(/[;{]\s*color\s*:\s*(#[0-9a-f]{3,8}|white|black)/i),n0=av?lit(NOMSC[av[1].toLowerCase()]||av[1]):n;return con(n,y)>=Math.min(3.4,con(n0,x))?t:p+(con([255,255,255],y)>=con([20,22,28],y)?'#ffffff':'#14161c')})}).join('}')}
const principale=css=>{const{G,gris}=groupes(hexa(css)),s=G[0]||gris;return s?'#'+rgb(s.h,s.s,s.l).map(h2).join(''):null};
/* les trois couleurs d'un style de la fabrique : la première imposée, les autres gardent leur écart si on ne les donne pas */
const trio=(d,v)=>{const o=d.map(c=>hsl(lit(c))),t=hsl(lit(v[0]));return d.map((c,i)=>v[i]||(o[i].s<.1||t.s<.08?c:'#'+rgb(t.h+(o[i].h-o[0].h),o[i].s,o[i].l).map(h2).join('')))};
/* clarté moyenne des grands aplats, de 0 à 1 */
const clarte=css=>{let s=0,n=0;for(const m of hexa(css).matchAll(/background(?:-color|-image)?\s*:\s*((?:url\("[^"]*"\)|[^;}])*)/g))for(const x of m[1].replace(/url\("[^"]*"\)/g,'').matchAll(HEX)){const c=lit(x[2]);if(c[3]<.5)continue;s+=lum(c)*c[3];n+=c[3]}return n?s/n:null};
/* du code quelconque (fond animé) : on ne change que la teinte, la clarté reste */
const teinte=(code,hex)=>{const q=hsl(lit(hex)),G=[];for(const m of code.matchAll(HEX)){const c=hsl(lit(m[2]));if(c.c<.07)continue;let g=G.find(g=>ecart(g.h,c.h)<28);if(!g)G.push(g={h:c.h,v:0});g.v+=c.c}if(!G.length)return code;G.sort((a,b)=>b.v-a.v);return code.replace(HEX,(t,p,h)=>{const v=lit(h),c=hsl(v);if(c.c<.02)return t;return p+rgb(q.s<.08?c.h:q.h+((c.h-G[0].h+540)%360-180)*.2,q.s<.08?c.s*.12:c.s,c.l).map(h2).join('')+(v[3]<1?h2(v[3]*255):'')})};
const colore=css=>groupes(hexa(css)).G.length>0;
return{peint,principale,trio,clarte,teinte,colore,hsl,lit,con,lum,hex:(h,s,l)=>'#'+rgb(h,s,l).map(h2).join('')}})();
