extends SceneTree
# monta as malhas, as texturas e as duas cenas (início e chegada) com o que saiu do jogo no navegador
var B:PackedByteArray
var S:Dictionary
func p(o)->PackedByteArray:return B.slice(int(o[0]),int(o[0])+int(o[1]))
func v3(b:PackedByteArray)->PackedVector3Array:return b.to_vector3_array()
func _init()->void:
	S=JSON.parse_string(FileAccess.get_file_as_string("res://dados/pac.json"));B=FileAccess.get_file_as_bytes("res://dados/pac.bin")
	var malhas={}
	for m in S.mesh:
		var a=[];a.resize(Mesh.ARRAY_MAX);a[Mesh.ARRAY_VERTEX]=v3(p(m.P));if m.N:a[Mesh.ARRAY_NORMAL]=v3(p(m.N))
		if m.C:
			var b=p(m.C);var c=PackedColorArray();c.resize(b.size()/4);for i in c.size():c[i]=Color8(b[i*4],b[i*4+1],b[i*4+2],b[i*4+3])
			a[Mesh.ARRAY_COLOR]=c
		a[Mesh.ARRAY_INDEX]=p(m.I).to_int32_array();var fl=0;var cu=0
		for e in m.E:
			if e[0]=="bone":a[Mesh.ARRAY_BONES]=p(e[1]).to_int32_array();continue
			if e[0]=="peso":a[Mesh.ARRAY_WEIGHTS]=p(e[1]).to_float32_array();continue
			var t={"u8":Mesh.ARRAY_CUSTOM_RGBA8_UNORM,"f3":Mesh.ARRAY_CUSTOM_RGB_FLOAT,"f4":Mesh.ARRAY_CUSTOM_RGBA_FLOAT}[e[0]]
			a[Mesh.ARRAY_CUSTOM0+cu]=p(e[1]) if e[0]=="u8" else p(e[1]).to_float32_array();fl|=t<<(Mesh.ARRAY_FORMAT_CUSTOM0_SHIFT+cu*Mesh.ARRAY_FORMAT_CUSTOM_BITS);cu+=1
		var q=ArrayMesh.new();q.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,a,[],{},fl)
		if m.n in["marP","marM","ceu","muro"]:q.custom_aabb=AABB(Vector3(-2000,-200,-2000),Vector3(4000,400,4000))
		malhas[m.n]=q
	# texturas
	var T={};DirAccess.make_dir_recursive_absolute("res://g")
	for k in S.tex:
		var t=S.tex[k];var im=Image.create_from_data(int(t[1]),int(t[2]),false,Image.FORMAT_RGBA8,p(t[0]))
		if k in["uFo","uFb"]:im.generate_mipmaps(false)
		else:im.generate_mipmaps()
		T[k]=ImageTexture.create_from_image(im);ResourceSaver.save(T[k],"res://g/%s.res"%k,ResourceSaver.FLAG_COMPRESS);T[k].take_over_path("res://g/%s.res"%k)
	var mats={}
	var faz=func(n:String,sh:String)->ShaderMaterial:
		var m=ShaderMaterial.new();m.shader=load("res://sh/%s.gdshader"%sh)
		for u in m.shader.get_shader_uniform_list():
			if T.has(u.name):m.set_shader_parameter(u.name,T[u.name])
		m.render_priority={"mar":-20,"ceu":-10,"nuvem":-9,"muro":-8,"mancha":-30,"fogo":5}.get(sh.split("_")[0],0)
		ResourceSaver.save(m,"res://g/%s.tres"%n);m.take_over_path("res://g/%s.tres"%n);mats[n]=m;return m
	for n in["sombra","mancha","lava","fogo","ceu","muro","nuvem","chaoR0","chaoR1","chaoR2"]:faz.call(n,n)
	for q in 3:
		for n in["lambert","alta","alta0","baixa","moita","chao0","chao1","chao2","mar","pessoa"]+(["pedra","folha"] if q==2 else[]):
			var m=faz.call("%s_%d"%[n,q],"%s_%d"%[n,q])
			if n=="moita":m.set_shader_parameter("gd",92.0 if q else 64.0);m.set_shader_parameter("gf",.2)
			if n=="baixa":m.set_shader_parameter("gd",[34.0,50.0,70.0][q])
			ResourceSaver.save(m,"res://g/%s_%d.tres"%[n,q])
	for n in malhas:ResourceSaver.save(malhas[n],"res://g/%s.res"%n,ResourceSaver.FLAG_COMPRESS);malhas[n].take_over_path("res://g/%s.res"%n)
	for f in S.c:
		var Q=f.right(1);var R=Node3D.new();R.name=f
		for o in S.c[f].obj:
			var n;
			if o.t=="fogo":
				n=MeshInstance3D.new();n.mesh=malhas.quad;n.material_override=mats.fogo;n.custom_aabb=AABB(Vector3(-2,-1,-2),Vector3(4,4,4));n.name="fogo";n.cast_shadow=0
			elif o.t=="m":n=MeshInstance3D.new();n.mesh=malhas[o.m]
			else:
				n=MultiMeshInstance3D.new();var mm=MultiMesh.new();mm.transform_format=MultiMesh.TRANSFORM_3D;mm.use_colors=true;mm.use_custom_data=true;mm.mesh=malhas[o.m];mm.instance_count=int(o.q);mm.buffer=p(o.b).to_float32_array();n.multimesh=mm
			if o.t!="fogo":
				n.material_override=mats[o.mat] if mats.has(o.mat) else mats[o.mat+"_"+Q];n.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_SHADOWS_ONLY if o.som else GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
				if o.has("lo"):n.set_meta("lo",[o.lo,int(o.nv),int(o.get("gr",0))]);n.add_to_group("lod",true)
				n.layers=int(o.get("lay",1))
				if o.has("no"):n.name=o.no
			n.position=Vector3(o.pos[0],o.pos[1],o.pos[2]);R.add_child(n,true);n.owner=R
		var ps=PackedScene.new();ps.pack(R);ResourceSaver.save(ps,"res://g/%s.scn"%f,ResourceSaver.FLAG_COMPRESS);R.free()
	for f in["ini","jogo"]:
		var D=S[f];var ih=Image.create_from_data(2480,2480,false,Image.FORMAT_RH,p(D.uH));ResourceSaver.save(ImageTexture.create_from_image(ih),"res://g/uH_%s.res"%f,ResourceSaver.FLAG_COMPRESS)
		var ch=D.chao;FileAccess.open("res://g/%s.json"%f,FileAccess.WRITE).store_string(JSON.stringify({"N":ch.N,"x0":ch.x0,"CEL":ch.CEL,"pier":ch.pier,"nos":ch.nos,"x":ch.x,"z":ch.z,"r":ch.r,"H":Array(p(ch.H).to_float32_array()),"isl":D.isl,"uni":D.uni,"cam":D.cam}))
	var mn=MultiMesh.new();mn.transform_format=MultiMesh.TRANSFORM_3D;mn.use_colors=true;mn.use_custom_data=true;mn.mesh=malhas.quad;mn.instance_count=int(S.nuvens[1]);mn.buffer=p(S.nuvens[0]).to_float32_array();mn.custom_aabb=AABB(Vector3(-2000,-200,-2000),Vector3(4000,800,4000));ResourceSaver.save(mn,"res://g/nuvens.res")
	print("montado");quit()
