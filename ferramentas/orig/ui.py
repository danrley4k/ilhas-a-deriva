import json,os,struct
from PIL import Image,ImageChops
U='/tmp/gd/ui/';J='/tmp/gd/';OUT='/home/claude/godot/proj/'
R={}
for n,i,dsf in(('pe',1,3),('deitado',2,3),('pc',3,2)):
    ini=json.load(open(J+f'ui_ini_{n}.json'));r1,r2=json.load(open(J+f'ui_r_{i}.json'));ini.update(r1);jg=json.load(open(J+f'ui_jogo_{i}.json'));jg.update(json.load(open(J+f'ui_q_{i}.json')));jg.update(json.load(open(J+f'ui_int_{i}.json')));jg.update(r2)
    m=json.load(open(J+f'ui_m_{i}_0.json'));jg.update(m)
    tam={'pe':(360,740),'deitado':(740,360),'pc':(1280,720)}[n];R[n]={'W':tam[0],'H':tam[1],'dsf':dsf}
    for tela,D,dir in(('ini',ini,U+n+'/'),('jogo',jg,U+n+'/jogo/')):
        P=[]
        for k,v in D.items():
            if not v or not os.path.exists(dir+k+'.png'):continue
            im=Image.open(dir+k+'.png').convert('RGBA');bb=im.getbbox()
            if not bb:continue
            x,y,w,h=v['c'];P.append([k,im.crop(bb),[x+bb[0]/dsf,y+bb[1]/dsf,(bb[2]-bb[0])/dsf,(bb[3]-bb[1])/dsf],v['r']])
        if tela=='jogo':
            a=Image.open(dir+'meta0.png').convert('RGBA');bx=None;L=[Image.open(dir+f'meta{q}.png').convert('RGBA') for q in range(1,7)]
            for b in L:
                d=ImageChops.difference(a,b).convert('RGB').getbbox() or ImageChops.difference(a,b).getbbox();bx=d if bx is None else (min(bx[0],d[0]),min(bx[1],d[1]),max(bx[2],d[2]),max(bx[3],d[3]))
            print(n,'meta muda em',bx,a.size);x,y,w,h=jg['meta0']['c']
            for q,b in enumerate(L):P.append([f'mb{q+1}',b.crop(bx),[x+bx[0]/dsf,y+bx[1]/dsf,(bx[2]-bx[0])/dsf,(bx[3]-bx[1])/dsf],None])
        P.sort(key=lambda p:-p[1].height);A=2048;at=Image.new('RGBA',(A,A));x=y=h=0;E={}
        for k,im,c,r in P:
            if x+im.width+4>A:x=0;y+=h+4;h=0
            at.paste(im,(x,y));E[k]={'a':[x,y,im.width,im.height],'c':c,'r':r};x+=im.width+4;h=max(h,im.height)
        assert y+h<=A,(n,tela,y+h);at=at.crop((0,0,A,min(A,(y+h+7)//4*4)));at.save(OUT+f'ui/{n}_{tela}.png');R[n][tela]=E;print(n,tela,at.size,len(E))
    f=Image.open(U+n+'/fundo.png').convert('RGBA');f.resize((f.width//8,f.height//8),Image.LANCZOS).save(OUT+f'ui/{n}_fundo.png')
json.dump(R,open(OUT+'ui/ui.json','w'))
# sons
b=open('/home/claude/ilhas-a-deriva/public/sons.pac','rb').read();n=struct.unpack('<I',b[:4])[0];I=json.loads(b[4:4+n]);D=b[4+n:];S={}
for k in'l_praia l_vento passo_grama passo_areia passo_madeira passo_agua pula cai pega clique golpe_leve agua braca passarinho meta'.split():
    S[k]={'n':len(I[k]['l']),'v':I[k].get('v',1)}
    for j,(a,t) in enumerate(I[k]['l']):open(OUT+f'som/{k}_{j}.mp3','wb').write(D[a:a+t])
json.dump(S,open(OUT+'som/sons.json','w'))
