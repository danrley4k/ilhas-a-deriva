class_name Cava extends Node3D
# os buracos da pá. I.sl: a profundidade de cada ponto de uma grade de meio metro (só os pontos cavados; em unidades de 5 cm nos 8 bits de baixo). Quem calcula a malha é o código do navegador (app_cava, em js/app.js): o pedaço do chão (39 m) sem os quadrados com buraco, e o pedaço de dentro do buraco (12 m)
const C=.5;const H=160;const N=321;const U=.05;const LIM=10;const TERRA=["6f4f34","cba877","e4edf4","463a36"]
var jogo
static func bio(I)->int:return 2 if I.m.b=="gelo" else 3 if I.m.b=="vulcao" else 1 if I.m.b=="praia" else 0
static func chave(i:int,j:int)->int:return -1 if absi(i)>H or absi(j)>H else(j+H)*N+i+H
static func no(I,i:int,j:int)->int:return int(I.sl.get(chave(i,j),0))&255 if I.sl!=null else 0
# tem buraco a menos de r metros deste ponto (contado do meio da ilha)?
static func perto(I,x:float,z:float,r:float)->bool:
	var n=ceili(r/C);var i=roundi(x/C);var j=roundi(z/C)
	for b in range(-n,n+1):for a in range(-n,n+1):if no(I,i+a,j+b) and Vector2((i+a)*C-x,(j+b)*C-z).length()<r:return true
	return false
static func fura(I,x:float,z:float)->bool:return I.fundo(x,z)>.02 or perto(I,x,z,.42)
# a ilha chegou inteira: [[salto até o próximo ponto, valor, …]]
func poe(I,d)->void:
	var l=d[0] if d is Array and d.size() and d[0] is Array else [];if l.is_empty():
		if I.sl!=null:larga(I)
		return
	var s={};var k=0;for q in range(0,l.size()-1,2):
		k+=int(l[q]);if int(l[q+1]):s[k]=int(l[q+1])
	if I.sl!=null and I.sl.hash()==s.hash():return
	var ve=I.sl!=null;I.sl=s;I.sv+=1;jogo.cs.capim(I)
	if ve:desfaz(I)
	pede(I)
func larga(I)->void:
	desfaz(I);I.sl=null;I.sv+=1;I.cvS={};jogo.cs.capim(I)
# volta o chão inteiro, até a malha nova chegar
func desfaz(I)->void:
	for e in I.cvN.values():
		if is_instance_valid(e[0]):
			if e.size()>1:e[0].mesh=e[1]
			else:e[0].queue_free()
	I.cvN={};I.cvH={};I.cvS={}
# alguém cavou ou tapou (d: [ponto, valor, …]), ou a chuva encheu um pouco (s)
func muda(I,d:Dictionary)->void:
	if I.m==null or not I.det:return
	var ks=[]
	if d.get("s"):
		if I.sl==null:return
		var u=int(d.s);for k in I.sl.keys():
			var v=int(I.sl[k]);var p=v&255;if p:ks.append(k)
			if p>u:I.sl[k]=v-u
			else:I.sl.erase(k)
	else:
		var l=d.get("d",[]);if l.is_empty():return
		if I.sl==null:I.sl={}
		for q in range(0,l.size()-1,2):
			var k=int(l[q]);ks.append(k);if int(l[q+1]):I.sl[k]=int(l[q+1])
			else:I.sl.erase(k)
	if ks.is_empty():return
	I.sv+=1;var a=Vector2(1e9,1e9);var b=-a;for k in ks:I.cvS[k]=I.sv;var p=Vector2((k%N-H)*C,(k/N-H)*C);a=a.min(p);b=b.max(p)
	jogo.cs.capim(I,Rect2(a,b-a).grow(.6));pede(I,true);if I.i==jogo.minha:jogo.rg.mudou()
func pede(I,parte:=false)->void:
	var n=jogo.il.nos.get(I.i);if I.sl==null or n==null or n.perto==null:return
	var v=[];for k in I.sl:v.append(k);v.append(I.sl[k])
	var a={"m":I.rm,"g":I.rg,"q":int(jogo.cfg.q),"v":v};if parte:a.so=I.cvS.keys();a.h=I.cvH;a.nc=1
	var sv=I.sv;var pe=n.perto;jogo.cs.of.pede("cava%d"%I.i,"app_cava",a,func(r):
		if r is Dictionary and is_instance_valid(pe) and I.sl!=null and jogo.il.nos.get(I.i)==n and n.perto==pe:chegou(I,pe,r,sv)
	,maxf(0,Ilhas.dist(I,jogo.pos)))
func chegou(I,pe:Node3D,r:Dictionary,sv:int)->void:
	for k in I.cvS.keys():if I.cvS[k]<=sv:I.cvS.erase(k)
	for e in r.cv:
		var id=str(e.tp)+str(e.id);var j=I.cvN.get(id)
		if e.tp=="p":
			if not e.has("malha"):
				if j:j[0].queue_free();I.cvN.erase(id)
				continue
			if j==null:j=[MeshInstance3D.new()];j[0].cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;j[0].material_override=load("res://g/chaoC%d_%d.tres"%[{"gelo":1,"vulcao":2}.get(I.m.b,0),int(jogo.cfg.q)]);pe.add_child(j[0]);I.cvN[id]=j
			j[0].mesh=e.malha
		else:
			if j==null:
				var c=str(e.id).split(",");var n=pedaco(pe,int(c[0]),int(c[1]));if n==null:continue
				j=[n,n.mesh];I.cvN[id]=j
			j[0].mesh=e.malha if e.has("malha") else j[1];I.cvH[str(e.id)]=e.get("h",0)
# o pedaço do chão da ilha (39 m) deste lugar da grade
func pedaco(pe:Node3D,a:int,b:int)->MeshInstance3D:
	for k in pe.get_children():
		if k is MeshInstance3D and k.mesh and k.mesh.resource_path.get_file().begins_with("chao") and k.layers&1:
			var c=k.mesh.get_aabb().get_center();if floori(c.x/39.0)==a and floori(c.z/39.0)==b:return k
	return null
# a ilha completa entrou de novo na cena
func refaz(I)->void:I.cvN={};I.cvH={};I.cvS={};pede(I)
# ───────── o ponto que a pá alcança: 1 m à frente, ou embaixo dos pés
func ponto(baixo:bool):
	var p:Vector3=jogo.pos;var x=p.x+(0.0 if baixo else sin(jogo.yaw));var z=p.z+(0.0 if baixo else cos(jogo.yaw))
	for I in jogo.M.viz:
		if Vector2(I.x-x,I.z-z).length()>=I.m.r*1.5:continue
		var i=roundi((x-I.x)/C);var j=roundi((z-I.z)/C);return {"I":I,"x":I.x+i*C,"z":I.z+j*C,"p":no(I,i,j)}
	return null
# um buraco raso aqui na frente, na própria ilha: o lugar de plantar uma muda
func cova():
	var I=jogo.area;if I==null or I.i!=jogo.minha or I.sl==null or I.sl.is_empty():return null
	var x=jogo.pos.x+sin(jogo.yaw)*.7-I.x;var z=jogo.pos.z+cos(jogo.yaw)*.7-I.z;var i=roundi(x/C);var j=roundi(z/C);var m=null;var q=0.0;var P=0
	for b in range(-3,4):for a in range(-3,4):
		var p=no(I,i+a,j+b);if p<4:continue
		var X=(i+a)*C;var Z=(j+b)*C;var w=p-Vector2(X-x,Z-z).length()*3;if w>q:q=w;m=Vector2(I.x+X,I.z+Z);P=p
	return m if P<=24 else null
# ───────── a terra na pá: um punhado de torrões que se forma quando a lâmina sai do chão, vai com ela, voa para o lado, cai e some
const PUN=[[0,.050,.01,1.25],[.050,.030,.055,.90],[-.052,.032,.045,.95],[.046,.030,-.055,.85],[-.044,.030,-.065,.80],[.005,.088,.035,.85],[.018,.082,-.040,.72],[-.074,.018,-.012,.55],[.074,.020,.004,.55]]
var tor:=[];var mm:=MultiMeshInstance3D.new();var voou:={};var nt:=0;var qm:=-1
func pronto()->void:
	var im=SphereMesh.new();im.radius=.06;im.height=.12;im.radial_segments=7;im.rings=3;var A=im.get_mesh_arrays();var V:PackedVector3Array=A[Mesh.ARRAY_VERTEX];var X:PackedInt32Array=A[Mesh.ARRAY_INDEX];var h=func(p):var s=sin(p.x*3800+p.y*2600+p.z*3100)*43758.5;return s-floorf(s)
	var ja={};var v=PackedVector3Array();var n=PackedVector3Array();var c=PackedColorArray();var W=[]
	for p in V:
		var k=p.snappedf(.002);if not ja.has(k):ja[k]=.80+.40*h.call(k)
		var r=ja[k];W.append([Vector3(p.x*r*1.12,p.y*r*.80,p.z*r*1.08),clampf(.62+.75*(r-.86)+p.y*3.2,.35,1)])
	for i in range(0,X.size(),3):
		var a=W[X[i]];var b=W[X[i+1]];var d=W[X[i+2]];var nn=(d[0]-a[0]).cross(b[0]-a[0]);if nn.length()<1e-9:continue
		nn=nn.normalized();for e in[a,b,d]:v.append(e[0]);n.append(nn);var k=sqrt(e[1]/1.3);c.append(Color(k,k,k,0))
	var a=[];a.resize(Mesh.ARRAY_MAX);a[Mesh.ARRAY_VERTEX]=v;a[Mesh.ARRAY_NORMAL]=n;a[Mesh.ARRAY_COLOR]=c;var g=ArrayMesh.new();g.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,a)
	var m=MultiMesh.new();m.transform_format=MultiMesh.TRANSFORM_3D;m.use_colors=true;m.mesh=g;m.instance_count=80;m.visible_instance_count=0;mm.multimesh=m;mm.visible=false;mm.custom_aabb=AABB(Vector3(-4000,-100,-4000),Vector3(8000,400,8000));add_child(mm)
func torrao(t:Transform3D,cor:Color,i:int)->void:
	if nt>=80:return
	var k=.82+.36*fmod(i*.618,1.0);var c=cor.srgb_to_linear();mm.multimesh.set_instance_transform(nt,t);mm.multimesh.set_instance_color(nt,Color(sqrt(minf(1,c.r*k)),sqrt(minf(1,c.g*k)),sqrt(minf(1,c.b*k))));nt+=1
# P: o corpo; g: onde está o golpe (0 a 1), ou -1
func pa(id,P:Pessoa,g:float,yaw:float,cor:Color,dt:float)->void:
	if g<.5 or P.fo<0:voou.erase(id);return
	var T=P.global_transform*P.sk.get_bone_global_pose(P.fo);var ag=jogo.br.ag;var ml=int(jogo.cfg.q)>0
	if g<.83:
		var k=Mundo.ss(.50,.58,g);var v=T*Vector3(0,.03,.90)
		if not voou.has(id):ag.solta(v.x,v.y,v.z,cor,9 if ml else 5,{"k":5,"e":.24,"f":1.2,"vy":1.5,"s":.026,"v":.6})
		elif g<.74 and randf()<dt*(34 if ml else 16):ag.solta(v.x,v.y,v.z,cor,1,{"k":5,"e":.16,"f":.25,"vy":.1,"s":.021,"v":.55})
		voou[id]=0;for i in PUN.size():var u=PUN[i];torrao(T*Transform3D(Basis.from_euler(Vector3(i*2.1,i*1.3,i),EULER_ORDER_XYZ).scaled(Vector3.ONE*u[3]*k),Vector3(u[0],.012+u[1]*k,.92+u[2])),cor,i)
	elif voou.get(id,-1)==0:
		voou[id]=1;for i in PUN.size():
			var u=PUN[i];var v=T*Vector3(u[0],.012+u[1],.92+u[2]);var a=yaw+1.35+(randf()-.5)*.55;var f=2.5+randf()*1.2;tor.append({"p":v,"v":Vector3(sin(a)*f,1.5+randf()*1.1,cos(a)*f),"t":0.0,"c":cor,"s":u[3],"i":i,"g":randf()*6,"no":0.0})
func quadro(dt:float)->void:
	nt=0;var co=jogo.co
	if jogo.golpe>=0 and co.gn=="cava":pa(0,jogo.P,jogo.golpe,jogo.yaw,co.corT,dt)
	else:voou.erase(0)
	for P in jogo.gt.l.values():
		if P.on and P.p and P.p.visible and P.golpe>=0 and P.gn=="cava" and Vector2(P.x-jogo.pos.x,P.z-jogo.pos.z).length()<40:
			var I=jogo.M.ilha(P.x,P.z,1.7);pa(P.id,P.p,P.golpe,P.yaw,Color(TERRA[bio(I) if I else 0]),dt)
		elif voou.has(P.id):voou.erase(P.id)
	while tor.size()>54:tor.pop_front()
	for i in range(tor.size()-1,-1,-1):
		var o=tor[i];o.t+=dt
		if o.no==0:
			o.v.y-=11*dt;o.p+=o.v*dt;o.g+=dt*7;var c=jogo.M.chao_de(o.p.x,o.p.z,o.p.y)
			if o.p.y<c+.02 or o.t>2.5:
				o.no=o.t;o.p.y=c+.012;if i%3==0:
					jogo.br.ag.solta(o.p.x,c+.05,o.p.z,o.c,3,{"k":5,"e":.14,"f":.8,"vy":.9,"s":.022,"q":c+.02,"v":.5});if int(jogo.cfg.q):jogo.br.ag.solta(o.p.x,c+.05,o.p.z,o.c,1,{"k":0,"e":.1,"f":.2,"vy":.25,"g":0,"s":.09,"c":1.2,"v":.7,"a":.6})
		var k=1-Mundo.ss(1.7,2.4,o.t-o.no) if o.no>0 else 1.0;if k<=0:tor.remove_at(i);continue
		torrao(Transform3D(Basis.from_euler(Vector3(o.g,o.g*1.7,o.i),EULER_ORDER_XYZ).scaled(Vector3.ONE*o.s*k),o.p),o.c,o.i)
	if nt>0 or mm.visible:
		mm.visible=nt>0;mm.multimesh.visible_instance_count=nt;if nt and qm!=int(jogo.cfg.q):qm=int(jogo.cfg.q);mm.material_override=Casas.mt(qm)
