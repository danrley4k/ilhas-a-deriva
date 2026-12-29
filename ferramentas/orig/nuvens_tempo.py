# o tempo: onde nasce cada nuvem e até que altura ela sobe. Nuvens soltas de vários tamanhos, juntas em bandos, com céu limpo no meio. 256 x 256 em 17 km, emendando nas bordas
import numpy as np
from scipy.ndimage import gaussian_filter as gf
N=256;L=17000.;r=np.random.default_rng(12)
g=np.fft.fftfreq(N,1/N);KX,KY=np.meshgrid(g,g);K=np.hypot(KX,KY)
def campo(k0,k1,s):
    q=np.random.default_rng(s);z=np.fft.fft2(q.normal(size=(N,N)))*np.exp(-(np.log(np.maximum(K,.01)/np.sqrt(k0*k1))/np.log(k1/k0+.0)*1.7)**2);z[0,0]=0;v=np.real(np.fft.ifft2(z));return v/v.std()
band=campo(2,5,3)                       # os bandos
ax=(np.arange(N)+.5)*L/N;X,Y=np.meshgrid(ax,ax)
wx=campo(14,40,5)*95+campo(34,80,15)*48;wy=campo(14,40,6)*95+campo(34,80,16)*48     # entorta a borda
F=np.zeros((N,N));H=np.zeros((N,N));pts=[];n=0;tent=0
while n<300 and tent<40000:
    tent+=1;x,y=r.random(2)*L;b=band[int(y/L*N),int(x/L*N)]
    if r.random()>1/(1+np.exp(-(b-.15)*2.6)):continue
    R=520*np.exp(r.normal()*.45)*(1+.30*np.clip(b,-1,2));R=np.clip(R,260,1500)
    if any(np.hypot((x-a+L/2)%L-L/2,(y-c+L/2)%L-L/2)<(R+q)*.78 for a,c,q in pts):continue
    pts.append((x,y,R));n+=1;el=1+r.random()*.7;an=r.random()*np.pi
    dx=(X+wx-x+L/2)%L-L/2;dy=(Y+wy-y+L/2)%L-L/2;u=dx*np.cos(an)+dy*np.sin(an);v=-dx*np.sin(an)+dy*np.cos(an);d=np.sqrt((u/el**.5)**2+(v*el**.5)**2)/R
    f=1-d;m=f>F-.0;F=np.maximum(F,f);h=np.clip((R-300)/900,0,1);H=np.maximum(H,h*np.clip(1.25-d*.8,0,1))
F=np.clip(F,0,1)
# F: 0 fora, 1 no meio. No shader: cb = (r-.5)*1.25+uCob
T=.22+.62*np.clip(F*1.9,0,1)**.75;T=np.where(F>0,T,.22);T=gf(T,.7,mode='wrap')+campo(26,80,8)*.03
G=(gf(H,1.0,mode='wrap')+.07)*(1+.20*campo(9,24,9))+campo(8,30,19)*.03
u8=lambda a:(np.clip(a,0,1)*255+.5).astype(np.uint8)
np.stack([u8(T),u8(G)],-1).tofile('/tmp/ceu/tempo2.raw');print(n,tent)
