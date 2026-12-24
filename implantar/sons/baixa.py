# baixa as gravações prontas. python3 -I baixa.py ARQUIVO.json ...   (nome de cada uma: pedidos.txt, nome|pedaço do pedido)
import json,sys,subprocess,os
D='/home/claude/sons/';L=[l.strip().split('|') for l in open(D+'pedidos.txt') if '|' in l];M=D+'mapa.json';m=json.load(open(M)) if os.path.exists(M) else {};falta=0
for a in sys.argv[1:]:
    d=json.load(open(a));lk={x['generation_id']:x for x in d['generation_links']}
    for g in d['generations']:
        n=[k for k,p in L if p in g['prompt']]
        if len(n)!=1: print('NOME?',n,g['prompt'][:70]);continue
        if g['status']!='completed': falta+=1;print('falta',n[0],g['status']);continue
        if g['id'] in m: continue
        n=n[0];k=1+sum(1 for v in m.values() if v.rsplit('_',1)[0]==n);f=f'{n}_{k}'
        for u in (g.get('content_url'),lk.get(g['id'],{}).get('fallback_download_url')):
            if not u: continue
            r=subprocess.run(['curl','-sSL','-m','60','-w','%{http_code}','-o',D+f'bruto/{f}.mp3',u],capture_output=True,text=True)
            if r.stdout=='200': m[g['id']]=f;break
            print(f,r.stdout,r.stderr[:120])
json.dump(m,open(M,'w'));print('baixados',len(m),'faltam',falta)
