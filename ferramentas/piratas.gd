extends SceneTree
# lê /tmp/piratas.bin (ferramentas/piratas.js) e grava os corpos em g/gente/p*.res, no mesmo formato dos outros, e as cores em g/piratas.json
func _init()->void:
	var J=JSON.parse_string(FileAccess.get_file_as_string("/tmp/piratas.json"));var b=FileAccess.get_file_as_bytes("/tmp/piratas.bin")
	for r in J.R:
		var n=int(r.v);var f=func(k,t):return b.slice(int(r[k]),int(r[k])+n*t*4)
		var v3=func(k):
			var a=f.call(k,3).to_float32_array();var o=PackedVector3Array();o.resize(n);for i in n:o[i]=Vector3(a[i*3],a[i*3+1],a[i*3+2])
			return o
		var A=[];A.resize(Mesh.ARRAY_MAX);A[Mesh.ARRAY_VERTEX]=v3.call("P");A[Mesh.ARRAY_NORMAL]=v3.call("N");var c=f.call("C",4).to_float32_array();var C=PackedColorArray();C.resize(n);for i in n:C[i]=Color(c[i*4],c[i*4+1],c[i*4+2],c[i*4+3])
		A[Mesh.ARRAY_COLOR]=C;A[Mesh.ARRAY_BONES]=f.call("S",4).to_int32_array();A[Mesh.ARRAY_WEIGHTS]=f.call("W",4).to_float32_array();A[Mesh.ARRAY_INDEX]=b.slice(int(r.I),int(r.I)+int(r.i)*4).to_int32_array();var fl=0
		if str(r.n).ends_with("2"):
			var t=f.call("T",1).to_float32_array();var o=PackedFloat32Array();o.resize(n*4);for i in n:var p=A[Mesh.ARRAY_VERTEX][i];o[i*4]=p.x;o[i*4+1]=p.y;o[i*4+2]=p.z;o[i*4+3]=t[i]
			A[Mesh.ARRAY_CUSTOM0]=o;fl=Mesh.ARRAY_CUSTOM_RGBA_HALF<<Mesh.ARRAY_FORMAT_CUSTOM0_SHIFT;var h=PackedByteArray();h.resize(n*8);for i in n*4:h.encode_half(i*2,o[i])
			A[Mesh.ARRAY_CUSTOM0]=h
		var m=ArrayMesh.new();m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,A,[],{},fl);ResourceSaver.save(m,("res://g/%s.res" if str(r.n).begins_with("fer/") else "res://g/gente/%s.res")%r.n,ResourceSaver.FLAG_COMPRESS)
	var o=FileAccess.open("res://g/piratas.json",FileAccess.WRITE);o.store_string(JSON.stringify(J.pic));o.close();quit()
