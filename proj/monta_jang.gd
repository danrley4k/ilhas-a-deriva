extends SceneTree
# a jangada simples dos outros jogadores (dados/jang) -> res://g/jang_COR_VELA.res
func _init()->void:
	var D=JSON.parse_string(FileAccess.get_file_as_string("res://../dados/jang.json"));var B=FileAccess.get_file_as_bytes("res://../dados/jang.bin")
	for r in D.R:
		var n=int(r.n);var a=[];a.resize(Mesh.ARRAY_MAX);var f=func(o,t):return B.slice(int(o),int(o)+n*t)
		a[Mesh.ARRAY_VERTEX]=f.call(r.P,12).to_vector3_array();a[Mesh.ARRAY_NORMAL]=f.call(r.N,12).to_vector3_array();var C=f.call(r.C,12).to_float32_array();var c=PackedColorArray();c.resize(n);for i in n:c[i]=Color(sqrt(clampf(C[i*3]/1.3,0,1)),sqrt(clampf(C[i*3+1]/1.3,0,1)),sqrt(clampf(C[i*3+2]/1.3,0,1)),0)
		a[Mesh.ARRAY_COLOR]=c;var x=B.slice(int(r.I),int(r.I)+int(r.i)*4).to_int32_array();for i in range(0,x.size(),3):var t=x[i+1];x[i+1]=x[i+2];x[i+2]=t
		a[Mesh.ARRAY_INDEX]=x;var m=ArrayMesh.new();m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,a);ResourceSaver.save(m,"res://g/jang_%d_%d.res"%[int(r.s),int(r.v)],ResourceSaver.FLAG_COMPRESS)
	print("jangadas ",D.R.size());quit()
