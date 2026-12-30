class_name Pesca extends Node3D
# a pesca: a vara que entorta, a linha, a boia, e o peixe que sai da água e vai para a mão (poeVara, pesca_, poseFis e poeFisga, em jogo.js). Quem decide quando morde e se deu tempo de puxar é o servidor
const VP=2.15;const FIF=3.35
const PXM=["sardinha","robalo","baiacu","atum","dourado","alga","bota","garrafa","concha"]
const PXE={"sardinha":[.58,.86],"robalo":[.62,1.02],"baiacu":[.62,.96],"atum":[.72,1.16],"dourado":[.70,1.10]};const KG={"sardinha":[.05,.25],"robalo":[.6,5.0],"baiacu":[.2,1.8],"atum":[4.0,90.0],"dourado":[3.0,32.0]};const PXC={"sardinha":.46,"robalo":.80,"baiacu":.62,"atum":.98,"dourado":.98}
const ACHN={"alga":["Alga","Virou 2 fibras."],"bota":["Uma bota velha","Rendeu 1 couro."],"concha":["Uma concha","Tinha uma pérola dentro!"],"garrafa":["Garrafa com moedas",""]}
var jogo;var c=null;var fis=null;var eu:Vara=null;var os:={};var psP:=0
# a linha na água (c): x, z onde está a boia; f 0 jogando, 1 esperando, 2 mordeu; a a pose de jogar (até .5); v o voo da boia. O peixe na linha (fis): t segundos desde a puxada, k qual, e tamanho, L comprimento
class Linha extends RefCounted:
	var x:=0.0;var z:=0.0;var f:=0;var a:=0.0;var v:=0.0;var px:=0.0;var pz:=0.0;var p:=false;var t:=0.0;var k:="";var e:=1.0;var L:=.4;var vi:=false;var ag:=0.0;var so:=false
class Vara extends RefCounted:
	var v:=MeshInstance3D.new();var b:=MeshInstance3D.new();var l:=MeshInstance3D.new();var g:=MeshInstance3D.new();var q:=-1;var dob:=0.0;var c=null;var fis=null;var im:=ImmediateMesh.new()
func vara()->Vara:
	var o=Vara.new();o.l.mesh=o.im;for n in[o.v,o.b,o.l,o.g]:n.visible=false;n.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_ON if n!=o.l else GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;add_child(n)
	o.l.custom_aabb=AABB(Vector3(-40,-20,-40),Vector3(80,40,80));return o
func some(o:Vara)->void:for n in[o.v,o.b,o.l,o.g]:n.visible=false
static var MT={}
static func mt(q:int)->ShaderMaterial:
	if not MT.has(q):MT[q]=load("res://g/pesca_%d.tres"%q)
	return MT[q]
func limpa()->void:
	c=null;fis=null;if eu:some(eu)
	for id in os.keys():tira(id)
func tira(id:int)->void:
	var o=os[id];for n in[o.v,o.b,o.l,o.g]:n.queue_free()
	os.erase(id)
func item(k:String):return jogo.cs.ob_.item(k,int(jogo.cfg.q))
func tem()->bool:return jogo.co.esp=="vara"
# ───────── jogar a linha, recolher e puxar
func boa(x:float,z:float)->bool:var M:Mundo=jogo.M;return M.alt(x,z)<-.55 and not M.no_pier(x,z) and jogo.br.conves(x,z)<-50
func joga()->void:
	var b=jogo.br;if b.bordo or b.pil or jogo.nada:return
	jogo.co.cd=.35;var R=jogo.rd
	if c:
		R.manda({"a":"pu"});if c.f==2:c.p=true;jogo.som("puxa")
		else:c=null;jogo.som("agua")
		return
	var p:Vector3=jogo.pos;var m=null
	for y in[jogo.yaw,jogo.cy,jogo.yaw+.5,jogo.yaw-.5,jogo.yaw+1,jogo.yaw-1]:
		for d in[5.5,4.2,7.0,3.0,8.5]:
			var x=p.x+sin(y-.3)*d;var z=p.z+cos(y-.3)*d;if boa(x,z):m=[x,z,y-.12];break
		if m:break
	if m==null:jogo.som("erro");jogo.ui.avisa("Chegue perto da água","Na praia, no cais ou na jangada, vire-se para o mar.",2.4);return
	b.ir=null;jogo.yaw=m[2];jogo.pega=-1.0;jogo.golpe=-1.0;jogo.co.mart=-1.0;c=Linha.new();c.x=m[0];c.z=m[1];c.px=p.x;c.pz=p.z;fis=null;R.manda({"a":"ps","x":Rede.r2(m[0]),"z":Rede.r2(m[1])});jogo.som("golpe_leve");for k in PXM:item("px_"+k)
func fisgou(q:Linha,d:Dictionary)->void:
	var k=str(d.k);var P=KG.get(k);var r=clampf((Coleta.n1(d.get("kg",0))-P[0])/(P[1]-P[0]),0,1) if P else 0.0;q.f=3;q.t=0.0;q.k="px_"+k;q.e=lerpf(PXE[k][0],PXE[k][1],sqrt(r)) if P else 1.0;q.L=float(PXC.get(k,.36))*q.e;q.vi=P!=null;q.so=false;item(q.k)
static func kg_t(v:float)->String:return "%d g"%roundi(v*1000) if v<1 else ("%.1f kg"%v).replace(".",",")
func recebe(t:String,d:Dictionary)->void:
	var ag=jogo.br.ag;var U=jogo.ui
	if t=="pz":
		var id=int(d.id);if not jogo.gt.l.has(id):return
		var o=os.get(id);if o==null:
			if d.get("x")==null:return
			o=vara();os[id]=o
		if o.c and d.get("k"):o.fis=o.c;fisgou(o.fis,d)
		o.c=null;if d.get("x")!=null:var P=jogo.gt.l[id];o.fis=null;o.c=Linha.new();o.c.x=float(d.x);o.c.z=float(d.z);o.c.f=1;o.c.px=P.x;o.c.pz=P.z
		return
	if t=="pp":
		if not d.get("ok"):jogo.co.colhi=null;U.avisa("Escapou!","O peixe foi mais rápido. Chegue perto devagar.",1.5);jogo.som("agua");return
		U.avisa("%s de %s"%[Coleta.T.PEIXE[d.k],kg_t(float(d.kg))],"Seu novo recorde!" if d.get("rec") else "Primeira vez que você pega este peixe." if d.get("novo") else "",2.4);jogo.som("vence" if d.get("rec") or d.get("novo") or d.k=="dourado" else "pega");return
	var f=int(d.f)
	if f==1:
		if c:
			c.f=1;c.p=false;if d.get("m"):U.avisa("Escapou!","A linha continua na água. Puxe assim que a boia afundar.",2.2);jogo.som("erro")
		return
	if f==2:
		if c:
			c.f=2;U.avT=minf(U.avT,.3);jogo.som("fisga");if OS.has_feature("mobile"):Input.vibrate_handheld(90)
		return
	if c:
		if f==3:
			var h=jogo.M.onda(c.x,c.z,jogo.uT);ag.solta(c.x,h+.2,c.z,Color("eafffb"),22,{"e":.8,"vy":4,"g":-9,"s":.06,"v":.8});jogo.co.colhi=[Vector3(c.x,h+.3,c.z),0.0,jogo.uT];if d.get("k"):fis=c;fisgou(fis,d)
		c=null
	if f==0:
		if d.get("m")=="isca":U.avisa("A isca acabou","Jogue a linha de novo.",2.0)
		return
	var k=str(d.get("k",""));if Coleta.T.PEIXE.has(k):
		U.avisa("%s de %s"%[Coleta.T.PEIXE[k],kg_t(float(d.kg))],"Seu novo recorde!" if d.get("rec") else "Primeira vez que você pega este peixe." if d.get("novo") else "",2.6);jogo.som("vence" if d.get("rec") or d.get("novo") or k=="dourado" else "agua")
	elif ACHN.has(k):U.avisa(ACHN[k][0],"Você ganhou %d moedas."%int(d.n) if k=="garrafa" else ACHN[k][1],2.4);jogo.som("moeda" if k=="garrafa" else "agua")
# o gesto de quem pesca, por cima da passada (chamado antes de Pessoa.poe)
func gesto(P:Pessoa,l,f,vel:float)->void:
	if f:P.gesto("fisga",f.t/FIF,vel)
	elif l:P.gesto("pesca",l.a,vel)
func quadro(dt:float)->void:
	var b=jogo.br;var ss=Mundo.ss;var livre=not b.bordo and b.pil==null and b.sb==null and not jogo.nada;var com=tem() and livre
	if c:
		c.a=minf(.5,c.a+dt*(.45 if c.a<.12 else .6))
		if not com or Vector2(jogo.pos.x-c.px,jogo.pos.z-c.pz).length()>2.2:jogo.rd.manda({"a":"pu"});c=null
	if fis:
		fis.t+=dt;if not com or fis.t>=FIF or jogo.golpe>=0 or jogo.pega>=0 or jogo.co.mart>=0 or not jogo.chao:fis=null
		elif jogo.vel>1 and fis.t>1.05 and fis.t<2.75:fis.t=2.75
	if com and jogo.golpe<0 and jogo.co.mart<0 and not jogo.ct.on():
		if eu==null:eu=vara()
		var P:Pessoa=jogo.P;if fis:poe_fis(eu,fis,P,jogo.yaw,dt)
		else:poe(eu,c,P,jogo.yaw,dt)
	elif eu and eu.v.visible:some(eu)
	for id in os.keys():
		var o:Vara=os[id];var P=jogo.gt.l.get(id);if P==null or o.c==null and o.fis==null:tira(id);continue
		if o.c:
			o.c.a=minf(.5,o.c.a+dt*(.45 if o.c.a<.12 else .6));if P.on and Vector2(P.x-o.c.px,P.z-o.c.pz).length()>3 or P.modo!=0:o.c=null;continue
		if o.fis:
			o.fis.t+=dt;if o.fis.t>=FIF or P.golpe>=0 or P.modo!=0:o.fis=null;continue
		if P.p==null or not P.p.visible or P.dc>70:some(o);continue
		if o.fis:poe_fis(o,o.fis,P.p,P.yaw,dt)
		else:poe(o,o.c,P.p,P.yaw,dt)
	# o botão e o aviso mudam com a linha
	var k=(3 if c.f==2 and not c.p else 2 if c.f==2 else 1) if c else 0
	if k!=psP or k==3:psP=k;jogo.ui.pai.queue_redraw()
# as malhas na qualidade de agora
func veste(o:Vara)->bool:
	var q=int(jogo.cfg.q);if o.q==q:return true
	var v=item("vara:0");var b=item("vara:1");if v==null or b==null:return false
	o.q=q;o.v.mesh=v;o.b.mesh=b;o.v.custom_aabb=AABB(Vector3(-.4,-.5,-1.2),Vector3(.8,3.2,2.4));o.v.material_override=mt(q);o.b.material_override=Casas.mt(q);o.g.material_override=Casas.mt(q);o.l.material_override=Feras.vt(q);return true
func dobra(o:Vara,k:float)->void:
	if absf(k-o.dob)>.004:o.dob=k;o.v.set_instance_shader_parameter("dob",k)
static func osso(P:Pessoa,i:int,p:=Vector3.ZERO)->Vector3:return P.global_transform*(P.sk.get_bone_global_pose(i)*p)
# onde está a ponta da vara, já entortada
func ponta(o:Vara)->Vector3:var e=o.dob;return o.v.transform*Vector3(0,VP-.64*e*e/VP,e)
# doze pontos de fio, de A a B, com a barriga q
func fio(o:Vara,A:Vector3,B:Vector3,q:float,meia:=false)->void:
	var m=o.im;m.clear_surfaces();m.surface_begin(Mesh.PRIMITIVE_LINE_STRIP);o.l.position=A;for i in 12:var k=i/11.0;var p=(B-A)*k;p.y-=q*(sin(PI*k) if meia else 4*k*(1-k));m.surface_set_normal(Vector3.UP);m.surface_set_uv(Vector2(3,.25));m.surface_add_vertex(p)
	m.surface_end();o.l.visible=true
# a vara na mão direita, apontando para a frente. q: a linha, ou nada
func poe(o:Vara,q,P:Pessoa,yaw:float,dt:float)->void:
	if not veste(o):return
	var t=jogo.uT;var M:Mundo=jogo.M;var inc=.95;var ag=jogo.br.ag
	if q:
		var a=q.a;inc=lerpf(.95,-.55,a/.12) if a<.12 else lerpf(-.55,1.25,(a-.12)/.14) if a<.26 else lerpf(1.25,.92,minf(1,(a-.26)/.24));if q.f==2:inc+=.10*sin(t*31)
	o.v.visible=true;o.g.visible=false;o.v.transform=Transform3D(Basis.from_euler(Vector3(inc,yaw,0),EULER_ORDER_YXZ),osso(P,30));var a_=q.a if q else 1.0
	dobra(o,.05 if q==null else .62+.10*sin(t*23) if q.f==2 else .06 if a_<.12 else -.45*sin((a_-.12)/.08*PI) if a_<.20 else .30*sin((a_-.20)/.20*PI)+.06 if a_<.40 else .12)
	if q==null:o.b.visible=false;o.l.visible=false;return
	var T=ponta(o);var x=q.x;var z=q.z;var y=M.onda(x,z,t)+.03
	if q.a<.26:x=T.x;z=T.z;y=T.y-.35
	elif q.v<1:
		q.v=minf(1,q.v+dt*2.1);var k=q.v;x=lerpf(T.x,q.x,k);z=lerpf(T.z,q.z,k);y=lerpf(T.y,y,k*k)+sin(k*PI)*1.1
		if k>=1:
			ag.solta(q.x,y,q.z,Color("eafffb"),8,{"e":.4,"vy":1.8,"g":-7,"s":.04,"v":.5});jogo.agt.bate(q.x,q.z,.35,.4);jogo.sn.em("agua",q.x,q.z,30)
	elif q.f==2:
		y-=.16+.10*sin(t*17);if randf()<dt*16:ag.solta(x,y+.12,z,Color("f2fffd"),2,{"e":.3,"f":.8,"vy":1.5,"g":-7,"s":.04,"v":.45})
	else:y+=.02*sin(t*2.3)
	o.b.visible=true;o.b.transform=Transform3D(Basis(Vector3.BACK,.5*sin(t*13) if q.f==2 else .12*sin(t*1.7)),Vector3(x,y,z));fio(o,T,Vector3(x,y+.18,z),.02 if q.f==2 else .35*minf(1,q.v+.2))
# o peixe: sai da água pendurado na linha, se debatendo; a mão pega, mostra e guarda na mochila
func poe_fis(o:Vara,q:Linha,P:Pessoa,yaw:float,dt:float)->void:
	if not veste(o):return
	var ss=Mundo.ss;var t=q.t;var M:Mundo=jogo.M;var u=jogo.uT;var fim=ss.call(2.9,3.3,t);var ag=jogo.br.ag
	var inc=lerpf(lerpf(lerpf(.92,.16,ss.call(.02,.45,t)),.30,ss.call(.95,1.35,t)),.95,fim);o.v.visible=true;o.v.transform=Transform3D(Basis.from_euler(Vector3(inc,yaw,0),EULER_ORDER_YXZ),osso(P,30))
	dobra(o,lerpf(.72,.34+.05*sin(t*24),ss.call(.1,.6,t)) if t<1 else lerpf(.34,.05,ss.call(1.0,1.2,t))+.10*exp(-maxf(0,t-1.1)*5)*sin(t*38));var T=ponta(o)
	var fx=sin(yaw);var fz=cos(yaw);var k=ss.call(0,.60,t);var bal=.42*exp(-t*2.6)*sin(t*7.5-1.2)*ss.call(.2,.5,t);var hy=P.position.y+1.62
	var B=Vector3(lerpf(q.x,T.x+fx*(.10+bal),k),lerpf(M.onda(q.x,q.z,u)-.05,minf(hy,T.y-.8),ss.call(0,.52,t))+sin(PI*k)*.55,lerpf(q.z,T.z+fz*(.10+bal),k));var na=ss.call(.80,1.02,t);if na>0:B=B.lerp(osso(P,4,Vector3(0,-.345,.030)),na)
	# quanto ele se debate: muito na linha, depois em arrancos cada vez mais fracos
	q.ag=.12 if not q.vi else 1.0 if t<1 else exp(-(t-1)*.85)*pow(maxf(0,sin((t-1)*4.4+.5)),.6);var a=q.ag;var g=item(q.k);var s=q.e*ss.call(.02,.14,t)*(1-ss.call(2.92,3.14,t));o.g.visible=g!=null and s>.01
	if o.g.visible:o.g.mesh=g;o.g.transform=Transform3D(Basis.from_euler(Vector3(bal*1.4*(1-na)+a*.42*sin(t*27)*(1-.45*na),yaw+PI/2+.35+a*.45*sin(t*15+1),a*.50*sin(t*23+2)*(1-.35*na)),EULER_ORDER_YXZ)*Basis.from_scale(Vector3.ONE*s),B)
	if t<1.9 and randf()<dt*(34 if jogo.cfg.q else 12)*(1.9-t):ag.solta(B.x,B.y-q.L*(.5+randf()*.5),B.z,Color("e6fbff"),1,{"e":.08,"f":.7*a+.1,"vy":.5*a,"g":-9,"s":.024,"v":.55,"k":1})
	if not q.so:q.so=true;jogo.sn.em("agua",q.x,q.z,30)
	if P==jogo.P and t>=.98 and t-dt<.98:jogo.som("pega",.7)
	# a linha: esticada até a boca; quando a mão pega o peixe, o anzol solta e ela volta para a ponta
	var so=ss.call(1.05,1.35,t);var L=B.lerp(Vector3(T.x,T.y-.45,T.z),so);fio(o,T,L,.05*so,true);o.l.visible=t<2.9;o.b.visible=t<2.9;o.b.transform=Transform3D(Basis(Vector3.BACK,.3*sin(t*9)*(1-ss.call(1.3,2.0,t))),L.lerp(T,.24))
# atrás da tela de carregar: a vara, o fio e o peixe do cardume são preparados antes
var aq:=[]
func aquece(on:bool)->void:
	for n in aq:n.queue_free()
	aq=[];if not on:return
	var Q=int(jogo.cfg.q);var a=[];a.resize(Mesh.ARRAY_MAX);a[Mesh.ARRAY_VERTEX]=PackedVector3Array([Vector3.ZERO,Vector3(0,1,0),Vector3(1,0,0)]);a[Mesh.ARRAY_NORMAL]=PackedVector3Array([Vector3.BACK,Vector3.BACK,Vector3.BACK]);a[Mesh.ARRAY_COLOR]=PackedColorArray([Color.WHITE,Color.WHITE,Color.WHITE]);a[Mesh.ARRAY_INDEX]=PackedInt32Array([0,1,2])
	var m0=Oficina.malha(a);if Q==2:a[Mesh.ARRAY_CUSTOM0]=PackedFloat32Array([0,0,3,0,1,3,1,0,3])
	var o=vara();var p=jogo.cam.position+Vector3(0,-1,2);fio(o,p,p+Vector3(1,0,0),.1);o.l.material_override=Feras.vt(Q)
	o.v.mesh=Oficina.malha(a);o.v.material_override=mt(Q);var mm=MultiMesh.new();mm.transform_format=MultiMesh.TRANSFORM_3D;mm.use_custom_data=true;mm.mesh=m0;mm.instance_count=1;mm.set_instance_custom_data(0,Color(0,.1,0,.5));var f=MultiMeshInstance3D.new();f.multimesh=mm;f.material_override=mt(mini(Q,1));f.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;add_child(f)
	for n in[o.v,f]:n.position=p;n.visible=true;n.layers=3;n.extra_cull_margin=60
	aq=[o.v,o.b,o.l,o.g,f]
