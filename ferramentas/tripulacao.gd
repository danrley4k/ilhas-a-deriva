extends SceneTree
# lê /tmp/tripul.bin (ferramentas/tripulacao.js) e grava em g/gente/t*.res só o que cada traje tem de diferente do corpo de sempre: as peças a mais e, em "tira", os triângulos do corpo que saem (mochila e o que o traje cobre). Quem junta é Pessoa.junta_tr
func _init()->void:
	var J=JSON.parse_string(FileAccess.get_file_as_string("/tmp/tripul.json"));var b=FileAccess.get_file_as_bytes("/tmp/tripul.bin")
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
		var no=str(r.n);var B=load("res://g/gente/%s%s.res"%[no.right(1),no[no.length()-4]]);if B.surface_get_array_index_len(0)!=int(r.nb)*3:printerr("ERROR: o corpo ",no," mudou: ",B.surface_get_array_index_len(0)/3," e não ",r.nb)
		var m=ArrayMesh.new();m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,A,[],{},fl);m.set_meta("tira",PackedInt32Array(r.tira));ResourceSaver.save(m,"res://g/gente/%s.res"%no,ResourceSaver.FLAG_COMPRESS)
	quit()
