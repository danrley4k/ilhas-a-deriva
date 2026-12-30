#!/bin/bash
# barco.sh NIVEL [NIVEL2] [pecas]: servidor 3700 com uma ilha de teste (sem muralha), o barco no nível pedido e píer nível CAIS
[ -f /tmp/serv3700.pid ] && kill $(cat /tmp/serv3700.pid) 2>/dev/null; sleep 1; rm -rf /tmp/est3700; mkdir -p /tmp/est3700
N=$1 N2=${2:-0} PC=${3:-} python3 - <<'P'
import json,os,time
b=json.load(open('/tmp/est3100/BBBBBBBC.json'));n=int(os.environ['N']);n2=int(os.environ['N2']);b['visto']=int(time.time()*1000)
p={k:1 for k in os.environ['PC'].split(',') if k}
b['mu']={};b['troncos']=20 if n else int(os.environ.get('TR',0));b['amarrada']=bool(n);b['barcos']=[{'n':n,'e':{},'p':p}]+([{'n':n2,'e':{},'p':{}}] if n2 else []);b['bu']=0
c=int(os.environ.get('CAIS',3))
for k in list(b['feitos']):
    if k.startswith('cais'):del b['feitos'][k]
for i in range(2,c+1):b['feitos']['cais%d'%i]=1
for k in('madeira','fibra'):b['inv'][k]=60
if os.environ.get('JV'):b['jv']=int(os.environ['JV'])
b['corpo']={'v':140,'f':100,'s':100}
b.pop("lugar",None);b["coN"]=max([int(b.get("coN") or 0)]+[o["id"] for o in b.get("co",[])])
if os.environ.get("EQ"):
    b["eq"]=[{"id":i+1,"k":k,"r":int(r),"u":u,"on":int(o)} for i,(k,r,u,o) in enumerate([("machado2",0,200,1),("picareta3",1,300,1),("espada2",2,900,1),("machado",0,60,0),("lanca",0,100,1),("escudo",0,120,1),("capacete",0,80,1),("cantil",0,None,1),("enxada",0,40,1),("pa",0,200,1)])]
    for e in b["eq"]:
        if e["u"] is None:del e["u"]
    b["prox"]=99;b["inv"].update({"fruta":12,"carne":3,"coco":4,"milho":2,"pedra":25});b["feitos"].update({"cantil":1,"chuva":1});b["agua"]=2;b["corpo"]={"v":90,"f":40,"s":45};b["sem"]={"milho":3,"palma":1};b["xp"]=800;b["bs"]={"2":{"i":{"madeira":120,"pedra":44,"assada":6,"tabua":9},"s":{}}}
    b["eq"]+=[{"id":88,"k":"arco","r":0,"u":170,"on":1},{"id":89,"k":"vara","r":0,"u":100,"on":1}];b["feitos"].update({"arco":1,"vara":1});b["fl"]=30
if os.environ.get("VAZIA"):b["inv"]={k:0 for k in b["inv"]}
if os.environ.get("INV"):b["inv"].update(json.loads(os.environ["INV"]))
if os.environ.get("GADO"):
    b["gado"]=[{"k":k,"x":x,"z":z,"p":1000} for k,x,z in json.loads(os.environ["GADO"])];b["chg"]=[[1,"ovo",4,15],[2,"ovo",4.6,15.4],[3,"trufa",3.6,15.6]];b["eq"].append({"id":77,"k":"corda","r":0,"u":50,"on":1}) if b.get("eq") else 0;b["feitos"]["corda"]=1
if os.environ.get("CURR"):
    import math
    for i,(k,x,z,r) in enumerate([("cerca",-3.5,16,0),("cerca",-.5,16,0),("cerca",-3.5,22,0),("porteira",-.5,22,0),("cerca",-5,17.5,math.pi/2),("cerca",-5,20.5,math.pi/2),("cerca",1,17.5,math.pi/2),("cerca",1,20.5,math.pi/2)]):b["co"].append({"id":300+i,"k":k,"x":x,"z":z,"r":r,"g":3})
    b["coN"]=400
if os.environ.get("SEM"):b["sem"]=json.loads(os.environ["SEM"])
if os.environ.get("DN"):b["dn"]={"w%d,%d,%d"%(p[1],p[2],p[3]):40 for p in b["casa"] if p[0]=="w" and (len(p)<7 or not p[6])};b["mu"]={"5":[1,0,40,0,0],"6":[1,0,100,0,0]};b["mq"]={"7":[1,0,0,0]}
if os.environ.get("BAU"):b["bau"].update(json.loads(os.environ["BAU"]))
if os.environ.get("FEI"):b["feitos"].update(json.loads(os.environ["FEI"]))
json.dump(b,open('/tmp/est3700/BBBBBBBC.json','w'))
# mais dois jogadores, para os barcos dos outros
import hashlib
for i,(nv,nome) in enumerate([(4,'Remador'),(14,'Capitao')]):
    d=json.loads(json.dumps(b));d['id']='BBBBBBB'+'AB'[i];d['n']=nome;d['h']=hashlib.sha256(b'AAAAAAAAAAAAAAAA').hexdigest();d['barcos']=[{'n':nv,'e':{},'p':{'can1':1,'can2':1,'can3':1,'luz':1} if nv>5 else {}}];d['casa']=[];d['co']=[];d['feitos']={'cais2':1,'cais3':1,'arco':1,'vara':1,'lanca':1};json.dump(d,open('/tmp/est3700/%s.json'%d['id'],'w'))
P
VEL=${VEL:-1} /tmp/casa.sh 3700
