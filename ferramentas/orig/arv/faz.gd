extends SceneTree
# junta os pontos de base.py em malhas do Godot: arv/*.bin -> g/arv/*.res
func _init():
	DirAccess.make_dir_recursive_absolute("res://g/arv")
	for n in OS.get_cmdline_user_args():
		var f=FileAccess.open("/tmp/arv/%s.bin"%n,FileAccess.READ);var q=f.get_32();var t=f.get_32()
		var v=f.get_buffer(q*12).to_float32_array();var no=f.get_buffer(q*12).to_float32_array();var c=f.get_buffer(q*4);var k=f.get_buffer(q*4);var uv=f.get_buffer(q*8).to_float32_array();var ix=f.get_buffer(t*4).to_int32_array()
		var A=[];A.resize(Mesh.ARRAY_MAX);var V=PackedVector3Array();var N=PackedVector3Array();var C=PackedColorArray();var U=PackedVector2Array()
		for i in q:V.append(Vector3(v[i*3],v[i*3+1],v[i*3+2]));N.append(Vector3(no[i*3],no[i*3+1],no[i*3+2]));C.append(Color8(c[i*4],c[i*4+1],c[i*4+2],c[i*4+3]));U.append(Vector2(uv[i*2],uv[i*2+1]))
		A[Mesh.ARRAY_VERTEX]=V;A[Mesh.ARRAY_NORMAL]=N;A[Mesh.ARRAY_COLOR]=C;A[Mesh.ARRAY_TEX_UV]=U;A[Mesh.ARRAY_CUSTOM0]=k;A[Mesh.ARRAY_INDEX]=ix
		var m=ArrayMesh.new();m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,A,[],{},Mesh.ARRAY_CUSTOM_RGBA8_UNORM<<Mesh.ARRAY_FORMAT_CUSTOM0_SHIFT)
		ResourceSaver.save(m,"res://g/arv/%s.res"%n,ResourceSaver.FLAG_COMPRESS);print("[f] ",n," ",q," pontos ",t/3," tri ",m.get_aabb().size)
	quit()
