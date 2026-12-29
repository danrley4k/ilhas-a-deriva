# a lua cheia, 320 x 320, vista daqui: mares nos lugares de verdade, crateras de todos os tamanhos e os raios das novas. Feita por conta, sem foto
import numpy as np
from scipy.ndimage import gaussian_filter as gf, map_coordinates as mc
from PIL import Image
S=960;ax=(np.arange(S)+.5)/S*2-1;X,Y=np.meshgrid(ax,-ax);R2=X*X+Y*Y;D=R2<1;Z=np.sqrt(np.clip(1-R2,0,1))
def ruido(p,s,k0=1,k1=400):
    g=np.fft.fftfreq(S,1/S);KX,KY=np.meshgrid(g,g);K=np.maximum(np.hypot(KX,KY),1e-6);z=np.fft.fft2(np.random.default_rng(s).normal(size=(S,S)));v=np.real(np.fft.ifft2(z*np.where((K>=k0)&(K<=k1),K**-p,0)));return v/v.std()
def pt(lon,lat):lo,la=np.radians(lon),np.radians(lat);return np.array([np.cos(la)*np.sin(lo),np.sin(la),np.cos(la)*np.cos(lo)])
P=np.stack([X,Y,Z],-1)
def ang(c):return np.degrees(np.arccos(np.clip(P@c,-1,1)))
wx,wy=ruido(1.7,1,2,60),ruido(1.7,2,2,60)
# mares: [longitude, latitude, raio em graus, força]
M=[(-16,34,19,1),(18,28,11,1),(30,9,13,1),(59,17,7.5,1),(51,-6,12,.95),(35,-15,6.5,.95),(-23,-21,9,.95),(-39,-24,6.5,1),(-16,-11,9,.85),(3,13,5,.8),(-57,20,17,.9),(-50,2,15,.85),(-43,-8,11,.8),(-32,12,10,.75),(0,56,8,.7),(-25,57,9,.7),(25,55,8,.6),(-45,45,9,.75),(10,2,5,.55),(87,-2,5,.7),(86,13,5,.7),(-93,-20,6,.6)]
ma=np.zeros((S,S))
for lo,la,r,f in M:a=ang(pt(lo,la))+wx*r*.20+wy*r*.14;ma=np.maximum(ma,f*np.clip((r*1.08-a)/(r*.22)+.0,0,1))
ma=gf(ma,2.2);ma=np.clip(ma*(.90+.13*ruido(1.2,5,4,120)),0,1)
b=.80+.05*ruido(1.2,3,3,120)+.012*ruido(.6,4,30,300);mar=.44+.035*ruido(1.0,6,3,150);I=b*(1-ma)+mar*ma
r=np.random.default_rng(4);h=np.zeros((S,S))
def cratera(c,rg,f,claro=0.):
    a=ang(c)/rg;t=np.clip(a,0,3);prof=np.where(t<1,-(1-t**2)*.8+.55*np.clip((t-.72)/.28,0,1)**2,.55*np.exp(-(t-1)*4.5));global h,I;h+=prof*f*rg
    if claro:I=I+claro*np.exp(-np.maximum(a-.9,0)*1.6)*(.75+.25*ruido(1,int(rg*100)%97,4,90))
for i in range(1500):
    rg=.42*(5.2/.42)**(r.random()**4.2);u=r.normal(size=3);u/=np.linalg.norm(u);u[2]=abs(u[2]);q=ma[np.clip(int((1-u[1])/2*S),0,S-1),np.clip(int((u[0]+1)/2*S),0,S-1)]
    if r.random()<q*.82:continue
    cratera(u,rg,.9)
# as novas, com raios
for lo,la,rg,cl,n,al in[(-11,-43,2.0,.26,17,62),(-20,10,1.9,.17,13,17),(-38,8,1.0,.15,11,11),(-47,24,1.1,.24,9,9),(61,-9,2.1,.10,8,8),(-68,-1,1.0,.12,8,9),(47,16,.9,.16,8,8),(17,-1.,.7,.10,6,6),(-34,-17,.8,.08,6,6)]:
    c=pt(lo,la);cratera(c,rg,1.0,cl);e1=np.cross(np.array([0,1,0.]),c);e1/=np.linalg.norm(e1);e2=np.cross(c,e1);a=ang(c);th=np.arctan2(P@e2,P@e1)
    ray=np.zeros((S,S))
    for k in range(n):
        t0=r.random()*6.283;L=al*(.45+.75*r.random());w=.030+.045*r.random();d=np.abs((th-t0+np.pi)%(2*np.pi)-np.pi);ray=np.maximum(ray,np.exp(-(d/w)**2)*np.exp(-a/L*1.7)*(a>rg)*(.6+.4*np.clip(ruido(.9,int(1000*t0)%991,6,90)*.5+.5,0,1)))
    I=I+cl*1.05*gf(ray,1.6)
# luz quase de frente, um pouco de lado: o relevo aparece mais perto de uma das bordas
h=gf(h,1.1)+.10*ruido(1.4,8,10,300);gy,gx=np.gradient(h);re=(-gx*.9+gy*.45);I=I*(1+np.clip(re*.36*(.35+1.1*np.clip(X*.8+.45,0,1)),-.45,.45))
fase=np.clip((P@(np.array([-.42,.12,.90])/np.linalg.norm([-.42,.12,.90])))*3.2+.10,0,1);I=I*(.90+.10*Z)*fase
I=np.clip(I,0,1.12)/1.02
lado=320;a=np.clip((1-np.sqrt(R2))*S/2+.5,0,1)
def red(v):return np.array(Image.fromarray(v.astype(np.float32)).resize((lado,lado),Image.LANCZOS))
i=np.clip(red(I*D+(~D)*.0),0,1);t=np.clip(red(ma),0,1);A=np.clip(red(a),0,1);cor=np.stack([i*(1.0-.03*t),i*(.985-.01*t),i*(.945+.035*t)],-1)
Image.fromarray((np.dstack([np.clip(cor,0,1),A])*255+.5).astype(np.uint8),'RGBA').save('/tmp/ceu/lua.png');Image.open('/tmp/ceu/lua.png').save('/tmp/ceu/lua.webp',quality=90,method=6)
im=Image.new('RGB',(700,640),(6,14,40));im.paste(Image.open('/tmp/ceu/lua.png').resize((600,600),Image.LANCZOS),(20,20),Image.open('/tmp/ceu/lua.png').resize((600,600),Image.LANCZOS));im.save('/home/claude/fotos/lua.png')
import os;print(os.path.getsize('/tmp/ceu/lua.webp'))
