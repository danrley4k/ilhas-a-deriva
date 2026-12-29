# casca do coqueiro, 256 x 512, emenda nas bordas: anéis das folhas caídas, rachas em pé e manchas de líquen. No a: a altura
import numpy as np
from scipy.ndimage import gaussian_filter as gf
from PIL import Image
W,H=256,512;y=np.arange(H)[:,None]/H;x=np.arange(W)[None]/W
def ruido(p,s,ax=1,ay=1,k0=1,k1=300):
    KX,KY=np.meshgrid(np.fft.fftfreq(W,1/W)*ax,np.fft.fftfreq(H,1/H)*ay);K=np.maximum(np.hypot(KX,KY),1e-6);z=np.fft.fft2(np.random.default_rng(s).normal(size=(H,W)));v=np.real(np.fft.ifft2(z*np.where((K>=k0)&(K<=k1),K**-p,0)));return v/v.std()
r=np.random.default_rng(3);N=14;yb=np.sort((np.arange(N)+.5+r.normal(size=N)*.16)/N);on=.010*np.sin(2*np.pi*x+1.)+.007*np.sin(4*np.pi*x+2.2)+.0025*gf(ruido(1.2,1,1,8,2,14)[:1],3,mode='wrap')
h=np.full((H,W),.62);an=np.zeros((H,W))
for i,b in enumerate(yb):
    d=(y-b-on*(1+.5*np.sin(i*2.1))+.5)%1-.5;t=d*H
    an=np.maximum(an,np.exp(-(t/2.0)**2));h+=.26*np.exp(-np.maximum(t,0)/7)*(t>0)-.20*np.exp(-(t/2.4)**2)-.10*np.exp(-np.maximum(-t,0)/9)*(t<=0)
fi=np.clip(np.abs(ruido(1.1,4,.35,3,3,120))-.05,0,1.2);ra=np.clip(1-fi/.16,0,1)*np.clip(ruido(1.3,9,1,1,2,30)*.6+.45,0,1);h-=.34*gf(ra,.7,mode='wrap');h+=.055*ruido(.8,6,1,1.5,8,200)
h=np.clip(h,0,1);ma=np.clip(ruido(1.4,12,1,1,1,24)*.5+.5,0,1);li=np.clip((ruido(1.1,15,1,1,3,60)-.9)*1.5,0,1)
c=np.array([.66,.60,.52])[None,None]*(.55+.62*h[...,None])*(1+.16*(ma[...,None]-.5));c=c*(1-.24*an[...,None])*(1-.22*ra[...,None]);c=c*(1-li[...,None]*.45)+np.array([.70,.72,.62])*li[...,None]*.45
Image.fromarray((np.clip(np.dstack([c,h]),0,1)*255+.5).astype(np.uint8),'RGBA').save('/tmp/arv/casca.png');Image.open('/tmp/arv/casca.png').convert('RGB').resize((512,1024)).save('/home/claude/fotos/casca.png')
im=Image.open('/tmp/arv/casca.png');im.save('/home/claude/godot/proj/g/casca.bin',format='WEBP',quality=88,method=6,exact=True)
import os;print(os.path.getsize('/home/claude/godot/proj/g/casca.bin'))
