class_name Feras extends Node3D
# os inimigos: caranguejos, lobos, urso, cobra, polvo e os monstros novos. O servidor manda onde estão; o movimento, os golpes e a queda são os do navegador e rodam em outra linha (js/feras.js). Aqui ficam os corpos, os tiros no ar, a vida e o que o golpe da pessoa acerta. Piratas e fantasmas: piratas.gd
const NE=22;const VOA=["bomba","pedra","rocha","gelo","fogo","veneno","flecha","bala"]
var jogo;var of:Oficina;var po:=Poses.new();var l:={};var ms:=[];var acum:=0.0;var dA:=0.0;var tT:=0.0;var per:=.017;var vq:=0;var MOL:={};var ini:=false;var tiros:=0;var pol:=false;var presa_:=false;var tb:={};var ut:=[];var sac=null      # tb: os tubarões (id -> Fera); ut: os que o servidor mandou; sac: quanto o corpo de quem foi mordido sacode
static var B:=[]      # as regras de cada um (BICHOS, em mundo.js), na ordem de k
class Fera extends RefCounted:
	var id:=0;var i:=0;var k:=0;var km:=0;var F:Dictionary;var x:=0.0;var y:=0.0;var z:=0.0;var yaw:=0.0;var hp:=100.0;var cai:=false;var esc:=false;var tam:=1.0;var li:=-1;var fl:=-1;var det:=-1
	var A:Transform3D;var b:Transform3D;var tem:=false;var no:MeshInstance3D=null;var so:MeshInstance3D=null;var bv:=false;var bp:=Vector3.ZERO;var bw:=.95;var D:=0.0;var gx:=0.0;var gz:=0.0;var hx:=1e9;var hz:=0.0;var h:=0.0;var tb:=0.0;var br:=-1.0;var bh:=-99.0
static func le()->void:if B.is_empty():B=JSON.parse_string(FileAccess.get_file_as_string("res://g/feras.json"))
static var MA={};static var ME={};var ped:={}
func mat(q:int)->ShaderMaterial:
	if not MA.has(q):MA[q]=load("res://g/bicho_%s.tres"%("s" if q<0 else str(q))).duplicate();po.usa(MA[q])
	return MA[q]
func _ready()->void:
	le();po.arq="feras";po.mais=2;add_child(po);MA={};for q in[-1,0,1,2]:mat(q)
func limpa()->void:
	for id in l.keys():tira(l[id])
	for a in tb.values():if a.no:a.no.queue_free();a.so.queue_free()
	tb={};ut=[];sac=null
	ms=[];tiros=0;ini=false;si=[];if vul:vul.visible=false
	for n in PJ:n.visible=false
	if po.th:po.manda("app_limpa","")
func tira(a:Fera)->void:
	if a.no:a.no.queue_free();a.so.queue_free()
	l.erase(a.id)
# o corpo de um molde. O simples traz os ossos, que o motor precisa para dar as poses
func malha(km:int,nv:int,pr:=1.0):
	var c="%d.%d"%[km,nv]
	if ME.has(c):return ME[c]
	if not ped.has(c):
		ped[c]=1;of.pede("fera"+c,"app_bicho",{"mo":1,"k":km,"nv":nv},func(r):
			ped.erase(c);if r is Dictionary and r.has("malha"):var m=r.malha;m.custom_aabb=AABB(Vector3(-6,-6,-6),Vector3(12,14,12)) if km in[9,10,69,70] else AABB(Vector3(-2.2,-1,-2.2),Vector3(4.4,4.4,4.4));ME[c]=m;if nv==0:MOL[km]=r.O;po.manda("app_mol",JSON.stringify({"k":km,"O":r.O},"",false))
		,pr)
	return null
static func molde(k:int,tam:float)->int:return 66 if k==14 else k+60 if tam>1.15 and(k==9 or k==10) else k
# ───────── do servidor: [ilha, [[id, qual, x, z, rumo, vida %, golpe, velocidade, tamanho ou altura, estado, …]]]
var ult:={}
func chega(d:Dictionary)->void:
	var F=[];var P=[];ult={};ut=d.get("u",[]);if ut.size() and not MOL.has(90):malha(90,0);ut=[]
	for q in ut:q.resize(4)
	for e in d.get("l",[]):
		var f=[];var p=[]
		for v in e[1]:
			var k=int(v[1]);if k<0 or k>=B.size():continue
			if B[k].get("pir") or B[k].get("gen"):p.append(v);continue
			var km=molde(k,float(v[8]) if v.size()>8 and v[8]!=null else 1.0);var id=int(v[0]);ult[id]=[int(e[0]),k,km,float(v[2]),float(v[3]),float(v[8]) if v.size()>8 and v[8]!=null else 1.0,float(v[6]) if v.size()>6 and v[6]!=null else -1.0,float(v[7]) if v.size()>7 and v[7]!=null else 0.0]
			if not MOL.has(km):malha(km,0);continue
			f.append(v)
		if f.size():F.append([int(e[0]),f])
		if p.size():P.append([int(e[0]),p])
	if F.size() or l.size() or ut.size() or tb.size() or po.th!=null and pend("i"):
		for i in range(ms.size()-1,-1,-1):if ms[i][0]=="i":ms.remove_at(i)
		ms.append(["i",F,ut])
	jogo.pi.chega(P,d.get("n",[]))
func pend(k:String)->bool:
	for m in ms:if m[0]==k:return true
	return false
func recebe(t:String,d:Dictionary)->void:
	var id=int(d.get("e",0));var pi=jogo.pi.l.get(id);match t:
		"em":
			if pi:jogo.pi.morre(pi,d)
			else:ms.append(["em",d])
		"ez":
			if pi:jogo.pi.avisa(pi,d)
			else:ms.append(["ez",d])
		"ef":
			if pi==null:ms.append(["ef",d])
			else:pi.efe=[Efeitos.EFB.get(str(d.k),0),float(d.s)]
		"pj":
			var M:Mundo=jogo.M;var c=M.chao(d.X,d.Z);d.cy=maxf(c,M.onda(d.X,d.Z,jogo.uT));if d.k=="bomba":d.al=M.alt(d.X,d.Z)
			if pi:d.pi=[pi.y,pi.fl]
			ms.append(["pj",d])
# ───────── cada quadro
var ql:=-1
func quadro(pos:Vector3,dt:float)->void:
	vq+=1;var r=po.pega();if r is Dictionary:volta(r)
	acum+=dt;tT+=dt;var tem=ms.size()>0 or l.size()>0 or tb.size()>0 or tiros>0 or pol
	if tem and po.livre and acum>=.0145:manda(pos)
	if l.is_empty() and tb.is_empty() and not PJ.size():return
	var k=clampf(tT/per,0,1);var cam:Camera3D=jogo.cam;var cp=cam.position;var Q=int(jogo.cfg.q);var AL=120.0 if Q else 75.0
	for a in l.values()+tb.values():
		if a.no==null:continue
		a.D=Vector2(a.x-cp.x,a.z-cp.z).length();var v=a.tem and a.D<AL;if a.no.visible!=v:a.no.visible=v
		var sv=v and jogo.sombra and a.D<45;if a.so.visible!=sv:a.so.visible=sv
		if v:var T=a.A.interpolate_with(a.b,k) if k<1 and a.D<40 else a.b;a.no.transform=T;a.so.transform=T
# monta o pedido: o que chegou, onde está a câmera e a altura do chão embaixo de cada um
func manda(pos:Vector3)->void:
	var M:Mundo=jogo.M;var t=jogo.uT;var cam:Camera3D=jogo.cam;var Q=int(jogo.cfg.q)
	if not ini:
		ini=true;po.manda("app_ini",JSON.stringify({"eu":jogo.rd.eu,"l":M.L.map(func(I):return str(I.m.b) if I.m else "")}))
		for km in MOL:po.manda("app_mol",JSON.stringify({"k":km,"O":MOL[km]},"",false))
	var H=[];var ids={}
	for id in l:ids[id]=l[id]
	for id in ult:if not ids.has(id):ids[id]=null
	for id in ids:
		var a=ids[id];var u=ult.get(id);var x=a.x if a else u[3];var z=a.z if a else u[4];var i=a.i if a else u[0];var h=0.0;var gx=0.0;var gz=0.0;var o=0.0;var lv=0;var bo=[0.0,-99.0];var mol=a!=null and a.F.get("mol") or a==null and B[u[1]].get("mol")
		if mol:
			o=M.onda(x,z,t);if a and(vq+id)%12<2:beira(a)
			if a:bo=[a.tb,a.bh]
		elif i<M.L.size():
			var I=M.L[i]
			if a and absf(a.hx-x)+absf(a.hz-z)<.02:h=a.h;gx=a.gx;gz=a.gz
			else:
				h=I.altura(x,z)-I.sink;if a==null or a.D<40 and(vq+id)%3==0 or a.hx>1e8:gx=(I.altura(x+.5,z)-I.altura(x-.5,z));gz=(I.altura(x,z+.5)-I.altura(x,z-.5))
				else:gx=a.gx;gz=a.gz
				if a:a.hx=x;a.hz=z;a.h=h;a.gx=gx;a.gz=gz
			if h<.25:o=M.onda(x,z,t)
			if I.m.b=="vulcao" and a and a.D<35 and M.has_method("lava_em"):lv=int(M.lava_em(I,x,z))
		H.append("[%d,%.2f,%.2f,%.3f,%.3f,%.3f,%.3f,%d,%.2f,%.2f]"%[id,x,z,h,gx,gz,o,lv,bo[0],bo[1]])
	var tw=[];var nd=[];if ut.size() or tb.size():
		for q in ut:var a=tb.get(-1000-int(q[0]));var x=a.x if a else q[1];var z=a.z if a else q[2];tw.append("[%d,%.3f]"%[int(q[0]),M.onda(x,z,t)])
		for O in jogo.gt.l.values():if O.on and O.modo==2 and Vector2(O.x-pos.x,O.z-pos.z).length()<90:nd.append("[%d,%.2f,%.2f]"%[O.id,O.x,O.z])
	var c=cam.position;var f=-cam.global_basis.z;var ab=cos(minf(1.45,deg_to_rad(cam.fov)*.5*maxf(1.0,jogo.ui.LW/maxf(1.0,jogo.ui.LH))*1.15+.12))
	po.pede("{\"t\":%.3f,\"dt\":%.4f,\"q\":%d,\"D\":%.1f,\"p\":[%.2f,%.2f,%.2f,%.2f],\"c\":[%.2f,%.2f,%.2f,%.3f,%.3f,%.3f,%.3f],\"ms\":%s,\"h\":[%s],\"na\":%d,\"tw\":[%s],\"nd\":[%s]}"%[t,minf(.12,acum),Q,28.0 if jogo.ultra() else jogo.gente_d(),pos.x,pos.y,pos.z,jogo.vel,c.x,c.y,c.z,f.x,f.y,f.z,ab,JSON.stringify(ms,"",false),",".join(H),1 if jogo.nada and not jogo.br.bordo else 0,",".join(tw),",".join(nd)])
	dA=acum;acum=0.0;ms=[]
# onde a borda do barco está, para o tentáculo que vai abraçar: a que distância dele e a que altura
func beira(a:Fera)->void:
	var s=sin(a.yaw);var c=cos(a.yaw);var br=jogo.br
	if a.tb>0 and br.conves(a.x+s*a.tb,a.z+c*a.tb)>-50 and br.conves(a.x+s*(a.tb-.15),a.z+c*(a.tb-.15))<-50:return
	a.tb=0;a.bh=-99;var r=.15
	while r<3.2*a.tam:
		var h=br.conves(a.x+s*r,a.z+c*r);if h>-50:a.tb=r;var h2=br.conves(a.x+s*(r+.45),a.z+c*(r+.45));a.bh=h2 if h2>-50 else h;return
		r+=.15
# ───────── o que o motor devolveu
func volta(r:Dictionary)->void:
	var ag=jogo.br.ag;var E:PackedFloat32Array=po.ex[0];var n=int(r.n);var vi={};var Q=int(jogo.cfg.q);per=clampf(tT,.008,.05);tT=0.0;pol=false;presa_=false
	for j in n:
		var o=j*NE;var id=int(E[o]);var km=int(E[o+20]);vi[id]=1;var a=l.get(id);var fl=int(E[o+12])
		if km==90:
			a=tb.get(id);if a==null:a=Fera.new();a.id=id;a.km=90;a.F={"r":.6,"e":1.0};tb[id]=a
		elif a==null:
			var u=ult.get(id);if u==null:continue
			a=Fera.new();a.id=id;a.i=u[0];a.k=u[1];a.km=km;a.tam=maxf(1.0,u[5]) if u[1] in[9,10] else 1.0;a.F=B[a.k];l[id]=a
		a.x=E[o+2];a.y=E[o+3];a.z=E[o+4];a.yaw=E[o+19];a.hp=E[o+17];a.cai=fl&4>0;a.esc=fl&8>0;a.li=int(E[o+1]);pass
		var T=Transform3D(Basis.from_euler(Vector3(E[o+8],E[o+9],E[o+10]),EULER_ORDER_YXZ).scaled_local(Vector3.ONE*E[o+11]),Vector3(E[o+5],E[o+6],E[o+7]));a.A=a.b if a.tem and a.b.origin.distance_squared_to(T.origin)<9 else T;a.b=T;a.tem=fl&16==0
		a.bv=fl&2>0 and a.tem;if a.bv:a.bp=Vector3(E[o+13],E[o+14],E[o+15]);a.bw=E[o+16]
		if a.F.get("mol"):
			pol=true;if a.k==9 and not a.cai and Vector2(a.x-jogo.br.meu.x,a.z-jogo.br.meu.z).length()<6*a.tam:presa_=true
		if a.li<0:a.tem=false;continue
		if a.no==null:
			var m0=malha(km,0);if m0==null:continue
			a.no=MeshInstance3D.new();a.so=MeshInstance3D.new();a.no.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;a.so.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_SHADOWS_ONLY;a.so.material_override=mat(-1);a.so.mesh=m0;a.no.visible=false;a.so.visible=false
			for w in[a.no,a.so]:add_child(w);w.set_instance_shader_parameter("linha",a.li)
		var nv=int(E[o+18]);var qq=nv*4+Q;if a.det!=qq:
			var m=malha(km,nv) if nv else null;if nv==0 or m!=null:a.det=qq;a.no.mesh=m if nv else ME["%d.0"%km];a.no.material_override=mat(Q if nv else mini(Q,1))
			elif a.no.mesh==null:a.no.mesh=ME["%d.0"%km];a.no.material_override=mat(mini(Q,1))
		var br=float(fl&1);if br!=a.br:a.br=br;a.no.set_instance_shader_parameter("dor",br)
	for id in l.keys():if not vi.has(id):tira(l[id])
	for id in tb.keys():
		if not vi.has(id):
			if tb[id].no:tb[id].no.queue_free();tb[id].so.queue_free()
			tb.erase(id)
	jogo.efx.bichos=r.get("ef",[]);sac=r.get("sa");eventos(r.get("ev",[]));si=r.get("si",[]);if r.has("tr"):jogo.br.tremor=maxf(jogo.br.tremor,float(r.tr))
	voam(po.ex[1],int(r.j));vulto(r.get("vu"))
var si:=[]      # os avisos em cima da cabeça de quem vai atacar: [x, y, z, tamanho, verde, azul]
func eventos(ev:Array)->void:
	var ag=jogo.br.ag
	for e in ev:
		match e[0]:
			"p":ag.solta(e[1],e[2],e[3],Color(e[4]),int(e[5]),e[6])
			"s":som(str(e[1]),e[2],e[3],float(e[4]),str(e[5]))
			"i":jogo.lt.impacto(e[1],e[2],e[3],e[4],int(e[5]))
			"o":jogo.agt.bate(e[1],e[2],.8,float(e[3]))
			"a":jogo.ui.avisa(str(e[1]),str(e[2]),float(e[3])/1000.0)
			"c":jogo.lt.aviso(e[1],e[2],e[3],e[4])
func som(k:String,x:float,z:float,alc:float,q:="")->void:
	if k=="morreu" and jogo.sn.I.has("morreu_"+q):k="morreu_"+q
	jogo.sn.em(k,x,z,alc)
# ───────── os tiros no ar
var PJ:=[];static var VM={}
static func voo(k:String)->ArrayMesh:
	if VM.has(k):return VM[k]
	var p=PackedVector3Array();var n=PackedVector3Array();var t=PackedVector2Array();var gira=func(pf:Array,N:int,z0:float,s:float,tp:float):
		var R=[]
		for i in pf.size():
			var a=pf[maxi(0,i-1)];var b=pf[mini(pf.size()-1,i+1)];var dz=b[0]-a[0];var dr=b[1]-a[1];var l_=maxf(.0001,sqrt(dz*dz+dr*dr));var L=[]
			for j in N+1:
				var w=j/float(N)*TAU;L.append([Vector3(cos(w)*pf[i][1]*s,sin(w)*pf[i][1]*s,z0+pf[i][0]*s),Vector3(cos(w)*-dz/l_,sin(w)*-dz/l_,dr/l_),Vector2(tp,pf[i][2])])
			R.append(L)
		for i in R.size()-1:for j in N:for e in[[i,j],[i+1,j+1],[i+1,j],[i,j],[i,j+1],[i+1,j+1]]:var q=R[e[0]][e[1]];p.append(q[0]);n.append(q[1]);t.append(q[2])
	var bola=func(m:int):return range(m+1).map(func(i):return [cos(i/float(m)*PI)*1.18,maxf(.002,sin(i/float(m)*PI)),0.0])
	if k=="veneno":
		gira.call(bola.call(9),12,0.0,1.0,1.0);for e in[[-1.75,.46],[-2.55,.30],[-3.15,.18]]:gira.call(bola.call(6),8,e[0],e[1],1.0)
	else:
		var L=3.5 if k=="fogo" else 13.0;var pf=[]
		for i in 14:
			if i<=5:var w=i/5.0*PI/2;pf.append([cos(w),maxf(.002,sin(w)),0.0])
			else:var u=(i-5)/8.0;pf.append([-L*u,maxf(.002,pow(1-u,.85 if k=="fogo" else 1.0)),u])
		gira.call(pf,12,0.0,1.0,0.0 if k=="fogo" else 2.0)
	var a=[];a.resize(Mesh.ARRAY_MAX);a[Mesh.ARRAY_VERTEX]=p;a[Mesh.ARRAY_NORMAL]=n;a[Mesh.ARRAY_TEX_UV]=t;var m=ArrayMesh.new();m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,a);VM[k]=m;return m
func voam(J:PackedFloat32Array,n:int)->void:
	tiros=n;var Q=int(jogo.cfg.q)
	for i in maxi(n,PJ.size()):
		if i>=n:PJ[i].visible=false;continue
		if i>=PJ.size():var w=MeshInstance3D.new();w.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;add_child(w);PJ.append(w)
		var o=i*9;var k=VOA[int(J[o])];var m=PJ[i];if k in["fogo","veneno","bala"]:m.mesh=voo(k);m.material_override=vt(Q)
		else:
			var g=jogo.cs.ob_.item("tiro:"+k,Q);if g==null:m.visible=false;continue
			m.mesh=g;m.material_override=Casas.mt(Q)
		var s=J[o+8]*(1.35 if k=="fogo" else 1.15 if k=="veneno" else 1.0);m.transform=Transform3D(Basis(Quaternion(J[o+4],J[o+5],J[o+6],J[o+7]).normalized()).scaled(Vector3.ONE*s),Vector3(J[o+1],J[o+2],J[o+3]));m.visible=true
# o vulto do polvo por baixo da água, e a tinta
var vul:MeshInstance3D=null
func agua_mt()->Array:return [vul.material_override] if vul and vul.visible else []
func vulto(v)->void:
	if v==null:
		if vul:vul.visible=false
		return
	if vul==null:faz_vulto()
	vul.position=Vector3(v[0],0,v[1]);vul.scale=Vector3(v[2],1,v[2]);vul.rotation.y=v[3];vul.material_override.set_shader_parameter("uA",v[4]);vul.material_override.set_shader_parameter("uTi",v[5]);vul.visible=true
func faz_vulto()->void:
	vul=MeshInstance3D.new();vul.mesh=Agua.grade(12,12,func(a,b):return Vector3(a*2-1,0,b*2-1));vul.material_override=load("res://g/vulto.tres");vul.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;vul.custom_aabb=AABB(Vector3(-1,-4,-1),Vector3(2,8,2));vul.visible=false;add_child(vul)
# guardados para sempre: solto, o material sai da memória e a placa prepara o programa dele de novo, no meio do jogo
static var VT={}
static func vt(q:int)->ShaderMaterial:return guarda_("voo_%d"%mini(q,1))
static func guarda_(n:String)->ShaderMaterial:
	if not VT.has(n):VT[n]=load("res://g/%s.tres"%n)
	return VT[n]
# atrás da tela de carregar: a placa prepara tudo isto antes, e não na primeira briga
var aq:=[]
func aquece(on:bool)->void:
	jogo.lt.aquece(on);if vul==null:faz_vulto()
	vul.visible=on;if on:vul.position=Vector3(jogo.cam.position.x,0,jogo.cam.position.z)
	for n in aq:n.queue_free()
	aq=[];if on:
		for m in["voo_%d"%mini(int(jogo.cfg.q),1),"pessoa_f"]:var w=MeshInstance3D.new();w.mesh=voo("bala");w.material_override=guarda_(m);w.position=jogo.cam.position+Vector3(0,-1,2);w.layers=3;w.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;add_child(w);aq.append(w)
# ───────── o golpe da pessoa
const CASCA=[0,1,2,3,11,17,18,21,22]
static func som_de(k:int)->String:return "acerto_casca" if k in CASCA else "acerto_mole" if k in[9,10,15] else "acerto_carne"
func apanha(a:Fera)->void:
	jogo.rd.manda({"a":"e","i":a.i,"e":a.id,"w":jogo.co.arma()});ms.append(["h",a.id]);jogo.som(som_de(a.k));var y=a.y+(1.6 if a.F.get("mol") else .9);jogo.br.ag.solta(a.x,y,a.z,Color("fff1c9"),7)
