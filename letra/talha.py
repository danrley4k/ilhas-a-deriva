# letra "Deriva": feita a partir da Lilita One (licença OFL, que permite mudar desde que o nome seja outro). Curvas viram cortes retos, cantos ficam chanfrados e as hastes ganham lascas
import sys,math,random
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from shapely.geometry import LineString
TOL,CH,NICK,JIT=[float(v) for v in sys.argv[2:6]]
f=TTFont('/tmp/letra/node_modules/@fontsource/lilita-one/files/lilita-one-latin-400-normal.woff2');gs=f.getGlyphSet();cm=f.getBestCmap();upm=f['head'].unitsPerEm;K=upm/1000
nome={g:chr(c) for c,g in cm.items()}
def contornos(g):
    p=DecomposingRecordingPen(gs);gs[g].draw(p);L=[];c=[];a=None
    for op,ar in p.value:
        if op=='moveTo': c=[ar[0]];a=ar[0]
        elif op=='lineTo': c.append(ar[0]);a=ar[0]
        elif op=='qCurveTo':
            pts=list(ar)
            if pts[-1] is None:
                pts=pts[:-1];a=((pts[-1][0]+pts[0][0])/2,(pts[-1][1]+pts[0][1])/2);c=[a];pts=pts+[a]
            on=[]
            for i in range(len(pts)-1):
                c0=pts[i];e=pts[i+1] if i==len(pts)-2 else ((pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2);on.append((c0,e))
            for q,e in on:
                for t in range(1,13):
                    t/=12;c.append(((1-t)**2*a[0]+2*t*(1-t)*q[0]+t*t*e[0],(1-t)**2*a[1]+2*t*(1-t)*q[1]+t*t*e[1]))
                a=e
        elif op=='curveTo':
            b,d,e=ar
            for t in range(1,17):
                t/=16;u=1-t;c.append(tuple(u**3*a[k]+3*u*u*t*b[k]+3*u*t*t*d[k]+t**3*e[k] for k in(0,1)))
            a=e
        elif op in('closePath','endPath'):
            if len(c)>2:L.append(c)
    return L
def area(c): return sum(c[i][0]*c[(i+1)%len(c)][1]-c[(i+1)%len(c)][0]*c[i][1] for i in range(len(c)))/2
def simplifica(c,tol):
    if c[0]==c[-1]:c=c[:-1]
    # começa num ponto extremo, para o corte não cair no meio de uma reta
    k=max(range(len(c)),key=lambda i:c[i][0]+c[i][1]*1.01);c=c[k:]+c[:k]+[c[k]]
    m=len(c)//2;s=LineString(c[:m+1]).simplify(tol).coords[:-1];t=LineString(c[m:]).simplify(tol).coords[:-1];return [tuple(p) for p in list(s)+list(t)]
def chanfra(c,ch):
    n=len(c);o=[]
    for i in range(n):
        a,b,d=c[i-1],c[i],c[(i+1)%n];u=(a[0]-b[0],a[1]-b[1]);v=(d[0]-b[0],d[1]-b[1]);lu,lv=math.hypot(*u),math.hypot(*v)
        if lu<1 or lv<1: continue
        cos=(u[0]*v[0]+u[1]*v[1])/(lu*lv)
        if cos>-.45 and lu>ch*3 and lv>ch*3:
            r=ch*random.uniform(.75,1.25);o+=[(b[0]+u[0]/lu*r,b[1]+u[1]/lu*r),(b[0]+v[0]/lv*r*random.uniform(.6,1),b[1]+v[1]/lv*r*random.uniform(.6,1))]
        else:o.append(b)
    return o
def lasca(c,g):
    # um corte pequeno na haste reta mais comprida que olha para fora
    n=len(c);best=None
    for i in range(n):
        a,b=c[i],c[(i+1)%n];l=math.hypot(b[0]-a[0],b[1]-a[1])
        if l>300*K and abs(b[0]-a[0])<l*.2 and (best is None or l>best[0]):best=(l,i)
    if not best:return c
    l,i=best;a,b=c[i],c[(i+1)%n];ux,uy=(b[0]-a[0])/l,(b[1]-a[1])/l;s=1 if area(c)>0 else -1;nx,ny=-uy*s,ux*s   # para dentro da letra
    t=l*random.uniform(.56,.74) if uy>0 else l*random.uniform(.26,.44);h=NICK*K
    p=[(a[0]+ux*(t-h*1.0),a[1]+uy*(t-h*1.0)),(a[0]+ux*(t+h*.15)+nx*h*.72,a[1]+uy*(t+h*.15)+ny*h*.72),(a[0]+ux*(t+h*.75),a[1]+uy*(t+h*.75))]
    return c[:i+1]+p+c[i+1:]
for g in f.getGlyphOrder():
    L=contornos(g)
    if not L:continue
    random.seed(sum(map(ord,g))*7+3);pen=TTGlyphPen(None);maior=max(abs(area(c)) for c in L)
    for c in L:
        s=simplifica(c,TOL*K)
        if abs(area(c))>9000*K*K:s=chanfra(s,CH*K)
        if NICK and abs(area(c))==maior and nome.get(g,'').isalpha():s=lasca(s,g)
        s=[(round(x+random.uniform(-JIT,JIT)*K),round(y+random.uniform(-JIT,JIT)*K)) for x,y in s]
        s=[p for i,p in enumerate(s) if p!=s[i-1]]
        if len(s)<3:continue
        pen.moveTo(s[0]);[pen.lineTo(p) for p in s[1:]];pen.closePath()
    f['glyf'][g]=pen.glyph();
for t in('fpgm','prep','cvt ','gasp','hdmx','VDMX','LTSH','DSIG'):
    if t in f:del f[t]
for r in f['name'].names:
    if r.nameID in(1,4,16):r.string='Deriva'
    elif r.nameID==6:r.string='Deriva-Regular'
    elif r.nameID==3:r.string='Deriva 1.0'
f['maxp'].maxSizeOfInstructions=0;f.flavor='woff2';f.save(sys.argv[1])
import os;print(sys.argv[1],os.path.getsize(sys.argv[1]),'bytes',len(cm),'letras')
