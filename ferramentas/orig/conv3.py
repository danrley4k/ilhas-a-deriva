# todas as ilhas do jogo (dados/moldes_{0,1,2}, feitas por tira3.sh) -> pacote que o monta3.gd transforma em cenas: res://g/il/
# cada ilha vira duas cenas por qualidade: p (de perto, árvore por árvore) e l (de longe, com o grupo M, do meio, e o F, do fundo)
import sys;sys.argv=['x'];src=open('/home/claude/godot/orig/conv2.py').read();exec(src[:src.index('chao=json.load')])
import json,struct
MESH.clear();HS.clear();NN.clear()
_poe=poe
def arr_(a,k):return (np.round(np.asarray(a,np.float64)*k)/k).astype(np.float32)   # contas redondas ocupam bem menos no aplicativo (menos de 1 mm)
def malha3(pre,g,**k):
    g=dict(g);g['position']=arr_(g['position'],2048);
    if 'normal' in g:g['normal']=arr_(g['normal'],256)
    for e,f in k.get('extra',()):
        if f in('f3','f4') and e in g:g[e]=arr_(g[e],1024)
    return malha('i_'+pre,g,**k)
inst0=inst
def inst(*a):
    r=inst0(*a);r[:,[3,7,11]]=arr_(r[:,[3,7,11]],1024);r[:,[0,1,2,4,5,6,8,9,10]]=arr_(r[:,[0,1,2,4,5,6,8,9,10]],2048);r[:,12:]=arr_(r[:,12:],256);return r
H=None;NG=0;X0=0;CEL=1.5
def alt(x,z):
    gx=(x-X0)/CEL;gz=(z-X0)/CEL;i=math.floor(gx);j=math.floor(gz);n=NG
    if i<0 or j<0 or i>=n-1 or j>=n-1:return -12
    u=gx-i;v=gz-j;a,b,c,d=H[j,i],H[j,i+1],H[j+1,i],H[j+1,i+1];return a+(b-a)*u+(c-a)*v if u+v<1 else d+(c-d)*(1-u)+(b-d)*(1-v)
PED=('rocha','negra','cristal','ferro','ouro','obsidiana')
def mt_(k,ti,g,al):
    s=k
    if s.startswith('real'):return 'folha' if 'aUv' in g else 'alta'
    if s.startswith('moita'):return 'moita'
    if s.startswith('baixa'):return 'baixa'
    if s.startswith('chao'):return 'chao1'
    if s.startswith('alta'):return 'altaS'
    if (s.startswith('torre') or s.startswith('pedra')) and al and 'aS' in g:return 'pedra'
    return 'lambert'
def chaoI(pre,g,tc):return malha3(pre,g,extra=[('aV','u8')],luz='aQ' if tc=='chao2' else None)
def assado(g,M,C):   # monte de neve: vira chão, já no lugar
    P=[];N=[];Co=[];V=[];ix=[];n=len(g['position'])
    for a,m in enumerate(M):
        m=m.reshape(4,4).T;R=m[:3,:3];P.append(g['position']@R.T+m[:3,3]);nn=g['normal']@np.linalg.inv(R);N.append(nn/np.maximum(np.linalg.norm(nn,axis=1,keepdims=True),1e-9));Co.append(np.concatenate([g['color'][:,:3]*C[a]],1));V.append(g['aV'] if g['aV'].dtype==np.uint8 else np.clip(np.round(g['aV']*255),0,255).astype(np.uint8));ix.append(g['ix']+a*n)
    r={'position':np.concatenate(P).astype(np.float32),'normal':np.concatenate(N).astype(np.float32),'color':np.concatenate(Co).astype(np.float32),'aV':np.concatenate(V),'ix':np.concatenate(ix)}
    if 'aQ' in g:r['aQ']=np.concatenate([g['aQ']]*len(M))
    return r
def faz(E,I,Q,E0,I0):
    global H,NG,X0
    al=Q==2;NG=I['N'];X0=I['x0'];H=E.arr(I['H'],'Float32Array',NG*NG).reshape(NG,NG);PO=[];LO=[];zero=[0,0,0]
    tc='chao2' if I['b']=='vulcao' else 'chao1' if I['b']=='gelo' else 'chao0';g=E.geo(I['chao']['g']);gl=E.geo(I['chao']['l'])
    def geo(i,k,s,ti):
        g=E.geo(i);m=mt_(k,ti,g,al);
        if m=='altaS':m='alta' if s==2 else 'alta0'
        ex=list(EX.get(m,[]))
        if m=='moita' and al:ex.append(('aFo','f3'))
        if m=='chao1':return malha3(ti,g,extra=[('aV','u8')],luz=None),m
        return malha3(ti,g,extra=ex),m
    Pp=g['position'];T_=g['ix'].reshape(-1,3);c=Pp[T_].mean(1);k=np.floor(c[:,[0,2]]/39).astype(int)
    for q in np.unique(k,axis=0):PO.append(dict(t='m',m=chaoI('chao',{**g,'ix':T_[(k==q).all(1)].ravel()},tc),mat=tc,som=0))
    ml=chaoI('chaoL',gl,tc);mll=chaoI('chaoL',E.geo(I['chao']['ll']),tc)
    LO.append(dict(t='m',m=ml,mat=tc,som=0,g='M'));LO.append(dict(t='m',m=mll,mat=tc,som=0,g='F'))
    if al:PO.append(dict(t='m',m=ml,mat='chaoR'+tc[-1],som=0,lay=2));LO.append(dict(t='m',m=ml,mat='chaoR'+tc[-1],som=0,lay=2,g='M'))
    for q,e in enumerate(I['fixos']):
        g=E.geo(e['g']);kk=e['m']['k'];e0=I0['fixos'][q] if len(I0['fixos'])==len(I['fixos']) else None;W=np.array(e['W']).reshape(4,4).T.copy();W[0,3]-=I['x'];W[2,3]-=I['z'];tr=None if np.allclose(W,np.eye(4),atol=1e-5) else [float(v) for v in W[:3].ravel()]
        if e['n']=='casa':
            
            if I['i']>=100:g=E0.geo(e0['g'])   # ilha de mais gente: o píer da Leve serve às três (a parte 4 monta o píer de verdade)
            sb=g['sb'];m='pedra' if al and 'aS' in g else 'lambert';PO.append(dict(t='m',m=malha3('casa',g,faixa=(0,sb[0]),extra=EX.get(m,[])),mat=m,som=0,lay=3,no='casa'))
            PO.append(dict(t='m',m=malha3('casaS',{'position':g['position'],'ix':g['ix'],'normal':g['normal']},faixa=(sb[0],sb[1])),mat='sombra',som=2,no='casaS'))
            g0=E0.geo(e0['g']);LO.append(dict(t='m',m=malha3('casa',g0,faixa=(0,g0['sb'][0])),mat='lambert',som=0,g='M',no='casa'))
        elif 'aL' in g:
            for O,G in((PO,None),(LO,'')):O.append(dict(t='m',m=malha3('lava',g,extra=[('aL','f4')]),mat='lava',som=0,**({} if G is None else {'g':G})))
        elif e['n']=='*' or e['m']['t']!='MeshLambertMaterial':continue
        else:
            nome={'dec':'dec','tampa':'tampa','':'boca' if I['id']=='abismo' else 'bau'}.get(e['n'],e['n']);m=malha3(nome,g)
            PO.append(dict(t='m',m=m,mat='lambert',som=1,lay=3,no=nome,**({'W':tr} if tr else {})))
            if nome in('dec','boca'):
                g0=E0.geo(e0['g']) if e0 else g;LO.append(dict(t='m',m=malha3(nome,g0),mat='lambert',som=0,g='',no=nome,**({'W':tr} if tr else {})))
    idx={}
    for n,p in enumerate(I['plantas']):idx.setdefault(p[0],[]).append(n)
    MA=[];ML=[];coc=[e for e in I['fixos'] if e['n']=='*'] or COC.get(Q) or []
    if coc and Q not in COC:COC[Q]=coc
    for p in I['pl']:
        M=E.arr(p['M'],'Float32Array',p['n']*16);C=E.arr(p['C'],'Float32Array',p['n']*3);K=E.arr(p['K'],'Uint8Array',p['n']);viv=[i for i in range(p['n']) if K[i] and M[i*16+13]>-20]
        if not viv:continue
        ti=p['ti'];k=p['m']['k'];s=p['m']['s'];so_id=idx.get(ti)
        if so_id:assert len(so_id)==p['n'] and all(abs(I['plantas'][so_id[i]][1]-M[i*16+12])<.01 for i in viv),(ti,I['id'])
        if ti=='monte':
            mm=chaoI('monte',assado(E.geo(p['perto']),[M[i*16:i*16+16] for i in viv],[C[i*3:i*3+3] for i in viv]),tc);PO.append(dict(t='m',m=mm,mat=tc,som=0));continue
        pg,mat=geo(p['perto'],k,s,ti);cu=mat=='baixa'
        L=geo(p['L'],p['ml']['k'],p['ml']['s'],ti) if p['L']>=0 and p['ml'] else None;Z=geo(p['Z'],p['mz']['k'],p['mz']['s'],ti) if p['Z']>=0 and p['mz'] else None
        if L and L[0]==pg:L=None
        ids=lambda l:{'ix':[so_id[i] for i in l]} if so_id else {}
        # ── de longe
        if p['gr']=='alta':
            for gi,G in((p['X'],'M'),(p['Y'],'F')):
                gm,mm=geo(gi,k,s,ti);LO.append(dict(t='mm',m=gm,mat=mm,b=poe(inst(M,C,viv,False)),q=len(viv),som=0,lay=3,g=G,**ids(viv)))
        elif not(ti in(*MAO,'cenouraM','batataM','folhaC','cogumelo','samambaia','capim','flor','concha','lasca','neve')):
            gm,mm=L or (pg,mat);LO.append(dict(t='mm',m=gm,mat=mm,b=poe(inst(M,C,viv,False)),q=len(viv),som=0,g='M',ate={'arbusto':92 if Q else 64}.get(ti,170),**ids(viv)))
        # ── de perto
        if ti in TAM_C:
            for i in viv:
                m=M[i*16:i*16+16];x,y,z=map(float,m[12:15]);sc=math.hypot(m[0],m[1],m[2]);gx=(alt(x+.7,z)-alt(x-.7,z))/1.4;gz=(alt(x,z+.7)-alt(x,z-.7))/1.4
                r=TAM_C[ti][0]*sc;MA.append(([r,0,0,x, gx*r,1,gz*r,y+.05+.045, 0,0,r,z, 1,1,1,TAM_C[ti][1], 0,0,0,0],so_id[i] if so_id else -1))
                r=TAM_M[ti][0]*sc;a_=TAM_M[ti][1]*sc;d=a_*PU;a=1+a_*PU*.3/r;X=x+UX*d;Zz=z+UZ*d;sx=gx*UX+gz*UZ;sz=-gx*UZ+gz*UX
                ML.append(([UX*r*a,0,-UZ*r,X, sx*r*a,1,sz*r,y+.05+gx*(X-x)+gz*(Zz-z)+.045, UZ*r*a,0,UX*r,Zz, 1,1,1,TAM_M[ti][2], 0,0,0,0],so_id[i] if so_id else -1))
        if ti in ARV:
            for i in viv:
                b=dict(t='mm',b=poe(inst(M,C,[i],cu)),q=1,som=0,lo='arv',ix=[so_id[i]]);PO.append({**b,'m':pg,'mat':mat,'nv':0})
                lg,lm=L if L else geo(p['Ln'],k,s,ti);PO.append({**b,'m':lg,'mat':lm,'nv':1})
                PO.append(dict(t='mm',m=malha3(ti+'S',E.geo(p['S']),cores=False),mat='sombra',b=b['b'],q=1,som=2,ix=[so_id[i]]))
                if ti=='palma' and coc:PO.append(dict(t='mm',m=malha3('cocos',E.geo(coc[0]['g'])),mat='alta',b=poe(inst(M,np.ones(p['n']*3),[i])),q=1,som=0,lo='arv',nv=0,ix=[so_id[i]]))
            if al:xg,xm=geo(p['X'],k,s,ti);PO.append(dict(t='mm',m=xg,mat=xm,b=poe(inst(M,C,viv,cu)),q=len(viv),som=0,lay=2,**ids(viv)))
            continue
        mao=ti in MAO;pe=mao or ti in PED or ti in('cenouraM','batataM')
        lado=20. if pe else 10. if al and ti!='arbusto' else 12.;cel={}
        for i in viv:cel.setdefault((math.floor(M[i*16+12]/lado),math.floor(M[i*16+14]/lado)),[]).append(i)
        lo='mao' if mao or ti in('cenouraM','batataM') else 'pedra' if pe else ti if ti in('capim','flor','arbusto') else 'enf';gr=0 if pe or ti in('arbusto','concha','folhaC') else 1 if ti=='capim' else 2
        for q,l in cel.items():
            d=dict(t='mm',b=poe(inst(M,C,l,cu)),q=len(l),som=0,lo=lo,gr=gr,**ids(l))
            nv=[(pg,mat)]+([L] if L else [])+([Z] if Z and al else [])
            for j,(gm,mm) in enumerate(nv):PO.append({**d,'m':gm,'mat':mm,'nv':j if len(nv)>1 else -1})
            if pe or ti=='arbusto':PO.append(dict(t='mm',m=malha3(ti+'S',E.geo(p['S'] if p['S']>=0 else p['perto']),cores=False),mat='sombra',b=d['b'],q=len(l),som=2,lo=lo,nv=-1,**ids(l)))
        if al and ti=='rocha':PO.append(dict(t='mm',m=malha3(ti+'S',E.geo(p['S'])),mat='lambert',b=poe(inst(M,C,viv,cu)),q=len(viv),som=0,lay=2,**ids(viv)))
    for l,n in((MA,'manchasS'),(ML,'manchasL')):
        if l:PO.append(dict(t='mm',m='i_quad',mat='mancha',b=poe(np.array([a for a,_ in l],np.float32)),q=len(l),som=0,no=n,ix=[i for _,i in l]))
    return PO,LO
COC={};S={'il':{}};malha('i_quad',{'position':np.array([[-1,0,-1],[1,0,-1],[-1,0,1],[1,0,1]],np.float32),'normal':np.array([[0,1,0]]*4,np.float32),'ix':np.array([0,2,1,1,2,3])})
Es=[Est(f'moldes_{q}') for q in(0,1,2)];INFO=[];BIN=bytearray()
for n in range(len(Es[0].d['isl'])):
    for Q in(0,1,2):
        I=Es[Q].d['isl'][n];P_,L_=faz(Es[Q],I,Q,Es[0],Es[0].d['isl'][n]);S['il'][f"{I['i']}_{Q}p"]=P_;S['il'][f"{I['i']}_{Q}l"]=L_
    I=Es[0].d['isl'][n];h=Es[0].arr(I['H'],'Float32Array',I['N']**2);mo=I['mo'];t=Es[0].arr(mo['d'],'Uint16Array',mo['l']**2)
    INFO.append(dict(i=I['i'],id=I['id'],b=I['b'],r=I['r'],topo=round(I['topo'],4),N=I['N'],x0=I['x0'],pier=I['pier'],obst=[[round(o['x'],3),round(o['z'],3),round(o['r'],3)] for o in I['obst']],pl=[[p[0]]+[round(v,3) for v in p[1:]] for p in I['plantas']],forma=[round(v,5) for v in I['forma']],H=len(BIN),mn=mo['n'],ml=mo['l'],D=len(BIN)+I['N']**2*4))
    BIN+=np.ascontiguousarray(h).tobytes()+np.ascontiguousarray(t).tobytes()
    while len(BIN)%4:BIN+=b'\0'
S['mesh']=MESH;S['info']=INFO
json.dump(S,open(OUT+'pac3.json','w'));open(OUT+'pac3.bin','wb').write(blob);open(OUT+'mundo.bin','wb').write(BIN)
print(len(MESH),'malhas',len(blob)//1024,'KB; mundo',len(BIN)//1024,'KB; objetos perto/longe da 0:',[len(S['il'][f'0_{q}{c}']) for q in(0,1,2) for c in 'pl'],'maior',max(len(v) for v in S['il'].values()))
