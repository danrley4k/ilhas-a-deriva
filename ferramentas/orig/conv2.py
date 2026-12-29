# o que saiu do jogo nas três qualidades (dados/{ini,jogo}_{0,1,2}) -> pacote que o monta2.gd transforma em malhas e cenas
from le import *
import math,hashlib
OUT='/home/claude/godot/proj/dados/';blob=bytearray();VISTO={}
def poe(a):
    b=np.ascontiguousarray(a).tobytes();h=hashlib.md5(b).digest()
    if h in VISTO:return VISTO[h]
    while len(blob)%4:blob.append(0)
    o=len(blob);blob.extend(b);VISTO[h]=[o,len(b)];return VISTO[h]
def solda(vs,ix):
    J=np.concatenate([np.ascontiguousarray(v).view(np.uint8).reshape(len(v),-1) for v in vs],1)[ix]
    _,pri,inv=np.unique(J.view([('',np.uint8)]*J.shape[1]).ravel(),return_index=True,return_inverse=True)
    ord_=np.argsort(np.argsort(pri));return ix[np.sort(pri)],ord_[inv]
MESH=[];HS={};NN={}
def malha(pre,g,faixa=None,cores=True,luz='aG',extra=()):
    ix=g['ix'] if faixa is None else g['ix'][faixa[0]:faixa[0]+faixa[1]]
    P=g['position'].astype(np.float32);N=g['normal'].astype(np.float32) if 'normal' in g else None
    arrs=[P]+([N] if N is not None else []);C=None
    if 'color' in g and cores:
        c=np.sqrt(np.clip(g['color'][:,:3]/1.3,0,1));a=g[luz][:,:1]/3 if luz and luz in g else np.zeros((len(P),1))
        C=np.clip(np.round(np.concatenate([c,a],1)*255),0,255).astype(np.uint8);arrs.append(C)
    ex=[g[k] if k in g else np.zeros((len(P),3),np.float32) for k,_ in extra];arrs+=ex
    h=hashlib.md5(ix.tobytes()+b''.join(np.ascontiguousarray(a).tobytes() for a in arrs)+str([f for _,f in extra]).encode()).digest()
    if h in HS:return HS[h]
    NN[pre]=NN.get(pre,-1)+1;nome=f'{pre}_{NN[pre]}' if NN[pre] else pre
    cons,ix2=solda(arrs,ix);ix2=ix2.reshape(-1,3)[:,[0,2,1]].ravel()   # no Godot a frente gira para o outro lado
    MESH.append({'n':nome,'v':len(cons),'P':poe(P[cons]),'N':poe(N[cons]) if N is not None else None,'C':poe(C[cons]) if C is not None else None,'I':poe(ix2.astype(np.int32)),'E':[[f,poe(e[cons])] for (k,f),e in zip(extra,ex)]})
    HS[h]=nome;return nome
def pedacos(nome,g,lado,extra,luz):
    P=g['position'];T=g['ix'].reshape(-1,3);c=P[T].mean(1);k=np.floor(c[:,[0,2]]/lado).astype(int)
    return [malha(nome,{**g,'ix':T[(k==q).all(1)].ravel()},extra=extra,luz=luz) for q in np.unique(k,axis=0)]
TR=lambda W:[W[0],W[4],W[8],W[12],W[1],W[5],W[9],W[13],W[2],W[6],W[10],W[14]]
def inst(M,C,sel,cust=False):
    return np.array([TR(M[i*16:i*16+16])+([1,1,1,1]+[*C[i*3:i*3+3],0] if cust else [*np.sqrt(np.clip(C[i*3:i*3+3],0,None)),1]+[0,0,0,0]) for i in sel],np.float32)
TAM_C={'cenouraM':[.5,.4],'batataM':[.55,.42],'graveto':[.62,.3],'pedrinha':[.55,.42],'rocha':[1.95,.66],'negra':[1.5,.6],'cristal':[1.2,.4],'ferro':[1.7,.6],'ouro':[1.7,.6],'obsidiana':[1.7,.6],'palma':[.72,.5],'arvore':[1.3,.55],'bordo':[1.3,.55],'pinheiro':[1.0,.5],'seca':[.95,.5],'arbusto':[1.3,.45]}
TAM_M={'cenouraM':[.4,.2,.34],'batataM':[.42,.2,.36],'graveto':[.5,.05,.28],'pedrinha':[.42,.08,.36],'palma':[2.5,1.7,.34],'arvore':[2.35,1.5,.46],'bordo':[2.35,1.5,.46],'pinheiro':[1.65,1.2,.42],'seca':[.95,.9,.34],'rocha':[1.4,.3,.5],'negra':[1.3,.5,.5],'cristal':[.95,.6,.36],'ferro':[1.25,.3,.5],'ouro':[1.25,.3,.5],'obsidiana':[1.25,.35,.5],'arbusto':[.95,.2,.42]}
SOL=(-0.2058135257,0.8949894607,-0.3957709664);h_=math.hypot(SOL[0],SOL[2]);UX=-SOL[0]/h_;UZ=-SOL[2]/h_;PU=min(1.5,h_/(SOL[1]+.18))
ARV=('palma','arvore','bordo','pinheiro','seca');MAO=('graveto','pedrinha')
EX={'moita':[('aGa','f3'),('aBg','f3')],'folha':[('aUv','f3')],'pedra':[('aS','f3')]}
chao=json.load(open(D+'chao_1.json'));H=np.array(chao['H']).reshape(chao['N'],-1);x0=chao['x0'];CEL=chao['CEL']
def alt(x,z):
    gx=(x-x0)/CEL;gz=(z-x0)/CEL;i=math.floor(gx);j=math.floor(gz);n=chao['N']
    if i<0 or j<0 or i>=n-1 or j>=n-1:return -12
    u=gx-i;v=gz-j;a,b,c,d=H[j,i],H[j,i+1],H[j+1,i],H[j+1,i+1];return a+(b-a)*u+(c-a)*v if u+v<1 else d+(c-d)*(1-u)+(b-d)*(1-v)
def monta(f,Q):
    E=Est(f'{f}_{Q}');D_=E.d;O=[];al=Q==2
    def mt_(k,s,g):
        if k.startswith('real'):return 'folha' if 'aUv' in g else 'alta'
        if k.startswith('moita'):return 'moita'
        if k.startswith('baixa'):return 'baixa'
        if k.startswith('alta'):return 'alta' if s==2 else 'alta0'
        if (k.startswith('torre') or k.startswith('pedra')) and al and 'aS' in g:return 'pedra'
        return 'lambert'
    def geo(i,k,s,pre):
        g=E.geo(i);m=mt_(k,s,g);ex=list(EX.get(m,[]))
        if m=='moita' and al:ex.append(('aFo','f3'))
        return malha(pre,g,extra=ex),m
    for I in D_['isl']:
        if not I['vis']:continue
        meu=I['x']==640 and I['z']==25;pos=[I['x'],-I['sink'],I['z']]
        tc='chao2' if I['b']=='vulcao' else 'chao1' if I['b']=='gelo' else 'chao0';ex=[('aV','u8')];dist=math.hypot(I['x']-640,I['z']-27.5)-I['r'];lz='aQ' if tc=='chao2' else None
        gi=I['chao']['ll'] if dist>334 else I['chao']['l'];ml=malha('chaoL',E.geo(gi),extra=ex,luz=lz)
        if meu:
            for m in pedacos('chao',E.geo(I['chao']['g']),39,ex,lz):O.append(dict(t='m',m=m,mat=tc,pos=pos,som=0))
        else:O.append(dict(t='m',m=ml,mat=tc,pos=pos,som=0))
        if al:O.append(dict(t='m',m=ml,mat='chaoR'+tc[-1],pos=pos,som=0,lay=2))
        for e in I['fixos']:
            g=E.geo(e['g']);k=e['m']['k']
            if e['n']=='casa':
                sb=g['sb'];m='pedra' if al and 'aS' in g else 'lambert';O.append(dict(t='m',m=malha('casa',g,(0,sb[0]),extra=EX.get(m,[])),mat=m,pos=pos,som=0,lay=3))
                O.append(dict(t='m',m=malha('casaS',{'position':g['position'],'ix':g['ix'],'normal':g['normal']},(sb[0],sb[1])),mat='sombra',pos=pos,som=2))
            elif e['n'] in('dec','casaL'):O.append(dict(t='m',m=malha('dec',g),mat='lambert',pos=pos,som=0,lay=3))
            elif 'aL' in g:O.append(dict(t='m',m=malha('lava',g,extra=[('aL','f4')]),mat='lava',pos=pos,som=0))
            elif 'uv' in g and e['m']['t']=='ShaderMaterial' and I['b']!='abismo' and e['n']!='':pass
        if meu:
            for e in E.d['geral'] if 0 else I['fixos']:
                g=E.d['geos'][e['g']]['at']
                if e['m']['t']=='ShaderMaterial' and 'uv' in g:O.append(dict(t='fogo',pos=[e['W'][12],e['W'][13],e['W'][14]]))
        MA=[];ML=[]
        for p in I['pl']:
            M=E.arr(p['M'],'Float32Array',p['n']*16);C=E.arr(p['C'],'Float32Array',p['n']*3);K=E.arr(p['K'],'Uint8Array',p['n']);viv=[i for i in range(p['n']) if K[i]]
            if not viv:continue
            ti=p['ti'];k=p['m']['k'];s=p['m']['s'];pg,mat=geo(p['perto'],k,s,ti);cu=mat=='baixa'
            L=geo(p['L'],p['ml']['k'],p['ml']['s'],ti) if p['L']>=0 and p['ml'] else None;Z=geo(p['Z'],p['mz']['k'],p['mz']['s'],ti) if p['Z']>=0 and p['mz'] else None
            if L and L[0]==pg:L=None
            if meu:
                if ti in TAM_C:
                    for i in viv:
                        m=M[i*16:i*16+16];x,y,z=map(float,m[12:15]);sc=math.hypot(m[0],m[1],m[2]);gx=(alt(x+.7,z)-alt(x-.7,z))/1.4;gz=(alt(x,z+.7)-alt(x,z-.7))/1.4
                        if 1:r=TAM_C[ti][0]*sc;MA.append([r,0,0,x, gx*r,1,gz*r,y+.05+.045, 0,0,r,z, 1,1,1,TAM_C[ti][1], 0,0,0,0])
                        if 1:
                            r=TAM_M[ti][0]*sc;a_=TAM_M[ti][1]*sc;d=a_*PU;a=1+a_*PU*.3/r;X=x+UX*d;Zz=z+UZ*d;sx=gx*UX+gz*UZ;sz=-gx*UZ+gz*UX
                            ML.append([UX*r*a,0,-UZ*r,X, sx*r*a,1,sz*r,y+.05+gx*(X-x)+gz*(Zz-z)+.045, UZ*r*a,0,UX*r,Zz, 1,1,1,TAM_M[ti][2], 0,0,0,0])
                if ti in ARV:
                    co=[e for e in I['fixos'] if e['n']=='*']
                    for i in viv:
                        b=dict(t='mm',pos=pos,b=poe(inst(M,C,[i],cu)),q=1,som=0,lo='arv');O.append({**b,'m':pg,'mat':mat,'nv':0,'no':ti+str(i)})
                        lg,lm=L if L else geo(p['Ln'],k,s,ti);O.append({**b,'m':lg,'mat':lm,'nv':1})
                        O.append(dict(t='mm',m=malha(ti+'S',E.geo(p['S']),cores=False),mat='sombra',pos=pos,b=b['b'],q=1,som=2))
                        if ti=='palma' and co:O.append(dict(t='mm',m=malha('cocos',E.geo(co[0]['g'])),mat='alta',pos=pos,b=poe(inst(M,np.ones(p['n']*3),[i])),q=1,som=0,lo='arv',nv=0))
                    if al:xg,xm=geo(p['X'],k,s,ti);O.append(dict(t='mm',m=xg,mat=xm,pos=pos,b=poe(inst(M,C,viv,cu)),q=len(viv),som=0,lay=2))
                    continue
                mao=ti in MAO;pe=mao or ti in('rocha','negra','cristal','ferro','ouro','obsidiana')
                lado=20. if pe else 10. if al and ti!='arbusto' else 12.;cel={}
                for i in viv:cel.setdefault((math.floor(M[i*16+12]/lado),math.floor(M[i*16+14]/lado)),[]).append(i)
                lo='mao' if mao else 'pedra' if pe else ti if ti in('capim','flor','arbusto') else 'enf';gr=0 if pe or ti in('arbusto','concha','folhaC') else 1 if ti=='capim' else 2
                for q,l in cel.items():
                    d=dict(t='mm',pos=pos,b=poe(inst(M,C,l,cu)),q=len(l),som=0,lo=lo,gr=gr)
                    if mao:d['no']=f'{ti}_{q[0]}_{q[1]}'
                    nv=[(pg,mat)]+([L] if L else [])+([Z] if Z and al else [])
                    for j,(gm,mm) in enumerate(nv):
                        o={**d,'m':gm,'mat':mm,'nv':j if len(nv)>1 else -1}
                        if mao:o['no']+=f'_n{j}'
                        O.append(o)
                    if pe or ti=='arbusto':O.append(dict(t='mm',m=malha(ti+'S',E.geo(p['S'] if p['S']>=0 else p['perto']),cores=False),mat='sombra',pos=pos,b=d['b'],q=len(l),som=2,lo=lo,nv=-1,**({'no':d['no']+'_n9'} if mao else {})))
                if al and ti=='rocha':O.append(dict(t='mm',m=malha(ti+'S',E.geo(p['S'])),mat='lambert',pos=pos,b=poe(inst(M,C,viv,cu)),q=len(viv),som=0,lay=2))
            else:
                if p['gr']=='peq' and ti!='arbusto' or ti in(*MAO,'cenouraM','batataM','folhaC'):continue
                if dist>{'arbusto':92 if Q else 64}.get(ti,170 if p['gr']=='med' else 1e9):continue
                gi=(p['Y'] if dist>334 else p['X']) if p['gr']=='alta' else -1
                gm,mm=geo(gi,k,s,ti) if gi>=0 else (L or (pg,mat));O.append(dict(t='mm',m=gm,mat=mm,pos=pos,b=poe(inst(M,C,viv,mm=='baixa')),q=len(viv),som=0,lay=3 if p['gr']=='alta' else 1))
        for l,n in((MA,'manchasS'),(ML,'manchasL')):
            if l:O.append(dict(t='mm',m='quad',mat='mancha',pos=pos,b=poe(np.array(l,np.float32)),q=len(l),som=0,no=n))
    return dict(obj=O),E
S={'c':{}};malha('quad',{'position':np.array([[-1,0,-1],[1,0,-1],[-1,0,1],[1,0,1]],np.float32),'normal':np.array([[0,1,0]]*4,np.float32),'ix':np.array([0,2,1,1,2,3])})
Es={}
for f in('ini','jogo'):
    for Q in(0,1,2):S['c'][f'{f}{Q}'],Es[f,Q]=monta(f,Q);print(f,Q,len(S['c'][f'{f}{Q}']['obj']),'objetos')
for f in('ini','jogo'):
    E=Es[f,1];DD=E.d;ch=chao if f=='jogo' else json.load(open(D+'chao_ini.json'))
    S[f]={'chao':{**{k:ch[k] for k in('N','x0','CEL','pier','nos','x','z','r')},'H':poe(np.array(ch['H'],np.float32))},'isl':[[I['x'],I['z'],I['forma'],I['i'],I['b']] for I in DD['isl'] if I['vis']],'uni':{k:v for k,v in DD['uni'].items() if k not in('uH','uN','uO')},'cam':DD['cam'],'uH':poe(E.arr(DD['uni']['uH']['o'],'Uint16Array',DD['uni']['uH']['tex'][0]**2))}
Ej=Es['jogo',2];DD=Ej.d
tx=lambda o,t='Uint8Array':[poe(Ej.arr(o['o'],t,o['w']*o['h']*4)),o['w'],o['h']]
S['tex']={'uN':[poe(Ej.arr(DD['uni']['uN']['o'],'Uint8Array',256*256*4)),256,256],'uCh':tx(DD['texCh']),'uTN':tx(DD['texNuv']),'uFo':tx(DD['fo']),'uFb':tx(DD['fb']),'uO':tx(DD['uO'])}
print({k:v[1:] for k,v in S['tex'].items()},DD['uO']['t'])
def limpa(g):
    t=g['ix'].reshape(-1,3);_,q=np.unique(np.sort(t,1),axis=0,return_index=True);g['ix']=t[np.sort(q)].ravel();return g
for e in DD['geral']:
    if e['n']=='mar':malha('marP',limpa(Ej.geo(e['g'])))
    if e['n'] in('ceu','muro'):malha(e['n'],{k:v for k,v in Ej.geo(e['g']).items() if k!='normal'})
    if e['n']=='mNuv':
        a=Ej.arr(e['ia']['aN']['o'],'Float32Array',e['ia']['aN']['c']*4).reshape(-1,4)[:46];b=Ej.arr(e['ia']['aK']['o'],'Float32Array',e['ia']['aK']['c']*3).reshape(-1,3)[:46]
        S['nuvens']=[poe(np.array([[1,0,0,0,0,1,0,0,0,0,1,0,*A,*B,0] for A,B in zip(a,b)],np.float32)),len(a)]
Em=Est('jogo');[malha('marM',limpa(Em.geo(e['g']))) for e in Em.d['geral'] if e['n']=='mar']       # a malha do mar do celular
S['pes']=[]
for Q in(0,1,2):
    Ei=Es['ini',Q];pe=[e for e in Ei.d['geral'] if e['sk'] and e['m']['k'].startswith('pessoa')][:2];l=[]
    for j,e in enumerate(pe):
        g=Ei.geo(e['g']);si=g['skinIndex'][:,:4].astype(np.int32);sw=g['skinWeight'][:,:4].astype(np.float32)
        if g['skinWeight'].dtype!=np.float32:sw=sw/np.iinfo(g['skinWeight'].dtype).max
        sw=sw.copy();sw[:,2:]=0;sw/=np.maximum(sw.sum(1,keepdims=True),1e-6)
        ex=[('si','bone'),('sw','peso')]
        if Q==2:g['tp']=np.concatenate([g['position'],g['aT'][:,:1]],1).astype(np.float32);ex.append(('tp','f4'))
        l.append(malha(f'pes{Q}{j}',{**g,'si':si,'sw':sw},luz=None,extra=ex))
    S['pes'].append(l)
print('pessoa',S['pes']);S['mesh']=MESH
json.dump(S,open(OUT+'pac.json','w'));open(OUT+'pac.bin','wb').write(blob)
print(len(MESH),'malhas',len(blob)//1024,'KB')
