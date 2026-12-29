#!/usr/bin/env python3
# pacote.py lista ZIP            -> grava base/manifesto-BASE.json: o que está dentro do APK (exporta.sh chama)
# pacote.py monta ZIP PASTA      -> separa em PASTA só o que mudou desde o APK (atualiza.sh chama)
import sys,json,zipfile,hashlib,os,shutil
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));V=json.load(open(R+'/proj/versao.json'));M=f"{R}/base/manifesto-{V['base']}.json"
FORA=('project.binary','inicio.gd','inicio.tscn')      # estes o aplicativo já leu quando o pacote entra
z=zipfile.ZipFile(sys.argv[2]);L={i.filename:hashlib.sha1(z.read(i)).hexdigest()[:20] for i in z.infolist() if not i.is_dir()}
if sys.argv[1]=='lista':
    json.dump(L,open(M,'w'),indent=0);print('manifesto',V['base'],len(L),'arquivos')
else:
    B=json.load(open(M));P=sys.argv[3];shutil.rmtree(P,ignore_errors=True);n=0;t=0
    for k,h in L.items():
        if B.get(k)==h or k.startswith(FORA):
            if k=='project.binary' and B.get(k)!=h:print('AVISO: project.godot mudou. O pacote não leva isso: valor global novo vai em g/globais.json, o resto pede APK novo (base+1)')
            if k.startswith('inicio') and B.get(k)!=h:print('AVISO:',k,'mudou e só vai em um APK novo')
            continue
        d=P+'/'+k;os.makedirs(os.path.dirname(d),exist_ok=True);b=z.read(k);open(d,'wb').write(b);n+=1;t+=len(b)
    print('mudaram',n,'arquivos,',round(t/1048576,2),'MB')
