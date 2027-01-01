/* Moteurs du mélangeur. Ces fonctions sont recopiées telles quelles dans le code exporté : chacune doit se suffire (gpu, boucle et souris compris). */
const souris={x:.5,y:.5,X:.5,Y:.5};
const coul=(h,p=2.2)=>[1,3,5].map(i=>(parseInt(h.substr(i,2),16)/255)**p);
function gpu(cv){const g=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!g)return null;
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
 const VS='#version 300 es\nin vec2 p;out vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}',FH='#version 300 es\nprecision highp float;precision highp sampler2D;in vec2 v;out vec4 o;';
 g.make=fs=>{const P=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,FH+fs]]){const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));g.attachShader(P,o)}g.bindAttribLocation(P,0,'p');g.linkProgram(P);const u={};for(let i=0,n=g.getProgramParameter(P,g.ACTIVE_UNIFORMS);i<n;i++){const a=g.getActiveUniform(P,i);u[a.name]=[g.getUniformLocation(P,a.name),a.type]}
  return (vals,cible)=>{g.useProgram(P);let t=0;for(const k in vals){const q=u[k];if(!q)continue;const[l,T]=q,x=vals[k];if(T===g.SAMPLER_2D){g.activeTexture(g.TEXTURE0+t);g.bindTexture(g.TEXTURE_2D,x);g.uniform1i(l,t++)}else if(T===g.FLOAT)g.uniform1f(l,x);else if(T===g.FLOAT_VEC2)g.uniform2fv(l,x);else if(T===g.FLOAT_VEC3)g.uniform3fv(l,x)}g.bindFramebuffer(g.FRAMEBUFFER,cible?.f||null);g.viewport(0,0,cible?.w||cv.width,cible?.h||cv.height);g.drawArrays(g.TRIANGLES,0,3)}};return g}
/* une image par rafraîchissement ; la netteté baisse seule si la carte graphique ne suit pas */
function boucle(cv,max,dessine){let t0=0,T=0,q=1,lent=0;const fixe=matchMedia('(prefers-reduced-motion:reduce)').matches;
 (function f(t){if(!cv.isConnected)return;requestAnimationFrame(f);if(!t)return;const ms=t-t0,dt=Math.min(.05,ms/1000||.016);if(t0){lent+=((ms>24?1:ms<18?-1:0)-lent)*.04;if(lent>.6&&q>.45){q-=.1;lent=0}else if(lent<-.95&&q<1){q=Math.min(1,q+.05);lent=0}}t0=t;if(!fixe)T+=dt;
  const s=Math.min(max,Math.max(devicePixelRatio||1,1))*q,w=Math.round(innerWidth*s),h=Math.round(innerHeight*s);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
  const k=1-Math.exp(-dt*3);souris.x+=(souris.X-souris.x)*k;souris.y+=(souris.Y-souris.y)*k;dessine(dt,T,s)})()}

/* 31 : nappes de lumière plissées */
function fond31(cv){const g=gpu(cv);if(!g)return;const pr=g.make(`uniform vec2 R,mo;uniform float T;uniform vec3 A,B;
void main(){vec2 q=(gl_FragCoord.xy-.5*R)/R.y*2.4;q+=(mo-.5)*vec2(-.12,.1);vec3 c=vec3(.008,.014,.019)+A*.035*exp(-dot(q,q)*.5);
 for(int i=0;i<4;i++){float f=float(i),y=q.y-.42*sin(q.x*.62+T*.11+f*1.35)-.13*sin(q.x*1.7-T*.17+f*2.1)+(f-1.5)*.4,w=.17+.1*sin(q.x*.9+f*2.4+T*.13);
  float k=y>0.?exp(-y/w)*smoothstep(0.,.018,y):0.;c+=mix(A,B,.5+.5*sin(f*2.2+q.x*.7+T*.1))*k*(.13+.09*sin(q.x*1.1+f*3.+T*.2));}
 c=max(c,0.);c=c/(1.+.42*c);c=pow(c,vec3(.86));o=vec4(c+(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5)-.5)*.012,1.);}`),A=coul('#86e9ff',1.6),B=coul('#ff8152',1.6);
 boucle(cv,1.25,(dt,T)=>pr({R:[cv.width,cv.height],mo:[souris.x,souris.y],T,A,B}))}

/* 32 : voiles de couleur très clairs */
function fond32(cv){const g=gpu(cv);if(!g)return;const pr=g.make(`uniform vec2 R,mo;uniform float T;uniform vec3 c1,c2,c3;
float n2(vec2 p){return sin(p.x*1.3+sin(p.y*1.7+T*.21))*sin(p.y*1.1-T*.17+sin(p.x*.9));}
void main(){vec2 q=(gl_FragCoord.xy-.5*R)/R.y+(mo-.5)*vec2(-.06,.05);vec2 p=q+.35*vec2(n2(q*1.1),n2(q.yx*1.3+4.));float a=.5+.5*sin(p.x*1.7+p.y*2.2+T*.16),b=.5+.5*sin(p.x*2.1-p.y*1.8-T*.13+2.),c=.5+.5*sin(p.y*3.1+p.x*.8+T*.11+4.);
 vec3 k=vec3(.93,.96,.95);k=mix(k,c1,pow(a,3.)*.72);k=mix(k,c2,pow(b,4.)*.7);k=mix(k,c3,pow(c,4.)*.62);float f=abs(fract(p.x*.55-p.y*.8+.03*T)-.5)*2.;
 k=k*(1.+.16*smoothstep(.93,1.,f))-.05*smoothstep(.93,.6,f)*smoothstep(.3,.6,f);o=vec4(k+(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5)-.5)*.008,1.);}`),C=['#ff6b4a','#48b8ff','#ffd23e'].map(h=>coul(h,1));
 boucle(cv,1.25,(dt,T)=>pr({R:[cv.width,cv.height],mo:[souris.x,souris.y],T,c1:C[0],c2:C[1],c3:C[2]}))}

/* 33 : vraie simulation de fluide, la souris remue l'encre */
function fond33(cv){const g=gpu(cv);if(!g||!g.getExtension('EXT_color_buffer_float'))return;g.getExtension('OES_texture_float_linear');
 const N='vec4 L=texture(X,v-vec2(px.x,0.)),R=texture(X,v+vec2(px.x,0.)),B=texture(X,v-vec2(0.,px.y)),U=texture(X,v+vec2(0.,px.y));',
 adv=g.make('uniform sampler2D V,S;uniform vec2 px;uniform float dt,d;void main(){o=texture(S,v-dt*texture(V,v).xy*px)/(1.+d*dt);}'),
 spl=g.make('uniform sampler2D S;uniform vec2 pt;uniform vec3 C;uniform float r,asp;void main(){vec2 p=v-pt;p.x*=asp;o=vec4(texture(S,v).xyz+exp(-dot(p,p)/r)*C,1.);}'),
 crl=g.make('uniform sampler2D X;uniform vec2 px;void main(){'+N+'o=vec4(.5*(R.y-L.y-U.x+B.x));}'),
 vor=g.make('uniform sampler2D X,V;uniform vec2 px;uniform float dt;void main(){'+N+'vec2 f=.5*vec2(abs(U.x)-abs(B.x),abs(R.x)-abs(L.x));f/=length(f)+1e-4;f*=11.*texture(X,v).x;f.y*=-1.;o=vec4(texture(V,v).xy+f*dt,0.,1.);}'),
 div=g.make('uniform sampler2D X;uniform vec2 px;void main(){'+N+'vec2 c=texture(X,v).xy;if(v.x<px.x)L.x=-c.x;if(v.x>1.-px.x)R.x=-c.x;if(v.y<px.y)B.y=-c.y;if(v.y>1.-px.y)U.y=-c.y;o=vec4(.5*(R.x-L.x+U.y-B.y));}'),
 prs=g.make('uniform sampler2D X,D;uniform vec2 px;void main(){'+N+'o=vec4((L.x+R.x+B.x+U.x-texture(D,v).x)*.25);}'),
 grd=g.make('uniform sampler2D X,V;uniform vec2 px;void main(){'+N+'o=vec4(texture(V,v).xy-.5*vec2(R.x-L.x,U.x-B.x),0.,1.);}'),
 shw=g.make('uniform sampler2D X;uniform vec2 px;uniform vec3 c1,c2,c3;void main(){'+N+'vec3 w=max(texture(X,v).rgb,0.);float m=w.r+w.g+w.b;vec3 z=w*w*w+1e-7;z/=z.r+z.g+z.b;vec3 k=c1*z.r+c2*z.g+c3*z.b;vec3 l=vec3(1.,-.6,.35);vec2 n=vec2(dot(R.rgb-L.rgb,l),dot(U.rgb-B.rgb,l));vec3 q=normalize(vec3(-n*3.2,1.));float s=dot(q,normalize(vec3(-.5,.7,.6))),h=pow(max(0.,dot(q,normalize(vec3(-.4,.6,.9)))),40.),e=smoothstep(.03,.75,m);vec3 c=mix(vec3(.004,.005,.012),k,e)*(.34+.9*s);c+=(k*.5+.5)*h*.5*e;c=pow(max(c,0.),vec3(.4545));o=vec4(c+(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5)-.5)*.012,1.);}');
 const fb=(w,h)=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);for(const[k,v]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v);g.texImage2D(g.TEXTURE_2D,0,g.RGBA16F,w,h,0,g.RGBA,g.HALF_FLOAT,null);const f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);return{t,f,w,h}},dbl=(w,h)=>{let a=fb(w,h),b=fb(w,h);return{get r(){return a},get w(){return b},sw(){[a,b]=[b,a]}}};
 const CH=[[1,0,0],[0,.55,0],[0,0,1]],sw=256,sh=160,V=dbl(sw,sh),D=dbl(1024,640),Pz=dbl(sw,sh),C=fb(sw,sh),Dv=fb(sw,sh),px=[1/sw,1/sh],K=['#ff4b1f','#ff9a2e','#123a9c'].map(h=>coul(h));let lx=.5,ly=.5,vu=0,ang=0;
 const splat=(x,y,dx,dy,c,r)=>{const asp=innerWidth/innerHeight;spl({S:V.r.t,pt:[x,y],C:[dx,dy,0],r,asp},V.w);V.sw();spl({S:D.r.t,pt:[x,y],C:c,r:r*.9,asp},D.w);D.sw()};
 addEventListener('pointermove',e=>{const x=e.clientX/innerWidth,y=1-e.clientY/innerHeight;if(vu&&cv.isConnected){const dx=x-lx,dy=y-ly,m=Math.hypot(dx,dy);if(m>.0004&&m<.4)splat(x,y,dx*2600,dy*1900,CH[Math.floor(performance.now()/900)%3].map(v=>v*Math.min(1,m*22)),.0022)}lx=x;ly=y;vu=1});
 const pas=dt=>{ang+=dt*.33;for(let i=0;i<3;i++){const a=ang*(1+i*.23)+i*2.1,b=a*1.9+i;splat(.5+.36*Math.cos(a+i),.5+.34*Math.sin(a*1.37+i*1.7),Math.cos(b)*760*dt,Math.sin(b)*760*dt,CH[i].map(v=>v*dt*1.3),.012)}
  crl({X:V.r.t,px},C);vor({X:C.t,V:V.r.t,px,dt},V.w);V.sw();div({X:V.r.t,px},Dv);for(let i=0;i<18;i++){prs({X:Pz.r.t,D:Dv.t,px},Pz.w);Pz.sw()}grd({X:Pz.r.t,V:V.r.t,px},V.w);V.sw();adv({V:V.r.t,S:V.r.t,px,dt,d:.22},V.w);V.sw();adv({V:V.r.t,S:D.r.t,px,dt,d:.3},D.w);D.sw()};
 for(let i=0;i<150;i++)pas(.033);
 boucle(cv,1,dt=>{pas(Math.min(dt,.033));shw({X:D.r.t,px:[1/1024,1/640],c1:K[0],c2:K[1],c3:K[2]})})}

/* 34 : horizon lumineux et sol qui le reflète */
function fond34(cv){const g=gpu(cv);if(!g)return;const pr=g.make(`uniform vec2 R,mo;uniform float T;uniform vec3 a,b;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
float fb(vec2 p){return ns(p)*.55+ns(p*2.6+7.)*.33;}
vec3 sky(vec2 q){float y=max(q.y,0.);vec3 c=mix(b*.62,vec3(.012,.05,.075),smoothstep(0.,.62,y));c+=a*1.25*exp(-y*7.5)*(.55+.45*exp(-q.x*q.x*2.2));c+=a*.5*exp(-dot(q*vec2(1.,1.7),q*vec2(1.,1.7))*7.);
 float f=fb(vec2(q.x*1.5+T*.02,y*6.-T*.03));c+=mix(b,a,exp(-y*4.))*.5*smoothstep(.42,.72,f)*exp(-y*2.6);
 for(int i=0;i<5;i++){float k=float(i),x=q.x-(k-2.)*.36-.09*sin(T*.13+k*2.4),w=.012+.05*h2(vec2(k,3.));c+=mix(a,b,h2(vec2(k,1.)))*.55*exp(-abs(x)/w)*exp(-y*(1.7+k*.3))*(.6+.4*sin(T*.4+k*1.7));}return c;}
void main(){vec2 q=(gl_FragCoord.xy-.5*R)/R.y;q-=(mo-.5)*vec2(.05,.03);q.y-=.13;vec3 c;
 if(q.y>0.)c=sky(q);else{float d=.16/(-q.y+.004);vec2 p=vec2(q.x*d*2.4,d*2.4+T*.12);float nr=smoothstep(26.,1.,d),e=.05,n=fb(p+T*.05),nx=fb(p+vec2(e,0.)+T*.05)-n,ny=fb(p+vec2(0.,e)+T*.05)-n;vec2 r=vec2(q.x+nx*.9*nr,-q.y+ny*1.7*nr);c=sky(abs(r)*vec2(sign(r.x),1.))*(.42+.5*exp(q.y*3.));
  vec2 g=abs(fract(p*.5)-.5);float w=.006*d;c+=a*.5*(smoothstep(w+.012,0.,.5-g.y)*exp(-d*.12)+.45*smoothstep(w+.008,0.,.5-g.x)*exp(-d*.15));}
 c*=1.-.35*dot(q*.8,q*.8);c=c/(1.+.5*c);c=pow(max(c,0.),vec3(.4545));o=vec4(c+(h2(gl_FragCoord.xy+fract(T))-.5)*.012,1.);}`),a=coul('#ffb07a'),b=coul('#2f8fae');
 boucle(cv,1.25,(dt,T)=>pr({R:[cv.width,cv.height],mo:[souris.x,1-souris.y],T,a,b}))}

/* 35 : un rayon blanc entre dans le prisme et ressort en couleurs */
function fond35(cv){const g=gpu(cv);if(!g)return;const pr=g.make(`uniform vec2 R,mo;uniform float T,sc;
float h2(vec2 p){p=fract(p*vec2(.1031,.11369));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
float fb(vec2 p){return ns(p)*.55+ns(p*2.1+7.)*.29+ns(p*4.3+3.)*.16;}
float sg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,e=b-a;return length(q-e*clamp(dot(q,e)/dot(e,e),0.,1.));}
vec3 sp(int i){return i==0?vec3(1.,.06,.09):i==1?vec3(1.,.3,.02):i==2?vec3(1.,.75,.05):i==3?vec3(.1,.95,.3):i==4?vec3(.05,.6,1.):vec3(.5,.22,1.);}
float tri(vec2 p,float r){const float k=1.7320508;p.x=abs(p.x)-r;p.y=p.y+r/k;if(p.x+k*p.y>0.)p=vec2(p.x-k*p.y,-k*p.x-p.y)*.5;p.x-=clamp(p.x,-2.*r,0.);return -length(p)*sign(p.y);}
void main(){vec2 S=R/sc,p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/sc,P=S*vec2(.36,.52);float PR=min(S.x*.115,S.y*.2),hz=fb(p*.004+vec2(T*.03,-T*.02));vec3 c=vec3(.0025,.003,.007)+vec3(.012,.016,.03)*exp(-length(p-P)/380.)*(.4+hz);
 vec2 en=P+vec2(-PR*.42,PR*.12),ex=P+vec2(PR*.44,PR*.1);float d=sg(p,vec2(-30.,P.y+PR*.9),en);c+=vec3(1.,.98,.95)*(1.3*smoothstep(3.2,.4,d)+.3*exp(-d/6.)+.07*exp(-d/46.)*(.5+hz));
 for(int i=0;i<6;i++){float f=float(i);vec3 k=sp(i);vec2 a=ex+vec2(f*.6,(f-2.5)*PR*.055),e=vec2(S.x+60.,S.y*(.06+f*.176));c+=k*.35*smoothstep(3.,.5,sg(p,en,a));float t=clamp((p.x-a.x)/(e.x-a.x),0.,1.);d=sg(p,a,e);float w=mix(1.4,4.6,t),fl=.8+.2*sin(length(p-a)*.045-T*3.4+f);c+=k*fl*(1.15*smoothstep(w+1.,w-1.,d)+.32*exp(-d/(5.+10.*t))+.05*exp(-d/60.)*(.4+hz));}
 float an=.05*sin(T*.35)+(mo.x-.5)*.16;vec2 q=p-P;q.y=-q.y;q=mat2(cos(an),-sin(an),sin(an),cos(an))*q;float r=PR*.86,t0=tri(q,r)-7.;
 if(t0<2.){vec2 e=vec2(1.,0.),n=vec2(tri(q+e.xy,r)-tri(q-e.xy,r),tri(q+e.yx,r)-tri(q-e.yx,r))*.5;float b=smoothstep(-26.,0.,t0),al=smoothstep(1.,-1.,t0),l=dot(n,normalize(vec2(-.5,.8)));vec3 film=.5+.5*cos(6.283*(vec3(0.,.33,.67)+q.x*.004+q.y*.006+T*.05));
  vec3 m=c*(1.05+.2*b)+vec3(.018,.024,.036)+film*(.02+.1*b*b)+vec3(.9,.95,1.)*b*b*(.12+.6*max(l,0.))+film*.4*pow(b,3.)*max(-l,0.);m+=vec3(1.)*(.85*exp(-abs(t0+2.)/1.3)*(.35+.65*abs(l))+.16*exp(-abs(t0+27.)/1.2));c=mix(c,m,al);}
 c=max(c,0.);c=c/(1.+.38*c);c=pow(c,vec3(.4545));o=vec4(c+(h2(gl_FragCoord.xy+fract(T)*61.)-.5)*.011,1.);}`);
 boucle(cv,1.5,(dt,T,sc)=>pr({R:[cv.width,cv.height],mo:[souris.x,souris.y],T,sc}))}

/* vraie déformation du fond sur les bords d'un panneau de verre */
function lentille(e){const w=e.offsetWidth,h=e.offsetHeight;if(w<8||h<8)return;const r=Math.min(parseFloat(getComputedStyle(e).borderTopLeftRadius)||0,h/2,w/2),c=document.createElement('canvas'),x=c.getContext('2d'),b=Math.min(28,h/2.4);c.width=w;c.height=h;const d=x.createImageData(w,h),a=d.data;
 for(let Y=0;Y<h;Y++)for(let X=0;X<w;X++){const o=(Y*w+X)*4;a[o]=a[o+1]=a[o+2]=128;a[o+3]=255;const px=X-w/2+.5,py=Y-h/2+.5,qx=Math.abs(px)-w/2+r,qy=Math.abs(py)-h/2+r,mx=Math.max(qx,0),my=Math.max(qy,0),l=Math.hypot(mx,my),s=r-(l+Math.min(Math.max(qx,qy),0)),k=s>0&&s<b?(1-s/b)**2:0;if(!k)continue;let nx=0,ny=0;if(l>0){nx=mx/l;ny=my/l}else if(qx>qy)nx=1;else ny=1;a[o]=128-127*k*nx*Math.sign(px);a[o+1]=128-127*k*ny*Math.sign(py)}
 x.putImageData(d,0,0);document.querySelector('#lentille')?.remove();document.body.insertAdjacentHTML('beforeend',`<svg id="lentille" width="0" height="0" style="position:absolute"><filter id="verre" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceGraphic" stdDeviation="7" result="s"/><feImage href="${c.toDataURL()}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="m"/><feDisplacementMap in="s" in2="m" scale="90" xChannelSelector="R" yChannelSelector="G"/></filter></svg>`);e.style.backdropFilter='url(#verre) saturate(1.4)'}
