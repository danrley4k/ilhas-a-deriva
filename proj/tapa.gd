class_name Tapa extends RefCounted
# não desenhar o que está escondido atrás de parede da casa (pedido do dono, 30/12). Cada parede, piso de cima e telhado ganha uma folha que só o motor vê (occlusion culling): o que fica todo atrás dela nem vai para a placa.
# Na dúvida não esconde nada: vão de porta e janela, parede quebrada e o que ficou pontilhado para a pessoa ser vista (casas.fura).
# A muralha ficou de fora: medida aqui, tirava 4 desenhos em 490 (a câmera olha por cima dela e as plantas são grupos grandes)

static func folha(pai:Node3D,meio:Vector3,larg:float,alt:float,giro:float,L:Array)->void:
	var q:=QuadOccluder3D.new();q.size=Vector2(larg,alt)
	var n:=OccluderInstance3D.new();n.occluder=q;n.position=meio;n.rotation.y=giro;pai.add_child(n)
	var u:=Vector3(absf(cos(giro)),0,absf(sin(giro)))*larg;var cx:=AABB(meio-u/2-Vector3(0,alt/2,0),u+Vector3(0,alt,0))
	n.set_meta("cx",cx.grow(.2));n.set_meta("parede",true);L.append(n)

# as paredes da casa, das mesmas peças de onde sai a malha (lar.gd). p: [tipo, i, j, deitada, y, nível, andar, topo, estragada].
# Os pedaços cheios de cada parede [de u, até u, de altura, até altura], como o navegador a monta (larPassos): porta e janela só têm o que está em volta do vão.
# As folhas encostam umas nas outras: a menor fresta entre duas já deixa na tela tudo o que passa por ela, mesmo que a parede de verdade esteja fechada ali
static func pedacos(t:String,T:float)->Array:
	if t=="w":return[[0.0,3.0,0.0,T]]
	if T<2.3:return[]
	var r:=[[0.0,.75,0.0,T],[2.25,3.0,0.0,T]]
	if T>2.4:r.append([.75,2.25,2.23,T])
	if t=="j":r.append([.75,2.25,0.0,1.08])
	return r
static func casa(no:Node3D,L:Lar,bl:Array)->void:
	var F:=[]
	for p in L.W.values():
		if p[8]:continue
		var r:bool=p[3]!=0
		for v in pedacos(p[0],float(p[7])):
			var h:float=v[3]-v[2];if h<.1:continue
			var m:float=(v[0]+v[1])/2.0;var y:float=float(p[4])+v[2]+h/2
			var c:=Vector3(p[1]*3.0,y,p[2]*3.0+m) if r else Vector3(p[1]*3.0+m,y,p[2]*3.0)
			folha(no,c,v[1]-v[0],h,PI/2 if r else 0.0,F)
	# os pisos de cima (o teto de quem está embaixo), um dedo abaixo de onde se pisa
	for p in L.P.values():
		if p[6]<1 or float(L.dn.get(Lar.txt(p),100))<100.0:continue
		var c:=Vector3(p[1]*3.0+1.5,float(p[4])-.06,p[2]*3.0+1.5)
		var q:=QuadOccluder3D.new();q.size=Vector2(3.0,3.0)
		var n:=OccluderInstance3D.new();n.occluder=q;n.position=c;n.rotation.x=-PI/2;no.add_child(n)
		n.set_meta("cx",AABB(c-Vector3(1.5,.2,1.5),Vector3(3,.4,3)));F.append(n)
	# o telhado: a versão simples dele, que o motor já tem para ver de longe, um dedo abaixo
	var inteiro:bool=L.T.values().all(func(p):return float(L.dn.get(Lar.txt(p),100))>=100.0)
	for x in bl:
		if not inteiro or x.de<=0 or not is_instance_valid(x.n):continue
		for k in x.n.mesh.get_surface_count():
			var a=x.n.mesh.surface_get_arrays(k);var V:PackedVector3Array=a[Mesh.ARRAY_VERTEX];var I=a[Mesh.ARRAY_INDEX]
			if I==null or I.is_empty():I=PackedInt32Array(range(V.size()))
			var o:=ArrayOccluder3D.new();o.set_arrays(V,I)
			var n:=OccluderInstance3D.new();n.occluder=o;n.position.y=-.1;no.add_child(n);n.set_meta("cx",x.ab);F.append(n)
	no.set_meta("tp",F)

# a casa mudou quais blocos estão pontilhados: as folhas deles param de esconder
static func fura(o,uDe:=1.0)->void:
	if o.no==null or not o.no.has_meta("tp"):return
	var fu:=[];for x in o.bl:if x.f:fu.append(x.ab)
	for n in o.no.get_meta("tp"):
		var b:AABB=n.get_meta("cx");var on:=true
		# com uDe 2 só as paredes pontilham: o piso e o telhado seguem escondendo
		for a in(fu if uDe<1.5 or n.has_meta("parede") else []):
			if a.intersects(b):on=false;break
		if n.visible!=on:n.visible=on
