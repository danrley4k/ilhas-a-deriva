# peças para montar as árvores da Ultra. Cada ponto: lugar, normal, cor (a cor sai em raiz, como as outras do jogo), a: o tipo (0 tronco, 1 talo, 2 folha, 3 folha seca, 4 miolo), c0: u ao longo do galho, t da base à ponta da folha, fase, e quanto a luz chega ali; uv
import numpy as np,struct
class Malha:
    def __init__(s):s.v=[];s.n=[];s.c=[];s.k=[];s.uv=[];s.i=[];s.q=0
    def poe(s,V,N,C,a,K,UV,I):
        V=np.asarray(V,float);m=len(V);b=lambda x,w:np.broadcast_to(np.asarray(x,float),(m,w))
        s.v.append(V);s.n.append(b(N,3));s.c.append(np.concatenate([b(C,3),np.full((m,1),a/4.)],1));s.k.append(b(K,4));s.uv.append(b(UV,2));s.i.append(np.asarray(I,int).reshape(-1)+s.q);s.q+=m
    def grava(s,f):
        v=np.concatenate(s.v).astype('<f4');n=np.concatenate(s.n);n=(n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-6)).astype('<f4');c=(np.clip(np.concatenate(s.c),0,1)*255+.5).astype('u1');k=(np.clip(np.concatenate(s.k),0,1)*255+.5).astype('u1');uv=np.concatenate(s.uv).astype('<f4');i=np.concatenate(s.i).astype('<i4')
        with open(f,'wb') as o:o.write(struct.pack('<ii',len(v),len(i)));[o.write(x.tobytes()) for x in(v,n,c,k,uv,i)]
        print(f.split('/')[-1],'pontos',len(v),'tri',len(i)//3)
nz=lambda v:v/max(np.linalg.norm(v),1e-9)
hexc=lambda h:np.array([int(h[i:i+2],16)/255 for i in(0,2,4)])
def tubo(M,P,R,L,cor,a,k,uv0=(1,1),ao=1.,topo=False,rug=None):
    """P: pontos do meio; R: raios; L: lados; cor(i,j) ou cor; k(i): u,t,fase"""
    P=np.asarray(P,float);n=len(P);T=np.gradient(P,axis=0);T/=np.linalg.norm(T,axis=1,keepdims=True);x=nz(np.cross(T[0],[.3,0,1.]));V=[];N=[];C=[];K=[];U=[];d=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))])
    for i in range(n):
        x=nz(x-T[i]*np.dot(x,T[i]));y=np.cross(T[i],x)
        for j in range(L+1):
            t=2*np.pi*j/L;o=x*np.cos(t)+y*np.sin(t);r=R[i]*(1 if rug is None else rug(i,j%L));V.append(P[i]+o*r);N.append(o);C.append(cor(i,j) if callable(cor) else cor);K.append([*k(i),ao(i,j) if callable(ao) else ao]);U.append([j/L*uv0[0],d[i]*uv0[1]])
    I=[]
    for i in range(n-1):
        for j in range(L):p=i*(L+1)+j;I+=[p,p+1,p+L+1,p+1,p+L+2,p+L+1]
    M.poe(V,N,C,a,K,U,I)
