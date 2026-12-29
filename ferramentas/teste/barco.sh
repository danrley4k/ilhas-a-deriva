#!/bin/bash
# barco.sh NIVEL [NIVEL2] [pecas]: servidor 3700 com a ilha do dono (sem muralha), o barco no nível pedido e píer nível CAIS
[ -f /tmp/serv3700.pid ] && kill $(cat /tmp/serv3700.pid) 2>/dev/null; sleep 1; rm -rf /tmp/est3700; mkdir -p /tmp/est3700
N=$1 N2=${2:-0} PC=${3:-} python3 - <<'P'
import json,os,time
b=json.load(open('/tmp/est3100/R4GYT3QW.json'));n=int(os.environ['N']);n2=int(os.environ['N2']);b['visto']=int(time.time()*1000)
p={k:1 for k in os.environ['PC'].split(',') if k}
b['mu']={};b['troncos']=20 if n else int(os.environ.get('TR',0));b['amarrada']=bool(n);b['barcos']=[{'n':n,'e':{},'p':p}]+([{'n':n2,'e':{},'p':{}}] if n2 else []);b['bu']=0
c=int(os.environ.get('CAIS',3))
for k in list(b['feitos']):
    if k.startswith('cais'):del b['feitos'][k]
for i in range(2,c+1):b['feitos']['cais%d'%i]=1
for k in('madeira','fibra'):b['inv'][k]=60
if os.environ.get('JV'):b['jv']=int(os.environ['JV'])
b['corpo']={'v':140,'f':100,'s':100}
b.pop('lugar',None)
json.dump(b,open('/tmp/est3700/R4GYT3QW.json','w'))
# mais dois jogadores, para os barcos dos outros
import hashlib
for i,(nv,nome) in enumerate([(4,'Remador'),(14,'Capitao')]):
    d=json.loads(json.dumps(b));d['id']='BBBBBBB'+'AB'[i];d['n']=nome;d['h']=hashlib.sha256(b'AAAAAAAAAAAAAAAA').hexdigest();d['barcos']=[{'n':nv,'e':{},'p':{'can1':1,'can2':1,'can3':1,'luz':1} if nv>5 else {}}];d['casa']=[];d['co']=[];d['feitos']={'cais2':1,'cais3':1};json.dump(d,open('/tmp/est3700/%s.json'%d['id'],'w'))
P
VEL=${VEL:-1} /tmp/casa.sh 3700
