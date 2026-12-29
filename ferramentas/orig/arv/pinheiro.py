# o pinheiro da Ultra: andares de galhos que descem, cada galho com raminhos dos dois lados e cada raminho com as agulhas. A neve é uma camada à parte, em cima do galho
import sys;sys.path.insert(0,'/tmp/arv')
from base import *
CO=np.array([0,3.0,0.])
def faz(nv):
    r=np.random.default_rng(31);M=Malha();tr=lambda y:np.array([.03*np.sin(y*.9),y,.025*np.sin(y*1.3+1)-.025*np.sin(1)])
    ys=[[-.45,-.1,.05,.2,.5,1.,1.8,2.8,3.8,4.8,5.55],[-.45,.05,.4,1.4,3.2,5.5],[-.4,.5,5.4],[-.4,.5,5.4]][nv];L=[14,8,5,4][nv];raio=lambda y:.21*(1-np.clip(y,0,5.6)/5.75)+.012+.10*np.exp(-max(y+.05,0)/.2)
    f0=2.;tubo(M,[tr(y) for y in ys],[raio(y) for y in ys],L,hexc('86705c'),0,lambda i:(0,0,0),(1.4,.9),lambda i,j:min(1,.45+.5*max(ys[i],0)/.5)*.9,rug=lambda i,j:1+.28*np.exp(-max(ys[i]+.1,0)/.22)*max(np.sin(j/L*6.2832*5+f0),-.3))
    ve=[hexc(x) for x in('1f5a3a','2f7a48','4f9a5a')];ne=hexc('f2f7ff');k=0;y=.62;az=0.
    while y<5.45:
        f=(y-.62)/4.85;C=(1.98*(1-f)**.86+.16);nb=int(round(9-3.5*f));az+=.9
        for b in range(nb):
            a=az+b*6.2832/nb+r.normal()*.13;id=r.random(8);Lb=C*(.86+.24*id[0]);d=np.array([np.cos(a),0,np.sin(a)]);lado=np.array([-d[2],0,d[0]]);y0=y+r.normal()*.07;el=np.radians(14+34*f-10*id[1]);cai=.62*(1-f)+.18;n=[5,3,3,2][nv];S=np.linspace(0,1,n);P=[tr(y0)+d*raio(y0)*.5]
            for i in range(1,n):s=(S[i]+S[i-1])/2;th=el-cai*np.sin(s*2.1)*1.15+.30*s**3;P.append(P[-1]+(d*np.cos(th)+np.array([0,np.sin(th),0]))*Lb/(n-1))
            P=np.array(P);fa=id[2];T=np.gradient(P,axis=0);T/=np.linalg.norm(T,axis=1,keepdims=True);us=lambda s:float(np.clip(s*(1-f*.5)*.62,0,1));luz=lambda s:float(np.clip(.36+.64*s**.7,0,1))*(.80+.20*f)
            Pi=lambda s:np.array([np.interp(s,S,P[:,j]) for j in range(3)]);Ti=lambda s:nz(np.array([np.interp(s,S,T[:,j]) for j in range(3)]))
            cb=ve[0]*(1-f)+ve[1]*f;cb=cb*(.86+.28*id[3]);neve=id[4]<.80
            if nv<2:tubo(M,P,.022*(1-S)*(1-.4*f)+.006,3,hexc('4a3a2c'),1,lambda i:(us(S[i]),0,fa),(1,1),lambda i,j:luz(S[i])*.7)
            # raminhos: o comprimento segue uma folha larga no meio do galho e a ponta
            m=max(3,int(round([9,5,0,0][nv]*(.35+.65*(1-f))*(1 if nv==0 else 1))))
            if nv<2:
                for q in range(m*2+1):
                    sd=0 if q==m*2 else(1 if q%2 else -1);s=.985 if q==m*2 else .14+.84*((q//2)+.5*(q%2)*.6+.3)/m;s=min(s,.985);p=Pi(s);t=Ti(s);z=r.random(5);l=(Lb*.40*np.sin(np.pi*min(1,(s*.80+.16)))**.8+.05)*(.85+.3*z[0]) if sd else Lb*.16+.05
                    e=nz(t*(.72 if sd else 1)+lado*sd*.80+np.array([0,-.16-.22*(1-f)+.10*z[1],0]));X=nz(np.cross(e,[0,1,0]));up=nz(np.cross(X,e));up=up if up[1]>0 else -up;cr=cb*(1-.35*s)+ve[2]*.35*s;cr=cr*(.88+.24*z[2]);A=luz(s);V=[];N=[];K=[];C_=[];U=[];I=[]
                    if nv==0:
                        # agulhas: dentes de serra dos dois lados do raminho, sem vão entre um e outro, e uma crista em cima
                        na=max(3,min(5,int(round(l/.085))));la=.165*(1-.22*f);kk=[us(s),0,fa,A*.80];kp=[us(s),.7,fa,A]
                        Q=[p+e*l*(h/na)-np.array([0,.05*l*(h/na)**2,0]) for h in range(na+1)];V+=Q;N+=[up]*(na+1);K+=[kk]*(na+1);C_+=[cr*.62]*(na+1);U+=[[.5,.2]]*(na+1)
                        for h in range(na):
                            for g in(-1,1):
                                j=len(V);v=nz(e*1.15+X*g*(.42+.38*r.random())+up*(-.20+.55*r.random()));V.append((Q[h]+Q[h+1])/2+v*la*(1-.45*h/na)*(.80+.4*r.random()));N.append(nz(up*.7+X*g*.5+[0,.2,0]));K.append(kp);C_.append(cr*(1.0+.25*r.random()));U.append([.5,1]);I+=[h,h+1,j]
                            if h%2==0:j=len(V);V.append((Q[h]+Q[h+1])/2+nz(e*.7+up*.8)*la*.62);N.append(nz(up+X*.5));K.append(kp);C_.append(cr*1.05);U.append([.5,1]);I+=[h,h+1,j]
                        j=len(V);V.append(Q[-1]+e*la*.55);N.append(up);K.append(kp);C_.append(cr*1.2);U.append([.5,1]);V+=[Q[-2]-X*.02,Q[-2]+X*.02];N+=[up]*2;K+=[kk]*2;C_+=[cr*.8]*2;U+=[[.5,.5]]*2;I+=[j,j+1,j+2]
                    else:
                        w_=.115;V=[p-X*w_*.5,p+X*w_*.5,p+e*l*.6-X*w_*.9,p+e*l*.6+X*w_*.9,p+e*l*1.12];N=[up-X*.4,up+X*.4,up-X*.4,up+X*.4,up];K=[[us(s),0,fa,A*.86]]*4+[[us(s),0,fa,A]];C_=[cr*.86]*4+[cr*1.05];U=[[0,0],[1,0],[0,.6],[1,.6],[.5,1]];I=[0,1,2,1,3,2,2,3,4]
                    M.poe(V,N,C_,2,K,U,I)
            else:
                X=lado;w_=Lb*.36;cr=cb*(.92+.16*id[5]);V=[P[0],Pi(.55)-X*w_+[0,-.10*Lb,0],Pi(.55)+[0,.05,0],Pi(.55)+X*w_+[0,-.10*Lb,0],P[-1]];up=np.array([0,1.,0]);M.poe(V,[up,up-X*.4,up,up+X*.4,up+d*.3],[cr*.7,cr*.95,cr*.9,cr*.95,cr*1.1],2,[[us(s),0,fa,luz(s)*.9] for s in(.05,.6,.55,.6,1)],[[.5,0],[0,.5],[.5,.5],[1,.5],[.5,1]],[0,2,1,0,3,2,1,2,4,2,3,4])
                if neve and nv==2:M.poe([Pi(.18)+up*.05,Pi(.6)-X*w_*.48+up*.06,Pi(.6)+X*w_*.48+up*.06,Pi(.94)+up*.03],[up,up-X*.3,up+X*.3,up+d*.3],ne*.93,4,[[us(.6),0,fa,.85]]*4,[0,0],[0,2,1,1,2,3])
            # neve: montinhos em cima do galho, mais na metade de fora
            if neve and nv<2:
                for q in range((4 if Lb>1.2 else 3 if Lb>.8 else 2 if Lb>.4 else 1) if nv==0 else 2 if Lb>.8 else 1):
                    s=[.84,.60,.38,.20][q]+.10*(r.random()-.5);w_=(Lb*(.098-.014*q)*(.70+.6*r.random())+.030)*(1 if nv==0 else 1.45);cp=w_*(1.30+.7*r.random());c=Pi(s)+np.array([0,.022,0]);t=Ti(s);G=[8,5][nv];V=[c+np.array([0,.028+.30*w_,0])+t*cp*.1];N=[[0,1,0]];rr=.80+.4*r.random(G)
                    for g in range(G):h=g/G*6.2832+id[7]*3;V.append(c+(t*np.cos(h)*cp+lado*np.sin(h)*w_)*rr[g]-np.array([0,.012+.26*abs(np.sin(h))*w_,0]));N.append(nz(t*np.cos(h)*.6+lado*np.sin(h)*.6+[0,.75,0]))
                    M.poe(V,N,ne,4,[[us(s),0,fa,min(1,luz(s)*1.15)]]*(G+1),[0,0],[x for g in range(G) for x in(0,1+g,1+(g+1)%G)])
        y+=.31*(1-f)+.17
    # a ponteira
    b=tr(5.45)
    for a in range([9,5,3,3][nv]):
        t=a*2.4;d=np.array([np.cos(t),0,np.sin(t)]);p=b+np.array([0,.04*a*(1 if nv==0 else 2),0]);v=nz(d*.55+[0,.7,0]);o=nz(np.cross(v,d+[.1,0,.2]))*.02;M.poe([p-o,p+o,p+v*.24],nz(d+[0,.6,0]),ve[1],2,[[.2,0,0,1]]*3,[[0,0],[1,0],[.5,1]],[0,1,2])
    return M
if __name__=='__main__':
    for nv in range(4):faz(nv).grava('/tmp/arv/pinheiro_%d.bin'%nv)
