class_name Gado extends Node3D
# os animais das ilhas. O servidor diz onde estão; aqui eles deslizam até lá, e o corpo e as poses são os do navegador (js/app.js app_bicho e js/bichos.js)
var jogo;var of:Oficina;var po:=Poses.new();var l:={};var cai:=[];var lin:=[];var acum:=0.0;var vq:=0;var nvai:=0
const TE=[1.2,1.12,1.12,1.12,1.62,1.14,.66];const ALT=[.5,.55,.85,.8,1.3,.45,.35];const VOZ=["cacareja","grunhe","bale","bale","muge","grasna","grasna"];const BOIA=[.3,.3,.5,.5,.8,.24,.18];const VIDA=[.95,1.05,1.35,1.25,1.80,.95,.70]
class Bicho extends RefCounted:
	var ef:=-1;var es:=-1      # fome, sede e vida em um número só (Pasto.estado). -1: não é de ninguém
	var da:=0.0;var sx:=1e9;var sz:=0.0;var sg:=0.0;var sh:=0.0
	var id:=0;var k:=0;var v:=0;var fi:=false;var x:=0.0;var y:=0.0;var z:=0.0;var yaw:=0.0;var vs:=0.0;var tx:=0.0;var tz:=0.0;var ty:=0.0;var tv:=0.0;var jp=0;var jan=0;var u:=0.0;var w:=0.0;var dn:=0;var mas:=0;var hp:=100.0;var la=null;var hb=null;var te:=1.0
	var li:=-1;var nasc:=false;var no:MeshInstance3D=null;var so:MeshInstance3D=null;var det:=-1;var na:=false;var dor:=0.0;var dt:=0.0;var m:=0.0;var D:=0.0;var ve:=true;var gu:=0.0;var gw:=0.0;var sub:=0.0;var co:=false;var gm=null;var gn:=-1;var gc:=false;var sm=null;var br:=0.0;var rk:=0;var lt:=0;var seg:=0.0;var qt:=0.0;var par:=false      # gm, gn, gc: a malha em uso, a versão e se tem coleira. par: parado, nada muda de lugar
static var MA={};static var ME={}
static func mat(q:int)->ShaderMaterial:
	if not MA.has(q):MA[q]=load("res://g/bicho_%s.tres"%("s" if q<0 else str(q)))
	return MA[q]
func _ready()->void:
	add_child(po);for i in range(Poses.LINS-1,-1,-1):lin.append(i)
	for q in[-1,0,1,2]:po.usa(mat(q))
func limpa()->void:
	for id in l.keys():tira(l[id])
	for k in mO:mO[k].queue_free()
	mO={};sO=""
func tira(a:Bicho)->void:
	if a.no:a.no.queue_free();a.so.queue_free()
	if a.li>=0:lin.append(a.li);po.manda("app_tira",str(a.id))
	l.erase(a.id);cai.erase(a)
# a malha de um animal: [tipo, cor, filhote, versão, coleira]. Enquanto não fica pronta, devolve nada
var ped:={}
func malha(a:Bicho,nv:int,co:bool):
	var c="%d.%d.%d.%d.%d"%[a.k,a.v,int(a.fi),nv,int(co)]
	if ME.has(c):return ME[c]
	if not ped.has(c):
		ped[c]=1;of.pede("bicho"+c,"app_bicho",{"k":a.k,"v":a.v,"fi":int(a.fi),"nv":nv,"co":int(co)},func(r):
			ped.erase(c);if r is Dictionary and r.has("malha"):var m=r.malha;m.custom_aabb=AABB(Vector3(-1.4,-.6,-1.4),Vector3(2.8,2.4,2.8));ME[c]={"m":m,"O":r.O},3.0)
	return null
# ───────── do servidor: [id, tipo, x, z, rumo, velocidade, quem puxa, barco, u, w, comida, da casa, amarrado, vida, idade do filhote, lã, andar do navio]. Um número só: continua como estava
func chega(d:Dictionary)->void:
	var vi={}
	for v in d.l:
		if v is float or v is int:
			if l.has(int(v)):vi[int(v)]=1
			continue
		var k=int(v[1]);if k<0 or k>6:continue
		var id=int(v[0]);vi[id]=1;var cr=v[14] if v.size()>14 else null;var a=l.get(id);if a and a.fi and cr==null:tira(a);a=null      # cresceu: troca pelo corpo de adulto
		if a==null:a=Bicho.new();a.id=id;a.k=k;a.v=id%3;a.fi=cr!=null;a.x=float(v[2]);a.z=float(v[3]);a.y=jogo.M.chao_de(a.x,a.z,99.0);a.yaw=float(v[4]);l[id]=a
		a.tx=float(v[2]);a.tz=float(v[3]);a.ty=float(v[4]);a.tv=float(v[5]);a.jp=int(v[6]) if v[6] else 0;var jan=int(v[7]) if v[7] else 0;if jan and a.jan!=jan:a.gu=float(v[8]);a.gw=float(v[9]);a.sub=0
		a.jan=jan;a.u=float(v[8]) if v[8]!=null else 0.0;a.w=float(v[9]) if v[9]!=null else 0.0;a.lt=int(v[10]) if v[10] else 0;a.dn=int(v[11]) if v[11] else 0;a.mas=int(v[12]) if v[12] else 0
		a.te=TE[k]*(1.0 if cr==null else .46+.42*float(cr));a.la=v[15] if v.size()>15 and v[15]!=null else 1 if k==3 else null;a.hb=v[16] if v.size()>16 else null;a.es=int(v[17]) if v.size()>17 and v[17]!=null else -1;a.ef=int(v[18]) if v.size()>18 and v[18]!=null else -1
		var hp=float(v[13]) if v.size()>13 and v[13]!=null else 100.0;if hp<a.hp:a.dor=.22;voz(a,1.0)
		a.hp=hp
	for id in l.keys():if not vi.has(id) and l[id].m==0:tira(l[id])
func morre(d:Dictionary)->void:
	var a=l.get(int(d.id));if a and a.m==0:a.m=.001;cai.append(a);a.dor=.22;voz(a,1.0)
var tV:=0.0
func voz(a:Bicho,f:float,longe:=30.0)->void:
	jogo.sn.em(VOZ[a.k],a.x,a.z,longe,f,.93+(a.id%5)*.035)
static func firme(k:float,dt:float)->float:return k*dt/(1.0+k*dt)
# até que distância cada versão vai: a de perto encolhe com o tamanho do bicho, como no navegador. Na Ultra, a melhor vai até 28 m
func perto(a:Bicho)->float:return(28.0 if jogo.ultra() else jogo.gente_d())*clampf(ALT[a.k],.55,1.0)
func quadro(pos:Vector3,dt:float)->void:
	ovos(pos,dt)
	if l.is_empty():return
	vq+=1;var ev=po.pega();if ev is Array:for e in ev:if e[0]=="v" and l.has(int(e[2])):jogo.som(VOZ[int(e[1])],Mundo.ss(21.0,3.0,float(e[3])))
	var M:Mundo=jogo.M;var cam:Camera3D=jogo.cam;var cp=cam.position;var Q=int(jogo.cfg.q);var t=jogo.uT;var AL=110.0 if Q else 60.0;var muitos=18 if jogo.cel else 36
	if l.size()>muitos and vq%20==0:
		var o=l.values();o.sort_custom(func(a,b):return a.D<b.D);for i in o.size():o[i].rk=i
	var L=[];acum+=dt;var vai=po.livre and acum>=.0145;if vai:acum=0.0;nvai+=1
	var pl=[];if vai:pl.append([pos.x,pos.y,pos.z,jogo.vel]);for g in jogo.gt.l.values():if g.on and g.modo==0 and absf(g.x-pos.x)<60:pl.append([g.x,g.y,g.z,g.vel])
	var kf=cam.global_basis.z;var lo=30.0 if jogo.ultra() else 18.0
	for a in l.values():
		a.dt+=dt;a.da+=dt
		if a.m>0:
			a.m+=dt;if a.m>1.3:tira(a);continue
		else:
			# de longe, ou atrás da câmera, as contas de cada um são feitas um quadro sim e outro não (ou um em cada quatro)
			var tr=a.D>5 and(a.x-cp.x)*kf.x+(a.z-cp.z)*kf.z>3
			if a.no!=null and(tr and(nvai+a.id)%2 or not vai and(tr or a.D>11)):continue
			anda(a,M,t,minf(a.da,.1));a.da=0.0
		a.dor=maxf(0,a.dor-dt*1.8);a.D=Vector2(a.x-cp.x,a.z-cp.z).length();var D=a.D
		var v=D<AL and(l.size()<=muitos or D<22 or a.rk<muitos)
		if not v:
			if a.no:a.no.visible=false;a.so.visible=false
			continue
		# o corpo: a versão simples primeiro, e a de perto quando ficar pronta
		var co=a.dn!=0 or a.jp!=0 or a.mas!=0;co=co and not a.fi;var nv=Q if Q>0 and D<perto(a)+(1.5 if a.det>0 else 0.0) else 0;var g=a.gm
		if a.gn!=nv or a.gc!=co or g==null:
			g=malha(a,nv,co);if g==null and nv:g=malha(a,0,co);nv=0
			else:a.gn=nv;a.gc=co;a.gm=g
		if a.no==null:
			if g==null or lin.is_empty():continue
			a.li=lin.pop_back();a.no=MeshInstance3D.new();a.so=MeshInstance3D.new();a.no.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;a.so.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_SHADOWS_ONLY;a.so.material_override=mat(-1);for n in[a.no,a.so]:add_child(n);n.set_instance_shader_parameter("linha",a.li)
			po.manda("app_novo",JSON.stringify({"id":a.id,"k":a.k,"v":a.v,"fi":int(a.fi),"te":a.te,"O":g.O},"",false));a.no.visible=false;a.so.visible=false
		if g and a.no.mesh!=g.m:a.no.mesh=g.m;a.det=nv;a.no.material_override=mat(Q if nv else mini(Q,1))
		if a.sm==null:a.sm=malha(a,0,false);if a.sm:a.so.mesh=a.sm.m
		if not a.par or a.qt!=a.te or a.m>0:
			a.qt=a.te;var b=Basis(Vector3.UP,a.yaw);var y=a.y;if a.m>0:var e=Mundo.ss(0,.45,a.m);var de=e*e;b=b*Basis(Vector3.BACK,de*PI*.48);y+=sin(e*PI)*.10+de*[.13,.20,.155,.20,.21,.14,.12][a.k]*a.te
			var T=Transform3D(b.scaled(Vector3.ONE*a.te),Vector3(a.x,y,a.z));a.no.transform=T;a.so.transform=T
		if a.no.visible!=a.nasc:a.no.visible=a.nasc
		var sv=a.nasc and jogo.sombra and D<45;if a.so.visible!=sv:a.so.visible=sv
		var br=1.0 if a.dor>.12 else 0.0;if a.br!=br:a.br=br;a.no.set_instance_shader_parameter("dor",br)
		if not vai:continue
		# quem está longe ou fora da tela tem a pose refeita menos vezes, como no navegador
		var na=cam.is_position_in_frustum(Vector3(a.x,a.y+.6,a.z)) or D<6;var n=4 if not na and a.nasc else 2 if D>lo else 1;if n>1 and(nvai+a.id)%n:continue
		L.append("[%d,%d,%.4f,%.2f,%.2f,%.2f,%.3f,%.3f,%.2f,%d,%d,%s,%.2f,%.3f]"%[a.li,a.id,minf(.12,a.dt),a.x,a.y,a.z,a.yaw,a.vs,a.tv,int(a.na),a.jp,"null" if a.la==null else str(a.la),a.dor,a.m]);a.dt=0.0;a.nasc=true
	cordas();if vai and L.size():po.pede("{\"t\":%.3f,\"u\":%.3f,\"q\":%d,\"p\":%s,\"l\":[%s]}"%[t,jogo.dia.luz,Q,JSON.stringify(pl),",".join(L)])
# ───────── a corda de quem puxa um animal: dez pedaços, com a barriga da corda frouxa (corda3, em jogo.js). Do pescoço do animal até a mão da pessoa
var mC:MultiMeshInstance3D=null
func cordas()->void:
	var L=[]
	for a in l.values():
		if a.jp==0 or a.no==null or not a.no.visible or a.D>46:continue
		var eu=a.jp==jogo.rd.eu;var P=null if eu else jogo.gt.l.get(a.jp);if not eu and(P==null or P.p==null or not P.p.visible):continue
		var b:Transform3D=jogo.P.global_transform if eu else P.p.global_transform;var s=1.0 if b.basis.x.dot(Vector3(a.x,a.y,a.z)-b.origin)>0 else -1.0;L.append([Vector3(a.x+sin(a.yaw)*.30*a.te,a.y+ALT[a.k]*a.te*(.55 if a.fi else 1.0),a.z+cos(a.yaw)*.30*a.te),b*Vector3(s*.30,1.02,.16),a])
	if L.is_empty():
		if mC:mC.visible=false
		return
	if mC==null:
		mC=MultiMeshInstance3D.new();var mm=MultiMesh.new();mm.transform_format=MultiMesh.TRANSFORM_3D;var c=CylinderMesh.new();c.top_radius=.021;c.bottom_radius=.021;c.height=1;c.radial_segments=6;c.rings=1;c.cap_top=false;c.cap_bottom=false
		var A=c.get_mesh_arrays();var co=PackedColorArray();co.resize(A[Mesh.ARRAY_VERTEX].size());var k=Color("ecd9a4").srgb_to_linear();co.fill(Color(sqrt(k.r/1.3),sqrt(k.g/1.3),sqrt(k.b/1.3)));A[Mesh.ARRAY_COLOR]=co;var m=ArrayMesh.new();m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,A);mm.mesh=m;mm.instance_count=80;mC.multimesh=mm;mC.material_override=load("res://g/lambert_0.tres");mC.custom_aabb=AABB(Vector3(-9999,-50,-9999),Vector3(19998,200,19998));add_child(mC)
	var n=0;for e in L:
		var a:Vector3=e[0];var b:Vector3=e[1];var D=a.distance_to(b);var q=maxf(.04,.55-D*.16);var ch=jogo.M.chao_de(a.x,a.z,a.y)+.03;var o=a
		for i in range(1,11):
			if n>=80:break
			var t=i/10.0;var p=a.lerp(b,t);p.y=maxf(p.y-q*4*t*(1-t),ch);var v=p-o;var c=v.length()+.0001;var y=v/c;var x=y.cross(Vector3.RIGHT if absf(y.x)<.9 else Vector3.BACK).normalized();mC.multimesh.set_instance_transform(n,Transform3D(Basis(x,y*c*1.05,x.cross(y)),(o+p)/2));n+=1;o=p
	mC.multimesh.visible_instance_count=n;mC.visible=true
# ───────── ovos e trufas no chão (I.chg: [id, qual, x, z] contados do meio da ilha). Uma chamada por tipo e versão, refeita só quando muda alguma coisa
var tO:=0.0;var mO={};var sO:=""
func ovos(pos:Vector3,dt:float)->void:
	tO-=dt;if tO>0:return
	tO=.4;var M:Mundo=jogo.M;var Q=int(jogo.cfg.q);var d1=(14.0 if jogo.ultra() else jogo.gente_d()*(.28 if Q>1 else .55));var P={};var s=str(Q)
	for I in M.viz:
		if I.chg.is_empty() or Vector2(I.x-pos.x,I.z-pos.z).length()>I.m.r+45:continue
		for e in I.chg:
			var x=I.x+float(e[2]);var z=I.z+float(e[3]);var D=Vector2(x-pos.x,z-pos.z).length();if D>60:continue
			var nv=Q if D<d1 else 0;var k="%s.%d"%[e[1],nv];if jogo.cs.ob_.item(str(e[1]),nv)==null:continue
			if not P.has(k):P[k]=[]
			P[k].append([x,I.altura(x,z)-I.sink-.012,z,float(e[0])]);s+="|%s%s"%[e[0],nv]
	if s==sO:return
	sO=s;for k in mO:mO[k].multimesh.visible_instance_count=0
	for k in P:
		if not mO.has(k):
			var n=MultiMeshInstance3D.new();var mm=MultiMesh.new();mm.transform_format=MultiMesh.TRANSFORM_3D;var q=k.rsplit(".",true,1);mm.mesh=jogo.cs.ob_.item(q[0],int(q[1]));mm.instance_count=120;n.multimesh=mm;n.custom_aabb=AABB(Vector3(-9999,-50,-9999),Vector3(19998,200,19998));n.material_override=Casas.mt(int(q[1]));add_child(n);mO[k]=n
		var mm=mO[k].multimesh;var i=0
		for e in P[k]:
			if i>=120:break
			mm.set_instance_transform(i,Transform3D(Basis(Vector3.UP,e[3]*2.4).scaled(Vector3.ONE*(.92+.16*fposmod(e[3]*.37,1.0))),Vector3(e[0],e[1],e[2])));i+=1
		mm.visible_instance_count=i
func anda(a:Bicho,M:Mundo,t:float,dt:float)->void:
	if a.seg>0:a.seg-=dt;a.vs=0;a.par=false;return
	var vai=a.ty
	if a.jan:
		var J=jogo.gt.l.get(a.jan);var p=Vector3.INF;var ry=0.0;var bc=jogo.br.meu if a.jan==jogo.rd.eu else J.bar if J else null
		if bc and bc.on and bc.raiz.visible:p=Vector3(bc.x,bc.y,bc.z);ry=bc.yaw
		if p!=Vector3.INF:
			var f=firme(7,dt);a.gu=lerpf(a.gu,a.u,f);a.gw=lerpf(a.gw,a.w,f);var s=sin(ry);var c=cos(ry);var x=p.x+a.gu*c+a.gw*s;var z=p.z-a.gu*s+a.gw*c;a.sub=minf(1,a.sub+dt*2.5);a.x=lerpf(a.x,x,a.sub);a.z=lerpf(a.z,z,a.sub);a.y=lerpf(a.y,p.y+(float(a.hb) if a.hb!=null else .2),a.sub);a.na=false
			if a.mas and a.hb==null:vai=ry+(.5 if a.gu>0 else -.5)
		else:a.x=a.tx;a.z=a.tz;a.y=M.onda(a.x,a.z,t)+.3
	else:
		# parado em terra: não há conta para fazer
		if a.par and absf(a.tx-a.x)+absf(a.tz-a.z)<.004 and absf(wrapf(a.ty-a.yaw,-PI,PI))<.004 and a.tv<.01 and(vq+a.id)%16:a.vs=0.0;return
		if absf(a.tx-a.x)+absf(a.tz-a.z)>18:a.x=a.tx;a.z=a.tz
		var f=firme(8,dt);a.x=lerpf(a.x,a.tx,f);a.z=lerpf(a.z,a.tz,f)
		var h=M.chao_de(a.x,a.z,a.y);if h<.9:
			var o=M.onda(a.x,a.z,t)-BOIA[a.k]*(.6 if a.fi else 1.0);a.na=h<o;h=maxf(h,o)
		else:a.na=false
		a.y=lerpf(a.y,h,firme(14,dt))
	var x0=a.no.position if a.no else Vector3.ZERO;a.par=a.jan==0 and not a.na and a.vs<.02 and absf(x0.x-a.x)+absf(x0.y-a.y)+absf(x0.z-a.z)<.002;a.vs=lerpf(a.vs,a.tv,firme(9,dt));a.yaw+=wrapf(vai-a.yaw,-PI,PI)*firme(8,dt)
