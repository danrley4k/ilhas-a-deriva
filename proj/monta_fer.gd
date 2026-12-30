extends SceneTree
# o que vai na mão e o toco da árvore (dados/fer, feitos por ferramentas/gd/fer.js) -> res://g/fer/NOME_QUALIDADE.res. Mesma conta de monta_gente.gd
var B:PackedByteArray
func f32(o:float,n:int)->PackedFloat32Array:return B.slice(int(o),int(o)+n*4).to_float32_array()
# na própria cor: 9 é metal (brilha quando a arma é aprimorada), 10 é brasa (sh/brilho.gdshaderinc)
func marca(t:float)->float:return (9.0 if t>8.5 and t<9.5 or t>13.5 and t<14.5 else 10.0 if t>14.5 and t<15.5 else 0.0)*16.0/255.0
func faz(d:Dictionary,al:bool)->ArrayMesh:
	var n=int(d.v);var P=B.slice(int(d.P),int(d.P)+n*12).to_vector3_array();var N=B.slice(int(d.N),int(d.N)+n*12).to_vector3_array();var a=[];a.resize(Mesh.ARRAY_MAX);if n==0:return null
	for i in n:P[i]=(P[i]*4096.0).round()/4096.0;N[i]=(N[i]*256.0).round()/256.0 if N[i].is_finite() and N[i].length_squared()>.01 else Vector3.UP
	var S=B.slice(int(d.S),int(d.S)+n*4);var W=f32(d.W,n*4);var T=f32(d.T,n);var C=f32(d.C,n*3);var G=B.slice(int(d.G),int(d.G)+n);var c=PackedColorArray();c.resize(n);var bo=PackedInt32Array();bo.resize(n*4);var pe=PackedFloat32Array();pe.resize(n*4);var cu=PackedFloat32Array();if al:cu.resize(n*4)
	for i in n:
		# cor: o alfa diz a peça (pele, cabelo, camisa...); na peça, o vermelho diz quanto da cor dela vai no ponto. Fora dela, é a própria cor, como nas outras malhas
		c[i]=Color(C[i*3]/1.5,0,0,G[i]*16.0/255.0) if G[i] else Color(sqrt(clampf(C[i*3]/1.3,0,1)),sqrt(clampf(C[i*3+1]/1.3,0,1)),sqrt(clampf(C[i*3+2]/1.3,0,1)),marca(T[i]))
		var s=maxf(W[i*4]+W[i*4+1],1e-6)
		for j in 4:bo[i*4+j]=S[i*4+j] if j<2 else 0;pe[i*4+j]=W[i*4+j]/s if j<2 else 0.0
		if al:cu[i*4]=P[i].x;cu[i*4+1]=P[i].y;cu[i*4+2]=P[i].z;cu[i*4+3]=T[i]
	var x=B.slice(int(d.I),int(d.I)+int(d.i)*4).to_int32_array()
	for i in range(0,x.size(),3):var t=x[i+1];x[i+1]=x[i+2];x[i+2]=t
	a[Mesh.ARRAY_VERTEX]=P;a[Mesh.ARRAY_NORMAL]=N;a[Mesh.ARRAY_COLOR]=c;a[Mesh.ARRAY_BONES]=bo;a[Mesh.ARRAY_WEIGHTS]=pe;a[Mesh.ARRAY_INDEX]=x;var fl=0
	if al:a[Mesh.ARRAY_CUSTOM0]=cu;fl=Mesh.ARRAY_CUSTOM_RGBA_FLOAT<<Mesh.ARRAY_FORMAT_CUSTOM0_SHIFT
	var m=ArrayMesh.new();m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,a,[],{},fl);return m
# junta as pontas de ferro e de ouro no cabo de sempre
func soma(a:ArrayMesh,b:ArrayMesh)->ArrayMesh:
	var A=a.surface_get_arrays(0);var E=b.surface_get_arrays(0);var n=A[Mesh.ARRAY_VERTEX].size()
	for k in A.size():
		if A[k]==null or k==Mesh.ARRAY_INDEX:continue
		var x=A[k];x.append_array(E[k]);A[k]=x
	var ix=A[Mesh.ARRAY_INDEX];for i in E[Mesh.ARRAY_INDEX]:ix.append(i+n)
	A[Mesh.ARRAY_INDEX]=ix;var m=ArrayMesh.new();m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,A,[],{},Mesh.ARRAY_CUSTOM_RGBA_FLOAT<<Mesh.ARRAY_FORMAT_CUSTOM0_SHIFT if A[Mesh.ARRAY_CUSTOM0]!=null else 0);return m
func toco(d:Dictionary)->ArrayMesh:
	var n=int(d.v);var a=[];a.resize(Mesh.ARRAY_MAX);a[Mesh.ARRAY_VERTEX]=B.slice(int(d.P),int(d.P)+n*12).to_vector3_array();a[Mesh.ARRAY_NORMAL]=B.slice(int(d.N),int(d.N)+n*12).to_vector3_array();var C=f32(d.C,n*3);var c=PackedColorArray();c.resize(n)
	for i in n:c[i]=Color(sqrt(clampf(C[i*3]/1.3,0,1)),sqrt(clampf(C[i*3+1]/1.3,0,1)),sqrt(clampf(C[i*3+2]/1.3,0,1)),0)
	var x=B.slice(int(d.I),int(d.I)+int(d.i)*4).to_int32_array();for i in range(0,x.size(),3):var t=x[i+1];x[i+1]=x[i+2];x[i+2]=t
	a[Mesh.ARRAY_COLOR]=c;a[Mesh.ARRAY_INDEX]=x;var m=ArrayMesh.new();m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,a);return m
func _init()->void:
	var D=JSON.parse_string(FileAccess.get_file_as_string("res://../dados/fer.json"));B=FileAccess.get_file_as_bytes("res://../dados/fer.bin");DirAccess.make_dir_recursive_absolute("res://g/fer");var M={}
	for r in D.R:M["%s_%s"%[r.n,r.q]]=toco(r.d) if r.get("toco") else faz(r.d,r.q=="2")
	for q in 3:
		M["machado2_%d"%q]=soma(M["caboM_%d"%q],M["machado2_%d"%q])
		for k in[2,3]:M["picareta%d_%d"%[k,q]]=soma(M["caboP_%d"%q],M["picareta%d_%d"%[k,q]])
	for k in M:
		if not k.begins_with("cabo"):ResourceSaver.save(M[k],"res://g/fer/%s.res"%k,ResourceSaver.FLAG_COMPRESS);print("[f] ",k," ",M[k].surface_get_array_index_len(0)/3," ",M[k].get_aabb())
	quit()
