# limpa as gravações, iguala o volume, separa os passos e junta tudo em sons.pac. python3 monta.py
import json,glob,os,re,struct,subprocess,hashlib,sys,numpy as np
from mede import le,SR
from scipy.signal import butter,sosfilt
D='/home/claude/sons/';OUT=sys.argv[1] if len(sys.argv)>1 else '/home/claude/ilhas-a-deriva/public/sons.pac'
VOL=dict(passo_areia=.24,passo_grama=.2,passo_madeira=.3,passo_pedra=.26,passo_agua=.3,passo_neve=.26,passo_cinza=.26,cai=.4,pula=.22,braca=.4,agua=.6,machada=.75,arvore=.95,pedra=.7,quebra=.8,ferro=.7,ouro=.65,obsidiana=.65,terra=.6,fibra=.45,quebrou=.65,madeira=.5,obra=.65,martelo=.55,desfaz=.65,bigorna=.65,derrete=.55,bau=.5,fechaBau=.55,abre=.65,porta_abre=.5,porta_fecha=.55,come=.5,come_coco=.6,bebe=.45,chia=.45,puxa=.32,solta=.55,crava=.5,golpe_leve=.34,golpe_pesado=.42,golpe_espada=.38,acerto_carne=.75,acerto_espada=.7,acerto_casca=.7,acerto_mole=.75,acerto_fantasma=.6,dano_h=.6,dano_m=.6,morte_h=.75,morte_m=.75,morreu=.65,morreu_caranguejo=.6,morreu_lobo=.6,morreu_urso=.9,morreu_polvo=1,morreu_pirata=.7,morreu_fantasma=.7,morreu_chefe=1.1,rosna=.7,uivo=.6,urra=.95,silva=.55,abocanha=.6,patas=.26,cacareja=.42,grunhe=.45,bale=.48,muge=.58,grasna=.42,pirata=.7,corneta=.75,lamento=.55,tubarao=.95,monstro=1.1,tentaculo=1,pisao=.8,pancada=1,meteoro=.9,estrondo=1.1,surge=1,onda=1,nevoa=.7,trovao=1,trovao_longe=.85,gaivota=.28,passarinho=.18,coruja=.28,range=.26,pano=.28,coracao=.75,veneno=.55,barriga=.5,clique=.26,abreJ=.3,erro=.4,aviso=.36,msg=.36,chama=.45,alerta=.6,conta=.36,meta=.45,fisga=.65,sino=.45,moeda=.42,raro=.5,vence=.55,nivel=.52,pega=.3,tilinta=.32,brilho=.36,corda=.36,
 l_praia=.9,l_mar=.75,l_vento=.5,l_chuva=1,l_teto=1,l_fogo=1,l_fritura=.5,l_casco=.8,l_vulcao=1,l_noite=.4)
# só prepara quando precisar: eventos, chefes, tempestade e o que não toca a toda hora
RARO=set('morreu_chefe monstro tentaculo pancada meteoro estrondo surge onda nevoa morreu_polvo morreu_fantasma lamento acerto_fantasma acerto_mole trovao trovao_longe l_vulcao l_teto l_chuva l_fritura l_casco l_fogo l_mar l_noite passo_neve passo_cinza uivo urra morreu_urso morreu_lobo rosna morte_h morte_m sino derrete bigorna desfaz quebrou raro vence nivel silva tubarao morreu_pirata pirata corneta coruja range pano obsidiana ouro fisga braca pisao'.split())
FORA=set(open(D+'fora.txt').read().split()) if os.path.exists(D+'fora.txt') else set()
hp=butter(2,90,'highpass',fs=SR,output='sos')
def rms(x,ms=5): n=int(SR*ms/1000);m=max(1,len(x)//n);x=np.pad(x,(0,max(0,n-len(x))));return np.sqrt((x[:m*n].reshape(m,n)**2).mean(1)+1e-14)
def forca(x): e=rms(x,10);w=min(10,len(e));return np.sqrt(np.convolve(e**2,np.ones(w)/w,'valid').max())     # o trecho mais forte de 100 ms
def ponta(x,a=.002,b=.04): x=x.copy();n=int(SR*a);m=min(len(x)//2,int(SR*b));x[:n]*=np.linspace(0,1,n);x[-m:]*=np.linspace(1,0,m)**1.5;return x
def iguala(x,alvo=-15): x=x*(10**(alvo/20)/forca(x));p=np.abs(x);l=.7;return np.where(p>l,np.sign(x)*(l+(1-l)*np.tanh((p-l)/(1-l))),x)*.97
def corta(x):                                             # tira o silêncio do começo e do fim
    e=rms(x);p=e.max();i=np.where(e>p*.045)[0][0];j=np.where(e>max(p*.0045,np.sort(e)[len(e)//12]*2.2))[0][-1];return ponta(x[max(0,i*160-190):(j+1)*160+160],b=min(.12,(j-i)*.005*.25+.02))
def passos(x):
    e=np.convolve(rms(x),np.ones(3)/3,'same');p=np.sort(e)[-20:].mean();on=e>p*.13;r=[];i=0
    while i<len(on):
        if on[i]:
            j=i;v=0
            while j<len(on) and v<18: v=0 if on[j] else v+1;j+=1
            r.append((i,j-v));i=j
        else: i+=1
    return [ponta(x[max(0,a*160-130):min(b,a+90)*160+480],b=.05) for a,b in r if 12<=b-a<=110]
def laco(x):                                              # o fim encosta no começo sem emenda; margens dos dois lados para o mp3 não estragar a volta
    n=int(.4*SR);f=np.linspace(0,1,n);y=x[:-n].copy();y[:n]=y[:n]*np.sqrt(f)+x[-n:]*np.sqrt(1-f);y*=10**(-28/20)/np.sqrt((y**2).mean());p=np.abs(y);y=np.where(p>.6,np.sign(y)*(.6+.35*np.tanh((p-.6)/.35)),y);m=int(.25*SR);return np.concatenate([y[-m:],y,y[:m]]),len(y)/SR
def mp3(x,k,sr=SR): return subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-ar',str(sr),'-c:a','libmp3lame','-b:a',f'{k}k','-write_xing','0','-id3v2_version','0','-f','mp3','-'],input=x.astype(np.float32).tobytes(),capture_output=True,check=True).stdout
G={}
for f in sorted(glob.glob(D+'bruto/*.mp3')):
    b=os.path.basename(f)[:-4]
    if b not in FORA and b[:2]!='m_': G.setdefault(b.rsplit('_',1)[0],[]).append(f)
IDX={};DADOS=b'';seg={0:0,1:0};os.makedirs(D+'pronto',exist_ok=True);[os.remove(z) for z in glob.glob(D+'pronto/*')]
for k,fs in G.items():
    X=[(f,sosfilt(hp,le(f)) if not re.match('l_vulcao|coracao|pisao|tubarao|estrondo|trovao|surge|pancada|monstro|morreu_(chefe|polvo)',k) else le(f)) for f in fs];X=[(f,x) for f,x in X if np.abs(x).max()>.01]
    if not X: print('SEM GRAVAÇÃO',k);continue
    q=dict(l=[],v=VOL[k]);
    if k in RARO: q['r']=1
    if k.startswith('l_'):
        esc=json.load(open(D+'escolha.json')).get(k,0) if os.path.exists(D+'escolha.json') else 0;y,L=laco(X[esc][1]);q['L']=round(L,5);q['h']=22050;P=[y]
    elif k.startswith('passo_'):
        S=[s for f,x in X for s in passos(x)];m=np.median([forca(s) for s in S]);S.sort(key=lambda s:abs(np.log(forca(s)/m))+abs(len(s)/SR-.26));P=[iguala(s) for s in S[:6]]
    else: P=[iguala(corta(x)) for f,x in X][:5]
    for i,y in enumerate(P):
        b=mp3(y,40,22050) if k[:2]=='l_' else mp3(y,64 if len(y)<1.6*SR else 48);q['l'].append([len(DADOS),len(b)]);DADOS+=b;seg[1 if k in RARO else 0]+=len(y)/SR*(.69 if k[:2]=='l_' else 1);open(D+f'pronto/{k}_{i+1}.mp3','wb').write(b)
    IDX[k]=q;print(f'{k:20s} {len(P)}x '+' '.join(f'{len(y)/SR:.2f}s' for y in P))
falta=[k for k in VOL if k not in IDX];print('faltam',falta)
j=json.dumps(IDX,separators=(',',':')).encode();T=struct.pack('<I',len(j))+j+DADOS;open(OUT,'wb').write(T)
print(len(T)//1024,'KB; aberto já:',round(seg[0]),'s =',round(seg[0]*SR*4/1e6,1),'MB; sob demanda:',round(seg[1]),'s =',round(seg[1]*SR*4/1e6,1),'MB; versão',hashlib.sha1(T).hexdigest()[:8])
