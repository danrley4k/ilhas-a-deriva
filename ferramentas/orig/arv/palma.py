# o coqueiro da Ultra: cada palma tem o talo e os folíolos de verdade, um por um. O tronco segue a curva do modelo antigo, para nada mudar de lugar (cocos, corte, colisão)
import sys;sys.path.insert(0,'/tmp/arv')
from base import *
CO=np.array([1.24,5.62,0.])
def tronco(y):return np.array([0.0372*max(y,0)**2,y,0.02*np.sin(y*1.1)])
def tala(M,P,S,ii,cor,seca,fase,luz):
    # de longe o talo é uma fita
    V=[];K=[];I=[]
    for a,i in enumerate(ii):
        t=nz(P[min(i+1,len(P)-1)]-P[max(i-1,0)]);x=nz(np.cross(t,[0,1,.01]))*(.034*(1-S[i])+.008);V+=[P[i]-x,P[i]+x];K+=[[S[i],0,fase,luz(P[i])]]*2
        if a:I+=[2*a-2,2*a,2*a-1,2*a-1,2*a,2*a+1]
    M.poe(V,[0,1,0],cor*.7+hexc('c9c45a')*.3,1,K,[0,0],I)
def palma(nv):
    r=np.random.default_rng(5);M=Malha()
    # tronco
    ys=[-.35,-.1,.05,.2,.4,.7];y=.7
    h=np.linspace(.7,5.55,[34,16,8,4][nv]);ys=ys+list(h[1:]) if nv<2 else [-.35,.2,.7]+list(h[1:])
    raio=lambda y:.128+.045*np.exp(-max(y,0)/1.6)+.16*np.exp(-max(y+.05,0)/.22)+.012*np.sin(y*2.3)
    P=[tronco(y) for y in ys];L=[20,12,7,5][nv];ang=r.random(8)*6.28
    rug=lambda i,j:1+(.10*np.exp(-max(ys[i],0)/.35))*np.sin(j/L*6.283*5+ang[0])+.015*np.sin(j/L*6.283*3+ys[i]*2)
    tubo(M,P,[raio(y) for y in ys],L,lambda i,j:hexc('b8a68c')*(.88+.12*min(1,max(ys[i],0)/1.2)),0,lambda i:(0,0,0),(1,1),lambda i,j:min(1,.55+.45*max(ys[i],0)/.5)*(1-.35*np.clip((ys[i]-4.9)/.6,0,1)),rug=rug)
    # miolo: bainhas de fibra em volta do topo
    if nv<2:
        for a in range(9 if nv==0 else 5):
            t=a*2.399;d=np.array([np.cos(t),0,np.sin(t)]);b=tronco(5.25+.05*(a%3));Q=[b+d*.10,b+d*.17+[0,.18,0],b+d*.25+[0,.38,0],b+d*.40+[0,.55,0]];w=[.09,.11,.08,.03];s=np.cross(d,[0,1,0]);V=[];U=[]
            for i,q in enumerate(Q):V+=[q-s*w[i],q+d*.035,q+s*w[i]];U+=[[0,i*.18],[.15,i*.18],[.3,i*.18]]
            I=[]
            for i in range(3):
                for j in range(2):p=i*3+j;I+=[p,p+1,p+3,p+1,p+4,p+3]
            M.poe(V,d+[0,.3,0],hexc('9a7348')*(.75+.4*r.random()),4,[0,0,0,.62],U,I)
        # cachos de flor, finos e amarelados
        for a in range(4 if nv==0 else 2):
            t=.6+a*1.7;d=np.array([np.cos(t),0,np.sin(t)]);b=tronco(5.35)+d*.16
            for q in range(15 if nv==0 else 7):
                e=nz(d*1.0+r.normal(size=3)*.42+[0,.55,0]);l=.38+.3*r.random();s=nz(np.cross(e,[0,1,0]))*(.007 if nv==0 else .014);p1=b+e*l*.55;p2=b+e*l+np.array([0,-.16-.2*r.random(),0]);cc=hexc(['e3c766','cfa84c','d8bd7a'][q%3])
                M.poe([b-s,b+s,p1-s,p1+s,p2],nz(d+[0,.8,0]),cc,4,[[.1,0,.3,.75]]*4+[[.1,.3,.3,.85]],[0,0],[0,1,2,1,3,2,2,3,4])
    # palmas, da mais nova (em pé, no meio) à mais velha (caída)
    NF=31;per=[40,22,12,8][nv]
    for f in range(NF):
        id=f/(NF-1);az=f*2.39996+.3*r.normal()*.4;fase=r.random();seca=f>=NF-3
        el=np.radians(86-108*id**1.05+r.normal()*5);C=(3.15+.35*r.random())*(.62+.38*min(1,id*3.2+.25))*(.86 if seca else 1);cai=(.65+.95*id+.25*r.random())*(1.25 if seca else 1);gi=r.normal()*.28
        d=np.array([np.cos(az),0,np.sin(az)]);up=np.array([0,1.,0]);lado=np.cross(up,d);n=11;S=np.linspace(0,1,n);P=[CO+d*.09*np.cos(el)+up*(-.18-.10*id)];th=el;dz=.10*r.normal()
        for i in range(1,n):
            s=(S[i]+S[i-1])/2;th=el-cai*(s**1.35)*1.25;P.append(P[-1]+(d*np.cos(th)+up*np.sin(th)+lado*dz*s)*C/(n-1))
        P=np.array(P);T=np.gradient(P,axis=0);T/=np.linalg.norm(T,axis=1,keepdims=True)
        nov=np.clip(1-id*3.0,0,1);vel=np.clip((id-.62)/.38,0,1)
        cor=hexc('4c8a2a')*(1-nov)*(1-vel)+hexc('7fb23a')*nov+hexc('92a03a')*vel*(1-nov);cor=cor*(.88+.22*r.random())
        if seca:cor=hexc('a77d4b')*(.75+.35*r.random())
        luz=lambda p,id=id:np.clip(.30+.70*np.clip((np.linalg.norm(p-CO-[0,.25,0])-.25)/1.25,0,1),0,1)*(1-.28*id)
        ii=[0,2,4,7,10] if nv else list(range(n))
        tala(M,P,S,ii,cor,seca,fase,luz) if nv>1 else tubo(M,P[ii],((.030*(1-S)**.8+.005)*(1+1.1*np.exp(-S/.06)))[ii],3 if nv else 4,(cor*.6+hexc('c9c45a')*.4)*(1 if not seca else .8),1,lambda i:(S[ii[i]],0,fase),(1,1),lambda i,j:luz(P[ii[i]]))
        Pi=lambda s:np.array([np.interp(s,S,P[:,j]) for j in range(3)]);Ti=lambda s:nz(np.array([np.interp(s,S,T[:,j]) for j in range(3)]))
        for k in range(per):
            for sd in(-1,1):
                s=.15+.85*((k+.5+.25*sd*.5)/per)**.93;s=min(s+r.normal()*.003,.998)
                if r.random()<(.03 if not seca else .22) and nv<2:continue
                p=Pi(s);t=Ti(s);sl=nz(np.cross([0,1,0],t)) if abs(t[1])<.97 else lado;sl=nz(sl*np.cos(gi)+np.cross(t,sl)*np.sin(gi));cima=np.cross(t,sl)
                if cima[1]<0:cima=-cima
                L=(.34+.40*np.sin(np.pi*np.clip(s*.92+.06,0,1))**.75)*(1-.42*max(0,s-.8)/.2)*(.90+.2*r.random())*(1.02 if nv else 1)
                ab=np.radians(68-44*s**1.4+r.normal()*4);pe=.36-.62*id-.35*(1 if seca else 0)+r.normal()*.10
                e=nz(t*np.cos(ab)+sl*sd*np.sin(ab)+cima*pe);gv=(.30+.55*id+.25*r.random())*(1.7 if seca else 1)
                lg=[.0245,.042,.078,.105][nv]*(.85+.3*r.random())*(1-.35*s)*(.75 if seca else 1);R=[0,.36,.72,1.] if nv==0 else([0,.5,1.] if nv==1 else [0,1.]);W=[.55,1.,.72,0] if nv==0 else([.7,1.,0] if nv==1 else [1.,.25])
                X=nz(np.cross(e,cima));X=nz(X+cima*(.35*sd*r.normal()*.5));V=[];U=[];KK=[];q=p.copy();el_=0
                cr=cor*(.90+.2*r.random());pt=cr.copy();
                if r.random()<.10+.25*vel:pt=cr*.45+hexc('b98d4a')*.55
                CC=[];ant=0
                for i,z in enumerate(R):
                    q=q+(nz(e+np.array([0,-gv*z*1.3,0])))*L*(z-ant);ant=z;w=lg*W[i]
                    cz=cr*(1-z**3)+pt*z**3
                    if w>0:V+=[q-X*w,q+X*w];U+=[[0,z],[1,z]];KK+=[[s,z,fase*.6+.4*r.random(),0]]*2;CC+=[cz,cz]
                    else:V+=[q];U+=[[.5,1]];KK+=[[s,z,fase,0]];CC+=[cz]
                V=np.array(V);ao=[luz(x) for x in V];KK=np.array(KK);KK[:,2]=KK[0,2];KK[:,3]=ao
                nn=nz(np.cross(X,nz(V[-1]-V[0])));nn=nn if nn[1]>0 else -nn;fo=nz((V.mean(0)-CO)*[1,.8,1]+[0,.55,0]);Nn=nz(nn*.68+fo*.42)
                if nv==0:I=[0,2,1,1,2,3,2,4,3,3,4,5,4,6,5]
                elif nv==1:I=[0,2,1,1,2,3,2,4,3]
                else:I=[0,2,1,1,2,3]
                # o meio da folha é dobrado: as duas beiradas olham para lados um pouco diferentes
                Ns=np.array([nz(Nn+(-X if (i%2==0) else X)*.34) if i<len(V)-(1 if W[-1]==0 else 0) else Nn for i in range(len(V))])
                M.poe(V,Ns,CC,3 if seca else 2,KK,U,I)
    return M
def cocos():
    r=np.random.default_rng(9);M=Malha();cs=['7fa03a','8fae42','b59a3c','a9842f','8b5e34','96a83c','7a9438','c2a545','865a30']
    A=[(1.52,5.36,.16),(1.56,5.36,-.10),(1.04,5.36,-.02),(1.0,5.20,-.02),(1.0,5.22,-.24),(1.38,5.18,.28),(1.62,5.14,.20),(1.18,5.40,.22),(1.30,5.16,-.27)]
    for i,(x,y,z) in enumerate(A):
        c=np.array([x,y,z]);ex=nz(c-np.array([1.2,5.75,0])+r.normal(size=3)*.12);a=nz(np.cross(ex,[.3,.1,1]));b=np.cross(ex,a);H,L=9,12;V=[];N=[];K=[];C=[];U=[];co=hexc(cs[i])*(.9+.2*r.random());R=.125+.02*r.random()
        for h in range(H+1):
            t=np.pi*h/H;s=np.sin(t);w=np.cos(t)
            for l in range(L+1):
                f=2*np.pi*l/L;q=1+.045*np.cos(3*f)*s;o=a*np.cos(f)*s+b*np.sin(f)*s;p=o*R*q+ex*(-w)*R*1.30;V.append(c+p);N.append(nz(o+ex*-w*.75));m=1-.35*np.clip(1-h/2,0,1);C.append(co*m*(.95+.1*r.random()));K.append([0,0,0,.50+.50*np.clip((o[1]+.8)/1.6,0,1)]);U.append([l/L,h/H])
        I=[]
        for h in range(H):
            for l in range(L):p=h*(L+1)+l;I+=[p,p+L+1,p+1,p+1,p+L+1,p+L+2]
        M.poe(V,N,C,4,K,U,I)
        # o cabinho
        s=nz(np.cross(ex,[0,1,.2]))*.016;q=c-ex*R*1.25;z=np.array([1.22,5.62,0]);M.poe([q-s,q+s,(q+z)/2+[0,.05,0]-s,(q+z)/2+[0,.05,0]+s,z-s,z+s],[0,1,0],hexc('8f8a3c'),4,[0,0,0,.5],[0,0],[0,1,2,1,3,2,2,3,4,3,5,4])
    return M
if __name__=='__main__':
    for nv in(0,1,2,3):palma(nv).grava('/tmp/arv/palma_%d.bin'%nv)
    cocos().grava('/tmp/arv/cocos_0.bin')
