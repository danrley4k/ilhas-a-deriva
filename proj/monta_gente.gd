extends SceneTree
# os corpos (dados/gente, feitos por ferramentas/gd/gente.js) -> res://g/gente/: base por homem ou mulher e qualidade, e uma cabeça por corte e chapéu
var B:PackedByteArray
func f32(o:float,n:int)->PackedFloat32Array:return B.slice(int(o),int(o)+n*4).to_float32_array()
func faz(d:Dictionary,al:bool)->ArrayMesh:
	var n=int(d.v);var P=B.slice(int(d.P),int(d.P)+n*12).to_vector3_array();var N=B.slice(int(d.N),int(d.N)+n*12).to_vector3_array();var a=[];a.resize(Mesh.ARRAY_MAX);if n==0:return null
	for i in n:P[i]=(P[i]*4096.0).round()/4096.0;N[i]=(N[i]*256.0).round()/256.0 if N[i].is_finite() and N[i].length_squared()>.01 else Vector3.UP
	var S=B.slice(int(d.S),int(d.S)+n*4);var W=f32(d.W,n*4);var T=f32(d.T,n);var C=f32(d.C,n*3);var G=B.slice(int(d.G),int(d.G)+n);var c=PackedColorArray();c.resize(n);var bo=PackedInt32Array();bo.resize(n*4);var pe=PackedFloat32Array();pe.resize(n*4);var cu=PackedFloat32Array();if al:cu.resize(n*4)
	for i in n:
		# cor: o alfa diz a peça (pele, cabelo, camisa...); na peça, o vermelho diz quanto da cor dela vai no ponto. Fora dela, é a própria cor, como nas outras malhas
		c[i]=Color(C[i*3]/1.5,0,0,G[i]*16.0/255.0) if G[i] else Color(sqrt(clampf(C[i*3]/1.3,0,1)),sqrt(clampf(C[i*3+1]/1.3,0,1)),sqrt(clampf(C[i*3+2]/1.3,0,1)),0)
		var s=maxf(W[i*4]+W[i*4+1],1e-6)
		for j in 4:bo[i*4+j]=S[i*4+j] if j<2 else 0;pe[i*4+j]=W[i*4+j]/s if j<2 else 0.0
		if al:cu[i*4]=P[i].x;cu[i*4+1]=P[i].y;cu[i*4+2]=P[i].z;cu[i*4+3]=T[i]
	var x=B.slice(int(d.I),int(d.I)+int(d.i)*4).to_int32_array()
	for i in range(0,x.size(),3):var t=x[i+1];x[i+1]=x[i+2];x[i+2]=t
	a[Mesh.ARRAY_VERTEX]=P;a[Mesh.ARRAY_NORMAL]=N;a[Mesh.ARRAY_COLOR]=c;a[Mesh.ARRAY_BONES]=bo;a[Mesh.ARRAY_WEIGHTS]=pe;a[Mesh.ARRAY_INDEX]=x;var fl=0
	if al:a[Mesh.ARRAY_CUSTOM0]=cu;fl=Mesh.ARRAY_CUSTOM_RGBA_FLOAT<<Mesh.ARRAY_FORMAT_CUSTOM0_SHIFT
	var m=ArrayMesh.new();m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,a,[],{},fl);return m
func _init()->void:
	var D=JSON.parse_string(FileAccess.get_file_as_string("res://../dados/gente.json"));B=FileAccess.get_file_as_bytes("res://../dados/gente.bin");DirAccess.make_dir_recursive_absolute("res://g/gente");var t=0
	for r in D.R:
		var al=r.q=="2";ResourceSaver.save(faz(r.base,al),"res://g/gente/%s%d.res"%[r.q,int(r.f)],ResourceSaver.FLAG_COMPRESS)
		for v in r.v:ResourceSaver.save(faz(v[2],al),"res://g/gente/%s%d_%d.res"%[r.q,int(r.f),int(v[0])+32*int(v[1])],ResourceSaver.FLAG_COMPRESS);t+=1
	FileAccess.open("res://g/gente.json",FileAccess.WRITE).store_string(JSON.stringify({"cor":D.VCOR,"cha":D.CHAPEU,"lim":D.VLIM,"corte":D.VCORTE,"ncha":D.VCHA,"nome":D.VNOME,"cores":D.CORES}))
	print("gente ",t);quit()
