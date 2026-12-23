import math,random,sys
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import RecordingPen
from shapely.geometry import Polygon,LineString,MultiPolygon,box
from shapely.ops import unary_union
from shapely import affinity as A
f=TTFont('logo.woff2');gs=f.getGlyphSet();cm=f.getBestCmap();U=f['head'].unitsPerEm;Q=.42
def glifo(ch):
    p=RecordingPen();gs[cm[ord(ch)]].draw(p);R=[];c=[]
    for op,a in p.value:
        if op=='moveTo':c=[a[0]]
        elif op=='lineTo':c.append(a[0])
        elif op=='closePath':R.append(c)
    P=[Polygon(c).buffer(0) for c in R if len(c)>2];P.sort(key=lambda q:-q.area);s=P[0]
    for q in P[1:]: s=s.difference(q) if P[0].contains(q.representative_point()) and s.contains(q.representative_point()) else s.union(q)
    return A.scale(s,1000/U,-1000/U,origin=(0,0)),gs[cm[ord(ch)]].width*1000/U
def partes(g): return [g] if isinstance(g,Polygon) else [x for x in getattr(g,'geoms',[]) if isinstance(x,Polygon)]
def d(g,casas=0):
    o=''
    for p in partes(g):
        if p.area<40:continue
        for r in[p.exterior,*p.interiors]:
            c=[(round(x*Q),round(y*Q)) for x,y in r.coords[:-1]];o+='M'+' '.join(f'{x} {y}' if i==0 else f'L{x} {y}' for i,(x,y) in enumerate(c))+'z'
    return o.replace(' L','L').replace(' -','-')
def onda(x0,x1,y,a,l,f0=0,base=2000):
    n=int((x1-x0)/14)+1;return Polygon([(x0,base)]+[(x0+(x1-x0)*i/n,y+a*math.sin((x0+(x1-x0)*i/n)/l*2*math.pi+f0)) for i in range(n+1)]+[(x1,base)])
def linha(txt,x,y,esc,bal,dx=-8):
    # devolve as letras já no lugar, cada uma com o seu balanço
    L=[]
    for i,ch in enumerate(txt):
        if ch==' ':x+=170*esc;continue
        g,w=glifo(ch);k=esc*bal[i][2];g=A.scale(g,k,k,origin=(0,0));g=A.rotate(g,bal[i][1],origin=(w*k/2,-300*k));L.append((ch,A.translate(g,x,y+bal[i][0]*esc)));x+=(w+dx)*k
    return L,x
def boia(x,y,r):
    s='<g stroke="#4a2410" stroke-width="%d">'%round(r*.24)+f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.0f}" fill="#fff6e2"/>'
    for k in range(4):
        a=k*math.pi/2+.4;b=a+.75;R=r;q=r*.36
        s+=f'<path stroke="none" fill="#f0562f" d="M{x+R*math.cos(a):.0f} {y+R*math.sin(a):.0f}A{R:.0f} {R:.0f} 0 0 1 {x+R*math.cos(b):.0f} {y+R*math.sin(b):.0f}L{x+q*math.cos(b):.0f} {y+q*math.sin(b):.0f}A{q:.0f} {q:.0f} 0 0 0 {x+q*math.cos(a):.0f} {y+q*math.sin(a):.0f}z"/>'
    return s+f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.0f}" fill="none"/><circle cx="{x:.0f}" cy="{y:.0f}" r="{r*.38:.0f}" fill="#2aa3b3"/></g>'
def monta(linhas,arq,extra=''):
    random.seed(5);corpo='';boias='';todas=[]
    for letras,agua,amp,comp,base in linhas:
        G=[]
        for ch,g in letras:
            if ch=='i':
                ps=sorted(partes(g),key=lambda q:q.bounds[1]);p=ps[0];c=p.centroid;boias+=boia(c.x,c.y-8,(p.bounds[2]-p.bounds[0])*.62);g=unary_union(ps[1:])
            G.append(g)
        F=unary_union(G);x0,y0,x1,y1=F.bounds
        prof=[A.translate(F,0,k) for k in range(0,47,6)];E=unary_union(prof)           # lado da letra
        C=unary_union([E.buffer(24,join_style=2,mitre_limit=2.2)]);C=unary_union([Polygon(p.exterior,[r for r in p.interiors if Polygon(r).area>1500]) for p in partes(C)])
        W=onda(x0-60,x1+60,agua,amp,comp);W2=onda(x0-60,x1+60,agua+amp*1.6,amp,comp)
        seco=F.difference(W);mol=F.intersection(W);esp=F.intersection(W.difference(W2))
        Es=E.difference(F);
        # veios da madeira e brilho no alto
        V=[]
        for g in G:
            a,b,c2,e=g.bounds;h=e-b
            for q in(.3,.52):
                yy=b+h*q+random.uniform(-14,14);ln=LineString([(a+(c2-a)*t/10,yy+7*math.sin(t*1.1+a)) for t in range(11)]).buffer(5.5,cap_style=2);V.append(ln.intersection(g.buffer(-20)))
        V=unary_union(V).difference(W);B=F.difference(A.translate(F,7,15)).difference(W);S=F.difference(A.translate(F,-6,-13)).difference(W)
        corpo+=f'<path fill="#4a2410" d="{d(C)}"/><path fill="#a85a28" d="{d(Es.difference(W))}"/><path fill="#0b5f7c" d="{d(Es.intersection(W))}"/><path fill="url(#sec)" d="{d(seco)}"/><path fill="#d9964a" opacity=".55" d="{d(V)}"/><path fill="#e39a45" opacity=".6" d="{d(S)}"/><path fill="#fffdf2" d="{d(B)}"/><path fill="url(#mol)" d="{d(mol)}"/><path fill="#f2ffff" d="{d(esp)}"/>'
        todas.append(C)
    T=unary_union(todas);a,b,c,e=[v*Q for v in T.bounds];m=4
    y0=min(l[1]-430 for l in linhas);y1=max(l[1] for l in linhas)
    s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{a-m:.0f} {b-m-extra_t:.0f} {c-a+2*m:.0f} {e-b+2*m+extra_t:.0f}"><title>Ilhas à Deriva</title><defs><linearGradient id="sec" gradientUnits="userSpaceOnUse" x1="0" y1="{b:.0f}" x2="0" y2="{e:.0f}"><stop offset="0" stop-color="#fff3cf"/><stop offset=".5" stop-color="#ffd684"/><stop offset="1" stop-color="#f7b65a"/></linearGradient><linearGradient id="mol" gradientUnits="userSpaceOnUse" x1="0" y1="{b:.0f}" x2="0" y2="{e:.0f}"><stop offset="0" stop-color="#5fe0d8"/><stop offset="1" stop-color="#149bb5"/></linearGradient></defs>{corpo}{extra}<g transform="scale({Q})">{boias}</g></svg>'
    open(arq,'w').write(s);print(arq,len(s),'bytes',s[s.index('viewBox'):s.index('>')])
extra_t=0
b1=[(0,-4,1.16),(6,2,1),(-6,-2,1),(8,3,1),(-4,-3,1),(0,0,1),(4,5,1.02)]
b2=[(0,-3,1.14),(4,3,1),(-6,-3,1),(4,2,1),(-4,-2,1),(6,4,1)]
L1,x=linha('Ilhas à',0,0,1,b1);L2,x2=linha('Deriva',0,0,1.28,b2)
w1=x;w2=x2;L1=[(c,A.translate(g,0,0)) for c,g in L1];L2=[(c,A.translate(g,0,0)) for c,g in L2]
alt=900
L2=[(c,A.translate(g,0,alt)) for c,g in L2]
monta([(L1,-150,16,330,0),(L2,alt-190,20,390,0)],'logo.svg')
La,xa=linha('Ilhas à',0,0,1,b1);Lb,xb=linha('Deriva',xa+150,0,1,b2)
monta([(La+Lb,-150,16,330,0)],'logo-linha.svg')
