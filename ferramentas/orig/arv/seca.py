# a árvore seca da Ultra: tronco torcido de topo quebrado e galhos nus que se dividem até a ponta
import sys;sys.path.insert(0,'/tmp/arv')
from base import *
def faz(nv):
    r=np.random.default_rng(14);M=Malha();cc=hexc('9ea3a9');cl=hexc('b9aa92');cg=hexc('5f5a55')
    pt=lambda y:np.array([.10*np.sin(y*1.25)-.03*y,y,.07*np.sin(y*1.7+.6)-.07*np.sin(.6)])
    ys=[[-.33,-.1,.04,.16,.34,.6,1.,1.5,2.,2.5,3.,3.45,3.78],[-.33,.05,.35,1.,2.,3.,3.75],[-.3,.4,2.,3.7],[-.3,.4,2.,3.7]][nv];L=[20,9,5,4][nv];raio=lambda y:.20*(1-.62*np.clip(y/3.8,0,1))+.15*np.exp(-max(y+.05,0)/.22)
    f0=1.2;rug=lambda i,j:1+.36*np.exp(-max(ys[i]+.1,0)/.26)*max(np.sin(j/L*6.2832*5+f0),-.35)+.09*np.sin(j/L*6.2832*3+ys[i]*2.6)+.05*np.sin(j/L*6.2832*7+ys[i]*4)
    tubo(M,[pt(y) for y in ys],[raio(y) for y in ys],L,lambda i,j:cc*(.85+.15*min(1,max(ys[i],0)/.8)),0,lambda i:(0,0,0),(1.5,.9),lambda i,j:min(1,.52+.48*max(ys[i],0)/.45),rug=rug)
    # o topo quebrado: lascas em pé
    G=[11,6,3,3][nv];b=pt(3.76);R=raio(3.78)
    for g in range(G):
        a=g/G*6.2832;d=np.array([np.cos(a),0,np.sin(a)]);o=np.array([-d[2],0,d[0]])*R*3.4/G*1.1;h=.10+.36*r.random()**1.5+(.22 if g in(2,3) else 0);M.poe([b+d*R*.95-o,b+d*R*.95+o,b+d*R*.55+[0,h,0]],nz(d+[0,.2,0]),cl,1,[[0,0,0,.95]]*3,[0,0],[0,1,2,0,2,1] if 0 else [0,2,1])
    ruas=[]
    def galho(p,d,C,r0,n,f,u0):
        # um galho que serpenteia; devolve filhos
        k=[6,4,3,3][nv] if n==0 else [5,3,2,2][nv] if n==1 else [4,2,2,2][nv];P=[p];v=d.copy()
        for i in range(k-1):v=nz(v+r.normal(size=3)*.20+np.array([0,.13 if n else .20,0]));P.append(P[-1]+v*C/(k-1))
        s=np.linspace(0,1,k);lados=[8,5,3,3][nv] if n==0 else [5,3,3,3][nv] if n==1 else 3;u=lambda i:float(np.clip(u0+(1-u0)*s[i]*[.35,.55,.9][min(n,2)],0,1))
        tubo(M,P,(r0*(1-.80*s)+.003)*np.where(s==0,.45 if n==0 else 1,1),lados,lambda i,j:(cc*.30+cg*.55)*(1-.30*s[i]) if n==0 else cg*(1.05-.2*s[i]),1,lambda i:(u(i)*.55,0,f),(1,1),.92)
        if n>=[3,2,1,1][nv]:return
        for q in range([5,4,5][min(n,2)] if nv<2 else 3):
            t=.30+.68*(q+r.random()*.7)/5 if q<4 else .97;i=min(int(t*(k-1)),k-2);z=t*(k-1)-i;c=P[i]*(1-z)+P[i+1]*z;dd=nz(nz(P[i+1]-P[i])*.75+nz(r.normal(size=3))*.85+[0,.12,0]);galho(c,dd,C*(.42+.22*r.random())*(1-.25*t),r0*(1-.80*t)*.62+.003,n+1,f,u(i))
    for y,a,C,r0 in((2.05,2.9,1.45,.080),(2.45,-.35,1.35,.075),(3.0,1.4,.95,.052),(3.25,-1.9,.85,.046),(1.35,.7,.45,.040)):
        galho(pt(y)+np.array([np.cos(a),0,np.sin(a)])*raio(y)*.12,nz([np.cos(a),.42,np.sin(a)]),C,r0,0 if y>1.5 else 1,r.random(),.05)
    return M
if __name__=='__main__':
    for nv in range(4):faz(nv).grava('/tmp/arv/seca_%d.bin'%nv)
