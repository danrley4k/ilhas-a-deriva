class_name Lar extends RefCounted
# as regras da casa de uma ilha: onde se pisa, o que segura, o que tapa. As mesmas contas de mundo.js e jogo.js (paredes, pisoEm, tetoEm…), contadas do meio da ilha
const LADO=3.0;const ALTURA=3.2;const ANDAR=3.22;const ANDARES=3;const MEIAE=.85;const CORRI=.84;const PASSA_E=1.94*3.0/ANDAR
var l:=[];var dn:={};var P:={};var W:={};var E:={};var T:={};var tD:={};var cmd:={};var prt:=[];var ps:="";var es:="";var alto:=false;var mexe:=false      # mexe: alguma porta está se mexendo, ou tem gente na casa
var x0:=0.0;var x1:=0.0;var z0:=0.0;var z1:=0.0      # o retângulo que as peças ocupam
static func ch(i:int,j:int,a:int,r:=0)->int:return((a*2+r)*256+i+128)*256+j+128
static func txt(p:Array)->String:return("w%d,%d,%d"%[p[1],p[2],p[3]] if p[0] in["w","d","j"] else "%s%d,%d"%[p[0],p[1],p[2]])+("^%d"%p[6] if p[6]>0 else "")
static func estrago(h:float)->int:return 0 if not h<100 else 1 if h>66 else 2 if h>33 else 3
# devolve 2 quando as peças mudaram, 1 quando só o estrago de alguma, 0 sem mudança
func poe(pecas:Array,estr:Dictionary)->int:
	var t=JSON.stringify(pecas);dn=estr;var s="";for k in dn:s+=k+str(estrago(float(dn[k])))+";"
	if t==ps:
		var m=s!=es;es=s;if m:machuca()
		return 1 if m else 0
	ps=t;es=s;l=[];P={};W={};E={};T={};tD={};alto=false;x0=1e9;z0=1e9;x1=-1e9;z1=-1e9
	for q in pecas:
		var p=[str(q[0]),int(q[1]),int(q[2]),int(q[3]),float(q[4]),maxi(1,int(q[5])) if q.size()>5 and q[5]!=null else 1,int(q[6]) if q.size()>6 and q[6]!=null else 0,ALTURA,false];l.append(p)
		match p[0]:
			"p":P[ch(p[1],p[2],p[6])]=p
			"t":T[ch(p[1],p[2],p[6])]=p;alto=true
			"e":E[ch(p[1],p[2],p[6])]=p;alto=true
			_:W[ch(p[1],p[2],p[6],p[3])]=p
		if p[6]:alto=true
		x0=minf(x0,p[1]*3.0);z0=minf(z0,p[2]*3.0);x1=maxf(x1,p[1]*3.0+3);z1=maxf(z1,p[2]*3.0+3)
	yw=[Vector2(1e9,-1e9),Vector2(1e9,-1e9),Vector2(1e9,-1e9)]
	for p in W.values():p[7]=topo(p);yw[p[6]]=Vector2(minf(yw[p[6]].x,p[4]),maxf(yw[p[6]].y,p[4]))
	comodos();portas();machuca();return 2
func machuca()->void:for p in W.values():p[8]=estrago(float(dn.get(txt(p),100)))>0
# até que altura a parede vai: menos que a de sempre quando o piso de cima está mais baixo que o normal
func topo(p:Array)->float:
	var t=-99.0;var i=p[1];var j=p[2]
	for c in([[i,j],[i-1,j]] if p[3] else [[i,j],[i,j-1]]):
		var q=P.get(ch(c[0],c[1],p[6]+1));var e=T.get(ch(c[0],c[1],p[6]));if q:t=maxf(t,q[4]-.02)
		if e:t=maxf(t,e[4])
	return ALTURA if t<-50 else minf(ALTURA,maxf(.6,snappedf(t-p[4],.01)))
func cel(v:float)->int:return int(floorf(v/LADO))
func tem_teto(i:int,j:int)->bool:
	for a in ANDARES:if T.has(ch(i,j,a)) or a>0 and P.has(ch(i,j,a)):return true
	return false
# as células dos cômodos fechados do térreo: telhado em todo o piso, parede em volta e porta
func comodos()->void:
	cmd={};var vi={}
	for p in P.values():
		if p[6] or p[5]==5 or vi.has(ch(p[1],p[2],0)):continue
		var ok=true;var f=[[p[1],p[2]]];var c=[];var po=0;vi[ch(p[1],p[2],0)]=1
		while f.size():
			var e=f.pop_back();var i:int=e[0];var j:int=e[1];c.append(ch(i,j,0));if not tem_teto(i,j):ok=false
			for v in[[i+1,j,i+1,j,1],[i-1,j,i,j,1],[i,j+1,i,j+1,0],[i,j-1,i,j,0]]:
				var w=W.get(ch(v[2],v[3],0,v[4]));var k=ch(v[0],v[1],0)
				if w:
					if w[0]=="d":po+=1
				elif not P.has(k):ok=false
				elif not vi.has(k):vi[k]=1;f.append([v[0],v[1]])
		if ok and po:for k in c:cmd[k]=1
func no_comodo(x:float,z:float)->bool:return cmd.has(ch(cel(x),cel(z),0))
# ───────── portas: fechadas, abrem para quem é da casa. ab: 0 fechada, 1 aberta; la: para que lado gira
func portas()->void:
	var v={};for p in prt:v[p.k]=p
	prt=[];for q in l:
		if q[0]!="d":continue
		var k="%d,%d,%d,%.2f,%d"%[q[1],q[2],q[3],q[4],q[5]];var a=v.get(k);prt.append(a if a else {"k":k,"q":q,"x":q[1]*3.0+(0.0 if q[3] else 1.5),"z":q[2]*3.0+(1.5 if q[3] else 0.0),"y":q[4],"r":q[3],"ab":0.0,"la":1.0,"nv":q[5]});prt[-1].q=q;q.append(prt[-1])
static func alvo(n:float,u:float,v:float,R:float,B:float,ab:float)->float:
	var g=asin(clampf((.72-n+v*.045)/R,0,1))/1.72 if absf(u)<B else 0.0;return maxf(1.0 if g>.88 else g,1.0 if ab>.55 else ab if ab>.04 else 0.0)
# ───────── o que se pisa
func piso0(x:float,z:float)->float:var p=P.get(ch(cel(x),cel(z),0));return p[4] if p else -99.0
func escada(e:Array,x:float,z:float)->Vector2:
	var a=x-(e[1]+.5)*LADO;var b=z-(e[2]+.5)*LADO
	match int(e[3]):
		0:return Vector2(a,b+1.5)
		1:return Vector2(-b,a+1.5)
		2:return Vector2(-a,1.5-b)
	return Vector2(b,1.5-a)
func alturaE(e:Array,x:float,z:float)->float:
	var u=escada(e,x,z);return -99.0 if absf(u.x)>MEIAE or u.y<0 or u.y>LADO else e[4]+ANDAR*clampf((u.y+.1)/(LADO-.1),0,1)
func _tel(i:int,j:int)->float:
	for a in range(ANDARES-1,-1,-1):var p=T.get(ch(i,j,a));if p:return p[4]
	return -99.0
func _hT(u:int,v:int,Y:float)->float:
	var k=Vector3(u,v,Y);var r=tD.get(k)
	if r==null:
		r=5
		for d in range(1,6):
			if r<5:break
			for a in range(-d,d):
				if r<5:break
				for b in range(-d,d):if maxi(-a if a<0 else a+1,-b if b<0 else b+1)==d and _tel(floori((u+a)/2.0),floori((v+b)/2.0))!=Y:r=d-1;break
		tD[k]=r
	return r*.95+(0.0 if r else .03)
func alturaT(x:float,z:float)->float:
	if T.is_empty():return -99.0
	var Y=_tel(cel(x),cel(z));if Y<-50:return -99.0
	var U=x/1.5;var V=z/1.5;var u=floori(U);var v=floori(V);var p=U-u;var q=V-v;var A=_hT(u,v,Y);var B=_hT(u+1,v,Y);var D=_hT(u,v+1,Y);var F=_hT(u+1,v+1,Y)
	return Y+((A+(D-A)*q+(F-D)*p if q>p else A+(B-A)*p+(F-B)*q) if absf(A-F)>=absf(B-D) else A+(B-A)*p+(D-A)*q if p+q<1 else F+(D-F)*(1-p)+(B-F)*(1-q))
func alto_em(x:float,z:float,y:float)->float:
	var i=cel(x);var j=cel(z);var m=piso0(x,z)
	for a in range(1,ANDARES):var q=P.get(ch(i,j,a));if q and q[4]<=y+.8 and q[4]>m:m=q[4]
	for a in ANDARES-1:
		var e=E.get(ch(i,j,a));if e:var h=alturaE(e,x,z);if h>-50 and h<=y+.8 and h>m:m=h
	# o telhado é a conta mais cara: só para quem está na altura dele
	var Y=_tel(i,j);if Y>-50 and Y<=y+.7:var t=alturaT(x,z);if t>-50 and t+.1<=y+.8 and t+.1>m:m=t+.1
	return m
# ter: altura da terra ali. Bem embaixo de um piso em cima de estacas, o que conta é o chão
func piso(x:float,z:float,y0:float,y1:float,ter:float)->float:
	if x<x0 or x>x1 or z<z0 or z>z1:return -99.0
	var m=-99.0;var y=piso0(x,z);if y>-50 and not(y-y0>1.4 and y-ter>2.1):m=y
	if alto:m=maxf(m,alto_em(x,z,y1))
	return m
func teto(x:float,z:float,y0:float,ter:float)->float:
	if x<x0 or x>x1 or z<z0 or z>z1:return 99.0
	var m=99.0;var y=piso0(x,z);if y>-50 and y-y0>1.4 and y-ter>2.1:m=y-.2
	if alto:
		var i=cel(x);var j=cel(z)
		for a in range(1,ANDARES):var q=P.get(ch(i,j,a));if q and q[4]>y0+1.2:m=minf(m,q[4]-.2)
		for a in ANDARES-1:
			var e=E.get(ch(i,j,a));if e:var h=alturaE(e,x,z);if h>-50 and h>y0+1.2:m=minf(m,h-.22)
		var Y=_tel(i,j);if Y>-50 and Y-.14<m:var t=alturaT(x,z);if t>-50 and t>y0+1.2:m=minf(m,t-.14)
	return m
# ───────── o que segura
func passa(q:Array,abre:bool,ox:float,oz:float)->bool:return abre or no_comodo(ox,oz) or q[8] or q.size()>9 and q[9].ab>.6
const VAOS=[[0.0,.87],[2.13,3.0]];const INTEIRA=[[0.0,3.0]]
var yw:=[Vector2(1e9,-1e9),Vector2(1e9,-1e9),Vector2(1e9,-1e9)]      # menor e maior altura das paredes de cada andar
# p: onde a pessoa está (altura dos pés em y); o: de onde veio. Devolve onde ela fica
func anda(p:Vector3,o:Vector3,abre:bool,noChao:bool)->Vector3:
	if p.x<x0-1.5 or p.x>x1+1.5 or p.z<z0-1.5 or p.z>z1+1.5:return p
	var ci=cel(p.x);var cj=cel(p.z)
	if E.size():
		for a in ANDARES-1:for i in range(ci-1,ci+2):for j in range(cj-1,cj+2):
			var e=E.get(ch(i,j,a));if e:p=lado_escada(e,p,o,noChao)
	# só as paredes a menos de 1 m podem encostar: a linha de cada lado mais perto, e uma ou duas células nela
	for a in ANDARES:
		if p.y<yw[a].x-1.7 or p.y>yw[a].y+ALTURA-.45:continue
		for r in 2:
			var ln=roundi((p.x if r else p.z)/3.0);if absf((p.x if r else p.z)-ln*3.0)>1:continue
			var pu=p.z if r else p.x
			for k in range(ceili((pu-3.5)/3.0),floori((pu+.5)/3.0)+1):
				var q=W.get(ch(ln,k,a,1) if r else ch(k,ln,a,0));if q==null:continue
				var y:float=q[4];if p.y>y+ALTURA-.45 or p.y<y-1.7 or p.y>y+1.5 and p.y>y+q[7]-.45:continue
				var ax=q[1]*3.0;var az=q[2]*3.0;var u=p.z-az if r else p.x-ax;var n=p.x-ax if r else p.z-az
				if u<-.5 or u>3.5 or absf(n)>1:continue
				var on=o.x-ax if r else o.z-az;var m=false
				for v in(VAOS if q[0]=="d" and passa(q,abre,o.x,o.z) else INTEIRA):
					if on*n<0 and u>v[0]-.1 and u<v[1]+.1:n=.001 if on>0 else -.001;m=true
					var c=clampf(u,v[0],v[1]);var e=u-c;var d=sqrt(e*e+n*n)
					if d<.42:
						if d<1e-4:n=-.42 if on<0 else .42
						else:u=c+e/d*.42;n=n/d*.42
						m=true
				if m:
					if r:p.z=az+u;p.x=ax+n
					else:p.x=ax+u;p.z=az+n
	return p
# pela lateral e por trás a escada não deixa passar; o corrimão segura dos dois lados
func lado_escada(e:Array,p:Vector3,o:Vector3,noChao:bool)->Vector3:
	var s=escada(e,p.x,p.z);var u=s.x;var d=s.y;if absf(u)>=MEIAE+.3 or d<.02 or d>3.3:return p
	var y=p.y;var h=e[4]+ANDAR*clampf(d/3,0,1);if y<e[4]-1:return p
	if y>h-.7:
		if d>2.98 or y>h+CORRI:return p
		var u0=escada(e,o.x,o.z).x;var g=-1.0 if(u0 if absf(u0)>.01 else u)<0 else 1.0
		if absf(u0)<MEIAE:
			if absf(u)<=MEIAE-.24:return p
			u=clampf(u,-MEIAE+.24,MEIAE-.24)
		else:
			if d<.1:return p
			u=g*(MEIAE+.3)
	else:
		var D=PASSA_E+(0.0 if noChao else .25);if d<.4 or d>=D+.3:return p
		if D+.3-d<MEIAE+.3-absf(u):d=D+.3
		else:u=(-1.0 if u<0 else 1.0)*(MEIAE+.3)
	var b=d-1.5;var v=Vector2(u,b)
	match int(e[3]):
		1:v=Vector2(b,-u)
		2:v=Vector2(-u,-b)
		3:v=Vector2(-b,u)
	return Vector3((e[1]+.5)*3+v.x,p.y,(e[2]+.5)*3+v.y)
# em que parte do caminho (0 a 1) a linha reta bate em parede ou em porta fechada; 9 se não bate. Janela e porta aberta deixam passar. y: a altura da linha
# tem parede entre os dois pontos, na altura y? (o tapado do mundo.js: porta e janela também tapam; porta quebrada não)
func tapado(ax:float,az:float,bx:float,bz:float,y:float)->bool:
	for q in W.values():
		var h:float=q[4];if y<h-.3 or y>h+ALTURA or y>h+2 and y>h+q[7]:continue
		var a:float=q[1]*3.0;var b:float=q[2]*3.0;var v:float=(ax-a) if q[3] else (az-b);var w:float=(bx-a) if q[3] else (bz-b)
		if v*w>0 or v==w:continue
		var k:float=v/(v-w);var u:float=(az+(bz-az)*k-b) if q[3] else (ax+(bx-ax)*k-a)
		if u>=0 and u<=LADO and not(q[0]=="d" and u>.87 and u<2.13 and q[8]):return true
	return false
func cruza(ax:float,az:float,bx:float,bz:float,y:float,soParede:=false)->float:
	var m=9.0
	for r in 2:
		var a0=ax if r else az;var a1=bx if r else bz;if a0==a1:continue
		for k in range(int(ceilf(minf(a0,a1)/3)),int(floorf(maxf(a0,a1)/3))+1):
			var t=(k*3.0-a0)/(a1-a0);if t<=0 or t>=1 or t>=m:continue
			var u=(az+(bz-az)*t) if r else (ax+(bx-ax)*t);var c=cel(u);var f=u-c*3.0
			for a in ANDARES:
				var q=W.get(ch(k,c,a,1) if r else ch(c,k,a,0));if q==null:continue
				var h:float=q[4]
				if not(y<h-.3 or y>h+ALTURA or y>h+2 and y>h+q[7]) and not(q[0]!="w" and f>.87 and f<2.13):m=t;break
				if not soParede and q[0]=="d" and not q[8] and q.size()>9 and q[9].ab<=.5 and y>h-.3 and y<h+2.4 and absf(f-1.5)<.68:m=t;break
	return m
