extends SceneTree
# a árvore que cai: a mesma malha de perto, cortada na altura do toco, com a tampa do corte (corteG, no jogo do navegador). res://g/corte/TIPO_QUALIDADE.res
const H=.30;const RC={"palma":.205,"arvore":.265,"bordo":.26,"pinheiro":.215,"seca":.28}
const DE={"arvore":["arvore","arvore_4","arvore_8"],"bordo":["bordo","bordo_4","bordo_8"],"palma":["palma","palma_3","palma_6"],"pinheiro":["pinheiro","pinheiro_4","pinheiro_8"],"seca":["seca","seca_2","seca_4"]}
func _init()->void:
	DirAccess.make_dir_recursive_absolute("res://g/corte")
	for t in DE:for q in 4:
		var c="res://g/arv/%s_0.res"%t if q==3 else "res://g/il/%s.res"%DE[t][q];if not ResourceLoader.exists(c):c="res://g/%s.res"%DE[t][q]
		var m=corta(load(c),RC[t],[8,10,16,24][q],q==3);ResourceSaver.save(m,"res://g/corte/%s_%d.res"%[t,q],ResourceSaver.FLAG_COMPRESS);print("[c] ",t,q," ",m.surface_get_array_index_len(0)/3," ",m.get_aabb())
	quit()
func corta(m:ArrayMesh,R:float,M:int,ul:bool)->ArrayMesh:
	var A=m.surface_get_arrays(0);var P:PackedVector3Array=A[Mesh.ARRAY_VERTEX];var n0=P.size();var novo=PackedInt32Array();novo.resize(n0);novo.fill(-1);var ve=PackedInt32Array();var ix=PackedInt32Array();var I=A[Mesh.ARRAY_INDEX]
	for i in range(0,I.size(),3):
		if maxf(P[I[i]].y,maxf(P[I[i+1]].y,P[I[i+2]].y))<=H:continue
		for e in 3:
			var v=I[i+e];if novo[v]<0:novo[v]=ve.size();ve.append(v)
			ix.append(novo[v])
	# a tampa: miolo claro e a beirada da casca
	var cl=Color("e6cb98").srgb_to_linear();var es=Color("8a6c4a").srgb_to_linear();var cv=func(c):return Color(sqrt(c.r/1.3),sqrt(c.g/1.3),sqrt(c.b/1.3),1.0 if ul else 0.0)
	var tp=[];for i in M:
		var a=i*TAU/M;var b=(i+1)*TAU/M;var p=func(t,r):return Vector3(cos(t)*r,H,sin(t)*r)
		tp+=[[Vector3(0,H,0),cl],[p.call(b,R*.86),cl],[p.call(a,R*.86),cl],[p.call(a,R*.86),es],[p.call(b,R),es],[p.call(a,R),es],[p.call(a,R*.86),es],[p.call(b,R*.86),es],[p.call(b,R),es]]
	var o=[];o.resize(Mesh.ARRAY_MAX)
	for k in A.size():
		if A[k]==null or k==Mesh.ARRAY_INDEX:continue
		var s=A[k];var w=s.size()/n0;var x=s.duplicate();x.resize((ve.size()+tp.size())*w)
		for i in ve.size():for e in w:x[i*w+e]=s[ve[i]*w+e]
		for i in tp.size():
			var j=ve.size()+i
			match k:
				Mesh.ARRAY_VERTEX:x[j]=tp[i][0]
				Mesh.ARRAY_NORMAL:x[j]=Vector3.DOWN
				Mesh.ARRAY_COLOR:x[j]=cv.call(tp[i][1])
				Mesh.ARRAY_TEX_UV:x[j]=Vector2.ZERO
				Mesh.ARRAY_TANGENT:x[j*4]=1.0;x[j*4+1]=0.0;x[j*4+2]=0.0;x[j*4+3]=1.0
				_:for e in w:x[j*w+e]=(255 if ul and e==w-1 else 0)
		if k==Mesh.ARRAY_VERTEX:
			for i in ve.size():
				var v=x[i];if v.y<H:var r=Vector2(v.x,v.z).length();var f=R/r if r>R else 1.0;x[i]=Vector3(v.x*f,H,v.z*f)
		o[k]=x
	for i in tp.size():ix.append(ve.size()+i)
	o[Mesh.ARRAY_INDEX]=ix;var f=m.surface_get_format(0);var g=ArrayMesh.new();g.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,o,[],{},f&(Mesh.ARRAY_FORMAT_CUSTOM_MASK<<Mesh.ARRAY_FORMAT_CUSTOM0_SHIFT)|f&(Mesh.ARRAY_FLAG_COMPRESS_ATTRIBUTES));return g
