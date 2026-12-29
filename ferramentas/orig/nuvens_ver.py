import numpy as np,sys
from scipy.ndimage import map_coordinates as mc
from PIL import Image
f=np.fromfile('/tmp/ceu/forma.raw',np.uint8).reshape(32,128,128)/255.
arq,N=sys.argv[1],int(sys.argv[2]);w=np.fromfile(arq,np.uint8).reshape(N,N,2)/255.;L=17000.;M=512
ax=(np.arange(M)+.5)*L/M;X,Y=np.meshgrid(ax,ax);ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
am=lambda t,n:mc(t,[Y/L*n-.5,X/L*n-.5],order=1,mode='grid-wrap')
R=am(w[...,0],N);G=am(w[...,1],N);ims=[]
novo=len(sys.argv)>3
for C in(.195,.295,.395):
    cb=np.clip((R-.5)*1.25+C,0,1)*.86;OD=np.zeros((M,M));top=np.zeros((M,M))
    tp=(.19+.81*ss(.04,.92,G)*ss(.15,.6,cb)) if novo else .22+.78*ss(.25,.95,cb*1.163+(G-.5)*.9)
    for h in np.arange(.025,1,.05):
        pf=ss(0,.07,h)*(1-ss(tp*.35,tp,h));fz=h*1800/1062.5*32-.5
        n=mc(f,[np.full(X.shape,fz),Y/4250*128-.5,X/4250*128-.5],order=1,mode='grid-wrap')
        d=np.clip((n*pf-1+cb)/np.maximum(cb,.01)*1.04-.04,0,1)*(cb>.05);OD+=d*90*.034*.7
    a=1-np.exp(-OD);s=a>.35;ims.append((a*255).astype(np.uint8))
    # tempo de sombra e de sol ao longo do vento
    d=np.array([.848,.53]);t=np.arange(0,L*8,24);ru=[]
    for o in range(12):
        p=np.array([o*1300.,o*700.])+t[:,None]*d;v=mc(a,[p[:,1]%L/L*M-.5,p[:,0]%L/L*M-.5],order=1,mode='grid-wrap')>.4
        e=np.flatnonzero(np.diff(v.astype(int)))
        for i in range(len(e)-1):ru.append((v[e[i]+1],e[i+1]-e[i]))
    so=[q for k,q in ru if k];li=[q for k,q in ru if not k]
    print('cob',C,'tapado %.2f'%s.mean(),'sombra s',np.percentile(so,[25,50,75,95]).round(),'sol s',np.percentile(li,[25,50,75,95]).round())
Image.fromarray(np.hstack(ims)).save('/home/claude/fotos/tempo.png')
