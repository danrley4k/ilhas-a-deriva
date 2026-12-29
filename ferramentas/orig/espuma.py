# a espuma da Ultra: 512 x 512, emenda nas bordas. R: em que ordem a espuma some (com m de espuma aparece a parte de R acima de 1-m); G: bolhas miúdas; B: outra camada, para a espuma mudar com o tempo; A: manchas grandes
import numpy as np
from scipy.ndimage import gaussian_filter as gf, map_coordinates as mc
from PIL import Image
N=512;g=np.fft.fftfreq(N,1/N);KX,KY=np.meshgrid(g,g);K=np.maximum(np.hypot(KX,KY),1e-6)
def ruido(k0,k1,p,s):
    z=np.fft.fft2(np.random.default_rng(s).normal(size=(N,N)));f=np.where((K>=k0)&(K<=k1),K**-p,0)
    v=np.real(np.fft.ifft2(z*f));return v/v.std()
Y,X=np.mgrid[0:N,0:N].astype(float)
def torce(v,dx,dy):return mc(v,[(Y+dy)%N,(X+dx)%N],order=1,mode='grid-wrap')
def eq(v):
    r=np.argsort(np.argsort(v.ravel())).reshape(v.shape);return (r+.5)/v.size
def bolhas(n,r0,r1,s,exp=2.2):
    r=np.random.default_rng(s);o=np.zeros((N,N))
    for i in range(n):
        R=r0*(r1/r0)**(r.random()**exp);x,y=r.random(2)*N;w=int(R+2);ix=np.arange(int(x)-w,int(x)+w+1);iy=np.arange(int(y)-w,int(y)+w+1);dx,dy=np.meshgrid(ix-x,iy-y);d=np.hypot(dx,dy)/R
        b=np.clip(1-np.abs(d-.78)/.26,0,1)*.9+np.clip(1-d,0,1)*.18;S=np.ix_(iy%N,ix%N);o[S]=np.maximum(o[S],b)
    return o
def camada(s):
    # veios: espuma que a água esticou e enrolou, sem malha de teia. A largura muda ao longo do veio
    wx,wy=ruido(1,7,1.6,s)*26,ruido(1,7,1.6,s+1)*26
    a=ruido(3,60,1.35,s+2);b=ruido(5,90,1.25,s+3)
    ve=torce(1-np.abs(a)/1.6,wx,wy);v2=torce(1-np.abs(b)/1.8,wx*1.3+6*ruido(8,30,1,s+4),wy*1.3)
    gr=torce(ruido(4,22,1.15,s+5),wx*.6,wy*.6)
    mi=ruido(24,120,1.1,s+6)
    # furos redondos de tamanhos bem diferentes, onde a espuma já está velha
    h=np.zeros((N,N));r=np.random.default_rng(s+7)
    for i in range(760):
        R=2.5*(26/2.5)**(r.random()**2.0);x,y=r.random(2)*N;w=int(R*1.6+2);ix=np.arange(int(x)-w,int(x)+w+1);iy=np.arange(int(y)-w,int(y)+w+1);dx,dy=np.meshgrid(ix-x,iy-y);an=r.random()*3.14;el=1+r.random()*.8;u=dx*np.cos(an)+dy*np.sin(an);q=-dx*np.sin(an)+dy*np.cos(an);d=np.hypot(u/el,q*el**.3)/R
        S=np.ix_(iy%N,ix%N);h[S]=np.maximum(h[S],np.clip(1.25-d,0,1)*(.5+.5*r.random()))
    h=torce(h,wx*.35,wy*.35)
    v=.62*gr+.95*np.clip(ve,-.5,1)+.55*np.clip(v2,-.5,1)-1.25*h+.07*mi
    return eq(v)
R=camada(11);B=camada(71)
bo=np.maximum(bolhas(5200,1.6,5.5,5),bolhas(420,4,13,6)*.9)
G=np.clip(.30+.55*bo+.13*ruido(60,250,.4,8),0,1)
A=eq(ruido(1,9,1.7,90)*1.0+.25*ruido(8,40,1,91))
u8=lambda a:(np.clip(a,0,1)*255+.5).astype(np.uint8)
Image.fromarray(np.dstack([u8(R),u8(G),u8(B),u8(A)]),'RGBA').save('/tmp/esp/espuma.png')
# prova: como fica em vários m
def ss(a,b,x):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
o=[]
for m in(.15,.3,.45,.6,.75,.9):
    r=R*.6+B*.4;r=eq(r);rr=r+(G-.45)*.20;f=(.30*ss(1-m-.30,1-m+.05,rr)+.70*ss(1-m-.05,1-m+.13,rr))*min(1,m/.15);c=np.array([10,70,110])[None,None]*(1-f[...,None])+np.array([238,248,250])[None,None]*f[...,None]*(.80+.2*G[...,None]);o.append(np.clip(c,0,255).astype(np.uint8))
Image.fromarray(np.vstack([np.hstack(o[:3]),np.hstack(o[3:])])).save('/home/claude/fotos/espuma.png')
