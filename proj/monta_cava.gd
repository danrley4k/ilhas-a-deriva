extends SceneTree
# as cavernas (depois de ferramentas/tira_cava.sh e orig/conv_cava.py):
# res://g/il/20_* e 21_* (os minérios, cenas de ilha como as outras), res://g/cav/ (a pedra, as chamas, o facho, o vão da boca e o mapinha) e res://g/cavas.{json,bin} (o chão e o que há dentro)
var B:PackedByteArray
var S:Dictionary
func p(o)->PackedByteArray:return B.slice(int(o[0]),int(o[0])+int(o[1]))
func _init()->void:
	minerios();interior();quit()
func minerios()->void:
	S=JSON.parse_string(FileAccess.get_file_as_string("res://dados/pac3c.json"));B=FileAccess.get_file_as_bytes("res://dados/pac3c.bin")
	var malhas={}
	for m in S.mesh:
		var a=[];a.resize(Mesh.ARRAY_MAX);a[Mesh.ARRAY_VERTEX]=p(m.P).to_vector3_array();if m.N:a[Mesh.ARRAY_NORMAL]=p(m.N).to_vector3_array()
		if m.C:
			var b=p(m.C);var c=PackedColorArray();c.resize(b.size()/4);for i in c.size():c[i]=Color8(b[i*4],b[i*4+1],b[i*4+2],b[i*4+3])
			a[Mesh.ARRAY_COLOR]=c
		a[Mesh.ARRAY_INDEX]=p(m.I).to_int32_array();var fl=0;var cu=0
		for e in m.E:
			var t={"u8":Mesh.ARRAY_CUSTOM_RGBA8_UNORM,"f3":Mesh.ARRAY_CUSTOM_RGB_FLOAT,"f4":Mesh.ARRAY_CUSTOM_RGBA_FLOAT}[e[0]]
			a[Mesh.ARRAY_CUSTOM0+cu]=p(e[1]) if e[0]=="u8" else p(e[1]).to_float32_array();fl|=t<<(Mesh.ARRAY_FORMAT_CUSTOM0_SHIFT+cu*Mesh.ARRAY_FORMAT_CUSTOM_BITS);cu+=1
		var q=ArrayMesh.new();q.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,a,[],{},fl)
		if m.n=="i_quad":malhas[m.n]=load("res://g/il/quad.res");continue
		var n="res://g/il/%s.res"%m.n;ResourceSaver.save(q,n,ResourceSaver.FLAG_COMPRESS);q.take_over_path(n);malhas[m.n]=q
	var mats={}
	var mat=func(n,Q):
		var k="res://g/%s.tres"%n;if not ResourceLoader.exists(k):k="res://g/%s_%s.tres"%[n,Q]
		if not mats.has(k):mats[k]=load(k)
		return mats[k]
	for f in S.il:
		var Q=f.substr(f.length()-2,1);var R=Node3D.new();R.name="il";var gr={}
		for o in S.il[f]:
			var n
			if o.t=="m":n=MeshInstance3D.new();n.mesh=malhas[o.m]
			else:
				n=MultiMeshInstance3D.new();var mm=MultiMesh.new();mm.transform_format=MultiMesh.TRANSFORM_3D;mm.use_colors=true;mm.use_custom_data=true;mm.mesh=malhas[o.m];mm.instance_count=int(o.q);mm.buffer=p(o.b).to_float32_array();n.multimesh=mm
			n.material_override=mat.call(o.mat,Q);n.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_SHADOWS_ONLY if o.som==2 else GeometryInstance3D.SHADOW_CASTING_SETTING_ON if o.som else GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
			if o.has("lo"):n.set_meta("lo",[o.lo,int(o.nv),int(o.get("gr",0))])
			if o.has("ix"):n.set_meta("ix",PackedInt32Array(o.ix))
			n.layers=int(o.get("lay",1));if o.has("no"):n.name=o.no
			if o.has("ate"):n.visibility_range_end=float(o.ate)
			var pai=R
			if o.get("g","")!="":
				if not gr.has(o.g):gr[o.g]=Node3D.new();gr[o.g].name=o.g;R.add_child(gr[o.g]);gr[o.g].owner=R
				pai=gr[o.g]
			pai.add_child(n,true);n.owner=R
		var ps=PackedScene.new();ps.pack(R);ResourceSaver.save(ps,"res://g/il/%s.scn"%f,ResourceSaver.FLAG_COMPRESS);R.free()
	print("minérios: ",S.il.size()," cenas")
# uma malha do interior. k: 0 pedra, 1 chama, 2 facho, 3 vão
func malha(m)->ArrayMesh:
	var k=int(m.k);var P=p(m.position).to_float32_array();var n=P.size()/3;var a=[];a.resize(Mesh.ARRAY_MAX);var fl=0
	a[Mesh.ARRAY_VERTEX]=p(m.position).to_vector3_array()
	var ix=p(m.ix).to_int32_array();for i in range(0,ix.size(),3):var t=ix[i+1];ix[i+1]=ix[i+2];ix[i+2]=t
	a[Mesh.ARRAY_INDEX]=ix
	if k==0:
		a[Mesh.ARRAY_NORMAL]=p(m.normal).to_vector3_array()
		# a cor vai em raiz (o escuro fica com mais degraus), e a luz em meias casas: passa de 1
		var C=p(m.color).to_float32_array();var c=PackedColorArray();c.resize(n)
		for i in n:c[i]=Color(sqrt(clampf(C[i*3]/1.3,0,1)),sqrt(clampf(C[i*3+1]/1.3,0,1)),sqrt(clampf(C[i*3+2]/1.3,0,1)),1)
		a[Mesh.ARRAY_COLOR]=c
		var L=p(m.aL).to_float32_array();var h=PackedByteArray();h.resize(n*8);for i in n*4:h.encode_half(i*2,L[i])
		a[Mesh.ARRAY_CUSTOM0]=h;fl=Mesh.ARRAY_CUSTOM_RGBA_HALF<<Mesh.ARRAY_FORMAT_CUSTOM0_SHIFT
	elif k==1:
		a[Mesh.ARRAY_CUSTOM0]=p(m.aC).to_float32_array();fl=Mesh.ARRAY_CUSTOM_RGB_FLOAT<<Mesh.ARRAY_FORMAT_CUSTOM0_SHIFT
	elif k==2:a[Mesh.ARRAY_TEX_UV]=p(m.uv).to_float32_array().to_byte_array().to_vector2_array()
	else:
		var C=p(m.color).to_float32_array();var c=PackedColorArray();c.resize(n);for i in n:c[i]=Color(C[i*3],C[i*3+1],C[i*3+2]).linear_to_srgb()
		a[Mesh.ARRAY_COLOR]=c
	var q=ArrayMesh.new();q.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,a,[],{},fl)
	if k==1:q.custom_aabb=q.get_aabb().grow(1.2)
	return q
func material(n:String,sh:String)->ShaderMaterial:
	var m=ShaderMaterial.new();m.shader=load("res://sh/%s.gdshader"%sh);var f="res://g/cav/%s.tres"%n;ResourceSaver.save(m,f);m.take_over_path(f);return m
func cena(L:Array,mts:Array,nome:String)->void:
	var R=Node3D.new();R.name="cava"
	for m in L:
		var k=int(m.k);var o=MeshInstance3D.new();o.mesh=malha(m);o.material_override=mts[k];o.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		# cada pedaço de pedra só é desenhado perto de quem joga (perto(), em caverna.js)
		if m.pc:o.visibility_range_end=66.0
		R.add_child(o,true);o.owner=R
	var ps=PackedScene.new();ps.pack(R);ResourceSaver.save(ps,"res://g/cav/%s.scn"%nome,ResourceSaver.FLAG_COMPRESS);R.free()
func interior()->void:
	var D=JSON.parse_string(FileAccess.get_file_as_string("res://dados/cavas.json"));B=FileAccess.get_file_as_bytes("res://dados/cavas.bin")
	DirAccess.make_dir_recursive_absolute("res://g/cav")
	var ch=material("chama","caverna_chama");var fa=material("facho","caverna_facho");var va=material("vao","caverna_vao");var info=[];var bin=PackedByteArray()
	var pd=[material("pedra0","caverna0"),material("pedra1","caverna1"),material("pedra2","caverna2")]
	for c in D.cavas:
		for q in 3:cena(c.q[q],[pd[q],ch,fa,va],"%d_%d"%[int(c.i),q])
		var im=Image.new();im.load_png_from_buffer(Marshalls.base64_to_raw(c.planta.get_slice(",",1)));var t=ImageTexture.create_from_image(im);ResourceSaver.save(t,"res://g/cav/planta_%d.res"%int(c.i),ResourceSaver.FLAG_COMPRESS)
		var d={"i":int(c.i),"id":c.id,"b":"cava","cava":true,"casa":false,"r":c.r,"T":c.T,"N":int(c.N),"x0":c.x0,"topo":c.topo,"sala":c.sala,"fundo":c.fundo,"tocha":c.tocha,"saida":c.saida,"ini0":c.ini0,"pl":c.pl,"obst":[],"pier":null,"forma":[0.0]}
		for k in ["H","D","Y"]:d[{"H":"H","D":"CD","Y":"Y"}[k]]=bin.size();bin.append_array(p(c[k]))
		info.append(d)
	cena(D.boca,[null,ch,fa,va],"boca")
	FileAccess.open("res://g/cavas.json",FileAccess.WRITE).store_string(JSON.stringify({"cavas":info,"bocas":D.bocas}))
	var z=FileAccess.open_compressed("res://g/cavas.bin",FileAccess.WRITE,FileAccess.COMPRESSION_ZSTD);z.store_buffer(bin);z.close()
	print("interior: ",info.size()," cavernas")
