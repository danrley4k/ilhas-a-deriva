# casca de árvore de folha e de pinheiro, 256 x 512, emenda nas bordas: placas compridas em pé, rachas fundas entre elas, líquen. No a: a altura
import numpy as np
from scipy.ndimage import gaussian_filter as gf
from scipy.spatial import cKDTree
from PIL import Image
W,H=256,512;y=np.arange(H)[:,None]/H;x=np.arange(W)[None]/W
def ruido(p,s,ax=1,ay=1,k0=1,k1=300):
    KX,KY=np.meshgrid(np.fft.fftfreq(W,1/W)*ax,np.fft.fftfreq(H,1/H)*ay);K=np.maximum(np.hypot(KX,KY),1e-6);z=np.fft.fft2(np.random.default_rng(s).normal(size=(H,W)));v=np.real(np.fft.ifft2(z*np.where((K>=k0)&(K<=k1),K**-p,0)));return v/v.std()
r=np.random.default_rng(7);AN=3.4      # as placas são mais altas que largas
N=95;P=np.stack([r.random(N),r.random(N)],1);Q=np.concatenate([P+[a,b] for a in(-1,0,1) for b in(-1,0,1)]);E=np.array([1.,1/AN*2])
X=np.stack([(x+.022*ruido(1.5,2,1,1,2,20)+0*y).ravel(),(y+.012*ruido(1.5,3,1,1,2,20)).ravel()],1)
d,i=cKDTree(Q*E).query(X*E,k=2);b=(d[:,1]-d[:,0]).reshape(H,W)*W;ids=(i[:,0]%N).reshape(H,W)
f=1-np.exp(-(b/5.5)**1.3);tom=r.random(N)[ids];nivel=r.random(N)[ids]
h=.18+.60*f*(.80+.20*nivel);fi=np.clip(np.abs(ruido(1.0,4,.25,4,4,160)),0,1);h-=.10*np.clip(1-fi/.22,0,1)*f;h+=.040*ruido(.8,6,.7,2,10,220)*f;h=np.clip(gf(h,.5,mode='wrap'),0,1)
li=np.clip((ruido(1.2,15,1,1,3,50)-1.0)*1.4,0,1)*f
c=np.array([.70,.60,.50])[None,None]*(.34+.80*h[...,None])*(.86+.28*tom[...,None]);c=c*(1-li[...,None]*.5)+np.array([.66,.71,.60])*li[...,None]*.5
im=Image.fromarray((np.clip(np.dstack([c,h]),0,1)*255+.5).astype(np.uint8),'RGBA');im.convert('RGB').resize((512,1024)).save('/home/claude/fotos/casca2.png');im.save('/home/claude/godot/proj/g/casca2.bin',format='WEBP',quality=86,method=6,exact=True)
import os;print(os.path.getsize('/home/claude/godot/proj/g/casca2.bin'))
