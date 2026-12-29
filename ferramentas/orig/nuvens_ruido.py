# ruído das nuvens da Ultra, em gomos (couve-flor): bolas de vários tamanhos encostadas umas nas outras, com vinco fundo entre elas. forma: 128x32x128 em 4250 m; miudo: 64x64x64 em 772,7 m. Tudo emenda nas bordas
import numpy as np
from PIL import Image
def dist(shape,per,seed):
    r=np.random.default_rng(seed);pt=r.random((*per,3))*.86+.07;ax=[(np.arange(n)+.5)*p/n for n,p in zip(shape,per)];P=np.stack(np.meshgrid(*ax,indexing='ij'),-1).astype(np.float32);I=np.floor(P).astype(int);best=np.full(shape,9.,np.float32);R=r.random(per)*.35+.80
    # bola de raio sorteado em cada casa: vale a que sobe mais
    alto=np.full(shape,0.,np.float32)
    for a in(-1,0,1):
        for b in(-1,0,1):
            for c in(-1,0,1):
                C=I+np.array([a,b,c]);k=(C[...,0]%per[0],C[...,1]%per[1],C[...,2]%per[2]);q=pt[k]+C;d=((q-P)**2).sum(-1);ra=R[k];alto=np.maximum(alto,np.sqrt(np.maximum(0,1-d/(ra*ra)))*ra)
    return alto
def norm(v,a=.5,b=99.5):lo,hi=np.percentile(v,[a,b]);return np.clip((v-lo)/(hi-lo),0,1)
N=(128,32,128);f=dist(N,(8,2,8),21)*.60+dist(N,(17,4,17),22)*.27+dist(N,(32,8,32),23)*.13;f=norm(f)
M=(64,64,64);m=dist(M,(6,6,6),31)*.55+dist(M,(12,12,12),32)*.29+dist(M,(23,23,23),33)*.16;m=norm(m)
print('forma',f.mean(),f.std(),'miudo',m.mean(),m.std())
u8=lambda a:(np.clip(a,0,1)*255+.5).astype(np.uint8)
u8(f).transpose(1,2,0).tofile('/tmp/ceu/forma.raw');u8(m).transpose(1,2,0).tofile('/tmp/ceu/miudo.raw')
Image.fromarray(np.hstack([np.array(Image.fromarray(u8(f)[:,10,:]).resize((512,512))),np.array(Image.fromarray(u8(m)[:,10,:]).resize((512,512)))])).save('/home/claude/fotos/ruido.png')
