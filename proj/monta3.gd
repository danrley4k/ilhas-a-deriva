extends SceneTree
# monta as malhas e as cenas de cada ilha (res://g/il/) com o que o conv3.py juntou em dados/pac3
var B:PackedByteArray
var S:Dictionary
func p(o)->PackedByteArray:return B.slice(int(o[0]),int(o[0])+int(o[1]))
func _init()->void:
	S=JSON.parse_string(FileAccess.get_file_as_string("res://dados/pac3.json"));B=FileAccess.get_file_as_bytes("res://dados/pac3.bin");DirAccess.make_dir_recursive_absolute("res://g/il")
	for f in DirAccess.get_files_at("res://g/il"):if not(f.begins_with("20_") or f.begins_with("21_") or f.begins_with("cv_")):DirAccess.remove_absolute("res://g/il/"+f)      # as das cavernas são do monta_cava.gd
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
		if a[Mesh.ARRAY_VERTEX].size()==0 or a[Mesh.ARRAY_INDEX].size()==0:print("vazia ",m.n)
		var q=ArrayMesh.new();q.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,a,[],{},fl);var n="res://g/il/%s.res"%m.n.trim_prefix("i_");ResourceSaver.save(q,n,ResourceSaver.FLAG_COMPRESS);q.take_over_path(n);malhas[m.n]=q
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
			if o.has("W"):var w=o.W;n.transform=Transform3D(Vector3(w[0],w[4],w[8]),Vector3(w[1],w[5],w[9]),Vector3(w[2],w[6],w[10]),Vector3(w[3],w[7],w[11]))
			var pai=R
			if o.get("g","")!="":
				if not gr.has(o.g):gr[o.g]=Node3D.new();gr[o.g].name=o.g;R.add_child(gr[o.g]);gr[o.g].owner=R
				pai=gr[o.g]
			pai.add_child(n,true);n.owner=R
		var ps=PackedScene.new();ps.pack(R);ResourceSaver.save(ps,"res://g/il/%s.scn"%f,ResourceSaver.FLAG_COMPRESS);R.free()
	FileAccess.open("res://g/ilhas.json",FileAccess.WRITE).store_string(JSON.stringify(S.info))
	var z=FileAccess.open_compressed("res://g/mundo.bin",FileAccess.WRITE,FileAccess.COMPRESSION_ZSTD);z.store_buffer(FileAccess.get_file_as_bytes("res://dados/mundo.bin"));z.close()
	print("montado ",S.il.size()," cenas");quit()
