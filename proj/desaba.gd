class_name Desaba extends Node3D
# parede que cai (desaba e caiPar, em jogo.js): a peça destruída se parte em blocos com as cores do nível dela, que caem para fora, batem, assentam e somem no chão. O que se apoiava nela cai junto. É só cena
var jogo
# cores por nível do material (MADN, PISN, TELN e PEDC, em jogo.js)
const PAR=[["#cb965e","#b9834d","#d5a469"],["#a9794c","#94663f","#b98856"],["#e3bf8c","#d9b27c","#ecca9b"],["#a9a294","#9a9486","#b5afa1"],["#b5523a","#a9a294","#a64733"],["#a5352b","#982d25","#b23e33"]]
const PISO=[["#c9a071","#b88f60","#d2ad80"],["#c9a071","#b88f60","#d2ad80"],["#dcb886","#d0a973","#e4c494"],["#a8a396","#9a9588","#b3ae9f"],["#ab6a4c","#9c5d41","#b87759"],["#d9b968","#cda951","#e3c77c"]]
const TETO=[["#e0bc6c","#d3ab58","#e9ca80"],["#e0bc6c","#d3ab58","#e9ca80"],["#a86f42","#9a6238","#b57c4d"],["#5f4a3c","#54402f","#6b5546"],["#4a5763","#3f4b56","#56646f"],["#6f625c","#625650","#7c6e67"]]
var vivos:=[];var ult:={}      # ult: por ilha, quando caiu a última, para saber que o que sumir logo depois caiu junto
static var BX:={}
static func _bloco(t:Vector3,cor:Color)->ArrayMesh:
	var k:="%s%s"%[t.snappedf(.05),cor.to_html(false)]
	if not BX.has(k):
		var b:=BoxMesh.new();b.size=t.snappedf(.05);var a:=b.get_mesh_arrays();var n:int=a[Mesh.ARRAY_VERTEX].size();var c:=PackedColorArray();c.resize(n);var u:=PackedVector2Array();u.resize(n)
		# cada face um tiquinho diferente, para as quinas aparecerem
		for i in n:
			var nm:Vector3=a[Mesh.ARRAY_NORMAL][i];var s:float=1.0-.10*absf(nm.x)-.05*absf(nm.z);c[i]=Color(cor.r*s,cor.g*s,cor.b*s,0.0)
		a[Mesh.ARRAY_COLOR]=c;a[Mesh.ARRAY_TEX_UV]=u;var m:=ArrayMesh.new();m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,a);BX[k]=m
	return BX[k]
static func _meio(I,p:Array)->Vector3:
	var na:bool=p[0] in["w","d","j"]
	return Vector3(I.x+p[1]*3.0+((0.0 if p[3] else 1.5) if na else 1.5),p[4]-I.sink,I.z+p[2]*3.0+((1.5 if p[3] else 0.0) if na else 1.5))
func _chao(I,x:float,z:float,teto:float)->float:
	var h:float=jogo.M.chao(x,z)
	for a in 3:
		var q=I.lar.P.get(I.lar.ch(I.lar.cel(x-I.x),I.lar.cel(z-I.z),a))
		if q!=null and q[4]-I.sink<teto:h=maxf(h,q[4]-I.sink)
	return maxf(h,-.6)
# chamada pela pancada que acabou com a peça (piratas.racha)
func cai(I,p:Array)->void:
	ult[I.i]=[jogo.uT,Lar.txt(p),4 if int(jogo.cfg.q)>0 else 2]
	_solta(I,p,true)
# chegaram as peças novas: o que sumiu junto da que quebrou cai também
func confere(d:Dictionary)->void:
	var i:=int(d.i);var u=ult.get(i);if u==null or jogo.uT-u[0]>3.0:return
	var I=jogo.M.L[i];if I.lar==null:return
	var fica:={}
	for q in (d.get("l") if d.get("l") is Array else []):
		var e:=[str(q[0]),int(q[1]),int(q[2]),int(q[3]),float(q[4]),1,int(q[6]) if q.size()>6 and q[6]!=null else 0];fica[Lar.txt(e)]=true
	var resta:int=u[2]
	for e in I.lar.l:
		if resta<=0:break
		var k:=Lar.txt(e)
		if k!=u[1] and not fica.has(k):resta-=1;_solta(I,e,false)
	ult.erase(i)
func _solta(I,p:Array,inteiro:bool)->void:
	var q:=clampi(int(jogo.cfg.q),0,2);var t:String=p[0];var na:bool=t in["w","d","j"];var m:=_meio(I,p)
	if Vector2(m.x-jogo.pos.x,m.z-jogo.pos.z).length()>55:return
	var total:=0;for o in vivos:total+=o.P.size()
	var sobra:int=[12,18,30][q]-total;if sobra<1:return
	var nv:=clampi(int(p[5]),0,5);var cores:Array=(PAR if na else TETO if t=="t" else PISO)[nv]
	var cx:=Vector2.ZERO;for e in I.lar.l:var c:=_meio(I,e);cx+=Vector2(c.x,c.z)
	cx/=maxf(1.0,I.lar.l.size())
	var nc:=3 if q>0 and inteiro else 2;var nl:=3 if inteiro and q>1 else 2
	var fora:=Vector2.ZERO;if na:fora=Vector2(signf(m.x-cx.x),0) if p[3] else Vector2(0,signf(m.z-cx.y))
	var G:={"t":0.0,"d":9.0+randf()*3,"P":[],"po":Color("#cbb690" if nv<=2 else "#b9b3a6"),"nv":nv}
	for a in nc:
		for b in nl:
			if sobra<1:break
			var tam:Vector3;var ini:Vector3
			var u:=(a+.5)/nc*3.0-1.5;var v:=(b+.5)/nl
			if na:
				var alt_:float=minf(float(p[7]),Lar.ALTURA)
				tam=Vector3(.22,alt_/nl*.94,3.0/nc*.94) if p[3] else Vector3(3.0/nc*.94,alt_/nl*.94,.22)
				ini=m+(Vector3(0,v*alt_,u) if p[3] else Vector3(u,v*alt_,0))
			else:
				tam=Vector3(3.0/nc*.94,.16,3.0/nl*.94);ini=m+Vector3(u,.1 if t=="t" else -.08,(b+.5)/nl*3.0-1.5)
			var al:float=(.35+(ini.y-m.y)*.62+randf()*.5) if na else .3*randf()
			var x1:float=ini.x+fora.x*al*(.8+randf()*.5)+(randf()-.5)*1.1;var z1:float=ini.z+fora.y*al*(.8+randf()*.5)+(randf()-.5)*1.1
			var y1:float=_chao(I,x1,z1,m.y+(-2.8 if t=="t" else .3))+(.12 if na else .10)+.14*randf()
			var n:=MeshInstance3D.new();n.mesh=_bloco(tam,Color(cores[randi()%cores.size()]));n.material_override=Obras.ht(q);n.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;n.position=ini;add_child(n)
			var gir:=Vector3((randf()-.5)*.8,(randf()-.5)*1.5,(randf()-.5)*.8)
			if na:
				if p[3]:gir=Vector3((randf()-.5)*.3,(randf()-.5)*1.7,-fora.x*(PI/2+(randf()-.5)*.45))
				else:gir=Vector3(fora.y*(PI/2+(randf()-.5)*.45),(randf()-.5)*1.7,(randf()-.5)*.3)
			G.P.append({"n":n,"a":ini,"b":Vector3(x1,y1,z1),"at":(b*.05 if na else .08*randf()),"T":sqrt(2*maxf(.05,ini.y-y1)/8.6)+.10,"r":gir,"po":false});sobra-=1
	if G.P.size():vivos.append(G)
func limpa()->void:
	for o in vivos:
		for e in o.P:e.n.queue_free()
	vivos.clear();ult.clear()
func _process(dt:float)->void:
	if vivos.is_empty():return
	if jogo.estado=="inicio":limpa();return
	dt=minf(dt,.05)
	for i in range(vivos.size()-1,-1,-1):
		var o=vivos[i];o.t+=dt
		if o.t>o.d+2.2:
			for e in o.P:e.n.queue_free()
			vivos.remove_at(i);continue
		var so:=Mundo.ss(0,2.2,o.t-o.d)
		for e in o.P:
			var t:float=o.t-e.at;if t<0:continue
			var k:=minf(1.0,t/e.T);var c:float=t-e.T;var v:=k*k;var b:float=.13*absf(sin(minf(PI*2,c*11)))*exp(-c*5) if c>0 else 0.0
			var A:Vector3=e.a;var B:Vector3=e.b
			e.n.position=Vector3(lerpf(A.x,B.x,k),lerpf(A.y,B.y,v)+b-so*.7,lerpf(A.z,B.z,k));e.n.rotation=e.r*(k*(.25+.75*k))
			if k==1.0 and not e.po:
				e.po=true;var D:=Vector2(B.x-jogo.pos.x,B.z-jogo.pos.z).length()
				if D<45:
					var q:=clampi(int(jogo.cfg.q),0,2);var n:int=[1,2,3][q];var ag=jogo.br.ag
					ag.solta(B.x,B.y,B.z,o.po,n,{"k":0,"e":1.1,"f":1.5,"vy":.7,"g":-.5,"s":.20,"c":1.8,"v":1.2,"a":.75})
					ag.solta(B.x,B.y+.1,B.z,Color("#8f897d" if o.nv>2 else "#a8713f"),n,{"e":.8,"f":2.0,"vy":2.2,"g":-9,"s":.05,"v":.7})
					if D<12:jogo.br.tremor=maxf(jogo.br.tremor,.10*(1-D/12))
