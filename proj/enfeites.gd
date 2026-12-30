class_name Enfeites extends Node3D
# o que as ilhas de evento têm de vivo: o meteoro caindo, a pedra em brasa, o navio fantasma aceso com a neblina dele, e as faíscas. As contas são do navegador (meteoro, evVivo e nevG, em jogo.js)
var jogo
var bola:=Node3D.new();var teste:=Node3D.new()
var queda=null;var visto=null;var tF:=0.0;var fr:={}
const VOO:=3.6;const DE:=Vector3(300,250,-210)

func _ready()->void:
	add_child(bola);bola.visible=false;add_child(teste);teste.visible=false
	var rocha:=_rocha();_peca(bola,rocha,"meteoro")
	var sf:=SphereMesh.new();sf.radius=6.0;sf.height=12.0;sf.radial_segments=20;sf.rings=14;_peca(bola,sf,"bola")
	var co:=CylinderMesh.new();co.top_radius=0.0;co.bottom_radius=5.6;co.height=82.0;co.radial_segments=16;co.rings=8;co.cap_top=false;co.cap_bottom=false
	_peca(bola,co,"bola_cauda").position.y=40.0
	# um de cada material, para a placa preparar os programas atrás da tela de carregar
	for m in["meteoro","navio_f"]:
		var n:=_peca(teste,rocha,m);n.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_ON;n.layers=3      # como o enfeite da ilha, que aparece também no reflexo
	_peca(teste,_nevoa_malha([Vector3.ZERO,Vector3(1,0,0),Vector3(0,0,1)],PackedVector2Array([Vector2.ZERO,Vector2.ZERO,Vector2.ZERO]),PackedVector2Array([Vector2.ZERO,Vector2.ZERO,Vector2.ZERO]),PackedInt32Array([0,1,2])),"nevoa_f")

func _peca(pai:Node3D,m:Mesh,mat:String)->MeshInstance3D:
	var n:=MeshInstance3D.new();n.mesh=m;n.material_override=load("res://g/%s.tres"%mat);n.custom_aabb=Agua.LONGE;n.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;pai.add_child(n);return n

# a pedra que cai: uma bola amassada, da cor da pedra da cratera e toda quente
func _rocha()->ArrayMesh:
	var s:=SphereMesh.new();s.radius=4.1;s.height=8.2;s.radial_segments=18;s.rings=12
	var a:=s.get_mesh_arrays();var P:PackedVector3Array=a[Mesh.ARRAY_VERTEX];var N:=FastNoiseLite.new();N.seed=211;N.frequency=1.0
	var c:=Color("3b3133").srgb_to_linear();var cor:=Color(sqrt(c.r/1.3),sqrt(c.g/1.3),sqrt(c.b/1.3),1.0/3.0);var C:=PackedColorArray()
	for i in P.size():
		var d:=P[i].normalized();P[i]=P[i]*(1.0+.34*N.get_noise_3dv(d*1.6)+.16*N.get_noise_3dv(d*4.0))*Vector3(1,1.15,1.05);C.append(cor)
	a[Mesh.ARRAY_VERTEX]=P;a[Mesh.ARRAY_COLOR]=C
	var m:=ArrayMesh.new();m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,a);return m

func _nevoa_malha(p:Array,uv:PackedVector2Array,uv2:PackedVector2Array,ix:PackedInt32Array)->ArrayMesh:
	var a:=[];a.resize(Mesh.ARRAY_MAX);a[Mesh.ARRAY_VERTEX]=PackedVector3Array(p);a[Mesh.ARRAY_TEX_UV]=uv;a[Mesh.ARRAY_TEX_UV2]=uv2;a[Mesh.ARRAY_INDEX]=ix
	var m:=ArrayMesh.new();m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,a);return m

# até onde vai a praia, no rumo t (contado do meio da ilha)
func _costa(I,t:float)->float:
	var d:=2.0;var ha:=1.0
	while d<float(I.m.r)*1.8:
		var h:float=I.altura(I.x+cos(t)*d,I.z+sin(t)*d)
		if h<0.0:return d-1.0+ha/(ha-h) if ha>0.0 else d
		ha=h;d+=1.0
	return d

func _nevoa(I,dec:Node3D)->MeshInstance3D:
	var p:=[];var uv:=PackedVector2Array();var uv2:=PackedVector2Array();var ix:=PackedInt32Array();const NA:=30;const NR:=8
	var muito:=int(jogo.cfg.q)>1;var cam:Array=[.28,.75,1.25] if muito else [.45]
	var costa:=[];for i in NA+1:costa.append(_costa(I,float(i)/NA*TAU))
	for l in cam.size():
		var i0:=p.size()
		for r in NR+1:
			for i in NA+1:
				var t:=float(i)/NA*TAU;var d:float=costa[i]*(.02+float(r)/NR);var x:=cos(t)*d;var z:=sin(t)*d
				p.append(Vector3(x,maxf(.12,I.altura(I.x+x,I.z+z))+float(cam[l]),z));uv.append(Vector2(l,Mundo.ss(1,.72,float(r)/NR)));uv2.append(Vector2(.40 if muito else .52,0))
		for r in NR:
			for i in NA:
				var A:int=i0+r*(NA+1)+i;var B:int=A+NA+1;ix.append_array([A,A+1,B,A+1,B+1,B])
	# as lanternas do navio
	for e in[[0,6.0,-8.45,1.7],[-.95,3.35,-8.4,.9],[0,3.35,-8.4,.9],[.95,3.35,-8.4,.9],[.42,3.9,.35,.95],[-.42,3.6,4.65,.95],[0,3.03,8.9,.8]]:
		var v:Vector3=dec.transform*Vector3(e[0],e[1],e[2]);var i:=p.size()
		for q in[Vector2(-1,-1),Vector2(1,-1),Vector2(1,1),Vector2(-1,1)]:p.append(v);uv.append(q);uv2.append(Vector2(e[3],1))
		ix.append_array([i,i+2,i+1,i,i+3,i+2])
	var n:=_peca(Node3D.new(),_nevoa_malha(p,uv,uv2,ix),"nevoa_f");var pai:=n.get_parent();pai.remove_child(n);pai.free()
	n.custom_aabb=n.mesh.get_aabb().grow(4.0);n.name="nevoa";return n

# os pontos das pedras espalhadas em volta da cratera: de onde sai a brasa
func _pedras(mesh:Mesh)->PackedVector3Array:
	if not fr.has(mesh):
		var P:PackedVector3Array=mesh.surface_get_arrays(0)[Mesh.ARRAY_VERTEX];var l:=PackedVector3Array()
		for i in range(0,P.size(),23):
			if Vector2(P[i].x,P[i].z).length()>10.0:l.append(P[i])
		fr={mesh:l}
	return fr[mesh]

func limpa()->void:queda=null;visto=null;bola.visible=false;fr={}
func aquece(on:bool)->void:
	teste.visible=on;bola.visible=on
	if on:teste.position=Vector3(0,-300,0);bola.position=Vector3(0,-300,0)

func quadro(dt:float)->void:
	if jogo.estado!="jogo" or jogo.M==null:return
	var EV=jogo.mp.EV
	if EV!=null and EV.f==1 and not is_same(EV,visto):
		visto=EV
		if str(jogo.mp.mol(EV.k).get("id",""))=="meteoro":queda={"t":0.0,"I":jogo.M.L[EV.i]}
	if queda!=null:_cai(dt)
	_vivas(dt)

func _cai(dt:float)->void:
	queda.t+=dt;var I=queda.I;var k:=minf(1.0,queda.t/VOO);var p:Vector3=Vector3(I.x,0,I.z)+DE*(1.0-k);var ag=jogo.br.ag
	bola.visible=k<1.0;bola.position=p;bola.basis=Basis(Quaternion(Vector3.UP,DE.normalized()))
	bola.get_child(1).scale=Vector3.ONE*(1.0+.12*sin(queda.t*40.0))
	if k<1.0:
		if randf()<dt*60.0:ag.solta(p.x,p.y,p.z,Color("ff9a2a") if randf()<.5 else Color("ffd35c"),1,{"e":5.0,"f":3.0,"vy":0.0,"g":-1.0,"s":.9,"c":.5,"v":1.1})
		return
	var D:=Vector2(jogo.pos.x-I.x,jogo.pos.z-I.z).length()
	ag.solta(I.x,1.0,I.z,Color("ff8a2a"),30,{"e":14.0,"f":16.0,"vy":16.0,"g":-14.0,"s":1.1,"v":1.5})
	ag.solta(I.x,1.0,I.z,Color("eafffb"),40,{"e":20.0,"f":14.0,"vy":20.0,"g":-16.0,"s":1.0,"v":1.6})
	jogo.br.tremor=maxf(jogo.br.tremor,.6*(1.0-minf(1.0,D/900.0)));jogo.som("estrondo",clampf(1.0-D/1500.0,.15,1.0));queda=null

# os materiais, a neblina e as faíscas de quem está perto
func _vivas(dt:float)->void:
	tF-=dt;var vai:=tF<=0.0;if vai:tF=.12
	for I in jogo.M.L:
		if I.m==null or(I.id!=10 and I.id!=11) or not jogo.il.nos.has(I.i):continue
		var no=jogo.il.nos[I.i];var met:bool=I.id==10;var mat:Material=load("res://g/%s.tres"%("meteoro" if met else "navio_f"));var dec:MeshInstance3D=null
		for c in[no.longe,no.perto]:
			if c==null:continue
			var d_=c.get_node_or_null("dec")
			if d_:
				dec=d_;if d_.material_override!=mat:d_.material_override=mat
		if dec==null:continue
		var D:=Vector2(jogo.pos.x-I.x,jogo.pos.z-I.z).length()
		if not met:
			var nv=no.raiz.get_node_or_null("nevoa")
			if nv==null:nv=_nevoa(I,dec);no.raiz.add_child(nv)
			nv.visible=D<150.0 and I.sink<2.2
		if not vai or D>90.0 or int(jogo.cfg.q)==0:continue
		var ag=jogo.br.ag
		if met:
			var F:=_pedras(dec.mesh)
			if F.size():
				var w:Vector3=Vector3(I.x,-I.sink,I.z)+dec.transform*F[randi()%F.size()]
				if Vector2(w.x-jogo.pos.x,w.z-jogo.pos.z).length()<30.0:ag.solta(w.x,w.y,w.z,Color("ff9a3c") if randf()<.4 else Color("5a5054"),1,{"e":.2,"f":.25,"vy":.9,"g":.4,"s":.05,"v":1.6})
			if randf()<.6:ag.solta(I.x,float(I.m.topo)+.15-I.sink,I.z,Color("ff8a2a"),1,{"e":5.0,"f":1.2,"vy":2.6,"g":-.6,"s":.07,"v":1.8})
		elif randf()<.7:
			var a:=randf()*TAU;var r:=3.0+randf()*13.0;var x:float=I.x+6.0+cos(a)*r;var z:float=I.z+4.0+sin(a)*r
			ag.solta(x,I.altura(x,z)+.4+randf()*1.2-I.sink,z,Color("8dffd6"),1,{"e":.3,"f":.35,"vy":.55,"g":.12,"s":.045,"v":2.6})
