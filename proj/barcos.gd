class_name Barcos extends Node3D
# os barcos: o de quem joga, os dos outros e os parados nos píeres. Jangada (níveis 1 a 4) e navio (5 a 20). A malha vem do código do navegador (js/app.js app_barco); as contas de boiar, remar, bater, subir e andar no convés são as de lá (jogo.js: flutua, navega, moveB, noNavioP, agarra…)
const TRONCOS=20;const RASO=-.45;const JCO=2.5;const SOBE_B=3.7;const ENTRA_B=.5;const YCAN=[0.0,PI/2,-PI/2,PI/2]
var jogo;var of:Oficina;var ag:=Agua.new()
class Barco extends RefCounted:
	var K:Casco=Casco.de(0);var F:={};var code:=0;var ve:=0;var cr:=0;var raiz:Node3D=null;var mod:Node3D=null;var sig:="";var tem:=-1;var meu:=false;var P=null;var I=null;var p:=0;var i:=0;var bv:=0;var on:=false;var soq:=0;var soq2:=0      # P: o jogador; I, p, i: parado no píer de quem, e qual morador e barco
	var x:=0.0;var y:=0.0;var z:=0.0;var yaw:=PI;var v:=0.0;var s:=0.0;var inc:=0.0;var rx:=0.0;var rz:=0.0;var mao:=false;var D:=0.0
	# a boia: altura, proa e lado, com a velocidade de cada um, e o que a água pedia no quadro anterior
	var fn:=-1;var fx:=0.0;var fz:=0.0;var fy:=0.0;var fp:=0.0;var fr:=0.0;var vy:=0.0;var vp:=0.0;var vr:=0.0;var aY:=0.0;var aP:=0.0;var aR:=0.0;var dy:=0.0;var dp:=0.0;var dr:=0.0;var qa:=[0.0,0.0,0.0];var ft:=1.5;var acu:=0.0;var sc=null;var ap:=0.0;var ar:=0.0
	var esp:=.3;var gl:=0.0;var gi:=0.0;var yA:=1e9
	var lem:=[];var velas:=[];var can:=[];var poco:Node3D=null;var porta:Node3D=null;var luz:Node3D=null;var cabi:Node3D=null;var pora:Node3D=null;var clara:=false;var aberta:=false;var intS:="";var px:=[];var pD:=0.0;var fe=null;var naf:=0      # px: as malhas de perto (casco e velas), que trocam quando ele está machucado; fe: o estrago à mostra; naf: acabou de afundar
	func u(px:float,pz:float)->Vector2:return Casco.em(x,z,yaw,px,pz)
	func ponto(a:float,b:float)->Vector2:return Casco.do(x,z,yaw,a,b)
var meu:=Barco.new();var par:={};var viz:=[]
var bordo:=false;var car=null;var cu:=0.0;var cw:=0.0;var cyaw:=0.0      # bordo: remando o próprio. car: o jogador em cujo barco estou em pé, e em que ponto dele
var sb=null;var dN=null;var dNn:=false;var pil=null;var pilm=null;var desv:=Vector3.ZERO;var vaga=null;var vento:=2.6;var vz:=0.0;var tremor:=0.0;var esp_=null
func _ready()->void:ag.jogo=jogo;add_child(ag);meu.meu=true;nasce(meu)
func nasce(b:Barco)->void:b.soq2=randi()%12;b.raiz=Node3D.new();b.raiz.visible=false;add_child(b.raiz)
func feitos()->Dictionary:var f=jogo.J.get("f");return f if f is Dictionary else {}
func pronto()->bool:return jogo.minha!=-2 and(bool(feitos().get("nau",0)) or int(jogo.J.get("tr",0))>=TRONCOS and bool(jogo.J.get("am",false)))
func limpa()->void:
	bordo=false;car=null;sb=null;pil=null;pilm=null;esp_=null;viz=[];dN=null;meu.on=false;meu.raiz.visible=false;for i in par.keys():tira_par(i)
	if ag.is_inside_tree():ag.limpa()
func tira(b:Barco)->void:if b.raiz:b.raiz.queue_free();b.raiz=null
# ───────── o modelo. Os pedaços ficam guardados aqui e no aparelho; enquanto o caprichado não chega, aparece o simples
static var ME={};var ped:={};static var MB={}
static func bm(q:int,ossos:=false,clara:=false)->ShaderMaterial:
	var c="barco_t" if clara else("barcoO_" if ossos else "barco_")+("2" if q==2 else "1");if not MB.has(c):MB[c]=load("res://g/%s.tres"%c)
	return MB[c]
static func bs()->ShaderMaterial:
	if not MB.has("s"):MB.s=load("res://g/barco_s.tres")
	return MB.s
func modelo(a:Dictionary,pr:=0.0)->Variant:return modelo_(JSON.stringify(a),"app_fere" if a.t in["fe","af","de"] else "app_barco",a,pr)
func modelo_(c:String,fn:String,a:Dictionary,pr:float)->Variant:
	if ME.has(c):return ME[c]
	if not ped.has(c):
		ped[c]=1;of.pede("barco"+c,fn,a,func(r):
			ped.erase(c);if r is Dictionary:
				var d={};for p in r.get("p",[]):d[p.k]=p.malha
				if r.has("clm"):d.luz=r.clm
				ME[c]=d
		,pr)
	return null
# larga da memória um modelo que não vai mais ser usado: o aparelho guarda
func esquece(a:Dictionary)->void:ME.erase(JSON.stringify(a))
func kd()->float:return maxf(.5,jogo.kD())
# os pedaços de que um barco é feito, do simples ao caprichado
func partes(code:int,ve:int,cr:int,K:Casco)->Array:
	var Q=int(jogo.cfg.q);var n=code&31;var L=[]
	if code:
		L=[{"t":"n","code":code,"s":cr,"q":0},{"t":"n","code":code,"s":cr,"q":Q}]
		if K.cab:L.append({"t":"t","n":n,"q":Q})
		if code>>5&7:
			for q in([0,Q] if Q else [0]):L.append({"t":"c","q":q,"po":0});if n>=13 and(code>>5&7)>1:L.append({"t":"c","q":q,"po":1})
		if code&256:L.append({"t":"l","n":n})
	else:L=[{"t":"j","s":cr,"v":ve,"q":0},{"t":"j","s":cr,"v":ve,"q":Q}]
	return L
# pede o meu barco e os parados no meu píer antes de o jogo abrir, para nada ser montado na frente da pessoa
func adianta(F:Dictionary,vb)->void:
	var l=[[Casco.codN(F),(1 if F.get("vela") else 0)|(2 if F.get("casco") else 0)|(4 if F.get("leme") else 0),4 if F.get("pj") else jogo.rd.cor%4]] if F else []
	if vb is Array:for e in vb:
		var cod=int(e[2]);var nau=cod if cod<4096 else 0;l.append([nau,0 if nau else cod&7,4 if nau==0 and cod&8 else int(e[3] if e[3]!=null else 0)%4])
	for e in l:
		var code:int=e[0];var cr:int=e[2];if code&2048:code&=~2048;cr=4
		for a in partes(code,e[1],cr,Casco.de(code&31) if code else Casco.de(e[1]&1)):modelo(a,0.0)
# o que o barco é: code o navio em um número (0: jangada), ve as melhorias da jangada (1 vela, 2 casco, 4 leme), cr a cor da vela
func veste(b:Barco,code:int,ve:int,cr:int)->void:
	if code&2048:code&=~2048;cr=4
	var s="%d.%d.%d.%d"%[code,ve,cr,int(jogo.cfg.q)]
	if s!=b.sig:b.sig=s;b.code=code;b.ve=ve;b.cr=cr;b.K=Casco.de(code&31) if code else Casco.de(ve&1);b.tem=-1;b.intS=""
	# o que já chegou da oficina
	var pr=0.0 if b.meu else 5.0+b.D;var L=partes(code,ve,cr,b.K)
	if b.tem==(1<<L.size())-1:return
	var t=0;for i in L.size():
		if i==1 and t==0:break      # primeiro o simples
		if modelo(L[i],pr)!=null:t|=1<<i
	if t!=b.tem or b.mod==null:b.tem=t;monta(b)
func mi(pai:Node3D,m:Mesh,mat:Material,de:=0.0,ate:=0.0,cam:=1,som:=0)->MeshInstance3D:
	var n=MeshInstance3D.new();n.mesh=m;n.material_override=mat;n.visibility_range_begin=de;n.visibility_range_end=ate;n.layers=cam;n.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_SHADOWS_ONLY if som else GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;if som:n.visible=jogo.sombra;n.set_meta("som",1)
	n.extra_cull_margin=1.2;pai.add_child(n);return n
func monta(b:Barco)->void:
	if b.mod:b.mod.queue_free()
	var m=Node3D.new();b.mod=m;b.raiz.add_child(m);b.lem=[];b.velas=[];b.can=[];b.poco=null;b.porta=null;b.luz=null;b.cabi=null;b.pora=null;b.clara=false;b.px=[];b.pD=0.0;var Q=int(jogo.cfg.q);var ul=jogo.ultra();var k=kd()
	for q in 3:for o in[false,true]:bm(q,o).set_shader_parameter("uPano",1.0 if Q else 0.0)
	if b.code==0:
		var a=ME.get(JSON.stringify({"t":"j","s":b.cr,"v":b.ve,"q":0}));var c=ME.get(JSON.stringify({"t":"j","s":b.cr,"v":b.ve,"q":Q})) if Q else a;var D=(60.0 if ul else 34.0)*k
		if a==null:mi(m,load("res://g/jang_%d_%d.res"%[b.cr,b.ve&1]),load("res://g/lambert_%d.tres"%Q),0,0,3);return
		if c and Q:b.px=[mi(m,c.perto,bm(Q,b.meu),0,D)];b.pD=D
		var y=mi(m,a.perto,bm(0,b.meu),D if c and Q else 0.0,85.0*k);mi(m,a.fim,bm(0,b.meu),85.0*k);if Q==0:b.px=[y];b.pD=85.0*k
		if Q==2:mi(m,a.perto,bm(0,b.meu),0,0,2)
		mi(m,a.sombra,bs() if b.meu else Obras.sombra(),0,70,1,1);return
	var a=ME.get(JSON.stringify({"t":"n","code":b.code,"s":b.cr,"q":0}));var c=ME.get(JSON.stringify({"t":"n","code":b.code,"s":b.cr,"q":Q})) if Q else a;if a==null:return
	var D=(80.0 if ul else 46.0)*k;var K=b.K;var M0=Casas.mt(mini(Q,1));var MQ=Casas.mt(Q);var p=c!=null and Q>0;var n=b.code&31
	if p:
		b.px=[mi(m,c.casco,MQ,0,D),mi(m,c.vela,bm(Q),0,D)];b.pD=D;b.velas.append([b.px[1],bm(Q)]);if c.has("leme"):b.lem.append(mi(m,c.leme,MQ,0,D))
	var de=D if p else 0.0;var y0=mi(m,a.casco,M0,de);var y1=mi(m,a.vela,bm(0),de);b.velas.append([y1,bm(0)]);if Q==0:b.px=[y0,y1]
	if a.has("leme"):var l=mi(m,a.leme,M0,de);if not p:b.lem.append(l)
	if Q==2:mi(m,a.casco,M0,0,0,2);mi(m,a.vela,bm(0),0,0,2)
	mi(m,a.cascoS,Obras.sombra(),0,80,1,1);mi(m,a.velaS,Obras.sombra(),0,80,1,1)
	for i in b.code>>5&7:
		var po=K.no_porao(i);var g=Node3D.new();g.position=Vector3(K.can[i][0],K.can[i][2] if po else K.a,K.can[i][1]);g.rotation.y=YCAN[i];m.add_child(g);b.can.append(g)
		var x=ME.get(JSON.stringify({"t":"c","q":0,"po":int(po)}));var w=ME.get(JSON.stringify({"t":"c","q":Q,"po":int(po)})) if Q else null
		if w:mi(g,w.can,MQ,0,D)
		if x:mi(g,x.can,M0,D if w else 0.0);if not po:mi(g,x.canS,Obras.sombra(),0,50,1,1)
	if K.cab:
		var t=ME.get(JSON.stringify({"t":"t","n":n,"q":Q}));if t:
			if t.has("poco"):b.poco=mi(m,t.poco,MQ,0,90)
			if t.has("porta"):b.porta=mi(m,t.porta,MQ,0,120)
	if b.code&256:var l=ME.get(JSON.stringify({"t":"l","n":n}));if l:b.luz=mi(m,l.luz,Obras.claro());b.luz.visible=false
func troca()->void:for b in todos():b.sig=""
func sombras()->void:
	for b in todos():if b.mod:for n in b.mod.find_children("*","MeshInstance3D",true,false):if n.has_meta("som"):n.visible=jogo.sombra
func lod()->void:for b in todos():b.tem=-1
func todos()->Array:
	var l=[meu]
	for P in jogo.gt.l.values():if P.bar:l.append(P.bar)
	for i in par:l.append_array(par[i])
	l.append_array(jogo.pi.barcos());return l
# põe o modelo no lugar
func poe(b:Barco)->void:b.raiz.transform=Transform3D(Basis.from_euler(Vector3(b.rx,b.yaw,b.rz),EULER_ORDER_YXZ)*Basis.from_scale(Vector3.ONE*b.K.e),Vector3(b.x,b.y,b.z))
# onde o pé de quem está em pé no barco aparece: o convés inclina, e no alto da cabine isso leva a pessoa junto para o lado. h: a altura contada do casco
static func no_deque(b:Barco,u:float,h:float,w:float)->Vector3:return Vector3(b.x,b.y,b.z)+Basis.from_euler(Vector3(b.rx,b.yaw,b.rz),EULER_ORDER_YXZ)*Vector3(u,h,w)
static func tomba(b:Barco)->Basis:return Basis.from_euler(Vector3(b.rx,b.yaw,b.rz),EULER_ORDER_YXZ)*Basis(Vector3.UP,-b.yaw)
func de_pe(P:Pessoa,b:Barco,p:Vector3,yaw:float,vel:float,mexe:=true)->void:
	var e=b.u(p.x,p.z);P.equilibra(no_deque(b,e.x,p.y-b.y+e.y*sin(b.rx)-e.x*sin(b.rz),e.y),tomba(b),yaw,vel,jogo.uT,mexe)
func desce_rot(b:Barco)->Basis:return Basis.from_euler(Vector3(b.rx,b.yaw,b.rz),EULER_ORDER_YXZ)
# ───────── o barco na onda: a água empurra como mola, e ele chega um pouco depois, passa do ponto e volta. O navio é pesado e balança devagar; de lado, mais solto que de proa
func flutua(b:Barco,dt:float,perto:bool)->void:
	var K=b.K;var na=K.nau;var M:Mundo=jogo.M;var t=jogo.uT;var e1=K.c*(.75 if na else .88);var e2=K.l*(.75 if na else .88);var am=.96 if na else 1.0;var s=sin(b.yaw);var c=cos(b.yaw);var x=b.x;var z=b.z
	var a=M.onda(x+s*e1,z+c*e1,t);var q=M.onda(x-s*e1,z-c*e1,t);var l=M.onda(x+c*e2,z-s*e2,t);var r=M.onda(x-c*e2,z+s*e2,t);var m=M.onda(x,z,t)
	var P=clampf(-atan2(a-q,e1*2)*am,-.40 if na else -.50,.40 if na else .50);var R=clampf(atan2(l-r,e2*2)*am,-.34 if na else -.45,.34 if na else .45)
	var Y=(a+q+l+r+m*2)/6.0;Y+=maxf(0,maxf((a+q)/2,maxf(m,(l+r)/2))-Y-(K.a*.5 if na else 0.0))+(.16 if na else .20)
	if b.fn!=na or not is_finite(b.fy) or absf(x-b.fx)+absf(z-b.fz)>16 or dt<=0:b.fn=na;b.fy=Y;b.fp=P;b.fr=R;b.vy=0;b.vp=0;b.vr=0;b.qa=[0.0,0.0,0.0];b.ft=1.5;b.aY=Y;b.aP=P;b.aR=R;b.dy=0;b.dp=0;b.dr=0
	b.fx=x;b.fz=z
	if dt>0:
		var n=2 if dt>.034 else 1;var h=minf(dt,.1)/n;var w=5.2-na*.06 if na else 9.0;var wr=3.9-na*.05 if na else 7.5;var wl=2.8-na*.04 if na else 6.5;var z2=.5 if na else .6;var z3=.28 if na else .42
		var k=1-exp(-dt*18);var se=.92 if na else 1.0;var sl=.7 if na else .95
		b.dy=lerpf(b.dy,clampf((Y-b.aY)/dt,-9,9),k);b.dp=lerpf(b.dp,clampf((P-b.aP)/dt,-1.4,1.4),k);b.dr=lerpf(b.dr,clampf((R-b.aR)/dt,-1.4,1.4),k);b.aY=Y;b.aP=P;b.aR=R
		for i in n:
			b.vy+=((Y-b.fy)*w*w-1.4*w*(b.vy-b.dy*se))*h;b.vp+=((P-b.fp)*wr*wr-2*z2*wr*(b.vp-b.dp*se))*h;b.vr+=((R-b.fr)*wl*wl-2*z3*wl*(b.vr-b.dr*sl))*h;b.fy+=b.vy*h;b.fp+=b.vp*h;b.fr+=b.vr*h
		b.ft-=dt
		if perto:
			var y=b.fy-.16;var qq=[a-(y-sin(b.fp)*e1),l-(y+sin(b.fr)*e2),r-(y-sin(b.fr)*e2)]
			for i in 3:
				var u=(qq[i]-b.qa[i])/dt+(0.0 if i else maxf(0,b.v)*.05);var g=.10 if na else .020
				if b.ft<0 and qq[i]>g and u>(.20 if na else .10):
					var F=clampf((qq[i]-g)*(1.6 if na else 5.0)+u*.42+(0.0 if i else maxf(0,b.v)*.045),.25,1.25);b.ft=2+randf()*2.6;batida(b,s,c,i,F);if i==0:b.vp-=.10*F
					else:b.vr+=(-1 if i>1 else 1)*.10*F
				b.qa[i]=qq[i]
	# convés seco: onde a onda passaria por cima, a água não é desenhada
	scM=true;b.sc=null;if maxf(maxf(a-b.fy+sin(b.fp)*e1,q-b.fy-sin(b.fp)*e1),maxf(maxf(l-b.fy-sin(b.fr)*e2,r-b.fy+sin(b.fr)*e2),m-b.fy))>K.a-.45:
		var D=Vector2(x-jogo.cam.position.x,z-jogo.cam.position.z).length();if D<90:b.sc=[D,Vector4(x,z,s,c),Vector4(K.l,K.c,b.fy+K.a,1.0 if na and K.tipo>1 else 0.0),Vector2(-tan(b.fp),tan(b.fr))]
func seca()->void:
	if not scM:return      # nenhum barco foi refeito neste quadro
	scM=false;var mt=jogo.mar.material_override;if mt==null:return
	var seco=[];for b in tds:if b.sc!=null and b.on:seco.append(b.sc)
	var n=mini(3,seco.size());if n>1:seco.sort_custom(func(a,b):return a[0]<b[0])
	if n==0 and nS==0:return
	nS=n;mt.set_shader_parameter("uSec",float(n));var A=PackedVector4Array();var B=PackedVector4Array();var C=PackedVector2Array()
	for i in 3:A.append(seco[i][1] if i<n else Vector4.ZERO);B.append(seco[i][2] if i<n else Vector4.ZERO);C.append(seco[i][3] if i<n else Vector2.ZERO)
	mt.set_shader_parameter("uSeA",A);mt.set_shader_parameter("uSeB",B);mt.set_shader_parameter("uSeC",C)
var nS:=0;var scM:=true
# a onda bate no casco. i: 0 na proa, 1 e 2 nos lados; F: força
func batida(b:Barco,s:float,c:float,i:int,F:float)->void:
	var K=b.K;var na=K.nau;var x=b.x;var z=b.z;var v=b.v;var D=Vector2(x-jogo.pos.x,z-jogo.pos.z).length();if D>70:return
	var L=K.c if na else JCO*K.e;var Q=int(jogo.cfg.q);var n=int([12,26,46][Q]*F*(1.0 if b.meu else .6));var md=func(w):return(.86 if na and K.tipo>1 else 1.0)*K.meia(w)
	var yw=b.yaw;var fo=func(u,w,ry,la,f):ag.lencol(x+u*c+w*s,z-u*s+w*c,ry,la,f,s*v*1.02,c*v*1.02)
	if i:var q=-1.0 if i>1 else 1.0;var w=(randf()-.4)*L*.7;fo.call(q*(md.call(w)+.12),w,yw+q*PI/2,L*(.34+.2*F),F)
	elif na and K.tipo>1:for q in[-1.0,1.0]:var w=L*.72;fo.call(q*(md.call(w)+.30),w,yw+q*.95,L*.24+.6*F,F*1.15)
	else:fo.call(0.0,L+.42,yw,K.l*1.02,F)
	if D<60:var q=-1.0 if i>1 else 1.0;var w=(randf()-.4)*L*.5 if i else L*.92;var u=q*(md.call(w)+.55) if i else 0.0;ag.mancha(x+u*c+w*s+s*v*.3,z-u*s+w*c+c*v*.3,yw,.8+.7*F if i else(md.call(w) if na else K.l)*1.15+.5*F,L*(.30+.25*F) if i else 1.2+F,minf(1.2,.45+.6*F))
	for j in n:
		var t=randf()*2-1;var w=t*L*.6 if i else L*(.95-t*t*.30);var u=(-1.0 if i>1 else 1.0)*(md.call(w)+.15) if i else(-md.call(w)-.3 if t<0 else md.call(w)+.3);var uu=u if na or i else t*K.l;var X=x+uu*c+w*s;var Z=z-uu*s+w*c;var al=.7+randf()*.6;var fo_=(.9 if i else 1.2)*F;var o=(-1.0 if i>1 else 1.0) if i else signf(uu)*(.9 if na else .3)
		ag.solta(X,b.y+.10-(K.a*.5 if na else 0.0),Z,Color("f2fbff") if randf()<.6 else Color("dff4fb"),1,{"e":.16,"f":.55,"vy":(2.1+2.5*F)*al,"g":-8.0,"s":.05 if randf()<.25 else .028,"v":.75,"vx":(o*c+(0.0 if i else .7*s))*fo_+s*v*.85,"vz":(-o*s+(0.0 if i else .7*c))*fo_+c*v*.85})
	if D<45:jogo.som("agua",(.22+.5*F)*(1.0 if b.meu else Mundo.ss(45,3,D)))
	if b.meu:
		if na:jogo.som("madeira",.3*F)
		b.v*=1-.07*F*(.4 if i else 1.0);if bordo and F>.7:tremor=maxf(tremor,.10*F)
# ───────── bater: o contorno de verdade do casco contra a praia, o píer e os outros barcos. Encosta, desliza na lateral e sempre pode sair
func beira(I)->PackedVector2Array:
	var d=I.deq if I.deq else [[-I.m.pier.w,I.m.pier.w,I.m.pier.z0,I.m.pier.z1,I.m.pier.y]];if I.has_meta("bd") and I.get_meta("bd")==d:return I.get_meta("bc")
	var l=PackedVector2Array();for r in d:
		var x0=r[0]-.1;var x1=r[1]+.1;var z0=r[2]-.1;var z1=r[3]+.1
		for e in[[x0,z0,x1,z0],[x0,z1,x1,z1],[x0,z0,x0,z1],[x1,z0,x1,z1]]:
			var n=ceili(Vector2(e[2]-e[0],e[3]-e[1]).length()/.5);for i in n+1:l.append(Vector2(lerpf(e[0],e[2],i/float(n)),lerpf(e[1],e[3],i/float(n))))
	I.set_meta("bd",d);I.set_meta("bc",l);return l
static func bolas(K:Casco,x:float,z:float,y:float)->Array:
	if K.nau==0:return [Vector3(x,z,K.rb*.92)]
	var r=[];for e in[[-.62,1.0],[0,1.03],[.58,.84]]:r.append(Vector3(x+sin(y)*e[0]*K.c,z+cos(y)*e[0]*K.c,K.l*e[1]))
	return r
func outros(b:Barco)->Array:return todos().filter(func(o):return o!=b and o.on and not(pil and pil.b==b and o==pil.P.bar) and absf(o.x-b.x)<24 and absf(o.z-b.z)<24)
var porcima:=[];var sepT:=0.0;var fuga=null
# o encosto mais fundo no lugar (x, z): [quanto entrou, para que lado sai]. so: 1 só o píer; 3 conta também quem está por cima
func contato(b:Barco,x:float,z:float,ou:Array,so:=0)->Variant:
	var K=b.K;var s=sin(b.yaw);var c=cos(b.yaw);var r=null
	for I in jogo.M.viz:
		var p=I.m.pier;if p==null or absf(x-I.x)>K.c+15 or z-I.z>p.z1+K.c+1 or z-I.z<p.z0-K.c-60:continue
		for e in beira(I):
			var dx=I.x+e.x-x;var dz=I.z+e.y-z;var w=dx*s+dz*c;if absf(w)>=K.c:continue
			var u=dx*c-dz*s;var m=K.meia(w)-absf(u);if m<=0:continue
			var f=K.c-absf(w);var d=minf(m,f);if r==null or d>r[0]:var q=(-1.0 if u>=0 else 1.0) if m<=f else 0.0;var g=0.0 if q else -signf(w);r=[d,q*c+g*s,-q*s+g*c]
	if so==1:return r
	var eu=bolas(K,x,z,b.yaw)
	for o in ou:
		if so==0 and o in porcima or Vector2(o.x-x,o.z-z).length()>K.c+o.K.c+2:continue
		for a in bolas(o.K,o.x,o.z,o.yaw):
			for g in eu:
				var l=Vector2(g.x-a.x,g.y-a.y).length()+.0001;var d=a.z+g.z-l;if d>0 and(r==null or d>r[0]):r=[d,(g.x-a.x)/l,(g.y-a.y)/l]
	return r
func raso(b:Barco,x:float,z:float)->Vector3:
	var s=sin(b.yaw);var c=cos(b.yaw);var h=Vector3(-99,x,z);for e in b.K.contorno:var a=x+e.x*c+e.y*s;var q=z-e.x*s+e.y*c;var y=jogo.M.alt(a,q);if y>h.x:h=Vector3(y,a,q)
	return h
func desce(x:float,z:float)->Vector2:
	var M=jogo.M;var v=Vector2(M.alt(x-.8,z)-M.alt(x+.8,z),M.alt(x,z-.8)-M.alt(x,z+.8));return v.normalized() if v.length()>1e-6 else Vector2.ZERO
func move_b(b:Barco,dt:float)->void:
	var K=b.K;var fx=sin(b.yaw);var fz=cos(b.yaw);var s=1.0 if b.v>=0 else -1.0;var x0=b.x;var z0=b.z;var d=Vector2(fx,fz)*b.v*dt;var bate=false;var M:Mundo=jogo.M
	if M.viz.any(func(I):return Vector2(x0-I.x,z0-I.z).length()<I.m.r*1.9+K.c):
		var h0=raso(b,x0,z0).x;var h=raso(b,x0+d.x,z0+d.y);var em=h0>RASO+.12
		if h.x>RASO and(em or h.x>h0+1e-4):
			var n=desce(h.y,h.z);var dn=d.dot(n);var sai=1.7*dt if em else 0.0
			if dn<0:
				var fr=-dn/maxf(d.length(),1e-6);if fr>.6:bate=true
				else:b.v*=1-minf(.9,fr*5*dt)
				d-=n*dn
			d+=n*sai;if raso(b,x0+d.x,z0+d.y).x>maxf(RASO,h0)+.004:d=n*sai
	var x=x0+d.x;var z=z0+d.y;var ou=outros(b)
	if jogo.nm.f and Vector2(x,z).length()<490:
		var sy=sin(b.yaw);var cy=cos(b.yaw);for e in K.contorno:
			if jogo.nm.casco_em(x+e.x*cy+e.y*sy,z-e.x*sy+e.y*cy,.1) and not jogo.nm.casco_em(x0+e.x*cy+e.y*sy,z0-e.x*sy+e.y*cy,.1):x=x0;z=z0;bate=true;break
	for i in 3:
		var e=contato(b,x,z,ou);if e==null or e[0]<.015:break
		var q=minf(e[0],maxf(5*dt,absf(b.v)*dt*1.7));x+=e[1]*q;z+=e[2]*q;if -(e[1]*fx+e[2]*fz)*s>.6:bate=true
		elif i==0:b.v*=1-minf(.9,1.6*dt)
	if bate:
		if absf(b.v)>3:jogo.som("madeira");tremor=.18
		b.v=b.v*-.15 if absf(b.v)>.6 else 0.0
	var r=Vector2(x,z).length();var lim=Mundo.NEBLINA+14;if r>lim:x*=lim/r;z*=lim/r
	b.x=x;b.z=z
const VELN=[12.0,11.5,11.0,10.4,9.8,9.2,8.7,8.3,8.0,8.0,8.0]
static func vel_n(n:int)->float:return 9.0 if n>=16 else VELN[n-5]
static func vel_j(f:Dictionary,v:float)->float:return(9+1.8*v if f.get("vela") else 6.5)+(1.5 if f.get("casco") else 0.0)+(1.5 if f.get("leme") else 0.0)
# até onde o píer dá velocidade, e quanto
static func porto(nv:int)->Array:return [400,1.5] if nv>=12 else [300,1.4] if nv>=8 else [200,1.25] if nv>=4 else [0,1.0]
func remar(b:Barco,dt:float,f:float,s:float)->void:
	b.s=s;b.mao=absf(f)+absf(s)>.1;var F=b.F;var na=b.K.nau;var ve=cos(vento-b.yaw);var vm=vel_n(na)*(.94+.1*ve) if na else vel_j(F,ve)
	if b.meu and jogo.minha>=0:
		var I=jogo.M.L[jogo.minha];if I.m and I.m.pier:var pt=porto(nv_cais(I));if pt[0] and Vector2(b.x-I.x,b.z-I.z-I.m.pier.z0).length()<pt[0]:vm*=pt[1] if na else 1.1
	if b.meu and jogo.fr.presa_:vm*=.18      # o polvo está segurando
	b.v=lerpf(b.v,vm*f if f>0 else vm*.35*f,1-exp(-dt*(.42 if na else .9 if f else .55)))
	b.yaw-=s*dt*((.10+.42*minf(1,absf(b.v)/4))*(1.2 if na>=12 else 1.0) if na else(.55+.35*minf(1,absf(b.v)/6))*(1.25 if F.get("casco") else 1.0)*(1.35 if F.get("leme") else 1.0));b.inc=lerpf(b.inc,-s*minf(1,b.v/8)*.13,1-exp(-dt*3));move_b(b,dt);jorra(b,dt,1.6)
# a água que a proa levanta
func jorra(b:Barco,dt:float,q:float)->void:
	if b.v<=3.5 or randf()>=dt*b.v*q:return
	var fx=sin(b.yaw);var fz=cos(b.yaw);var c=b.K.c*.92 if b.K.nau else 2.6
	for k in([-1.0,1.0] if b.K.nau else [-1.7,1.7]):ag.solta(b.x+fx*c+fz*k,.1+b.y,b.z+fz*c-fx*k,Color("f2fffd"),1,{"f":.8,"vy":1.7,"g":-8.0,"s":.05,"v":.55,"e":.5})
# nível do píer da ilha, e quantos braços ele tem
static var BC=null
static func nv_cais(I)->int:
	if BC==null:BC=JSON.parse_string(FileAccess.get_file_as_string("res://g/plantas.json")).get("cais",[])
	var f=int(I.d.get("f",0)) if I.d is Dictionary else 0;if f<0:return 1
	for n in range(BC.size()-1,-1,-1):if f&int(BC[n]):return n+2
	return 1
static func bracos(I)->int:return 0 if I.m.pier==null else mini(4,I.rg+1) if I.rg>0 else 1 if nv_cais(I)>=5 else 0
# onde o barco i do morador p fica no píer: x e z contados da ilha, e o rumo (vagaP, em mundo.js)
static func vaga_p(I,p:int,i:int,K:Casco)->Vector3:
	var P=I.m.pier;var n=bracos(I)
	if n==0:
		if i==0:return Vector3(K.vaga.x,P.z0+K.vaga.y,K.vaga.z)
		var nv=nv_cais(I);var c=P.w if nv<3 else 4.4 if nv<4 else 4.8;return Vector3(-c-.45-K.l,P.z0+2.5,PI)
	var k=mini(maxi(0,p),n-1);var s=1.0 if k%2 else -1.0;return Vector3(s*(2+K.c),P.z0-7.4-(k>>1)*16.4+(-1 if i else 1)*(1.3+.35+K.l),s*PI/2)
func poe_vaga()->void:
	vaga=null;if jogo.minha<0 or jogo.M==null:return
	var I=jogo.M.L[jogo.minha];if I.m==null or I.m.pier==null:return
	var J=jogo.J;var e=J.get("ve");var v=vaga_p(I,int(e[0]) if e else int(J.get("vp",0)),int(e[1]) if e else int(J.get("bu",0)),meu.K);vaga=Vector3(I.x+v.x,I.z+v.y,v.z)
# ───────── um barco em cima do outro: o meu desliza sozinho até a água livre
func agua_livre(b:Barco)->Variant:
	var ou=outros(b);var p0=contato(b,b.x,b.z,ou,1);var f0=maxf(.3,p0[0]+.05 if p0 else 0.0)
	for r in range(1,26):for i in 20:
		var a=b.yaw+PI/2+i*PI/10;var u=Vector2(sin(a),cos(a));var x=b.x+u.x*r;var z=b.z+u.y*r;if contato(b,x,z,ou,3)!=null or raso(b,x,z).x>-.7 or jogo.nm.casco_em(x,z,b.K.c+1):continue
		var ok=true;for q in range(1,r):var e=contato(b,b.x+u.x*q,b.z+u.y*q,ou,1);if e!=null and e[0]>=f0 or raso(b,b.x+u.x*q,b.z+u.y*q).x>=RASO:ok=false;break
		if ok:return Vector2(x,z)+u*.5
	return null
func separa(b:Barco,dt:float,manda:bool)->void:
	sepT-=dt
	if sepT<=0:
		sepT=.3;var lim=.5 if absf(b.v)<.4 else 1.2;var eu=bolas(b.K,b.x,b.z,b.yaw);var l=[]
		for o in outros(b):
			var d=0.0;if Vector2(o.x-b.x,o.z-b.z).length()<b.K.c+o.K.c+2:for a in bolas(o.K,o.x,o.z,o.yaw):for g in eu:d=maxf(d,a.z+g.z-Vector2(g.x-a.x,g.y-a.y).length())
			if d>lim or d>.05 and o in porcima:l.append(o)
		porcima=l
		if l.size() and fuga==null and not manda and absf(b.v)<.4 and not(vaga!=null and Vector2(b.x-vaga.x,b.z-vaga.y).length()<1.6):
			fuga=agua_livre(b);if fuga!=null:jogo.ui.avisa("Seu barco estava em cima de outro","Ele está indo para a água livre ao lado.",2.6)
	if fuga==null:return
	var v=fuga-Vector2(b.x,b.z);var l=v.length();if l<.06 or manda or l>30:fuga=null;return
	var q=minf(l,1.8*dt);b.x+=v.x/l*q;b.z+=v.y/l*q
# ───────── em cima do barco
# o convés em (x, z), para quem está com os pés em py; -99 fora
func conves(px:float,pz:float,py:=1e9)->float:
	var h=-99.0
	for b in viz:
		if absf(px-b.x)>b.K.raio or absf(pz-b.z)>b.K.raio:continue
		var e=b.u(px,pz);var g=e.y*sin(b.rx)-e.x*sin(b.rz);var q=b.K.piso(e.x,e.y,1e9 if py>1e8 else py-b.y+g);if q>-50:h=maxf(h,b.y+q-g)
	return h
# o teto de quem está dentro de um navio: o convés para o porão, o alto da cabine para a cabine
func teto(x:float,z:float,y:float)->float:
	var m=99.0
	for b in viz:
		var K=b.K;if K.cab==null or absf(x-b.x)>K.raio or absf(z-b.z)>K.raio:continue
		var e=b.u(x,z);var h=y-b.y;var c=K.cab;var Q=K.por
		if Q and h<K.a-.3 and K.dentro(e.x,e.y):
			if not(absf(e.x-Q.u)<Q.l-.05 and e.y>Q.a-.05 and e.y<Q.b):m=minf(m,b.y+K.a-.08)
		elif absf(e.x)<c.l and e.y>c.w0 and e.y<c.w1 and h<K.a+c.h-.9:m=minf(m,b.y+K.a+c.h-.08)
	return m
func na_minha()->bool:
	if bordo or jogo.nada or not pronto() or not meu.on:return false
	var K=meu.K;var y=jogo.pos.y-meu.y;if y<-(1.1 if K.por else .2) or y>(4.6 if K.esc else 3.4):return false
	var e=meu.u(jogo.pos.x,jogo.pos.z);return K.dentro(e.x,e.y)
# o barco em que estou em pé: o meu ou o de quem me dá carona
func aqui()->Variant:return meu if na_minha() else car.bar if car and car.bar else null
# andando a bordo, a borda segura; do lado do píer passa direto
func fora_borda(x:float,z:float)->bool:
	var M=jogo.M;var p=jogo.pos
	for b in viz:
		var K=b.K;if K.nau==0 or p.y<b.y-.2 or p.y>b.y+3:continue
		var a=b.u(p.x,p.z);if not K.dentro(a.x,a.y):continue
		var e=b.u(x,z);if K.dentro(e.x,e.y,-.2):continue
		if not K.dentro(a.x,a.y,-.2) and(absf(e.x)<absf(a.x) or absf(e.y)<absf(a.y)):continue
		var d=Vector2(x-p.x,z-p.z);var D=maxf(.0001,d.length());var livre=false
		for f in[.7,1.2]:if absf(M.chao_de(x+d.x/D*f,z+d.y/D*f,p.y+.3)-p.y)<.8:livre=true
		if not livre:return true
	return false
static func fora_de(p:Vector3,x:float,z:float,m:float)->Vector3:
	var d=Vector2(p.x-x,p.z-z);var l=d.length();return Vector3(x+d.x/l*m,p.y,z+d.y/l*m) if l<m and l>.001 else p
# o que é duro nos barcos: mastro, baú, borda, cabine, porão. p: onde a pessoa está; o: de onde veio
func duros(p:Vector3,o:Vector3)->Vector3:
	dNn=false
	for b in viz:
		var K=b.K
		if K.nau:p=no_navio(b,p,o);continue
		if absf(p.x-b.x)>4 or absf(p.z-b.z)>4 or p.y<b.y-.3 or p.y>b.y+2.6:continue
		if b.ve&1:var q=b.ponto(0,.5*K.e);p=fora_de(p,q.x,q.y,.13*K.e+.26)
		if b.ve&2 and p.y<b.y+.9:var q=b.ponto(1.42*K.e,-1.5*K.e);p=fora_de(p,q.x,q.y,.44*K.e+.22)
	dN=dNn or sb!=null and dN==true;return p
func no_navio(b:Barco,p:Vector3,o:Vector3)->Vector3:
	var K=b.K;var y=p.y-b.y;var Q=K.por;var E=K.esc;var c=K.cab;var nc=b.code>>5&7;var na=jogo.nada
	if sb==null and y>-2.4 and absf(p.x-b.x)<K.raio and absf(p.z-b.z)<K.raio:
		var e=b.u(p.x,p.z)
		if K.dentro(e.x,e.y):
			if dN==null and Q and absf(y-Q.f)<1.2 and absf(e.x)<K.meia_p(e.y)+.2:dN=true
			if not na and(dN==true or y>=K.a-(.7 if Q else .97)):dNn=true
			elif y<K.a-.4 or not na:
				var m=K.meia(e.y)+.3-absf(e.x);var f=K.c+.3-absf(e.y);var q=b.ponto((-1 if e.x<0 else 1)*(K.meia(e.y)+.3),e.y) if m<f else b.ponto(e.x,(-1 if e.y<0 else 1)*(K.c+.3));return Vector3(q.x,p.y,q.y)
		elif na:return p
	if absf(p.x-b.x)>K.raio or absf(p.z-b.z)>K.raio or y<-1.2 or y>K.a+(K.cab.h+1.6 if K.esc else 2.2):return p
	var W=b.u(p.x,p.z);var ab=b.u(o.x,o.z);var top=K.a+c.h+.08 if c else 99.0
	var de=func(w:Vector2,U,Z,r):var d=w-Vector2(U,Z);var l=d.length();return Vector2(U,Z)+d/l*(r+.3) if l<r+.3 and l>.001 else w
	var volta=func(w:Vector2):var q=b.ponto(w.x,w.y);return Vector3(q.x,p.y,q.y)
	if Q and y<K.a-.7:
		if not K.dentro(W.x,W.y):return p
		for m in K.mastros:W=de.call(W,m.x,m.y,m.z)
		for i in[1,2]:W=de.call(W,K.can[i][0],K.can[i][1],.42)
		var r=func(q):return K.a+(Q.f-K.a)*clampf((q-Q.a)/(Q.b-Q.a),0,1)
		var X=Q.l+.24
		if absf(W.x-Q.u)<X and W.y<Q.b-.1 and W.y>Q.a-.3:
			if absf(ab.x-Q.u)<Q.l and r.call(ab.y)<y+.5:W.x=clampf(W.x,Q.u-Q.l+.18,Q.u+Q.l-.18)
			elif r.call(W.y)>y+.45:W.x=Q.u-X if ab.x<Q.u else Q.u+X
		W.y=clampf(W.y,Q.r+.35,Q.v-.35);var L=K.meia_p(W.y)-.05;var L1=maxf(L,Q.u+Q.l-.2 if absf(W.x-Q.u)<Q.l and W.y<Q.b and W.y>Q.a else 0.0);W.x=clampf(W.x,-L,L1);return volta.call(W)
	if E and y>top-.58 and W.y<c.w1+.15:
		if absf(W.x)>c.l+.18 or W.y<c.w0-.18:return p
		W=de.call(W,0.0,K.ass.z+.52,.12)
		if y<top+.6:
			var L=c.l-.12;var nx=W.x>E.u0+.1 and W.x<E.u1-.1;W=Vector2(clampf(W.x,-L,L),maxf(W.y,c.w0+.12));if not nx and W.y>c.w1-.16:W.y=c.w1-.16
		return volta.call(W)
	if E and W.y<E.a and W.y>E.b-.1 and W.x>E.u0-.26 and W.x<E.u1+.26:
		var r=K.a+(top-K.a)*minf(1,(E.a-W.y)/(E.a-E.b));var em=ab.x>E.u0 and ab.x<E.u1
		if y<r+.80:
			if em and(ab.y>=E.a-.02 or y>r-.9):W.x=clampf(W.x,E.u0+.22,E.u1-.22)
			elif em:W.y=E.a+.02
			else:W.x=E.u0-.26 if ab.x<(E.u0+E.u1)/2 else E.u1+.26
		if em:return volta.call(W)
	if Q:
		var X=Q.l+.28;var q=(W.y-Q.a)/(Q.b-Q.a)
		if absf(W.x-Q.u)<X and W.y>Q.a and W.y<Q.b+.28 and y<K.a+.74:
			if absf(ab.x-Q.u)<Q.l and ab.y<Q.b:W=Vector2(clampf(W.x,Q.u-Q.l+.18,Q.u+Q.l-.18),minf(W.y,Q.b-.15))
			else:
				var l=X-absf(W.x-Q.u);var f=Q.b+.28-W.y;if l<f:W.x=Q.u-X if W.x<Q.u else Q.u+X
				else:W.y=Q.b+.28
			if q<1 and y<K.a-.1:return volta.call(W)
	for m in K.mastros:W=de.call(W,m.x,m.y,m.z)
	W=de.call(W,K.bau.x,K.bau.y,.42)
	for i in nc:if not K.no_porao(i):W=de.call(W,K.can[i][0],K.can[i][1],.52)
	if c and E==null and K.n>11:W=de.call(W,0.0,K.ass.z+.69,.10)
	if c and y<K.a+c.h-.2:
		var V=c.dh-.22;var pa=absf(W.x-c.ud)<V
		if absf(ab.x)<c.l and ab.y>c.w0 and ab.y<c.w1:
			var U=clampf(W.x,-(c.l-.3),c.l-.3);var Z=maxf(W.y,c.w0+.3);if Z>c.w1-.3:
				if absf(U-c.ud)<V+.12:U=clampf(U,c.ud-V,c.ud+V)
				else:Z=c.w1-.3
			W=Vector2(U,Z)
			for e in K.mv:
				var l=[W.x-e[0]+.26,e[2]+.26-W.x,W.y-e[1]+.26,e[3]+.26-W.y];if l.min()<=0:continue
				var pr=[e[0]<-c.l+.1,e[2]>c.l-.1,e[1]<c.w0+.1,false];var i=0;var m=99.0;for j in 4:if not pr[j] and l[j]<m:m=l[j];i=j
				match i:
					0:W.x=e[0]-.26
					1:W.x=e[2]+.26
					2:W.y=e[1]-.26
					3:W.y=e[3]+.26
		else:
			var L=c.l+.3;var z0=c.w0-.3;var z1=c.w1+.3
			if absf(W.x)<L and W.y>z0 and W.y<z1:
				if pa and ab.y>c.w1-.02:W.x=clampf(W.x,c.ud-V,c.ud+V)
				else:
					var l=[L-absf(W.x),z1-W.y,W.y-z0];var k=l.find(l.min());if k==0:W.x=-L if W.x<0 else L
					elif k==1:W.y=z1
					else:W.y=z0
	return volta.call(W)
# ───────── subir pela beirada, da água, do píer ou de outro barco. sb: {t de 0 a 1, T segundos, a de onde saiu, b onde fica em pé, r o barco (ou nada, no píer), u, w o ponto dele, ds descendo}
func beirada(x:float,z:float)->Variant:
	var h=conves(x,z);if h<-50:return null
	for b in viz:
		var e=b.u(x,z);if b.K.dentro(e.x,e.y):return [h,b,e.x,e.y]
	return null
# o barco em que estou, e onde: 'p' no porão, 'c' na cabine
func zona()->Variant:
	var b=aqui();if b==null or b.K.cab==null:return null
	var K=b.K;var e=b.u(jogo.pos.x,jogo.pos.z);var y=jogo.pos.y-b.y;var c=K.cab
	return {"b":b,"u":e.x,"w":e.y,"y":y,"z":"p" if K.por and y<K.a-.7 else "c" if absf(e.x)<c.l and e.y>c.w0 and e.y<c.w1 and y<K.a+c.h-.5 else ""}
func agarra(ux:float,uz:float)->bool:
	if agarra_cais(ux,uz):return true
	if viz.is_empty():return false
	var Z=zona();if Z and(Z.z!="" or Z.b.K.dentro(Z.u,Z.w) and Z.y<Z.b.K.a-.3):return false
	var p=jogo.pos;var d=.2
	while d<1.05:
		var e=beirada(p.x+ux*d,p.z+uz*d);if e==null:d+=.14;continue
		var h=e[0]-p.y;if h<(.7 if jogo.nada else .6) or h>SOBE_B:return false
		var X=p.x+ux*(d+ENTRA_B);var W=p.z+uz*(d+ENTRA_B);var q=beirada(X,W);if q==null or absf(q[0]-e[0])>.35 or q[1]!=e[1]:return false
		var c=q[1].K.cab;if c and absf(q[2])<c.l+.3 and q[3]>c.w0-.4 and q[3]<c.w1+.3:return false
		comeca_sb(X,W,q[0],q[1],q[2],q[3]);return true
	return false
# no cais flutuante do Navio Mercante
func agarra_cais(ux:float,uz:float)->bool:
	var p=jogo.pos;if absf(p.x)>40 or absf(p.z)>40:return false
	var d=.2;while d<1.05:
		if not Mercante.no_cais(p.x+ux*d,p.z+uz*d):d+=.14;continue
		var y=float(Mercante.EU.N.CAIS_N);var h=y-p.y;var X=p.x+ux*(d+ENTRA_B);var W=p.z+uz*(d+ENTRA_B);if h<(.7 if jogo.nada else .6) or h>2.5 or not Mercante.no_cais(X,W):return false
		comeca_sb(X,W,y,null,0,0);return true
	return false
# do píer (só com o botão de pular, para quem quer continuar nadando por baixo dele)
func agarra_pier(ux:float,uz:float)->bool:
	var M=jogo.M;var p=jogo.pos;var d=.2
	while d<1.3:
		var y=M.deque(p.x+ux*d,p.z+uz*d);if y<-50:d+=.14;continue
		var X=p.x+ux*(d+ENTRA_B);var W=p.z+uz*(d+ENTRA_B);if M.deque(X,W)<-50 or y-p.y>2.9:return false
		comeca_sb(X,W,y,null,0,0);return true
	return false
func comeca_sb(x:float,z:float,y:float,b,u:float,w:float)->void:
	var p=jogo.pos;var h=y-p.y;var D=Vector2(x-p.x,z-p.z).length();sb={"t":0.0,"T":clampf(.45+h*.3+maxf(0,D-1.2)*.25,.7,1.7),"a":p,"b":Vector3(x,y,z),"r":b,"u":u,"w":w,"ds":false}
	jogo.yaw=atan2(x-p.x,z-p.z);jogo.vel=0;jogo.vy=0;jogo.golpe=-1;jogo.pega=-1;ir=null;jogo.som("madeira")
	if jogo.nada:ag.solta(p.x,.1,p.z,Color("f2fffd"),12,{"e":.8,"s":.05,"vy":2.6})
	jogo.rd.manda({"a":"sb","b":[Rede.r2(x),Rede.r2(y),Rede.r2(z)],"T":Rede.r2(sb.T)})
# o lugar da borda mais perto de quem está na água (botão Subir). Do lado da cabine não dá
func borda(b:Barco)->Variant:
	var K=b.K;var p=jogo.pos;if K.nau==0 or absf(p.x-b.x)>K.raio+3 or absf(p.z-b.z)>K.raio+3:return null
	var e=b.u(p.x,p.z);if K.dentro(e.x,e.y,-.3):return null
	var w=clampf(e.y,K.cab.w1+.6 if K.cab else -K.c*.8,K.c*.72);var s=-1.0 if e.x<0 else 1.0;var m=K.meia(w);var a=b.ponto(s*m,w);var U=s*(m-ENTRA_B);var q=b.ponto(U,w);var y=conves(q.x,q.y);var h=y-p.y
	return {"q":Vector2(a.x-p.x,a.y-p.z).length(),"x":q.x,"z":q.y,"y":y,"u":U,"w":w} if h>.6 and h<SOBE_B else null
func na_escada(ux:float,uz:float)->bool:
	var p=jogo.pos
	for b in viz:
		var K=b.K;var w=K.escada();if w<-50 or absf(p.x-b.x)>K.raio or absf(p.z-b.z)>K.raio or p.y>b.y+K.a-.6:continue
		var e=b.u(p.x,p.z);var m=K.meia(w);if absf(e.y-w)<.45 and absf(e.x)>m and absf(e.x)<m+.7 and absf(b.u(p.x+ux,p.z+uz).x)-absf(e.x)<-.7:return true
	return false
func desce_n(b:Barco,s:float)->Variant:
	var K=b.K;var w=K.escada();if w<-50:w=.30*K.c
	var m=K.meia(w);var q=b.ponto(s*(m-ENTRA_B),w);var D=Vector2(jogo.pos.x-q.x,jogo.pos.z-q.y).length();if D>1.7:return null
	var X=b.ponto(s*(m+.5),w);var h=jogo.M.chao(X.x,X.y);var y=maxf(h,jogo.M.onda(X.x,X.y,jogo.uT)-1.12);var d=b.y+K.a
	return {"D":D,"a":Vector3(X.x,y,X.y),"b":Vector3(q.x,d,q.y),"u":s*(m-ENTRA_B),"w":w} if(h>-1.7 or absf(b.v)<.6) and d-y>.35 else null
func comeca_ds(b:Barco,q:Dictionary)->void:
	var h=q.b.y-q.a.y;sb={"t":1.0,"ds":true,"T":clampf(.45+h*.3,.7,1.7),"a":q.a,"b":q.b,"r":b,"u":q.u,"w":q.w};jogo.yaw=atan2(q.b.x-q.a.x,q.b.z-q.a.z);jogo.vel=0;jogo.vy=0;jogo.golpe=-1;jogo.pega=-1;ir=null;car=null;jogo.som("madeira")
# o caminho do corpo: [x, y, z, altura da borda acima dos pés, distância até ela]
static func cam_sb(k:float,a:Vector3,b:Vector3)->Array:
	var ss=Mundo.ss;var D=maxf(.01,Vector2(b.x-a.x,b.z-a.z).length());var u=Vector2(b.x-a.x,b.z-a.z)/D;var bo=maxf(0,D-ENTRA_B);var p=maxf(0,bo-.30);var yp=maxf(a.y,b.y-1.62);var f=lerpf(p*ss.call(0,.24,k),D,ss.call(.60,.95,k));var y=lerpf(a.y,yp,ss.call(0,.28,k)) if k<.28 else lerpf(yp,b.y,ss.call(.28,.80,k))
	return [a.x+u.x*f,y,a.z+u.y*f,b.y-y,bo-f]
func sobe(dt:float)->void:
	var s=sb
	if s.r:
		if s.r.raiz==null or not s.r.on:sb=null;return
		var q=s.r.ponto(s.u,s.w);var d=Vector2(q.x-s.b.x,q.y-s.b.z);var h=conves(q.x,q.y);if d.length()>3 or h<-50:sb=null;return
		s.a+=Vector3(d.x,0,d.y);s.b=Vector3(q.x,h,q.y)
	var k0=s.t;s.t+=(-dt if s.ds else dt)/s.T;if s.t<0:s.t=0.0
	var o=cam_sb(s.t,s.a,s.b);jogo.pos=Vector3(o[0],o[1],o[2]);jogo.vel=0;jogo.vy=0;jogo.chao=false;if k0<.3 and s.t>=.3:jogo.som("madeira")
	if jogo.nada and s.t<.7 and randf()<dt*22:ag.solta(jogo.pos.x,jogo.pos.y+.5,jogo.pos.z,Color("dff6ff"),1,{"f":.4,"vy":-.2,"g":-7.0,"s":.035,"v":.4,"e":.3})
	if s.ds:
		jogo.nada=false;if s.t<=0:sb=null;jogo.pos.y=s.a.y;jogo.yc=s.a.y;jogo.chao=true
		return
	if s.t>.62:jogo.nada=false
	if s.t>=1:sb=null;jogo.pos.y=s.b.y;jogo.yc=s.b.y;jogo.nada=false;jogo.chao=true;acha_carona()
# ───────── carona: em pé no barco de outra pessoa. O que vale é o ponto dele; o barco leva a pessoa junto
var avCar:=-99999
func acha_carona()->void:
	if not bordo and not jogo.nada and not(sb and sb.ds):
		for b in viz:
			if b.P==null or not b.on:continue
			var K=b.K;var y=jogo.pos.y-b.y;if y<-(1.1 if K.por else .2) or y>(4.6 if K.esc else 3.4):continue
			var e=b.u(jogo.pos.x,jogo.pos.z);if not K.dentro(e.x,e.y):continue
			if car==null and Time.get_ticks_msec()-avCar>60000:avCar=Time.get_ticks_msec();jogo.ui.avisa(("No navio de " if K.nau else "Na jangada de ")+b.P.n,"Ande pelo convés à vontade.",2.6)
			car=b.P;cu=e.x;cw=e.y;cyaw=b.yaw;return
	car=null
func leva()->void:
	if esp_:
		var P=jogo.gt.l.get(esp_.id);if P and P.on and P.bar and P.bar.on:var e=esp_;esp_=null;sobe_carona(P,e.u,e.w,e.hb)
		elif Time.get_ticks_msec()>esp_.ate:esp_=null
	if car==null:return
	if bordo or jogo.gt.l.get(car.id)!=car or car.bar==null or not car.bar.on:car=null;return
	var b=car.bar;var q=b.ponto(cu,cw);var d=Vector3(q.x-jogo.pos.x,0,q.y-jogo.pos.z);var g=wrapf(b.yaw-cyaw,-PI,PI);if Vector2(d.x,d.z).length()>90:car=null;return
	var y=conves(q.x,q.y,jogo.pos.y) if jogo.chao else -99.0;if y>-50:d.y=y-jogo.pos.y
	cyaw=b.yaw;jogo.pos+=d;jogo.yaw+=g;if pil==null:jogo.cy+=g
	jogo.alv+=d
func sobe_carona(P,u:float,w:float,h)->void:
	var b=P.bar;if not b in viz:viz.append(b)
	var q=b.ponto(u,w);var y=conves(q.x,q.y,b.y+(float(h) if h!=null else b.K.a)+.1);jogo.pos=Vector3(q.x,y if y>-50 else b.y+b.K.a+.05,q.y);jogo.vy=0;jogo.vel=0;jogo.nada=false;jogo.chao=true;jogo.som("madeira");acha_carona()
# o que vai para o servidor com a posição: a altura dos pés em relação ao barco, e se estou no ar
func sobre()->Variant:
	var b=aqui();if b==null:return null
	var e=b.u(jogo.pos.x,jogo.pos.z);return [Rede.r2(jogo.pos.y-b.y+e.y*sin(b.rx)-e.x*sin(b.rz)),0 if jogo.chao else 1]
# ───────── remar e largar
func leme_em(b:Barco)->Vector3:return Vector3(b.K.ass.x,b.K.a+b.K.ass.y,b.K.ass.z)
func cam_barco(K:Casco)->void:jogo.cDz=maxf(jogo.cDz,9+K.c*.85 if K.nau else 8.0)
func pega_remo()->void:
	var p=jogo.pos;var b=meu;pul=comeca_pul(jogo.P,(2 if b.K.por else 1) if na_minha() else 0);desv=Vector3(p.x-b.x,p.y-b.y-.15,p.z-b.z);bordo=true;jogo.nada=false;car=null;sb=null;ir=null;jogo.olhou=0;jogo.som("madeira");cam_barco(b.K)
func levanta()->void:
	bordo=false;pul={};var b=meu;var K=b.K;var q=b.ponto(K.ass.x,K.ass.z-(.15 if K.ass.y else 0.0));jogo.pos=Vector3(q.x,b.y+K.a+K.ass.y+.02,q.y);jogo.yaw=b.yaw;jogo.vy=0;jogo.vel=0;jogo.nada=false;jogo.chao=true;jogo.yc=jogo.pos.y;desv=Vector3(b.x-q.x,b.y+.15-jogo.pos.y,b.z-q.y);jogo.som("madeira")
func desliza(b:Barco,dt:float)->void:b.v*=exp(-dt*(.7 if b.K.nau else 1.3));move_b(b,dt)
func navega(dt:float,f:float,s:float)->void:
	jogo.nm.empurra(meu,dt);remar(meu,dt,f,s);if jogo.olhou<=0:jogo.cy+=wrapf(meu.yaw-jogo.cy,-PI,PI)*(1-exp(-dt*1.5))
	jogo.vel=absf(f);jogo.pos=Vector3(meu.x,meu.y+.2,meu.z);jogo.yaw=meu.yaw
# ───────── no leme do barco de alguém do grupo: a mesma conta do meu, com o barco dele. pil: {P, b, jv, mx, m}
func comeca_pil(d:Dictionary)->void:
	var P=jogo.gt.l.get(int(d.id))
	if d.get("c"):
		if pil and pil.P==P:pil.b.x=float(d.x);pil.b.z=float(d.z);pil.b.yaw=float(d.y);pil.b.v=0
		return
	if P==null or car!=P or bordo or P.bar==null:jogo.rd.manda({"a":"ls"});return
	var r=P.bar;var b=Barco.new();b.K=r.K;b.F={"nau":r.K.nau,"vela":r.ve&1,"casco":r.ve&2,"leme":r.ve&4};b.x=r.x;b.z=r.z;b.y=r.y;b.yaw=r.yaw;b.v=float(d.get("v",0));b.on=true;pul=comeca_pul(jogo.P,2 if r.K.por else 1);pil={"P":P,"b":b,"jv":float(d.get("jv",1)),"mx":float(d.get("mx",1)),"m":false};ir=null
	desv=jogo.pos-Vector3(r.x,r.y+.15,r.z);sb=null;jogo.vel=0;jogo.olhou=0;jogo.som("madeira");cam_barco(r.K);jogo.ui.avisa("Você está no leme" if r.K.nau else "Você está no remo",("O navio" if r.K.nau else "A jangada")+" é de "+P.n+".",2.4)
# sabe: o servidor já sabe. A pessoa fica em pé no lugar do leme
func solta_leme(sabe:=false)->void:
	if pil==null:return
	var P=pil.P;var b=pil.b;var K=b.K;pil=null;pul={}
	if not sabe:jogo.rd.manda({"a":"ls"})
	if jogo.gt.l.get(P.id)!=P or P.bar==null or not P.bar.on:return
	var r=P.bar;var w=K.ass.z-(.15 if K.ass.y else 0.0);var q=r.ponto(K.ass.x,w);jogo.pos=Vector3(q.x,r.y+K.a+K.ass.y+.02,q.y);jogo.yaw=r.yaw;jogo.vy=0;jogo.vel=0;jogo.nada=false;jogo.chao=true;jogo.yc=jogo.pos.y;car=P;cu=K.ass.x;cw=w;cyaw=r.yaw;desv=Vector3(b.x-q.x,r.y+.15-jogo.pos.y,b.z-q.y);jogo.som("madeira")
func conduz(dt:float,f:float,s:float)->void:
	var b=pil.b;jogo.nm.empurra(b,dt);remar(b,dt,f,s);if jogo.olhou<=0:jogo.cy+=wrapf(b.yaw-jogo.cy,-PI,PI)*(1-exp(-dt*1.5))
	jogo.vel=absf(f);pil.m=true
func piloto(dt:float)->void:
	if pil==null:return
	var P=pil.P;if bordo or jogo.nada or jogo.gt.l.get(P.id)!=P or P.bar==null or not P.bar.on:solta_leme();return
	var b=pil.b;b.y=P.bar.y;if not pil.m:
		b.s=0;if absf(b.v)>.15:desliza(b,dt)
		else:b.v=0
	pil.m=false;if car!=P:car=P;cyaw=P.bar.yaw
	cu=b.K.ass.x;cw=b.K.ass.z-(.15 if b.K.ass.y else 0.0);jogo.chao=true;jogo.vy=0;jogo.yaw=P.bar.yaw
# ───────── trilho: o barco que outra pessoa conduz é desenhado um pouco no passado, entre dois pontos que chegaram
static func novo_tr(id:int)->Dictionary:return {"id":id,"l":[],"clk":0.0,"fim":false}
func poe_tr(T:Dictionary,p)->void:
	if not p is Array or p.size()<5:return
	for v in p.slice(0,5):if not(v is float or v is int):return
	var l=T.l;if l.size():
		var u=l[-1];if p[0]<=u[0] and p[0]>u[0]-4000:return
		if p[0]<u[0]:l.clear()
	l.append([p[0],p[1],p[2],p[3],p[4],jogo.rd.ms()]);if l.size()>24:l.pop_front()
func le_tr(T:Dictionary,dt:float)->Array:
	var l=T.l;var u=l[-1];var alvo=u[0]+(jogo.rd.ms()-u[5])-Gente.ATRASO;var mi_=func(a,b,k):return [lerpf(a[1],b[1],k),lerpf(a[2],b[2],k),a[3]+wrapf(b[3]-a[3],-PI,PI)*k,lerpf(a[4],b[4],k)]
	if absf(alvo-T.clk)>700:T.clk=alvo
	else:T.clk+=dt*1000+(alvo-T.clk-dt*1000)*minf(1,dt*2)
	var c=T.clk;if c<=l[0][0]:return mi_.call(l[0],l[0],0.0)
	if c<u[0]:for i in range(l.size()-1,0,-1):if l[i-1][0]<=c:return mi_.call(l[i-1],l[i],(c-l[i-1][0])/maxf(1,l[i][0]-l[i-1][0]))
	if l.size()>1:var v=l[-2];var q=u[0]-v[0];if q<400:return mi_.call(v,u,1+minf(220,c-u[0])/maxf(40,q))
	return mi_.call(u,u,0.0)
# a emenda entre quem mandava no barco antes e quem manda agora: a diferença some aos poucos. E: {q, X, D}
static func emenda(E:Dictionary,q:int,x:float,z:float,y:float,dt:float)->Array:
	if E.has("q") and E.q!=q and E.has("X"):E.D=[E.X[0]-x,E.X[1]-z,wrapf(E.X[2]-y,-PI,PI)]
	E.q=q;var D=E.get("D");if D!=null:
		var k=exp(-dt*2.6)
		if Vector2(D[0],D[1]).length()>14:E.D=null
		else:
			for i in 3:D[i]*=k
			x+=D[0];z+=D[1];y+=D[2];if absf(D[0])+absf(D[1])+absf(D[2])<.004:E.D=null
	E.X=[x,z,y];return E.X
func chega_lb(d:Dictionary)->void:
	if d.get("f"):
		if pilm:pilm.fim=true
		return
	if pilm==null or pilm.id!=int(d.i):pilm=novo_tr(int(d.i));pilm.E={"q":0,"X":[meu.x,meu.z,meu.yaw]}
	pilm.fim=false;poe_tr(pilm,d.get("p"))
func segue_lb(dt:float)->void:
	var b=meu;var em=na_minha();var q=b.u(jogo.pos.x,jogo.pos.z);var y0=b.yaw;var u=pilm.l[-1];var a=le_tr(pilm,dt);var e=emenda(pilm.E,1,a[0],a[1],a[2],dt);b.x=e[0];b.z=e[1];b.yaw=e[2];b.v=a[3];b.inc=0
	if em:
		var g=wrapf(b.yaw-y0,-PI,PI);var p=b.ponto(q.x,q.y);jogo.alv+=Vector3(p.x-jogo.pos.x,0,p.y-jogo.pos.z);jogo.pos.x=p.x;jogo.pos.z=p.y;jogo.yaw+=g;jogo.cy+=g
	if pilm.fim and pilm.clk>=u[0]:pilm=null
# ───────── cada quadro. O meu barco: anda sozinho, boia e balança
var tV:=0.0;var tP_:=0.0;var tA:=0.0;var ac=null;var fol:=0.0
func quadro(dt:float,pos:Vector3)->void:
	vento=2.6+sin(fmod(jogo.rd.agora(),100000.0)*.021)*1.5;var b=meu;var M:Mundo=jogo.M;var F=feitos();b.on=pronto();if vaga==null and jogo.minha>=0:poe_vaga()
	piloto(dt)
	if b.on:
		b.F=F;tV-=dt;if tV<=0:tV=.12 if b.mod==null else .3;veste(b,Casco.codN(F),(1 if F.get("vela") else 0)|(2 if F.get("casco") else 0)|(4 if F.get("leme") else 0),4 if F.get("pj") else jogo.rd.cor%4)
		var em_:=false;if bordo:pilm=null;separa(b,dt,b.mao)
		elif pilm and pilm.l.size():segue_lb(dt)
		else:
			var em=na_minha();em_=em;var o=Vector2(b.x,b.z);if absf(b.v)>.15:desliza(b,dt);tE=0.0
			else:b.v=0
			separa(b,dt,false);jogo.nm.empurra(b,dt)
			# encalhado, ele escorrega de volta para a água. Parado, só confere de vez em quando
			tE-=dt;if tE<=0:
				tE=.5;for I in M.viz:
					if absf(b.x-I.x)>I.m.r*1.8 or absf(b.z-I.z)>I.m.r*1.8 or I.altura(b.x,b.z)-I.sink<=-.7:continue
					var d=Vector2(b.x-I.x,b.z-I.z).normalized()*dt*4;b.x+=d.x;b.z+=d.y;tE=0.0
			if em:var d=Vector3(b.x-o.x,0,b.z-o.y);jogo.pos+=d;jogo.alv+=d
		b.D=Vector2(b.x-pos.x,b.z-pos.z).length();if b.D<400 or bordo:
			if boia(b,dt,true,bordo or em_ or b.v!=0):b.rx=b.fp+b.ap-maxf(0,b.v)*.004;b.rz=b.fr+b.ar+b.inc*(.45 if b.K.nau else 1.0)+jogo.nf.fr;b.y-=jogo.nf.fy;poe(b);b.raiz.visible=true
		else:b.raiz.visible=false
		if not bordo:b.inc=0;b.s=0.0
		else:jogo.pos=Vector3(b.x,b.y+.2,b.z);jogo.yaw=b.yaw
		if b.K.nau==0 and b.D<60:
			dO+=dt;kO+=1;if bordo or b.D<9 or kO%2==0:ossos(dO);dO=0.0
	else:b.raiz.visible=false;if bordo:bordo=false
	# o vento na vela, igual em todos os barcos
	var rz_=rajada(b.x,b.z);vz=lerpf(vz,rz_,1-exp(-dt*(5.0 if rz_>vz else 1.6)));var vp=.3+.7*maxf(0,cos(vento-b.yaw))+.55*vz
	if absf(vp-vpA)>.003:
		vpA=vp;for k in["barco_1","barco_2","barcoO_1","barcoO_2","barco_t","s"]:if MB.has(k):MB[k].set_shader_parameter("uVp",vp)
	parados(dt,pos);tds=todos()
	viz=[];mex=false;for o in tds:
		if not o.on or not o.raiz or not o.raiz.visible or absf(o.x-pos.x)>95 or absf(o.z-pos.z)>95:continue
		if absf(o.v)>.3:mex=true
		if absf(o.x-pos.x)<44 and absf(o.z-pos.z)<44:viz.append(o)
	mostra_porao();lemes(dt);seca();foi_ghost();ag.quadro(dt);espuma(dt);if tremor>0:tremor-=dt
var tds:=[];var dO:=0.0;var kO:=0;var mex:=false;var vpA:=-9.0;var tE:=0.0;var tLu:=0.0;var tEs:=0.0;var kEs:=0
func rajada(x:float,z:float)->float:
	var r=jogo.rj;if r.w<.01:return 0.0
	var q=x*r.x+z*r.y-r.z;return r.w*Mundo.ss(7,0,q)*Mundo.ss(-48,-5,q)
# as peças que giram na jangada de quem joga: vela, pano, remo, folhas do leme e tampa do baú
func ossos(dt:float)->void:
	var b=meu;var t=jogo.uT;var yv=clampf(wrapf(vento-b.yaw,-PI,PI),-1,1)*.45+.05*vz*sin(t*4.1);var pz=.7+.45*maxf(0,cos(vento-b.yaw))+.05*sin(t*3)+.16*vz;var re=-.11*sin(t*4) if bordo and jogo.vel>.1 else 0.0;fol=lerpf(fol,clampf(b.inc*4.6,-.62,.62),1-exp(-dt*6))
	var ps=func(p:Vector3,B:Basis):return Projection(Transform3D(B,p)*Transform3D(Basis.IDENTITY,p).affine_inverse())
	var ve=Basis(Vector3.UP,yv);var v=ps.call(Vector3(0,0,.5),ve);var I_=Projection.IDENTITY;var L=[I_,v,ps.call(Vector3(0,0,.5),ve*Basis.from_scale(Vector3(1,1,pz))),ps.call(Vector3(0,.52,-2.42),Basis(Vector3.UP,re)),ps.call(Vector3(1.02,0,-2.64),Basis(Vector3.UP,fol)),ps.call(Vector3(-1.02,0,-2.64),Basis(Vector3.UP,fol)),I_,v]
	for k in["barcoO_1","barcoO_2","s"]:if MB.has(k):MB[k].set_shader_parameter("uJb",L)
# ───────── o barco dos outros (gente.gd chama com o lugar já calculado)
func outro(P,code:int,ve:int,cr:int,x:float,z:float,yaw:float,v:float,dt:float,leva_:bool,meu_leme:bool)->void:
	var b=P.bar;if b==null:b=Barco.new();b.P=P;nasce(b);P.bar=b
	if b.naf:
		if Time.get_ticks_msec()<b.naf:b.raiz.visible=false;b.on=false;return
		b.naf=0
	b.D=Vector2(x-jogo.pos.x,z-jogo.pos.z).length();b.soq-=1;if b.soq<=0 or b.mod==null and b.soq%6==0:b.soq=30;veste(b,code,ve,cr)
	b.on=true;if dt>0:var w=0.0 if b.yA>1e8 else -wrapf(yaw-b.yA,-PI,PI)/dt;b.yA=yaw;b.gi=lerpf(b.gi,clampf(w*3.2,-1,1)*(1.0 if leva_ else 0.0),1-exp(-dt*5))
	b.x=x;b.z=z;b.yaw=yaw;b.v=v;boia(b,dt,b.D<60,car==P or pil!=null and pil.P==P);b.rx=b.fp+b.ap-maxf(0,v)*.004;b.rz=b.fr+b.ar;poe(b);b.raiz.visible=true;if not meu_leme and b.D<120:jorra(b,dt,1.0)
# a conta da boia é cara (cinco ondas): fora do barco em que se está, uma vez a cada tantos quadros. No meio, ele segue com a velocidade que tinha. Devolve se mudou de lugar
func boia(b:Barco,dt:float,perto:bool,sempre:=false)->bool:
	b.acu+=dt;b.soq2+=1
	if not sempre and b.fn>=0 and b.soq2%(3 if b.D<25 else 4 if b.D<90 else 7 if b.D<160 else 12):
		if b.D>90:return false
		b.y=b.fy+b.vy*b.acu;b.ap=b.vp*b.acu;b.ar=b.vr*b.acu;return true
	flutua(b,b.acu,perto);b.acu=0;b.ap=0;b.ar=0;b.y=b.fy;return true
# ───────── os parados no píer: d.vb = [[morador, qual dos dois, o barco em um número, cor da vela, tem baú]]
func tira_par(i:int)->void:
	for b in par.get(i,[]):tira(b)
	par.erase(i)
func parados(dt:float,pos:Vector3)->void:
	tP_-=dt;if tP_<=0:
		tP_=.5
		for I in jogo.M.L:
			var l=I.d.get("vb") if I.m and I.m.pier and I.d is Dictionary else null;var D=Vector2(I.x-pos.x,I.z-pos.z).length()
			if not l is Array or l.is_empty() or D>330:
				if par.has(I.i):tira_par(I.i)
				continue
			if not par.has(I.i):par[I.i]=[]
			var L=par[I.i];while L.size()>l.size():tira(L.pop_back())
			for n in l.size():
				var e=l[n];var cod=int(e[2]);var nau=cod if cod<4096 else 0;var ve=0 if nau else cod&7;var cr=4 if nau==0 and cod&8 else int(e[3] if e[3]!=null else 0)%4;var b
				if n<L.size():b=L[n]
				else:b=Barco.new();nasce(b);L.append(b)
				b.I=I;b.p=int(e[0]);b.i=int(e[1]);b.bv=int(e[4]) if e.size()>4 and e[4]!=null else 0;b.on=true;b.D=Vector2(b.x-pos.x,b.z-pos.z).length();veste(b,nau,ve,cr);var v=vaga_p(I,b.p,b.i,b.K);b.x=I.x+v.x;b.z=I.z+v.y;b.yaw=v.z
	for i in par:for b in par[i]:
		b.D=Vector2(b.x-pos.x,b.z-pos.z).length()
		if boia(b,dt,false):b.rx=b.fp+b.ap;b.rz=b.fr+b.ar;poe(b);b.raiz.visible=true
# ───────── a roda e a cana do leme giram de verdade, e as lanternas acendem de noite
func lemes(dt:float)->void:
	tLu-=dt;if tLu<=0:tLu=.5;for b in tds:if b.luz:b.luz.visible=jogo.dia.aceso
	for b in viz:
		if b.lem.is_empty() or not b.on:continue
		var Q=b.K.leme();if Q==null:continue
		var gi=(b.s if bordo else b.gi if pilm else 0.0) if b.meu else pil.b.s if pil and pil.P==b.P else b.gi;b.gl=lerpf(b.gl,clampf(gi,-1,1)*(2.6 if Q.roda else .17),1-exp(-dt*(2.0 if Q.roda else 3.2)));if b.D>60:continue
		var a=b.gl;for m in b.lem:
			if Q.roda:m.transform=Transform3D(Basis(Vector3.BACK,a),Vector3(sin(a)*Q.y,Q.y-cos(a)*Q.y,0))
			else:m.transform=Transform3D(Basis(Vector3.UP,a),Vector3(-sin(a)*Q.z,0,Q.z-cos(a)*Q.z))
# ───────── dentro do navio: a cabine e o porão só existem para quem está perto da porta ou da boca dele
static func vela_tapa(K:Casco,e:Vector3,c:Vector3,f:float)->bool:
	for i in K.mastros.size():
		var m=K.mastros[i].y;var n=K.n;var X=(1.8+(n-8)*.03 if n<16 else 1.95 if i else 1.65)+.15+f;var H=6.4+(n-8)*.06 if n<16 else 7.5 if i else 6.5
		for z in[m,m+.4,m+.8]:
			if (e.z-z)*(c.z-z)>=0:continue
			var t=(e.z-z)/(e.z-c.z);if absf(lerpf(e.x,c.x,t))<X and lerpf(e.y,c.y,t)-K.a>2.1-f and lerpf(e.y,c.y,t)-K.a<H-.4+f:return true
	return false
var porv=null
func sai_porao()->void:
	var b=porv;porv=null;if b==null:return
	for n in[b.cabi,b.pora]:if n and is_instance_valid(n):n.visible=false
	for n in[b.poco,b.porta]:if n and is_instance_valid(n):n.visible=true
	if b.clara:pinta_vela(b,false)
	b.aberta=false
func pinta_vela(b:Barco,cl:bool)->void:
	b.clara=cl;for v in b.velas:if is_instance_valid(v[0]):v[0].material_override=bm(0,false,true) if cl else v[1]
func mostra_porao()->void:
	var Z=null if bordo or pil or viz.is_empty() else zona();if Z==null and porv==null:return
	var mt=jogo.mar.material_override;if porv and(Z==null or porv!=Z.b):
		sai_porao();if mt:mt.set_shader_parameter("uCaT",Vector2.ZERO)
	if Z==null or Z.b.porta==null:return
	var b=Z.b;porv=b;var K=b.K;var Q=K.por;var c=K.cab;var q=int(jogo.cfg.q);var IM=ME.get(JSON.stringify({"t":"i","n":K.n,"q":q}));var I0=modelo({"t":"i","n":K.n,"q":0});if I0!=null and q and IM==null:IM=modelo({"t":"i","n":K.n,"q":q})
	var G=IM if IM!=null else I0;if G==null:return
	var qq=q if IM!=null else 0;var sg="%d"%qq
	if b.intS!=sg or b.cabi==null or not is_instance_valid(b.cabi):
		b.intS=sg;for n in[b.cabi,b.pora]:if n and is_instance_valid(n):n.queue_free()
		b.cabi=mi(b.mod,G.cabina,Casas.mt(qq));b.cabi.visible=false;b.pora=null;if G.has("porao"):b.pora=mi(b.mod,G.porao,Casas.mt(qq));b.pora.visible=false
	var cam=jogo.cam.position;var a=b.u(cam.x,cam.z);var cy_=cam.y-b.y;var camC=absf(a.x)<c.l+.1 and a.y>c.w0-.1 and a.y<c.w1+.1 and cy_<K.a+c.h;var vt=vela_tapa(K,Vector3(Z.u,Z.y+1.45,Z.w),Vector3(a.x,cy_,a.y),.45 if b.clara else .1)
	var dp=Vector2(Z.u-c.ud,Z.w-c.w1).length();var ab=Z.z=="c" or Z.z=="" and Z.y<K.a+1 and dp<(2.6 if b.aberta else 2.1)
	if b.clara!=vt:pinta_vela(b,vt)
	b.cabi.visible=Z.z=="c" or ab and not camC;if b.aberta!=ab:b.aberta=ab;jogo.som("porta_abre" if ab else "porta_fecha",.7)
	b.porta.visible=not ab
	if Q and b.pora:
		var on=Z.z=="p" or Z.z=="" and Z.y<K.a+1.4 and Vector2(Z.u-Q.u,(Z.w-(Q.a+Q.b)/2)*.8).length()<3.6;b.pora.visible=on;if b.poco:b.poco.visible=not on
		if mt:
			if on:mt.set_shader_parameter("uCas",Vector4(b.x,b.z,sin(b.yaw),cos(b.yaw)))
			mt.set_shader_parameter("uCaT",Vector2(K.l*.80,K.c) if on else Vector2.ZERO)
# no porão e na cabine a câmera fica do lado de dentro; pela porta e pela boca do porão ela pode sair. em(q): o ponto a q metros da pessoa
func cam_nau(em:Callable,D:float)->float:
	if bordo or pil:return D
	var Z=zona();if Z==null or not(Z.z=="c" or Z.z=="p" and Z.y+1.45<Z.b.K.a-.05):return D
	var b=Z.b;var K=b.K;var c=K.cab;var Q=K.por;var q=.3
	while q<=D:
		var p=em.call(q);var e=b.u(p.x,p.z);var y=p.y-b.y;var ok:bool
		if Z.z=="p":for m in K.mastros:if Vector2(e.x-m.x,e.y-m.y).length()<m.z+.24:return maxf(.3,q-.16)
		if Z.z=="c":
			if e.y>c.w1-.16:
				ok=absf(e.x-c.ud)<c.dh-.12 and y<K.a+1.72;if ok and e.y>c.w1+.12:return D
			else:ok=absf(e.x)<c.l-.18 and e.y>c.w0+.18 and y<K.a+c.h-.20
		elif y>K.a-.22:
			ok=absf(e.x-Q.u)<Q.l-.1 and e.y>minf(Q.a,Q.b)+.1 and e.y<maxf(Q.a,Q.b)-.1;if ok and y>K.a+.15:return D
		else:ok=absf(e.x)<lerpf(K.meia_p(e.y)+.12,K.meia(e.y)-.05,pow(sin(pow(clampf((y-Q.f)/(K.a-.04-Q.f),0,1),1/1.12)*PI/2),.92))-.2 and e.y>Q.r+.2 and e.y<Q.v-.2
		if not ok:return maxf(.3,q-.16)
		q+=.12
	return D
# ───────── a espuma em volta dos cascos e de quem nada
func espuma(dt:float)->void:
	tEs+=dt;kEs+=1;if kEs%3 and not mex and not bordo and not jogo.nada:return
	dt=tEs;tEs=0.0;var l=[];var p=jogo.pos;var M:Mundo=jogo.M;var ul=jogo.ultra()
	for b in tds:
		if not b.on or Vector2(b.x-p.x,b.z-p.z).length()>95 or M.alt(b.x,b.z)>-.2:continue
		# na Ultra a água reage sozinha perto da pessoa, e barco parado não tem espuma em volta
		if ul and(absf(b.v)<1.2 or jogo.agt.dentro(b.x,b.z)):continue
		var bt=minf(1,absf(b.vy)*.55+absf(b.vp)*1.6+absf(b.vr)*1.2) if b.fn>=0 else .25;b.esp=lerpf(b.esp,maxf(bt,.9 if b.ft>1.6 else 0.0),1-exp(-dt*3.5));var K=b.K;l.append([b.x,b.z,b.yaw,K.l,K.c if K.nau else JCO*K.e,1.0 if K.nau and K.tipo>1 else 0.0,maxf(0,b.v),b.esp])
	var nd=func(x,z,yaw,v):var k=Mundo.ss(.3,1.2,v);var c=Mundo.ss(3,3.7,v);l.append([x+sin(yaw)*.12*k,z+cos(yaw)*.12*k,yaw,lerpf(.235,.20,k),lerpf(.17,.52,k),2.0,0.0,.10+.35*k*c+.10*k])
	if ul:ag.cascos(l);return
	if jogo.nada and sb==null:nd.call(p.x,p.z,jogo.yaw,jogo.vel)
	for P in jogo.gt.l.values():if P.on and P.modo==2 and P.p and P.p.visible and Vector2(P.x-p.x,P.z-p.z).length()<60:nd.call(P.x,P.z,P.yaw,P.vel)
	ag.cascos(l)
# onde a primeira jangada vai ficar, para quem ainda não tem barco
var gh:MeshInstance3D=null
func foi_ghost()->void:
	var on=vaga!=null and not pronto() and jogo.minha>=0 and Vector2(vaga.x-jogo.pos.x,vaga.y-jogo.pos.z).length()<200;if gh==null:
		if not on:return
		gh=MeshInstance3D.new();var m=BoxMesh.new();m.size=Vector3(4.2,.5,5);gh.mesh=m;gh.material_override=load("res://g/fantasma.tres");gh.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;add_child(gh)
	gh.visible=on;if on:gh.position=Vector3(vaga.x,.24+jogo.M.onda(vaga.x,vaga.y,jogo.uT),vaga.y);gh.rotation.y=vaga.z
# ───────── o que dá para fazer com os barcos aqui: {q quão perto, r nome curto do botão, i ícone, f o que faz; p onde está (uma função), a a que distância parar}
var ir=null;var nevoa:=0.0
func perto_grupo(n:String)->bool:
	if n in jogo.grupo:return true
	var m=jogo.J.get("mr");if m is Dictionary:for o in m.get("l",[]):if o is Array and o.size()>1 and Rede.limpa(str(o[1]))==n:return true
	return false
func tem_a(k:String)->int:
	var J=jogo.J;var n=int(J.inv.get(k,0)) if J.get("inv") is Dictionary else 0;var I=jogo.M.L[jogo.minha] if jogo.minha>=0 else null
	if I and I.m and Vector2(jogo.pos.x-I.x,jogo.pos.z-I.z).length()<I.m.r*1.35 and J.get("bau") is Dictionary:n+=int(J.bau.get(k,0))
	return n
func na_beira()->bool:
	var p=jogo.pos;for a in 10:if jogo.M.alt(p.x+sin(a*PI/5)*3,p.z+cos(a*PI/5)*3)<.02:return true
	return false
static func vida_max(f:Dictionary)->float:
	if f.get("nau"):return float(NV[int(f.nau)-5])
	return 340.0 if f.get("leme") else 240.0 if f.get("casco") else 150.0 if f.get("vela") else 100.0
static var NV:Array=JSON.parse_string(FileAccess.get_file_as_string("res://g/naus.json"))
func vida()->float:var m=vida_max(feitos());var v=jogo.J.get("jv");return m if v==null else minf(m,float(v))
func falta(c:Dictionary)->String:
	var l=[];for k in c:if tem_a(k)<c[k]:l.append(k)
	return "" if l.is_empty() else "Falta "+(" e ".join(l))
func acao()->Variant:
	var J=jogo.J;var p:Vector3=jogo.pos;var M:Mundo=jogo.M;var L=[];if J.is_empty() or sb:return null
	if bordo:
		if Vector2(p.x,p.z).length()>Mundo.NEBLINA-12:return {"r":"Entrar","i":"nuvem","f":func():if nevoa<=0:nevoa=2.5;jogo.rd.manda({"a":"f"})}
		return {"r":"Levantar","i":"mao","f":levanta}
	if pil:return {"r":"Levantar","i":"mao","f":solta_leme}
	var d=func(v:Vector2):return Vector2(v.x-p.x,v.y-p.z).length()
	var poe_=func(q:float,mx:float,o:Dictionary):if q<=mx:o.q=q if o.get("f") else q+50;L.append(o)
	var F=feitos();var pr=pronto();var b=meu;var aq=aqui();var inv=J.get("inv",{});var I0=M.L[jogo.minha] if jogo.minha>=0 and M.L[jogo.minha].m else null
	# a primeira jangada: os troncos e a corda
	if vaga!=null and not pr:
		var q=maxf(0,d.call(Vector2(vaga.x,vaga.y))-3.2);if q<3.3:
			if int(J.get("tr",0))<TRONCOS:
				if tem_a("madeira"):poe_.call(q,9.0,{"r":"Colocar","i":"madeira","f":func():jogo.rd.manda({"a":"t"});jogo.som("madeira");ag.solta(vaga.x,.5,vaga.y,Color.WHITE,10,{"e":2.5})})
			elif tem_a("fibra")>=8:poe_.call(q,9.0,{"r":"Amarrar","i":"fibra","f":func():jogo.rd.manda({"a":"a"});jogo.som("obra");ag.solta(vaga.x,.6,vaga.y,Color("e8d6a0"),24,{"e":3})})
	# longe de casa e sem barco: montar uma jangada na beira do mar
	if not jogo.nada and aq==null and jogo.area and jogo.area.i!=jogo.minha and not(pr and d.call(Vector2(b.x,b.z))<150):
		var c={"madeira":20 if pr else TRONCOS-int(J.get("tr",0)),"fibra":8};var ok=true;for k in c:if int(inv.get(k,0))<c[k]:ok=false
		if ok and na_beira() and conves(p.x,p.z)<-50:poe_.call(2.3,9.0,{"r":"Montar","i":"vela","f":func():jogo.rd.manda({"a":"jm"});jogo.som("obra")})
	for o in viz:
		if o==aq or o.I or o.P and car==o.P:continue
		var e=borda(o);if e and e.q<2.7:poe_.call(e.q*.5,1.35,{"r":"Subir","i":"barco","f":func():comeca_sb(e.x,e.z,e.y,o,e.u,e.w)})
	var lev=jogo.co.leva()
	if aq and lev:
		# puxando um animal: primeiro se prende a corda no mastro
		var id=jogo.rd.eu if aq.meu else int(car.id) if car else 0;var ve=bool(aq.K.nau>0 or F.get("vela") if aq.meu else true)
		if lev.jan==id:poe_.call(.05,9.0,{"r":"Prender","i":"corda","fa":"Precisa da vela para prender a corda","fb":"","f":(func():jogo.rd.manda({"a":"gm"});jogo.som("madeira")) if ve else null})
	elif aq and jogo.cn.M:return {"r":"Largar","i":"canhao","f":jogo.cn.larga}
	elif aq:
		jogo.cn.acoes(L);var K=aq.K;var na=K.nau>0;var y=p.y-aq.y;var em=func(u,w):var o=aq;return func():return Vector2.INF if aqui()!=o else o.ponto(u,w)
		var alto=na and K.ass.y>0 and y<K.a+K.cab.h-.5;var w=K.ass.z;var D=d.call(aq.ponto(0,w));var nav={"r":"Leme" if na else "Remar","i":"barco" if na else "vela","a":.8 if na else .35,"p":em.call(0.0,w)}
		if alto:pass
		elif aq.meu:nav.f=pega_remo;poe_.call(D*(.95 if na else .8),1.6 if na else 9.0,nav)
		elif not(car.modo==1 or car.pl) and perto_grupo(car.n):var id=car.id;nav.f=(func():jogo.rd.manda({"a":"lp","id":id}));poe_.call(D*(.95 if na else .8),1.6 if na else 3.2,nav)
		if na and y>K.a-.4 and y<K.a+.9:
			for s in[-1.0,1.0]:var q=desce_n(aq,s);if q and q.D<1:poe_.call(q.D*.8+.35,1.7,{"r":"Descer","i":"botas","a":.4,"f":func():comeca_ds(aq,q)})
		# o baú do barco: o meu, ou o de quem é do grupo
		var tb=bool(F.get("casco") or F.get("nau")) if aq.meu else car!=null and(car.f&16 or na) and perto_grupo(car.n)
		if tb and not alto:
			var bu=K.bau.x;var bw=K.bau.y;var po=na and K.por!=null and y<K.a-.7;if po:poe_.call(.6,9.0,{"r":"Carga","i":"bau","f":func():jogo.rd.manda({"a":"wj"})})
			elif not na or y<K.a+1.2:poe_.call(d.call(aq.ponto(bu-(.75 if bu>0 else -.75),bw)),1.6 if na else 2.4,{"r":"Abrir","i":"bau","a":1.1,"p":em.call(bu,bw),"f":func():jogo.rd.manda({"a":"wj"})})
		if aq.meu and vida()<vida_max(F)*.98:
			var wc=K.c*.33 if na else 1.2*K.e;var v=maxf(120,vida_max(F)*.1) if F.get("nau") else 80.0 if F.get("leme") else 60.0 if F.get("casco") else 35.0;var c={"madeira":roundi(v/9),"fibra":roundi(v/25)};var fa=falta(c)
			poe_.call(d.call(aq.ponto(0,wc))*.8+(1.0 if na else 0.0),9.0,{"r":"Consertar","i":"martelo","a":.5,"p":em.call(0.0,wc),"fa":"Falta material","fb":"São %d de madeira e %d de fibra."%[c.madeira,c.fibra],"f":(func():jogo.rd.manda({"a":"jc"});jogo.som("obra")) if fa=="" else null})
	elif not jogo.nada and I0:
		# um barco parado no píer, meu ou de quem mora comigo: pegar o leme dele troca o que está em uso
		for o in par.get(jogo.minha,[]):
			var e=o.u(p.x,p.z);if not o.K.dentro(e.x,e.y) or p.y<o.K.a-.3:continue
			var na=o.K.nau>0;poe_.call(d.call(o.ponto(0,o.K.ass.z))*(.95 if na else .8),2.4 if na else 9.0,{"r":"Leme" if na else "Remar","i":"barco" if na else "vela","f":func():jogo.rd.manda({"a":"bp","i":o.i,"p":o.p});jogo.som("madeira")})
		# a ponta do píer: evoluir o barco, construir peças e escolher qual usar
		var bc=J.get("bc",[]);if I0.m.pier!=null and(pr or bc.size()>1 or bc.size()>0 and bc[0].get("q")) and absf(p.y-float(I0.m.pier.y))<.7:
			var e=Vector2(I0.x,I0.z+float(I0.m.pier.z0)+1.3);if M.no_pier(p.x,p.z) or Vector2(p.x-I0.x,p.z-I0.z-float(I0.m.pier.z0)).length()<10.5:poe_.call(d.call(e)*.6+.6,2.0,{"r":"Evoluir","i":"martelo","a":1.4,"p":func():return e,"f":func():jogo.cr.abre("nau")})
		# chamar o barco: do píer (nível 2) ou da beira do mar na própria ilha (nível 3), quando ele não está na vaga
		var nv=nv_cais(I0);if nv>1 and pr and vaga!=null and Vector2(b.x-vaga.x,b.z-vaga.y).length()>b.K.c+6:
			var no=M.no_pier(p.x,p.z) and p.y>.7;if no or nv>2 and jogo.area==I0 and na_beira():poe_.call(1.0 if no else 2.1,9.0,{"r":"Chamar","i":"barco" if F.get("nau") else "vela","f":func():jogo.rd.manda({"a":"tj"});jogo.som("madeira")})
	var m=null;for o in L:if m==null or o.q<m.q:m=o
	return m
# tocou no botão (ou tecla E). Longe do lugar, a pessoa vai até lá sozinha
func usa(o=null)->void:
	if o==null:return
	if o.get("f")==null:
		if o.has("fa"):jogo.ui.avisa(o.fa,o.fb,2.6)
		return
	if o.has("p") and not bordo:
		var v=o.p.call();if v==Vector2.INF:return
		if Vector2(v.x-jogo.pos.x,v.y-jogo.pos.z).length()>o.a+.2:ir={"p":o.p,"a":o.a,"f":o.f,"t":0.0,"c":0.0,"n":0,"d":0.0,"l":1.0,"D":1e9};return
		jogo.yaw=atan2(v.x-jogo.pos.x,v.y-jogo.pos.z)
	ir=null;o.f.call()
func vai_ate(dt:float)->Variant:
	var r=ir;r.t+=dt;var v=r.p.call();if v==Vector2.INF or r.t>20:ir=null;return null
	var d=v-Vector2(jogo.pos.x,jogo.pos.z);var D=maxf(.001,d.length());var chegou_=D<=r.a;r.c-=dt
	if not chegou_ and r.c<=0:
		r.c=.45;if r.D-D<.3:
			r.n+=1;if r.n>(1 if D<r.a+.6 else 6) or r.t>12:
				if D<r.a+.8:chegou_=true
				else:ir=null;return null
			r.d=.5;r.l=-r.l
		r.D=D
	if chegou_:ir=null;jogo.yaw=atan2(d.x,d.y);r.f.call();return null
	var x=d/D;if r.d>0:r.d-=dt;var k=r.l*1.3;x=Vector2(x.x-x.y*k,x.y+x.x*k).normalized()
	return [x.x,x.y,D>4]
# ───────── subir no próprio barco: uma corridinha no convés ou um pulo, da areia ou da água. É só desenho
var pul={}
static func comeca_pul(P:Pessoa,conv:int)->Dictionary:return {"a":P.position,"y":P.rotation.y,"t":0.0,"c":conv,"T":0.0,"s":0.0}
# P já está na posição de chegada; devolve true enquanto o caminho não acaba
static func pula(o:Dictionary,P:Pessoa,dt:float,k_:float)->bool:
	if o.is_empty():return false
	var b=P.position;var d=Vector2(b.x-o.a.x,b.z-o.a.z).length()
	if o.T==0:
		if d<.7 and absf(b.y-o.a.y)<.5 or d>10:o.clear();return false
		var po=o.c>1 and d>1.6;if po:o.c=0
		o.T=clampf(d/6.5,.18,.65) if o.c else clampf(.34+.05*d,.38,.72);o.h=0.0 if o.c else .55 if po else clampf(.28+.09*d,.35,.95);o.r=atan2(b.x-o.a.x,b.z-o.a.z)
	o.t+=dt;var k=o.t/o.T;if k>=1:o.clear();return false
	var e=P.basis.get_euler(EULER_ORDER_YXZ);var q=Mundo.ss(0,1,k) if o.c else k;P.position=o.a.lerp(b,q)+Vector3(0,4*o.h*k*(1-k),0);var m=Mundo.ss(0,.22,k)*(1-Mundo.ss(.72,1,k));var yb=o.y+wrapf(e.y-o.y,-PI,PI)*Mundo.ss(.1,.95,k);P.basis=Basis.from_euler(Vector3(e.x*k,yb+wrapf(o.r-yb,-PI,PI)*m*(1.0 if d>1 else 0.0),e.z*k),EULER_ORDER_YXZ)
	o.s+=dt*Pessoa.cadencia(5.2)
	if o.c:P.passada(5.2*(1-.5*k),o.s,o.t,0,false)
	else:P.passada(3.4,0,o.t,lerpf(4.6,-4.8,k),true)
	P.poe(k_);return true
# a pose de quem está no leme (roda ou cana) ou no remo de um barco. O corpo fica preso ao barco e balança com ele
static func no_leme(P:Pessoa,b:Barco,rema:bool,eu:bool,t:float,k:float,po:=true)->void:
	var K=b.K;var R=Basis.from_euler(Vector3(b.rx,b.yaw,b.rz),EULER_ORDER_YXZ);var v:Vector3;var Q=K.leme()
	if K.nau:v=Vector3(K.ass.x,K.a+K.ass.y,K.ass.z)+(Vector3(.5,0,-.17) if Q and not Q.roda else Vector3.ZERO)
	else:v=Vector3(0,.2,-1.38)*K.e
	P.position=Vector3(b.x,b.y,b.z)+R*v;P.basis=R;if not po:return
	if K.nau==0:P.amostra("remo0" if b.ve&1==0 and eu else "remo" if eu else "remoL",t*4/TAU if rema else 0.0)
	elif Q==null:P.amostra("parado",t/17.0)
	elif Q.roda:P.amostra("roda",(b.gl+2.6)/5.2,false)
	else:P.amostra("cana" if K.tipo<2 else "canb",(b.gl+.17)/.34,false)
	P.poe(k)
# subindo pela borda: h é a altura que se sobe, f a fase
static func pose_sobe(P:Pessoa,h:float,f:float,k:float)->void:
	if h<1.7:P.amostra("sobe0",f,false);P.mistura("sobe1",f,clampf((h-.9)/.8,0,1),false)
	else:P.amostra("sobe1",f,false);P.mistura("sobe2",f,clampf(h-1.7,0,1),false)
	P.poe(k)
# a pose de quem joga. Devolve false quando ela está a pé ou nadando
func minha_pose(dt:float)->bool:
	var P=jogo.P;var k=Gente.firme(30,dt)
	if sb:P.position=jogo.pos;P.rotation=Vector3(0,jogo.yaw,0);pose_sobe(P,sb.b.y-sb.a.y,clampf(sb.t,0,1),Gente.firme(40,dt));return true
	var b=pil.P.bar if pil else meu if bordo else null;if b==null:return false
	no_leme(P,b,jogo.vel>.1,true,jogo.uT,1.0-exp(-dt*20) if b.K.nau==0 else k,pul.is_empty());if pul.size():
		if not pula(pul,P,dt,k):no_leme(P,b,jogo.vel>.1,true,jogo.uT,k)
	return true
# ───────── entrar no mar e o que o servidor manda
func entrou(p:Dictionary)->void:
	limpa();vaga=null;poe_vaga();meu.fn=-1;meu.v=0;meu.K=Casco.feitos(feitos());var I=jogo.M.L[jogo.minha] if jogo.minha>=0 else null;bordo=(true if p.get("b") else false) and pronto()
	var casa=I and I.m and Vector2(p.x-I.x,p.z-I.z).length()<I.m.r*1.35;var v=vaga if vaga!=null else Vector3(p.x,p.z,p.y)
	if p.get("b"):v=Vector3(p.x,p.z,p.y)
	elif p.get("j"):v=Vector3(p.j[0],p.j[1],p.j[2])
	elif not casa:v=Vector3(p.x,p.z,p.y)
	meu.x=v.x;meu.z=v.y;meu.yaw=v.z;meu.on=pronto();if not meu.on:return
	flutua(meu,0,false);meu.y=meu.fy
	if bordo:jogo.pos=Vector3(meu.x,meu.y+.2,meu.z);cam_barco(meu.K);desv=Vector3.ZERO
	if p.get("em") and p.get("j"):
		var K=meu.K;var w=clampf(float(p.em[1]),-K.c*.85,K.c*.85);var l=K.meia(w)*.85;var q=meu.ponto(clampf(float(p.em[0]),-l,l),w);viz=[meu];var h=conves(q.x,q.y,meu.y+(float(p.hb) if p.get("hb")!=null else K.a)+.1);jogo.pos=Vector3(q.x,h if h>-50 else meu.y+K.a+.05,q.y);jogo.chao=true;jogo.nada=false;jogo.yc=jogo.pos.y
	esp_=null;if p.get("ca"):espera(p.ca,p.get("hb"),15000)
func espera(c:Array,hb,ms:int)->void:if c.size()>2:esp_={"id":int(c[0]),"u":float(c[1]),"w":float(c[2]),"hb":hb,"ate":Time.get_ticks_msec()+ms}
# voltou para casa, ou foi posto em outro lugar
func voltou(d:Dictionary)->void:
	solta_leme();car=null;esp_=null;sb=null;dN=null;ir=null
	if d.get("casa"):
		bordo=false;poe_vaga()
		if vaga!=null:meu.x=vaga.x;meu.z=vaga.y;meu.yaw=vaga.z;meu.v=0
	elif d.get("lm") and pronto():
		meu.x=float(d.x);meu.z=float(d.z);meu.yaw=float(d.y);meu.v=0;if not bordo:pega_remo();desv=Vector3.ZERO
	elif bordo:meu.x=float(d.x);meu.z=float(d.z);meu.v=0
func eu_mudou()->void:poe_vaga();tV=0
func recebe(t:String,d:Dictionary)->void:
	var ui=jogo.ui;var nau=bool(feitos().get("nau",0))
	match t:
		"tj":meu.x=float(d.x);meu.z=float(d.z);meu.yaw=vaga.z if vaga!=null else PI;meu.v=0;ui.avisa("Seu navio voltou" if nau else "Sua jangada voltou","Está na ponta do píer.",2.2)
		"ub":
			poe_vaga();meu.x=float(d.x);meu.z=float(d.z);meu.yaw=float(d.y);meu.v=0;meu.on=pronto();tV=0;if d.get("l"):
				meu.K=Casco.feitos(feitos());sb=null;var K=meu.K;var q=meu.ponto(K.ass.x,K.ass.z);jogo.pos=Vector3(q.x,meu.y+K.a+K.ass.y+.05,q.y);jogo.yaw=meu.yaw;jogo.vy=0;jogo.vel=0;jogo.nada=false;pega_remo();if not d.get("s"):ui.avisa("Este navio agora é o que você usa" if d.get("n") else "Esta jangada agora é a que você usa","O outro ficou na vaga dele, no píer.",2.6)
			elif not d.get("s"):jogo.som("obra");ui.avisa("Navio na água" if d.get("n") else "Jangada na água","Está na ponta do píer.",2.2)
		"nn":jogo.som("vence");ui.avisa("Barco consertado" if d.get("q") else "Peça pronta" if d.get("k") else "Barco nível %d"%int(d.get("n",0)),"",3.6)
		"nd":jogo.som("desfaz");ui.avisa("Barco abandonado" if d.get("l") else "Barco desmontado","",4.2)
		"nf":naufragou(d)
		"jv":
			var era=vida();jogo.J.jv=d.v;var m=vida_max(feitos());if float(d.get("d",0))>0:
				tremor=.35;jogo.som("quebra");ag.solta(meu.x+sin(meu.yaw)*2.4,meu.y+.6,meu.z+cos(meu.yaw)*2.4,Color("a8713f"),mini(20,5+int(d.d)),{"e":1.8,"f":3.2,"vy":3,"g":-9.0,"s":.08,"v":.8});tA=.45;if d.v>0 and d.v<m*.35 and Time.get_ticks_msec()-avJ>9000:avJ=Time.get_ticks_msec();jogo.som("alerta");ui.avisa("O navio está quase afundando" if nau else "A jangada está quase quebrando","Pare e conserte antes de bater de novo.",3.2)
			ui.hud=""
		"lp":comeca_pil(d)
		"lf":solta_leme(true);if d.get("a"):ui.avisa(str(d.a),str(d.get("b","")),2.6)
		"lb":chega_lb(d)
		"vb":if pil:pil.jv=float(d.v);tremor=.35;tA=.45;jogo.som("quebra");ui.hud=""
		"sb":var P=jogo.gt.l.get(int(d.id));if P and d.get("b") is Array:P.sb={"t":0.0,"T":float(d.get("T",1)),"b":Vector3(d.b[0],d.b[1],d.b[2]),"a":null,"e":Gente.ATRASO/1000.0}
		"ca":if not bordo and car==null and not na_minha() and d.get("c") is Array:espera(d.c,d.get("hb"),8000)
var avJ:=-99999
func naufragou(d:Dictionary)->void:
	var eu=int(d.id)==jogo.rd.eu;var x=float(d.x);var z=float(d.z);var D=Vector2(x-jogo.pos.x,z-jogo.pos.z).length()
	if D<160:
		if eu:jogo.cn.larga();jogo.nf.afunda(meu);meu.naf=0
		elif jogo.gt.l.has(int(d.id)):jogo.nf.afunda(jogo.gt.l[int(d.id)].bar)
		for i in 3:ag.solta(x+(randf()-.5)*3,.6,z+(randf()-.5)*3,Color(["a8713f","7a553a","d9ae74"][i]),16,{"e":2.6,"f":4.4,"vy":4.6,"g":-9.0,"s":.13,"v":1.3})
		ag.solta(x,.2,z,Color("f2fffd"),30,{"e":2.8,"f":3.0,"vy":5.0,"s":.08});var v=1-D/160;jogo.som("quebra",v);jogo.som("agua",v)
	if not eu:return
	bordo=false;sb=null;car=null;pul={};jogo.pos=Vector3(x,-.6,z);jogo.vy=2;jogo.vel=0;jogo.nada=true;jogo.chao=false;tremor=.7;meu.v=0;jogo.J.jv=null;if vaga!=null:meu.x=vaga.x;meu.z=vaga.y;meu.yaw=vaga.z
	# o aviso espera a cena: antes ele tapava o barco afundando
	if d.get("so"):jogo.nf.depois(4.2,jogo.ui.avisa.bind("A jangada afundou!","Ela não estava salva. Na praia de qualquer ilha dá para montar outra: 20 madeiras e 8 fibras.",7))
	elif d.get("nau"):jogo.nf.depois(4.2,jogo.ui.avisa.bind("O navio afundou!","Nade até a sua ilha. Ele espera conserto na ponta do píer, e tem outro barco para você usar lá." if vaga!=null else "Você está em outro mar, sem navio. Peça carona ou nade até alguém.",7))
	else:jogo.J.am=false;jogo.nf.depois(4.2,jogo.ui.avisa.bind("A jangada quebrou!","Nade até a sua ilha e monte de novo no píer: faltam 10 troncos e a corda." if vaga!=null else "Você está em outro mar, sem jangada. Peça carona ou nade até alguém.",7))
# a vida do barco no lugar da linha do nível: [quanto, máximo], ou nada
func barra()->Variant:
	if pil:return [pil.jv,maxf(1,pil.mx)]
	if not pronto() or not meu.on:return null
	var m=vida_max(feitos());var v=vida();return [v,m] if bordo or na_minha() or v<m*.6 and meu.D<9 else null
# o que vai junto da posição: os quatro números do meu barco, a carona, a altura nele e o barco que estou conduzindo
func manda_pos(a:Array,o:Dictionary)->void:
	var r=func(v):return Rede.r2(v)
	if pronto() and meu.on:a[8]=r.call(meu.x);a[9]=r.call(meu.z);a[10]=r.call(wrapf(meu.yaw,-PI,PI));a[11]=r.call(meu.v)
	if bordo:a[6]=1
	if car:o.c=[car.id,r.call(cu),r.call(cw),r.call(wrapf(jogo.yaw-cyaw,-PI,PI))]
	var h=sobre();if h!=null and not bordo:o.b=h
	if pil:var b=pil.b;o.n=[r.call(b.x),r.call(b.z),r.call(wrapf(b.yaw,-PI,PI)),r.call(b.v)]
