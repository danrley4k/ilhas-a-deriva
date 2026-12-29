# transforma o que saiu do jogo (dados/*.json+bin) no pacote que o Godot monta (proj/dados/pac.json + pac.bin)
from le import *
import math
OUT='/home/claude/godot/proj/dados/'
blob=bytearray()
def poe(a):
    global blob
    while len(blob)%4:blob.append(0)
    o=len(blob);b=np.ascontiguousarray(a).tobytes();blob+=b;return [o,len(b)]
def solda(vs,ix):
    # junta pontos iguais: vs lista de matrizes por ponto
    J=np.concatenate([np.ascontiguousarray(v).view(np.uint8).reshape(len(v),-1) for v in vs],1)
    J=J[ix];_,pri,inv=np.unique(J.view([('',np.uint8)]*J.shape[1]).ravel(),return_index=True,return_inverse=True)
    # ordem de aparecimento, melhor para o cache da placa
    ord_=np.argsort(np.argsort(pri));cons=np.sort(pri);return ix[cons],ord_[inv]
MESH=[];NOM={}
def malha(nome,g,faixa=None,cores=True,luz='aG',extra=()):
    if nome in NOM:return nome
    ix=g['ix'] if faixa is None else g['ix'][faixa[0]:faixa[0]+faixa[1]]
    P=g['position'].astype(np.float32);N=g['normal'].astype(np.float32) if 'normal' in g else None
    arrs=[P]+([N] if N is not None else [])
    C=None
    if 'color' in g and cores:
        c=np.sqrt(np.clip(g['color'][:,:3]/1.3,0,1));a=g[luz][:,:1]/3 if luz and luz in g else np.zeros((len(P),1))
        C=np.clip(np.round(np.concatenate([c,a],1)*255),0,255).astype(np.uint8);arrs.append(C)
    ex=[g[k] for k,_ in extra];arrs+=ex
    cons,ix2=solda(arrs,ix)
    ix2=ix2.reshape(-1,3)[:,[0,2,1]].ravel()   # no Godot a frente gira para o outro lado
    m={'n':nome,'v':len(cons),'P':poe(P[cons]),'N':poe(N[cons]) if N is not None else None,'C':poe(C[cons]) if C is not None else None,'I':poe(ix2.astype(np.int32)),'E':[[f,poe(e[cons])] for (k,f),e in zip(extra,ex)]}
    MESH.append(m);NOM[nome]=len(MESH)-1;return nome
def pedacos(nome,g,lado,extra,luz):
    P=g['position'];T=g['ix'].reshape(-1,3);c=P[T].mean(1);k=np.floor(c[:,[0,2]]/lado).astype(int);r=[]
    for q in np.unique(k,axis=0):
        s=T[(k==q).all(1)].ravel();h={**g,'ix':s};r.append(malha(f'{nome}_{q[0]}_{q[1]}',h,extra=extra,luz=luz))
    return r
TR=lambda W:[W[0],W[4],W[8],W[12],W[1],W[5],W[9],W[13],W[2],W[6],W[10],W[14]]
def inst(M,C,K,sel,cust=False,fx=1):
    r=[]
    for i in sel:
        m=M[i*16:i*16+16];c=np.sqrt(np.clip(C[i*3:i*3+3],0,None))
        r.append(TR(m)+([1,1,1,1]+[*C[i*3:i*3+3],0] if cust else [*c,1]+[0,0,0,0]))
    return np.array(r,np.float32)
def monta(f,saida):
    E=Est(f);D=E.d;O=[]
    chao=json.load(open(OUT.replace('proj/dados','dados')+('chao.json' if f=='jogo' else 'chao_ini.json')))
    H=np.array(chao['H']).reshape(chao['N'],-1);x0=chao['x0'];CEL=chao['CEL']
    def alt(x,z):
        gx=(x-x0)/CEL;gz=(z-x0)/CEL;i=math.floor(gx);j=math.floor(gz);n=chao['N']
        if i<0 or j<0 or i>=n-1 or j>=n-1:return -12
        u=gx-i;v=gz-j;a,b,c,d=H[j,i],H[j,i+1],H[j+1,i],H[j+1,i+1];return a+(b-a)*u+(c-a)*v if u+v<1 else d+(c-d)*(1-u)+(b-d)*(1-v)
    for n,I in enumerate(D['isl']):
        if not I['vis']:continue
        meu=I['x']==640 and I['z']==25;pos=[I['x'],-I['sink'],I['z']];pre=f"{f}{I['i']}_"
        tc='chao2' if I['b']=='vulcao' else 'chao1' if I['b']=='gelo' else 'chao0';ex=[('aV','u8')]
        dist=math.hypot(I['x']-640,I['z']-27.5)-I['r']
        if meu:
            for m in pedacos(pre+'chao',E.geo(I['chao']['g']),39,ex,'aQ'):O.append(dict(t='m',m=m,mat=tc,pos=pos,som=0))
        else:
            gi=I['chao']['ll'] if dist>334 else I['chao']['l']
            O.append(dict(t='m',m=malha(f"chao{I['i']}_{gi}_{f}",E.geo(gi),extra=ex,luz='aQ' if tc=='chao2' else None),mat=tc,pos=pos,som=0))
        for e in I['fixos']:
            g=E.geo(e['g']);k=e['m']['k']
            if e['n']=='casa':
                sb=g['sb'];O.append(dict(t='m',m=malha(pre+'casa',g,(0,sb[0])),mat='lambert',pos=pos,som=0));O.append(dict(t='m',m=malha(pre+'casaS',{'position':g['position'],'ix':g['ix'],'normal':g['normal']},(sb[0],sb[1])),mat='sombra',pos=pos,som=2))
            elif e['n']=='dec':O.append(dict(t='m',m=malha(pre+'dec',g),mat='lambert',pos=pos,som=0))
            elif 'aL' in g:O.append(dict(t='m',m=malha(pre+'lava',g,extra=[('aL','f4')]),mat='lava',pos=pos,som=0))
            elif 'uv' in g and e['m']['t']=='ShaderMaterial':O.append(dict(t='fogo',pos=[e['W'][12],e['W'][13],e['W'][14]]))
        MA=[]
        for p in I['pl']:
            M=E.arr(p['M'],'Float32Array',p['n']*16);C=E.arr(p['C'],'Float32Array',p['n']*3);K=E.arr(p['K'],'Uint8Array',p['n']);viv=[i for i in range(p['n']) if K[i]]
            if not viv:continue
            ti=p['ti'];k=p['m']['k'];ds=p['m']['s']==2
            mat='moita' if k.startswith('moita') else ('baixa' if k.startswith('baixa') else ('alta' if ds else 'alta0') if k.startswith('alta') else 'lambert')
            exg=[('aGa','f3'),('aBg','f3')] if mat=='moita' else []
            geo=lambda i:malha(f"g_{f}_{i}",E.geo(i),extra=exg)
            cu=mat=='baixa'
            if meu:
                # TAM_C: a sombra do encosto
                TAM_C={'cenouraM':[.5,.4],'batataM':[.55,.42],'graveto':[.62,.3],'pedrinha':[.55,.42],'rocha':[1.95,.66],'negra':[1.5,.6],'cristal':[1.2,.4],'ferro':[1.7,.6],'ouro':[1.7,.6],'obsidiana':[1.7,.6],'palma':[.72,.5],'arvore':[1.3,.55],'bordo':[1.3,.55],'pinheiro':[1.0,.5],'seca':[.95,.5],'arbusto':[1.3,.45]}
                if ti in TAM_C:
                    for i in viv:
                        m=M[i*16:i*16+16];x,y,z=m[12:15];s=math.hypot(m[0],m[1],m[2]);r=TAM_C[ti][0]*s;gx=(alt(x+.7,z)-alt(x-.7,z))/1.4;gz=(alt(x,z+.7)-alt(x,z-.7))/1.4
                        MA.append([r,0,0,x, gx*r,1,gz*r,y+.05+.045, 0,0,r,z, 1,1,1,TAM_C[ti][1], 0,0,0,0])
                mao=ti in('graveto','pedrinha')
                if ti=='palma' or ti in('arvore','bordo','pinheiro'):
                    for i in viv:
                        b=inst(M,C,K,[i],cu);O.append(dict(t='mm',m=geo(p['perto']),mat=mat,pos=pos,b=poe(b),q=1,som=0,ate=26,vt='D',no=ti+str(i)));O.append(dict(t='mm',m=geo(p['Ln']),mat=mat,pos=pos,b=poe(b),q=1,som=0,de=26,vt='D'));O.append(dict(t='mm',m=geo(p['S']),mat='sombra',pos=pos,b=poe(b),q=1,som=2))
                        co=[e for e in I['fixos'] if e['n']=='*']
                        if ti=='palma' and co:O.append(dict(t='mm',m=malha(f'cocos_{f}',E.geo(co[0]['g'])),mat='alta',pos=pos,b=poe(inst(M,np.ones(p['n']*3),K,[i])),q=1,som=0,ate=26,vt='D'))
                    continue
                lado=20. if mao or ti=='rocha' else 12.;cel={}
                for i in viv:cel.setdefault((math.floor(M[i*16+12]/lado),math.floor(M[i*16+14]/lado)),[]).append(i)
                ate={'arbusto':92,'rocha':170}.get(ti,50)
                for q,l in cel.items():
                    b=inst(M,C,K,l,cu);pr=ti in('capim','arbusto') and p['L']>=0
                    d=dict(t='mm',mat=mat,pos=pos,b=poe(b),q=len(l),som=1 if ti=='rocha' else 0)
                    if mao:O.append({**d,'m':geo(p['perto']),'som':1,'ate':95,'no':ti+'_%d'%len(O)});continue
                    if pr:
                        lim=11 if ti=='capim' else 18;O.append({**d,'m':geo(p['perto']),'ate':lim});O.append({**d,'m':geo(p['L']),'de':lim,'ate':ate+9})
                    else:O.append({**d,'m':geo(p['perto']),'ate':ate+9})
                    if ti=='arbusto':O.append({**d,'m':geo(p['S']),'mat':'sombra','som':2,'ate':45})
            else:
                if p['gr']=='peq' and ti!='arbusto' or ti in('graveto','pedrinha','cenouraM','batataM','folhaC'):continue
                if dist>{'arbusto':92}.get(ti,170 if p['gr']=='med' else 1e9):continue
                gi=(p['Y'] if dist>334 else p['X']) if p['gr']=='alta' else p['perto']
                if gi<0:gi=p['L']
                O.append(dict(t='mm',m=geo(gi),mat=mat,pos=pos,b=poe(inst(M,C,K,viv,cu)),q=len(viv),som=0))
        if MA:O.append(dict(t='mm',m='quad',mat='mancha',pos=pos,b=poe(np.array(MA,np.float32)),q=len(MA),som=0,ate=0,no='manchas'))
    saida[f]={'obj':O,'chao':{**{k:chao[k] for k in('N','x0','CEL','pier','nos','x','z','r')},'H':poe(np.array(chao['H'],np.float32))},'isl':[[I['x'],I['z'],I['forma'],I['i'],I['b']] for I in D['isl'] if I['vis']],'uni':{k:v for k,v in D['uni'].items() if k not in('uH','uN')},'luz':D['luz'],'cam':D['cam'],'uH':poe(E.arr(D['uni']['uH']['o'],'Uint16Array',D['uni']['uH']['tex'][0]**2))}
    return E
S={}
Ei=monta('ini',S);Ej=monta('jogo',S)
D=Ej.d;S['uN']=poe(Ej.arr(D['uni']['uN']['o'],'Uint8Array',256*256*4));S['uCh']=[poe(Ej.arr(D['texCh']['o'],'Uint8Array',D['texCh']['w']**2*4)),D['texCh']['w']];S['nuv']=[poe(Ej.arr(D['texNuv']['o'],'Uint8Array',D['texNuv']['w']*D['texNuv']['h']*4)),D['texNuv']['w'],D['texNuv']['h']]
malha('quad',{'position':np.array([[-1,0,-1],[1,0,-1],[-1,0,1],[1,0,1]],np.float32),'normal':np.array([[0,1,0]]*4,np.float32),'ix':np.array([0,2,1,1,2,3])})
# mar, céu, muro e nuvens
for e in D['geral']:
    if e['n']=='mar':
        g=Ej.geo(e['g']);t=g['ix'].reshape(-1,3);_,q=np.unique(t,axis=0,return_index=True);g['ix']=t[np.sort(q)].ravel();print('mar',len(q));malha('mar',g)
    if e['n']=='ceu':malha('ceu',{k:v for k,v in Ej.geo(e['g']).items() if k!='normal'})
    if e['n']=='muro':malha('muro',{k:v for k,v in Ej.geo(e['g']).items() if k!='normal'})
    if e['n']=='mNuv':
        a=Ej.arr(e['ia']['aN']['o'],'Float32Array',e['ia']['aN']['c']*4).reshape(-1,4)[:34];b=Ej.arr(e['ia']['aK']['o'],'Float32Array',e['ia']['aK']['c']*3).reshape(-1,3)[:34]
        S['nuvens']=poe(np.array([[1,0,0,0,0,1,0,0,0,0,1,0,*A,*B,0] for A,B in zip(a,b)],np.float32))
# pessoa: a da tela de início
pe=[e for e in Ei.d['geral'] if e['sk']][:2];S['pes']=[]
for j,e in enumerate(pe):
    g=Ei.geo(e['g']);si=g['skinIndex'][:,:4].astype(np.int32);sw=g['skinWeight'][:,:4].astype(np.float32)
    if g['skinWeight'].dtype!=np.float32:sw=sw/np.iinfo(g['skinWeight'].dtype).max
    sw=sw.copy();sw[:,2:]=0;sw/=np.maximum(sw.sum(1,keepdims=True),1e-6)
    S['pes'].append(malha(f'pes{j}',{**g,'si':si,'sw':sw},luz=None,extra=[('si','bone'),('sw','peso')]))
S['mesh']=MESH
json.dump(S,open(OUT+'pac.json','w'));open(OUT+'pac.bin','wb').write(blob)
print(len(MESH),'malhas',len(blob)//1024,'KB',{f:len(S[f]['obj']) for f in('ini','jogo')})
