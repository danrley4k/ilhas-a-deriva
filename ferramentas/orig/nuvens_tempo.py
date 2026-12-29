# o tempo: onde nasce cada nuvem e até que altura ela sobe. 256 x 256 em 17 km, emendando nas bordas
# r: distância até a beirada da nuvem, em metros (0,5 é a beirada; 1200 m de ponta a ponta), g: altura dela (1 são 1800 m)
import numpy as np
from scipy.ndimage import gaussian_filter as gf
from PIL import Image
N=256;L=17000.;r=np.random.default_rng(12)
g=np.fft.fftfreq(N,1/N);KX,KY=np.meshgrid(g,g);K=np.hypot(KX,KY)
def campo(k0,k1,s):
    q=np.random.default_rng(s);z=np.fft.fft2(q.normal(size=(N,N)))*np.exp(-(np.log(np.maximum(K,.01)/np.sqrt(k0*k1))/np.log(k1/k0)*1.7)**2);z[0,0]=0;v=np.real(np.fft.ifft2(z));return v/v.std()
band=campo(2,5,3);ax=(np.arange(N)+.5)*L/N;X,Y=np.meshgrid(ax,ax)
wx=campo(10,30,5)*70;wy=campo(10,30,6)*70
F=np.full((N,N),-2000.);H=np.zeros((N,N));pts=[];n=0;t=0
while n<260 and t<60000:
    t+=1;x,y=r.random(2)*L;b=band[int(y/L*N),int(x/L*N)]
    if r.random()>1/(1+np.exp(-(b-.10)*2.8)):continue
    R=np.clip(400*np.exp(r.normal()*.50)*(1+.35*np.clip(b,-1,2)),190,1250)
    if any(np.hypot((x-a+L/2)%L-L/2,(y-c+L/2)%L-L/2)<(R+q)*.72 for a,c,q in pts):continue
    pts.append((x,y,R));n+=1
    # cada nuvem é um punhado de torres: a do meio é a mais alta
    T=np.clip(R*(1.05+.55*r.random())-60,130,1750)
    for k in range(1+int(R/260)):
        a=r.random()*6.283;q=0 if k==0 else R*(.35+.55*r.random());Rk=R*(.78 if k==0 else .30+.34*r.random());Tk=T*(1 if k==0 else (.35+.5*r.random()))
        dx=(X+wx-x-q*np.cos(a)+L/2)%L-L/2;dy=(Y+wy-y-q*np.sin(a)+L/2)%L-L/2;f=Rk-np.hypot(dx,dy)
        # cada ponto fica com a torre que manda nele
        H=np.where(f>F,Tk,H);F=np.maximum(F,f)
H=gf(H,.9,mode='wrap');F=np.clip(gf(F,.5,mode='wrap'),-600,600)
u8=lambda a:(np.clip(a,0,1)*255+.5).astype(np.uint8);R_=u8(.5+F/1200);G_=u8(H/1800)
np.stack([R_,G_],-1).tofile('/tmp/ceu/tempo.raw');print(n,t,'tapado',[round(float((F+o>0).mean()),3) for o in(-120,-60,0,60)])
Image.fromarray(np.hstack([R_,G_])).resize((1024,512)).save('/home/claude/fotos/tempo.png')
