"""Étape 3 : affiche chaque pièce sur fond clair puis sombre, mesure sa taille, sa couleur, et ce qu'on en voit.
   doux.sh python navigateur.py mesure.py <dossier des sources>   ->  mesures.json"""
import sys,json,io,asyncio,time,colorsys
import numpy as np
from PIL import Image
from playwright.async_api import async_playwright
S=sys.argv[1];P=json.load(open(S+"/pieces.json",encoding="utf8"));t0=time.time()
C,L,CW,CH=6,4,200,200;N=C*L;PX,PY=C*CW,L*CH
COQUE="""<!doctype html><meta charset=utf-8><style>html,body{margin:0;overflow:hidden;background:var(--f)}#g{display:grid;grid-template-columns:repeat(%d,%dpx)}#g>div{width:%dpx;height:%dpx;overflow:hidden;contain:strict;position:relative}</style><div id=g></div>"""%(C,CW,CW,CH)
POSE="""async L=>{const g=document.getElementById('g');g.replaceChildren();document.querySelectorAll('.prop').forEach(x=>x.remove());const R=[];
const pr=L.flatMap(p=>p.c.match(/@property[^{]+{[^}]*}/g)||[]);if(pr.length){const s=document.createElement('style');s.className='prop';s.textContent=pr.join('');document.head.append(s)}
for(const p of L){const c=document.createElement('div');g.append(c);const s=c.attachShadow({mode:'open'}),fond=p.t==='fond';
let h=p.h.replaceAll('§','-m').replaceAll('~V','60').replaceAll('data-c=""',"data-c checked");h=h.replace(/¤(\\d)?/g,(t,i)=>i==null?'Nettoyer':['Calme','Normal','À fond'][i]||'Autre');
if(p.attr)h=`<div class="${p.id}" ${p.attr}>${h}</div>`;
s.innerHTML=`<style>.pl :where(:not(svg,svg *)){all:revert}.pl{position:absolute;left:0;top:0;transform-origin:0 0;font:400 16px/1.5 "Segoe UI",sans-serif;color:light-dark(#14161c,#fff);width:${fond?'600px;height:400px':p.t==='jauge'||p.t==='slider'?'280px!important':'max-content'};--mot:'Nettoyer'}${fond?'.pl>*{width:100%;height:100%}':''}</style><style>${p.c}</style><div style="position:absolute;left:0;top:0;width:2000px;height:2000px"><div class="pl ${p.id}">${h}</div></div>`;R.push(s.lastChild.firstChild)}
await new Promise(r=>setTimeout(r,40));for(const e of R)for(const a of e.getRootNode().getAnimations()){try{const t=a.effect.getComputedTiming();a.pause();a.currentTime=(t.delay||0)+(+t.duration||0)*.4}catch{}}
const M=R.map((e,i)=>{const o=e.getBoundingClientRect();let x=1e9,y=1e9,X=-1e9,Y=-1e9;for(const n of[...e.querySelectorAll('*')]){if(n.closest('svg')&&n.nodeName!=='svg')continue;const r=n.getBoundingClientRect();if(!r.width||!r.height||r.width>4000)continue;const q=getComputedStyle(n);if(q.visibility==='hidden'||q.opacity==='0')continue;x=Math.min(x,r.left);y=Math.min(y,r.top);X=Math.max(X,r.right);Y=Math.max(Y,r.bottom)}
 if(X<x)return{w:0,h:0};if(L[i].t==='fond'){x=y=0;X=600;Y=400;x+=o.left;X+=o.left;y+=o.top;Y+=o.top}const w=X-x,h=Y-y;return{w:Math.round(w),h:Math.round(h),x:Math.round(x-o.left),y:Math.round(y-o.top)}});
R.forEach((e,i)=>{const m=M[i];if(!m.w)return;const k=Math.min(L[i].t==='fond'?9:1,176/m.w,176/m.h);e.style.transform=`translate(${100-(m.x+m.w/2)*k}px,${100-(m.y+m.h/2)*k}px) scale(${k})`;m.k=k});return M}"""
import os
FIN=json.load(open(S+'/mesures.json')) if os.path.exists(S+'/mesures.json') else {}
TOT=len(P);P=[p for p in P if p['id'] not in FIN]   # reprend où on s'est arrêté
def stats(im,fd):
    a=im.astype(np.int16);d=np.abs(a-np.array(fd)).max(2)>14;n=d.mean();o={"n":round(float(n),4)}
    v=a[d]
    if len(v):
        o["l"]=round(float((v@[.299,.587,.114]).mean())/255,3)
        s=v[::7]/255.;hsv=np.array(Image.fromarray((s.reshape(-1,1,3)*255).astype(np.uint8)).convert("HSV")).reshape(-1,3)
        k=(hsv[:,1]>70)&(hsv[:,2]>60);o["sat"]=round(float(k.mean()),3)
        if k.sum():
            b=np.bincount((hsv[k,0]//8).astype(int),minlength=32);o["t"]=int(b.argmax()*8+4)*360//256
            o["nt"]=int((b>k.sum()*.08).sum())
    return o,d
async def main():
    q=[P[i:i+N] for i in range(0,len(P),N)];q.reverse()
    async with async_playwright() as p:
        b=await p.chromium.connect_over_cdp("http://127.0.0.1:9377");pages=[g for c in b.contexts for g in c.pages][:8]
        async def boucle(g):
            await asyncio.sleep(0)
            await g.set_viewport_size({"width":PX,"height":PY});await g.set_content(COQUE)
            while q and time.time()-t0<float(sys.argv[2] if len(sys.argv)>2 else 240):
                lot=q.pop();t1=time.time()
                try:
                    M=await asyncio.wait_for(g.evaluate(POSE,lot),12);ims=[];t2=time.time()
                    for f,sch in(("#ffffff","light"),("#14161c","dark")):
                        await g.evaluate("([f,s])=>{document.documentElement.style.setProperty('--f',f);document.documentElement.style.colorScheme=s}",[f,sch]);await asyncio.sleep(.05)
                        ims.append(np.array(Image.open(io.BytesIO(await g.screenshot(type="png",timeout=9000))).convert("RGB")))
                    t3=time.time()
                    for i,x in enumerate(lot):
                        r,c=divmod(i,C);z=(slice(r*CH,r*CH+CH),slice(c*CW,c*CW+CW));m=M[i]
                        m["c"],d=stats(ims[0][z],(255,255,255));m["s"],_=stats(ims[1][z],(20,22,28))
                        # empreinte : image réduite sur fond clair, pour repérer les quasi-doublons
                        m["e"]=np.array(Image.fromarray(ims[0][z]).resize((12,12),Image.BOX)).astype(int).reshape(-1).tolist()
                        FIN[x["id"]]=m
                    print(len(FIN),'pose',round(t2-t1,1),'photo',round(t3-t2,1),'calcul',round(time.time()-t3,1),flush=True)
                except Exception as e:
                    print('RATE',len(lot),lot[0]['id'],repr(e)[:150],flush=True)
                    if len(lot)>1:q.extend([lot[:len(lot)//2],lot[len(lot)//2:]])
                    else:FIN[lot[0]["id"]]={"err":str(e)[:120]}
                    await g.goto("about:blank",timeout=8000);await g.set_content(COQUE)
        await asyncio.gather(*[boucle(g) for g in pages])
try:asyncio.run(main())
finally:
    json.dump(FIN,open(S+"/mesures.json","w"));print(len(FIN),"sur",TOT,"en",round(time.time()-t0),"s, erreurs",sum("err" in m for m in FIN.values()))
