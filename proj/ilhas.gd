class_name Ilhas extends Node3D
# as ilhas na tela: cada uma tem o modelo de perto (árvore por árvore) e o de longe (grupo M, do meio, e F, do fundo)
var jogo;var M:Mundo;var Q:=1;var modo:=-1;var pre:={}      # pre: cenas já lidas
class No extends RefCounted:
	var I;var raiz:Node3D;var longe:Node3D;var perto:Node3D;var fase:=-1;var mapa:={};var pede:="";var vindo:=false
var nos:={}
static func cam(id:int,q:int,p:bool)->String:return "res://g/il/%d_%d%s.scn"%[id,q,"p" if p else "l"]
func lista(perto_de:Vector3)->Array:
	var r=[]
	for I in M.L:
		if I.m:
			r.append(cam(I.id,Q,false));if dist(I,perto_de)<LON() and(I.i==jogo.minha or not jogo.em_casa(perto_de)):r.append(cam(I.id,Q,true))
	return r
# a ilha completa começa a ser montada esses metros antes de aparecer, por partes. Quem está na própria ilha (até a ponta do píer) vê as vizinhas no modelo de longe: elas só carregam quando a pessoa sai para o mar (pedido do dono, 29/12: no píer, na Ultra, a vizinha entrava de uma vez e a tela caía para 46)
const ANTES=75.0
static func dist(I,p:Vector3)->float:return Vector2(p.x-I.x,p.z-I.z).length()-I.m.r
# até onde a ilha é a completa, com cada planta. Com a barra de distância acima de 100% só cresce até onde o capim aparece: além disso, a de longe é igual aos olhos e tem 20 vezes menos triângulos
func LON()->float:
	var b=95.0 if Q==0 else 120.0;var k=jogo.kD();return b*maxf(k,.5) if k<1 else maxf(b,minf(jogo.capim_ate(),150.0)+10.0) if not jogo.ultra() else 150.0
func LON2()->float:return maxf(170.0,380.0*jogo.pxd())
func some()->float:return 430.0 if Q==0 else 545.0
func cena(c:String)->Node3D:
	if not pre.has(c):pre[c]=load(c)
	return pre[c].instantiate()
func tira(i:int)->void:
	if nos.has(i):larga(nos[i]);nos[i].raiz.queue_free();nos.erase(i)
func limpa()->void:
	for i in nos.keys():tira(i)
	pre.clear();pic.clear()
func poe(I)->void:
	tira(I.i)
	if I.m==null:return
	var n=No.new();n.I=I;n.raiz=Node3D.new();n.raiz.position=Vector3(I.x,-I.sink,I.z);n.longe=cena(cam(I.id,Q,false));n.raiz.add_child(n.longe);add_child(n.raiz);nos[I.i]=n;if I.pmS!="":jogo.md.monta(I)
	# a caverna por dentro (pedra, tochas e fachos de luz) e, na Ilha do Abismo, a boca dela
	if I.m.get("cava",false):n.raiz.add_child(cena("res://g/cav/%d_%d.scn"%[I.id,Q]))
	elif I.m.get("boca")!=null:var b:=cena("res://g/cav/boca.scn");b.position=Vector3(I.m.boca[0],1.55,I.m.boca[1]);b.rotation.y=float(I.m.boca[2]);n.raiz.add_child(b)
	# o píer e o baú fazem parte da ilha de quem mora nela
# grupos de plantas em pedaços menores: a placa só recebe o pedaço que aparece na tela. Divide ao meio, pelo lado maior, enquanto o pedaço tiver muito triângulo. As plantas mostradas são as mesmas de antes
var pic:={}
func pica(r:Node3D,k:Node)->void:
	if not(k is MultiMeshInstance3D and k.has_meta("lo")) or k.cast_shadow==GeometryInstance3D.SHADOW_CASTING_SETTING_SHADOWS_ONLY:return
	var mm:MultiMesh=k.multimesh
	if not pic.has(mm):pic[mm]=corta(mm,k.get_meta("lo"),k.get_meta("ix") if k.has_meta("ix") else null)
	var P=pic[mm];if P==null:return
	var lo=k.get_meta("lo")
	for p in P:
		var o=MultiMeshInstance3D.new();o.multimesh=p[0];o.material_override=k.material_override;o.cast_shadow=k.cast_shadow;o.layers=k.layers;o.transform=k.transform;o.set_meta("lo",[lo[0],lo[1],0]);if p[1]!=null:o.set_meta("ix",p[1])
		r.add_child(o)
	r.remove_child(k);k.queue_free()
func corta(mm:MultiMesh,lo:Array,ix):
	var n=jogo.quantas(lo,mm.instance_count);var tr=mm.mesh.surface_get_array_index_len(0)/3
	if mm.mesh.resource_path.begins_with("res://g/arv/"):tr=20000      # os três modelos têm de ser divididos do mesmo jeito
	var lim=2400 if jogo.ultra() else 900      # na Ultra há tanta planta que pedaço pequeno viraria peça demais para o processador
	if n*tr<lim*1.5 or n<4:return null
	var bf=mm.buffer;var w=bf.size()/mm.instance_count;var P=[];var pilha=[range(n)]
	while pilha.size():
		var l=pilha.pop_back();var a=Vector2(1e9,1e9);var b=-a
		for i in l:var v=Vector2(bf[i*w+3],bf[i*w+11]);a=a.min(v);b=b.max(v)
		var d=b-a
		if l.size()*tr>lim and l.size()>3 and maxf(d.x,d.y)>4.0:
			var e=3 if d.x>d.y else 11;var m=(a.x+b.x)/2 if d.x>d.y else (a.y+b.y)/2;var A=[];var B=[]
			for i in l:
				if bf[i*w+e]<m:A.append(i)
				else:B.append(i)
			pilha.append(A);pilha.append(B);continue
		var q=MultiMesh.new();q.transform_format=MultiMesh.TRANSFORM_3D;q.use_colors=mm.use_colors;q.use_custom_data=mm.use_custom_data;q.mesh=mm.mesh;q.instance_count=l.size();var f=PackedFloat32Array();var x=PackedInt32Array()
		for i in l:
			f.append_array(bf.slice(i*w,i*w+w));if ix!=null:x.append(ix[i])
		q.buffer=f;P.append([q,x if ix!=null else null])
	return P if P.size()>1 else null
# a ilha de perto entra aos poucos, um pedaço por quadro (vem), e só aparece quando está inteira; até lá fica a de longe. ja: tudo agora, atrás da tela de carregar
var vem:=[]
func larga(n:No)->void:
	pdV=true
	for i in range(vem.size()-1,-1,-1):if vem[i].n==n:vem[i].p.free();vem.remove_at(i)
	n.vindo=false
# ───────── as árvores da Ultra: as da ilha pronta saem, e entram as novas no mesmo lugar (ferramentas/orig/arv: palma.py e os outros). São três tamanhos, de perto, do meio e de longe, e uma para a sombra
const ARV={"palma_6":["palma",0],"palma_7":["palma",1],"palmaS":["palma",3],"cocos":["cocos",0],"arvore_8":["arvore",0],"arvore_9":["arvore",1],"arvoreS":["arvore",3],"bordo_8":["bordo",0],"bordo_9":["bordo",1],"bordoS":["bordo",3],"pinheiro_8":["pinheiro",0],"pinheiro_9":["pinheiro",1],"pinheiroS":["pinheiro",3],"seca_4":["seca",0],"seca_5":["seca",1],"secaS":["seca",3]}
# de cada tipo: o meio da copa, quanto ela balança, a cera da folha e a casca
const ARM={"palma":[Vector3(1.24,5.6,0),1.0,1.0,"casca"],"cocos":[Vector3(1.24,5.6,0),1.0,1.0,"casca"],"arvore":[Vector3(0,3.8,0),.45,.30,"casca2"],"bordo":[Vector3(0,3.86,0),.45,.35,"casca2"],"pinheiro":[Vector3(0,3,0),.30,.25,"casca2"],"seca":[Vector3(0,2.6,0),.14,0.0,"casca2"]}
static var AM={}
static func arv_m(n:String)->Mesh:
	if AM.has(n):return AM[n]
	# a distância de troca de modelo é medida do meio da caixa da malha: todas do mesmo tipo levam a mesma caixa. Com caixas diferentes sobrava um lugar em que nenhuma aparecia, e o coqueiro piscava (0.8.9)
	var f=n.get_slice("_",0);var L=[];var A=AABB();for i in 4:
		var c="res://g/arv/%s_%d.res"%[f,i];if ResourceLoader.exists(c):var m:ArrayMesh=load(c);L.append(m);AM["%s_%d"%[f,i]]=m;var a=m.get_aabb();A=a if L.size()==1 else A.merge(a)
	for m in L:m.custom_aabb=A
	return AM[n]
static func arv_mt(f:String)->ShaderMaterial:
	var k="mt "+f
	if not AM.has(k):
		var m:ShaderMaterial=load("res://g/arv_3.tres").duplicate();var a=ARM[f];m.set_shader_parameter("cen",a[0]);m.set_shader_parameter("mole",a[1]);m.set_shader_parameter("brilho",a[2]);m.set_shader_parameter("uCa",Ondas.foto(a[3]));AM[k]=m
	return AM[k]
func arvores(p:Node3D)->void:
	if not jogo.ultra():return
	for k in p.get_children():
		if not k is MultiMeshInstance3D or k.multimesh==null or k.multimesh.mesh==null:continue
		var a=ARV.get(k.multimesh.mesh.resource_path.get_file().get_basename());if a==null:continue
		var b:MultiMesh=k.multimesh.duplicate();b.mesh=arv_m("%s_%d"%a);k.multimesh=b;k.material_override=arv_mt(a[0])
		if a[0]=="cocos":k.set_meta("lo",["coco",0,0])
		if a[1]==1:
			var o:MultiMeshInstance3D=k.duplicate();o.multimesh=b.duplicate();o.multimesh.mesh=arv_m(a[0]+"_2");o.set_meta("lo",["arv",2,0]);k.add_sibling(o)
func aproxima(n:No,ja:=false)->void:
	if n.perto or n.vindo and not ja:return
	larga(n);var p=cena(cam(n.I.id,Q,true));p.visible=false;arvores(p);var e={"n":n,"p":p,"l":p.get_children(),"i":0,"e":0};n.vindo=true
	if ja:
		while not passo(e):pass
	else:vem.append(e)
# um passo da montagem; true quando acabou
func passo(e:Dictionary)->bool:
	var n:No=e.n
	if e.i<e.l.size():pica(e.p,e.l[e.i]);e.i+=1;return false
	e.e+=1
	match e.e:
		1:n.raiz.add_child(e.p);return false
		2:
			e.m={}
			for k in e.p.get_children():
				if k.has_meta("ix"):
					var x=k.get_meta("ix");for j in x.size():
						if x[j]>=0:
							if not e.m.has(x[j]):e.m[x[j]]=[]
							e.m[x[j]].append([k,j])
			return false
		3:
			var k=int(e.get("k",0));jogo.lod_de(e.p,false,k,k+90);e.k=k+90;if e.k<e.p.get_child_count():e.e=2
			return false
	jogo.fiz("%s entrou completa"%jogo.lugar(n.I));n.perto=e.p;n.mapa=e.m;n.vindo=false;bau(n);sombras(n.perto)
	if n.I.pmS!="":jogo.md.monta(n.I)
	for p in n.I.vivo.size():if not n.I.vivo[p]:mostra(n,p,false)
	if n.I.lar or n.I.cap.size() or jogo.pas.tem(n.I):jogo.cs.capim(n.I)
	if jogo.cs.ob_.ob.has(n.I.i):jogo.cs.ob_.fabrica(jogo.cs.ob_.ob[n.I.i])
	if n.I.sl!=null:jogo.cav.refaz(n.I)
	n.perto.visible=false;tq=0;pdV=true;return true
# o baú da ilha: quem acabou de chegar ainda não tem (u 0), e o dono pode mudar ele de lugar (u: x, z, giro, andar)
func bau(n:No)->void:
	var b=n.perto.get_node_or_null("bau");var t=n.perto.get_node_or_null("tampa");if b==null or t==null:return
	var u=n.I.d.get("u") if n.I.d!=null else null;var on=not(u is float and u==0);b.visible=on;t.visible=on
	if on and u is Array and u.size()>2:
		if n.I.bauL:u=[n.I.bauL[0],n.I.bauL[2],n.I.bauL[3]]
		var G=Transform3D(Basis(Vector3.UP,float(u[2])).scaled(Vector3.ONE*1.12),Vector3(u[0],(float(n.I.bauL[1]) if n.I.bauL else n.I.altura(n.I.x+float(u[0]),n.I.z+float(u[1]))),u[1]));b.transform=G;t.transform=G*Transform3D(Basis.IDENTITY,Vector3(0,.66,-.4))
func sombras(r:Node3D)->void:
	for k in r.get_children():
		if k is GeometryInstance3D and k.cast_shadow==GeometryInstance3D.SHADOW_CASTING_SETTING_SHADOWS_ONLY or k.name.begins_with("manchasS"):k.visible=jogo.sombra and not k.get_meta("fora",false)
		elif k.name.begins_with("manchasL"):k.visible=not jogo.sombra
# uma planta cortada some, e volta quando nasce de novo. A lista de cada ilha é separada na primeira mudança, porque ilhas iguais usam a mesma
func mostra(n:No,p:int,viva:bool)->void:
	for e in n.mapa.get(p,[]):
		var k=e[0];var j=e[1]
		if not k.has_meta("t0"):var b=k.multimesh.duplicate();k.set_meta("t0",k.multimesh);k.multimesh=b
		k.multimesh.set_instance_transform(j,k.get_meta("t0").get_instance_transform(j) if viva else Transform3D(Basis.from_scale(Vector3.ONE*1e-4),Vector3(0,-60,0)))
func planta(I,p:int,viva:bool)->void:
	if p<0 or p>=I.vivo.size() or bool(I.vivo[p])==viva:return
	I.vivo[p]=1 if viva else 0;I.junta()
	if nos.has(I.i) and nos[I.i].perto:mostra(nos[I.i],p,viva)
# ───────── o que está fora do alcance sai da lista do Godot. Cada pedaço de capim, flor ou árvore só aparece entre duas distâncias, mas continuava na lista mesmo longe: com mais de 1000 coisas nela o Godot passa a dividir a procura por oito linhas em todo quadro, e o jogo fica esperando a do núcleo mais lento do celular (foi o que tirou a Alta dos 120 da 0.3.7, que tinha 873, para 108 na 0.6.4, com 1034; 29/12/2026)
var pd:=[];var pdI:=0;var pdV:=true;var pdP:=Vector3(1e9,0,0);const FOLGA=9.0      # pdV: refazer a lista
func poda(c:Vector3)->void:
	var ja=pdV or absf(c.x-pdP.x)+absf(c.z-pdP.z)>FOLGA*.8
	if pdV:
		pdV=false;for e in pd:if not e[4] and is_instance_valid(e[5]) and e[5].is_visible_in_tree():RenderingServer.instance_set_visible(e[0],true)
		pd=[];for n in nos.values():
			if n.perto==null or n.fase!=0:continue
			for k in n.perto.get_children():
				if not(k is GeometryInstance3D) or not k.has_meta("lo") or not k.visible or k.visibility_range_end<=0 and k.visibility_range_begin<=0:continue
				var ab=k.global_transform*k.get_aabb();pd.append([k.get_instance(),ab.get_center(),k.visibility_range_begin-FOLGA,(k.visibility_range_end if k.visibility_range_end>0 else 1e9)+FOLGA,true,k])
		pdI=0
	if pd.is_empty():return
	var q=pd.size() if ja else pd.size()/20+1;if ja:pdP=c
	for i in q:
		if pdI>=pd.size():pdI=0;pdP=c
		var e=pd[pdI];pdI+=1;var d=c.distance_to(e[1]);var v=d>e[2] and d<e[3]
		if v!=e[4] and is_instance_valid(e[5]):
			e[4]=v;if not v or e[5].visible:RenderingServer.instance_set_visible(e[0],v)
# qual modelo cada ilha mostra, pela distância de quem joga
var tq:=0.0
func quadro(p:Vector3,dt:float,ja:=false)->void:
	for I in M.viz:
		if I.has_meta("alvo"):var n=nos.get(I.i);if n and I.sink!=-n.raiz.position.y:n.raiz.position.y=-I.sink
	var t0=Time.get_ticks_usec()
	while vem.size() and Time.get_ticks_usec()-t0<1200:
		if passo(vem[0]):vem.pop_front()
	tq-=dt;if tq>0 and not ja:return
	tq=.2;var a=LON();var b=LON2();var c=some();var casa=jogo.em_casa(p)
	for n in nos.values():
		if n.I.sink!=-n.raiz.position.y:n.raiz.position.y=-n.I.sink
		var d=dist(n.I,p);var f=3 if d>=c else 0 if d<=a+(8.0 if n.fase==0 else 0.0) else 1 if d<=b+(10.0 if n.fase==1 else 0.0) else 2
		var pode=not casa or n.I.i==jogo.minha;if f==0 and not pode:f=1
		if pode and(f==0 or d<=a+ANTES) and not n.perto:
			if ja:aproxima(n,true)
			else:
				var k=cam(n.I.id,Q,true)
				if pre.has(k):aproxima(n)
				elif n.pede!=k:n.pede=k;ResourceLoader.load_threaded_request(k)
				elif ResourceLoader.load_threaded_get_status(k)==ResourceLoader.THREAD_LOAD_LOADED:pre[k]=ResourceLoader.load_threaded_get(k);aproxima(n)
				if n.perto==null and f==0:f=1
		if f!=n.fase:
			pdV=true;n.fase=f;n.raiz.visible=f<3;n.longe.visible=f>0
			if n.perto:n.perto.visible=f==0
			for g in["M","F"]:var k=n.longe.get_node_or_null(g);if k:k.visible=(f==1) if g=="M" else f==2
		# com memória de sobra a ilha completa fica guardada, escondida, para não ser montada de novo na volta
		if n.perto and d>260 and not jogo.folga_mem():pdV=true;n.perto.queue_free();n.perto=null;n.mapa={}
