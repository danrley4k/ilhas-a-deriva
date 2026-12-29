# a árvore comum e o bordo da Ultra: a copa é feita de tufos (cada galho grosso acaba em um), e cada tufo de folhas de verdade, soltas. Os modelos de longe usam as mesmas folhas, menos e maiores, para a troca não aparecer
import sys;sys.path.insert(0,'/tmp/arv')
from base import *
ESP={
 'arvore':dict(s=11,nc=15,cy=3.78,rh=1.62,rv=1.28,rc=(.66,.92),cores=('3a8a28','5ca22e','8fbc3c'),lg=.112,cp=.195,n=3700,casca='8d7a64',alt=2.05,br=.0,star=False),
 'bordo':dict(s=23,nc=16,cy=3.86,rh=1.60,rv=1.42,rc=(.62,.90),cores=('a31c16','dd4a1a','f5a22c'),lg=.17,cp=.23,n=1900,casca='857464',alt=1.95,br=.05,star=True)}
NV=[1.0,.30,.085,.075]      # quantas folhas em cada modelo: perto, meio, longe, sombra
def bez(a,b,c,n):t=np.linspace(0,1,n)[:,None];return (1-t)**2*a+2*t*(1-t)*b+t*t*c
def faz(nome,nv):
    E=ESP[nome];r=np.random.default_rng(E['s']);M=Malha();CO=np.array([0,E['cy'],0.])
    # tufos em volta de um ovo, uns maiores que os outros
    T=[]
    for i in range(E['nc']):
        y=1-2*(i+.5)/E['nc'];a=i*2.39996+r.normal()*.25;h=np.sqrt(max(0,1-y*y));d=np.array([np.cos(a)*h,y,np.sin(a)*h]);R=r.uniform(*E['rc'])*(1-.10*max(y,0));k=1.0+r.normal()*.07
        T.append((CO+d*[E['rh']*k,E['rv']*k,E['rh']*k],R,d))
    T.append((CO+[0.1,.05,.05],1.38,np.array([0,1.,0])))
    # tronco: engrossa no pé, em raízes, e entorta um pouco
    top=E['alt'];tr=lambda y:np.array([.055*np.sin(y*1.1+.4)-.055*np.sin(.4),y,.05*np.sin(y*.9)])
    ys=[[-.32,-.1,.04,.16,.32,.55,.9,1.3,1.7,top,top+.6,top+1.3],[-.32,.06,.3,.8,1.4,top,top+1.2],[-.3,.35,1.2,top+.9],[-.3,.35,1.2,top+.9]][nv];L=[22,10,6,5][nv]
    raio=lambda y:(.165+.05*np.exp(-max(y,0)/.8)+.13*np.exp(-max(y+.05,0)/.20))*(1-.62*np.clip((y-top)/1.3,0,1))*(1-.13*np.clip(y/top,0,1))
    f0=r.random()*6.28;rug=lambda i,j:1+.34*np.exp(-max(ys[i]+.1,0)/.24)*max(np.sin(j/L*6.2832*5+f0),-.35)+.035*np.sin(j/L*6.2832*3+ys[i]*1.7)
    cc=hexc(E['casca']);cg=hexc('5a4736');tubo(M,[tr(y) for y in ys],[raio(y) for y in ys],L,lambda i,j:cc*(.82+.18*min(1,max(ys[i],0)/.8)),0,lambda i:(0,0,0),(1.6,.9),lambda i,j:min(1,.50+.50*max(ys[i],0)/.45)*(1-.45*np.clip((ys[i]-top+.2)/.8,0,1)),rug=rug)
    # galhos: do tronco até o meio de cada tufo, e dali raminhos até a casca do tufo
    F=[r.random() for _ in T];us=lambda p:float(np.clip((np.linalg.norm((p-tr(min(p[1],top+1)))*[1,.7,1])-.15)/2.3,0,1))
    if nv<3:
        for i,(c,R,d) in enumerate(T[:-1]):
            b=tr(top*(.80+.12*r.random())+max(0,d[1])*.9+.12);m=(b+c)/2+np.array([0,.02-.28*(1-abs(d[1])),0])+r.normal(size=3)*.07;P=bez(b,m,c+[0,-.12*R,0],[7,4,2][nv]);s=np.linspace(0,1,len(P));ra=(.075-.052*s)*(1+.5*np.exp(-s/.10))
            tubo(M,P,ra,[7,4,3][nv],cg,1,lambda k,P=P,i=i:(us(P[k]),0,F[i]),(1,1),lambda k,j:.60 if s[k]<.8 else .52)
            if nv<2:
                for q in range(9 if nv==0 else 4):
                    e=nz(r.normal(size=3)+d*.9+[0,.35,0]);p0=P[-1]*(.7)+P[-2]*.3;p2=c+e*R*.52;pm=(p0+p2)/2+[0,.06,0];tubo(M,[p0,pm,p2],[.017,.012,.004],3,cg*.85,1,lambda k,A=(p0,pm,p2),i=i:(us(A[k]),0,F[i]),(1,1),.5)
    # folhas. As mesmas em todos os modelos: o de longe pega uma parte, na ordem do sorteio, e aumenta
    pes=np.array([R*R for _,R,_ in T]);pes[-1]*=.8;pes/=pes.sum();N=E['n'];q=int(N*NV[nv]);inc=(1/NV[nv])**.5*(1.0 if nv==0 else .92 if nv==1 else .84);c0,c1,c2=[hexc(x) for x in E['cores']]
    feitas=0
    for a in range([330,110,34,26][nv]):
        i=r.choice(len(T),p=pes);c,R,d=T[i];o=nz(r.normal(size=3)+[0,.25,0]);p=c*.97+CO*.03+o*R*.66*r.random()**.4;n0=nz(o+[0,.7,0]);e=nz(np.cross(n0,r.normal(size=3))+[0,-.2,0]);X=nz(np.cross(e,n0));l=[.34,.52,.92,.92][nv]*(.75+.5*r.random());w=l*.62
        alt=np.clip((p[1]-CO[1]+E['rv']*.9)/(E['rv']*2.2),0,1);cr=(c0*(1-alt)+c1*alt)*(.72+.20*r.random())
        M.poe([p-e*l*.5,p-X*w*.5,p+X*w*.5,p+e*l*.5-np.array([0,.2*l,0])],nz(n0*.5+o*.5+[0,.2,0]),cr,2,[[us(p),0,F[i],.42]]*4,[[.5,0],[0,.45],[1,.45],[.5,1]],[0,3,1,0,2,3])
    while feitas<q:
        i=r.choice(len(T),p=pes);c,R,d=T[i];o=nz(r.normal(size=3)+d*.55+[0,.22,0]);k=r.random()**.5;p=c+o*R*(.48+.58*k)*[1,.88,1];z=r.random(8);g=r.normal(size=6)
        # a que cairia no miolo de outro tufo não aparece: não gasta
        ent=max([1-np.linalg.norm((p-a)/[1,.88,1])/b for j,(a,b,_) in enumerate(T) if j!=i]);
        if ent>.52:continue
        feitas+=1
        fora=nz((p-CO)*[1,1.05,1]);n0=nz(o*.55+fora*.35+[0,.55,0]+g[:3]*.30);e=nz(np.cross(n0,g[3:])+[0,-.42,0]+o*.30);e=nz(e-n0*np.dot(e,n0)*.6);X=nz(np.cross(e,n0));n1=nz(np.cross(X,e));n1=n1 if np.dot(n1,n0)>0 else -n1
        l=E['cp']*(.78+.44*z[0])*inc;w=E['lg']*(.80+.40*z[1])*inc*(1 if not E['star'] else 1.0);cai=.10+.22*z[2]
        # luz: embaixo do tufo, no vão entre dois e no fundo da copa chega menos
        A=np.clip(.55+.45*o[1],0,1)*(1-np.clip(ent*1.9,0,.62))*np.clip(.30+.70*np.linalg.norm((p-CO)/[E['rh']+.6,E['rv']+.6,E['rh']+.6]),0,1);A=float(np.clip(.34+.86*A,0,1))
        alt=np.clip((p[1]-CO[1]+E['rv']*.9)/(E['rv']*2.2),0,1);cr=c0*(1-alt)**1.4+c1*(1-abs(alt*2-1.0))**.8*.9+c2*alt**1.7;cr=cr/((1-alt)**1.4+(1-abs(alt*2-1.0))**.8*.9+alt**1.7);cr=cr*(1-.30*z[3])+c2*.30*z[3]*max(0,o[1]+.3)*.9+cr*.30*z[3]*.1;cr=cr*(.84+.30*z[4])
        if nome=='arvore' and z[5]<.02:cr=hexc('c9a53a')*(.8+.3*z[4])
        Nn=nz(n1*.45+o*.40+fora*.45+[0,.12,0]);u=us(p);fa=F[i]*.8+.2*z[6];dn=np.array([0,-1.,0])
        if E['star'] and nv<2:
            f=lambda x,y:p+X*x*w+e*y*l+dn*cai*l*y*y*.8;V=[f(0,0),f(-.62,.30),f(-.20,.42),f(-.50,.80) if nv==0 else f(-.20,.42),f(0,1.05),f(.50,.80) if nv==0 else f(.20,.42),f(.20,.42),f(.62,.30)]
            if nv==0:
                V=[f(0,0),f(-.66,.22),f(-.24,.40),f(-.62,.74),f(-.17,.66),f(0,1.08),f(.17,.66),f(.62,.74),f(.24,.40),f(.66,.22)];I=[0,2,1,2,4,3,4,6,5,6,8,7,8,0,9,0,8,2,2,8,4,4,8,6];ts=[0,.35,.35,.8,.6,1,.6,.8,.35,.35];U=[[.5,0],[0,.3],[.4,.4],[.05,.7],[.4,.65],[.5,1],[.6,.65],[.95,.7],[.6,.4],[1,.3]]
            else:V=[f(0,0),f(-.62,.30),f(-.2,.45),f(0,1.05),f(.2,.45),f(.62,.30)];I=[0,2,1,2,4,3,4,0,5,0,4,2];ts=[0,.3,.4,1,.4,.3];U=[[.5,0],[0,.3],[.4,.4],[.5,1],[.6,.4],[1,.3]]
            Ns=[Nn+X*(.30*np.sign(a[0]-.5)) for a in U]
        elif nv==0:
            do=.20*w;f=lambda x,y:p+X*x*w+e*y*l+n1*abs(x)*2*do+dn*cai*l*y*y*.9;V=[f(0,0),f(-.46,.30),f(.46,.30),f(-.36,.68),f(.36,.68),f(0,1.0)];I=[0,2,1,1,2,3,2,4,3,3,4,5];ts=[0,.3,.3,.68,.68,1];U=[[.5,0],[0,.3],[1,.3],[.1,.68],[.9,.68],[.5,1]];Ns=[Nn,Nn-X*.38,Nn+X*.38,Nn-X*.30,Nn+X*.30,Nn]
        else:
            # duas metades dobradas na nervura
            do=.22*w*(1 if nv<2 else 0);V=[p,p-X*w*.5+e*l*.46+n1*do+dn*cai*l*.18,p+X*w*.5+e*l*.46+n1*do+dn*cai*l*.18,p+e*l+dn*cai*l*.8];I=[0,3,1,0,2,3];ts=[0,.45,.45,1];U=[[.5,0],[0,.45],[1,.45],[.5,1]];Ns=[Nn,Nn-X*.38,Nn+X*.38,Nn]
        pt=cr*(1.0 if not E['star'] else .92);M.poe(V,Ns,[cr*(1-t*.5)+pt*t*.5 for t in ts],2,[[u,t if nv<2 else 0,fa,A] for t in ts],U,I)
    return M
if __name__=='__main__':
    for n in(sys.argv[1:] or ESP):
        for nv in range(4):faz(n,nv).grava('/tmp/arv/%s_%d.bin'%(n,nv))
