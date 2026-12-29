# ruído das nuvens da Ultra: forma (128x32x128), miúdo (32x32x32) e tempo (128x128), todos emendando nas bordas
import numpy as np
rng=np.random.default_rng(7)
def perlin(shape,per,seed):
    r=np.random.default_rng(seed);g=r.normal(size=(*per,3));g/=np.linalg.norm(g,axis=-1,keepdims=True)
    ax=[np.arange(n)*p/n for n,p in zip(shape,per)];P=np.meshgrid(*ax,indexing='ij');i=[np.floor(p).astype(int) for p in P];f=[p-q for p,q in zip(P,i)]
    fd=lambda t:t*t*t*(t*(t*6-15)+10);u=[fd(t) for t in f];out=0
    for a in(0,1):
        for b in(0,1):
            for c in(0,1):
                G=g[(i[0]+a)%per[0],(i[1]+b)%per[1],(i[2]+c)%per[2]];d=G[...,0]*(f[0]-a)+G[...,1]*(f[1]-b)+G[...,2]*(f[2]-c)
                out=out+d*(u[0] if a else 1-u[0])*(u[1] if b else 1-u[1])*(u[2] if c else 1-u[2])
    return out
def worley(shape,per,seed,asp=(1,1,1)):
    r=np.random.default_rng(seed);pt=r.random((*per,3));ax=[(np.arange(n)+.5)*p/n for n,p in zip(shape,per)];P=np.stack(np.meshgrid(*ax,indexing='ij'),-1);I=np.floor(P).astype(int);best=np.full(shape,9.)
    for a in(-1,0,1):
        for b in(-1,0,1):
            for c in(-1,0,1):
                C=I+np.array([a,b,c]);q=pt[C[...,0]%per[0],C[...,1]%per[1],C[...,2]%per[2]]+C;d=((q-P)**2).sum(-1);best=np.minimum(best,d)
    return 1-np.clip(np.sqrt(best),0,1)
rm=lambda v,a,b,c,d:c+(v-a)/(b-a)*(d-c)
N=(128,32,128)  # x, y, z: a mesma medida por ponto
def fbmP(p0,o,s):
    t=0;w=0;a=1
    for k in range(o):t=t+a*perlin(N,(p0*2**k,max(1,p0*2**k//4),p0*2**k),s+k);w+=a;a*=.5
    return t/w
pe=fbmP(4,4,1);pe=(pe-pe.min())/(pe.max()-pe.min())
w1=worley(N,(8,2,8),21);w2=worley(N,(16,4,16),22);w3=worley(N,(32,8,32),23)
wf=w1*.625+w2*.25+w3*.125
pw=rm(pe,0,1,wf*.85,1)                       # perlin com bolhas de worley: gomos para fora
f=rm(pw,(1-(w2*.6+w3*.4))*.5,1,0,1)
lo,hi=np.percentile(f,[.5,99.5]);f=np.clip((f-lo)/(hi-lo),0,1);print('forma',f.mean(),f.std())
M=(32,32,32);d=worley(M,(3,3,3),31)*.55+worley(M,(6,6,6),32)*.45;lo,hi=np.percentile(d,[.5,99.5]);d=np.clip((d-lo)/(hi-lo),0,1)
W=(128,1,128)
def per2(p,s):return perlin(W,(p,1,p),s)[:,0,:]
t=per2(3,41)+.5*per2(6,42)+.28*per2(12,43)+.15*per2(24,44);t=(t-t.mean())/t.std();t2=per2(4,51)+.5*per2(9,52);t2=(t2-t2.mean())/t2.std()
u8=lambda a:(np.clip(a,0,1)*255+.5).astype(np.uint8)
# imagens: camadas em y empilhadas; cada camada é z (linhas) por x (colunas)
u8(f).transpose(1,2,0).tofile('/tmp/ceu/forma.raw');u8(d).transpose(1,2,0).tofile('/tmp/ceu/miudo.raw')
np.stack([u8(.5+t.T*.2),u8(.5+t2.T*.2)],-1).tofile('/tmp/ceu/tempo.raw')
from PIL import Image
Image.fromarray(u8(f)[:,10,:]).resize((512,512)).save('/tmp/ceu/f.png');Image.fromarray(u8(.5+t*.2)).resize((512,512)).save('/tmp/ceu/t.png')
