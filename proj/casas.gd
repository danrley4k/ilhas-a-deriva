class_name Casas extends Node
# as casas na tela: pede a malha para a oficina, põe em blocos (só o que aparece vai para a placa), abre as portas e deixa pontilhado o que fica entre a câmera e a pessoa
var com_tapa:=false;var jogo;var of:=Oficina.new();var ob_:=Obras.new();var fol:={}      # fol: a folha da porta de cada nível
class Obra extends RefCounted:
	var I;var raiz:Node3D;var no:Node3D;var bl:=[];var som:MeshInstance3D=null;var pts:={};var ptS:="";var pede:=0;var poe:=[];var q:=-1;var velho:Node3D=null;var cx=null;var cn:=-1;var fu:=false;var tP:=0.0      # cx: a caixa da casa inteira. fu: algum bloco está pontilhado
var ob:={}
# a quantos metros a ilha está de quem joga: o que está perto é montado primeiro
func longe(I)->float:return 0.0 if I.i==jogo.minha and Vector2(jogo.pos.x-I.x,jogo.pos.z-I.z).length()<400 else Vector2(jogo.pos.x-I.x,jogo.pos.z-I.z).length()
var orc:=1500      # quantos microssegundos por quadro para pôr malha nova na placa (na tela de carregar, bem mais)
func _ready()->void:add_child(of);ob_.of=of;ob_.jogo=jogo;add_child(ob_)
# guardados aqui: sem ninguém usando o material, o Godot o solta e load() lê o arquivo de novo a cada quadro (foi a queda de 120 para 50 perto da casa na 0.4.0)
static var MT={}
static func mt(q:int,f:=false)->ShaderMaterial:
	var k=q*2+int(f);if not MT.has(k):MT[k]=load("res://g/casa%s_%d.tres"%["F" if f else "",q])
	return MT[k]
# até onde vão os detalhes (110 e 60 m no navegador). A Ultra não perde nada de perto
func kd()->float:return maxf(.5,jogo.kD())*(1.7 if jogo.ultra() else 1.0)
# as peças chegaram ou mudaram
func pecas(I,l,dn)->void:
	if I.m==null or not I.m.casa:return
	if I.lar==null:
		if l==null or l.is_empty():return
		I.lar=Lar.new()
	var m=I.lar.poe(l if l!=null else [],dn if dn is Dictionary else {});if m:monta(I)
func remonta(I)->void:
	if I.lar:monta(I)
	ob_.pede(I);ob_.pede_muro(I)
func monta(I)->void:
	if not jogo.il.nos.has(I.i) or I.lar==null:return
	var o=ob.get(I.i);if o and not is_instance_valid(o.raiz):o=null
	if I.lar.l.is_empty():
		if o:tira(I.i)
		of.pede("larga%d"%I.i,"app_larga",str(I.i),Callable());capim(I);return
	if o==null or o.raiz!=jogo.il.nos[I.i].raiz:o=Obra.new();o.I=I;o.raiz=jogo.il.nos[I.i].raiz;ob[I.i]=o
	o.pede+=1;var v=o.pede;var l=[];for p in I.lar.l:l.append(p.slice(0,7))
	capim(I);of.pede("casa%d"%I.i,"app_casa",{"i":I.i,"c":1 if I.i==jogo.minha else 0,"q":int(jogo.cfg.q),"m":I.rm,"g":I.rg,"l":l,"dn":I.lar.dn},func(r):if r is Dictionary and ob.get(I.i)==o and o.pede==v:chegou(o,r),longe(I))
func tira(i:int)->void:
	ob_.tira(i)
	var o=ob.get(i);if o==null:return
	ob.erase(i);if o.no and is_instance_valid(o.no):o.no.queue_free()
	if o.velho and is_instance_valid(o.velho):o.velho.queue_free()
func limpa()->void:
	of.esquece();ob_.limpa();for i in ob.keys():tira(i)
	fol.clear()
# a malha ficou pronta: vai para a placa aos poucos, e a casa velha só sai quando a nova está inteira
func chegou(o:Obra,r:Dictionary)->void:
	if not is_instance_valid(o.raiz):return
	if o.velho and is_instance_valid(o.velho):o.no.queue_free()      # a que estava entrando ficou velha antes de ficar pronta
	else:o.velho=o.no
	o.no=Node3D.new();o.no.visible=false;o.raiz.add_child(o.no);o.bl=[];o.cn=-1;o.fu=false;o.pts={};o.ptS="";o.q=int(jogo.cfg.q);var M=mt(o.q);var K={}
	for p in r.p:
		if p.has("k"):K[p.k]=K.get(p.k,[]);K[p.k].append(p)
	# o telhado de perto e o de longe do mesmo bloco usam a mesma caixa, para um sair no exato metro em que o outro entra
	for k in K:
		if K[k].size()==2:var c=K[k][0].ab.merge(K[k][1].ab);K[k][0].ab=c;K[k][1].ab=c
	o.poe=[M,r.p,r.get("sam")]
func poe_um(o:Obra)->void:
	var p=o.poe[1].pop_back()
	if p!=null:
		var n=MeshInstance3D.new();n.mesh=p.malha;n.material_override=o.poe[0];n.custom_aabb=p.ab;n.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;var de=float(p.get("de",0));n.layers=3 if int(p.get("ate",0))==0 and de==0 else 1;o.no.add_child(n)
		# no reflexo da água o telhado é sempre o simples, como no navegador
		if de>0:var e=MeshInstance3D.new();e.mesh=n.mesh;e.material_override=o.poe[0];e.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;e.layers=2;o.no.add_child(e)
		o.bl.append({"n":n,"ab":p.ab,"de":de,"ate":float(p.get("ate",0)),"f":false,"a":int(p.a),"tri":int(p.n)});return
	if o.poe[2]!=null:
		var s=MeshInstance3D.new();s.mesh=o.poe[2];s.material_override=load("res://g/sombra.tres");s.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_SHADOWS_ONLY;s.visible=jogo.sombra;o.no.add_child(s);o.som=s
	else:o.som=null
	o.poe=[];o.no.visible=true;alcance(o)
	Tapa.casa(o.no,o.I.lar,o.bl)
	if o.velho and is_instance_valid(o.velho):o.velho.queue_free()
	o.velho=null;jogo.fiz("casa pronta: "+jogo.lugar(o.I))
func alcance(o:Obra)->void:
	var k=kd();for b in o.bl:
		if is_instance_valid(b.n):b.n.visibility_range_begin=b.de*k;b.n.visibility_range_end=b.ate*k
func lod()->void:
	for o in ob.values():alcance(o)
	ob_.lod()
func sombras()->void:
	for o in ob.values():if o.som and is_instance_valid(o.som):o.som.visible=jogo.sombra
	ob_.sombras()
func pronta(ate:=1e9)->bool:
	if of.falta(ate)>0:return false
	for o in ob.values():if o.poe.size():return false
	return ob_.pronta() and capF.is_empty()
func quadro(pos:Vector3,dt:float)->void:
	var t0=Time.get_ticks_usec();var tp:=false
	for i in ob.keys():
		var o=ob[i];if not is_instance_valid(o.raiz):ob.erase(i);continue
		if absf(pos.x-o.I.x)<80 and absf(pos.z-o.I.z)<80:tp=true
		while o.poe.size() and Time.get_ticks_usec()-t0<orc:poe_um(o)
		portas(o,pos,dt)
	ob_.quadro(pos,dt,t0);corta(t0)
	# esconder atrás das paredes (tapa.gd): desligado no jogo (no celular do dono não poupou nada); só o exame liga, para medir
	tp=tp and com_tapa;var vp_=get_viewport();if vp_.use_occlusion_culling!=tp:vp_.use_occlusion_culling=tp
# ───────── o que fica entre a câmera e a pessoa: só esses blocos usam o material que pontilha, porque ele custa mais para a placa. uDe: 1 tudo; 2 só as paredes
func fura(o:Obra,cam:Vector3,alvo:Vector3,uCD:float,uDe:float)->void:
	var a=cam-o.raiz.position;var b=alvo-o.raiz.position;var F=mt(o.q,true);var M=mt(o.q)
	if o.cx==null or o.cn!=o.bl.size():
		o.cn=o.bl.size();o.cx=null;for x in o.bl:x.g=x.ab.grow(2.3);o.cx=x.g if o.cx==null else o.cx.merge(x.g)
	if o.cx==null or o.cx.intersects_segment(a,b)==null and not o.cx.has_point(a):solta_fura(o);return
	o.fu=true;F.set_shader_parameter("uCD",uCD);F.set_shader_parameter("uDe",uDe)
	for x in o.bl:
		var f=x.g.intersects_segment(a,b)!=null or x.g.has_point(a)
		if f!=x.f:x.f=f;x.n.material_override=F if f else M
	Tapa.fura(o,uDe)
func solta_fura(o:Obra)->void:
	if not o.fu:return
	o.fu=false;var M=mt(o.q);for x in o.bl:if x.f:x.f=false;x.n.material_override=M
	Tapa.fura(o)
# ───────── portas
func mora(I)->Array:return [I.d.get("n")]+(I.d.get("mo") if I.d.get("mo") else []) if I.d else []
func dono(I)->bool:return I.i==jogo.minha or I.d==null or I.d.get("n")==null
func abre(I,pos:Vector3)->bool:return dono(I) or I.lar.no_comodo(pos.x-I.x,pos.z-I.z)
func folha(nv:int):
	var q=int(jogo.cfg.q);if fol.has(nv):return fol[nv]
	fol[nv]=null;of.pede("folha%d"%nv,"app_folha",{"q":q,"nv":nv},func(r):if r is Dictionary and int(jogo.cfg.q)==q:fol[nv]=r.get("malha"))
	return null
func portas(o:Obra,pos:Vector3,dt:float)->void:
	var I=o.I;var L:Lar=I.lar;o.tP-=dt;if o.tP>0 and not L.mexe and(pos.x-I.x<L.x0-4 or pos.x-I.x>L.x1+4 or pos.z-I.z<L.z0-4 or pos.z-I.z>L.z1+4):return
	o.tP=.1;L.mexe=false;var D=Vector2(pos.x-I.x,pos.z-I.z).length();var on=D<130 and o.no!=null and o.no.visible
	for k in o.pts:if is_instance_valid(o.pts[k]):o.pts[k].visible=on
	if not on or L.prt.is_empty() and o.pts.is_empty():return
	var qt={};for p in L.prt:qt[p.nv]=qt.get(p.nv,0)+1
	for k in qt:
		var x=o.pts.get(k);if x and x.multimesh.instance_count==qt[k]*2:continue
		var m=folha(k);if m==null:continue
		if x:x.queue_free()
		x=MultiMeshInstance3D.new();var mm=MultiMesh.new();mm.transform_format=MultiMesh.TRANSFORM_3D;mm.mesh=m;mm.instance_count=qt[k]*2;x.multimesh=mm;x.material_override=mt(o.q);x.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_ON;x.custom_aabb=AABB(Vector3(L.x0-1,-5,L.z0-1),Vector3(L.x1-L.x0+2,40,L.z1-L.z0+2));o.no.add_child(x);o.pts[k]=x;o.ptS=""
	for k in o.pts.keys():if not qt.has(k):o.pts[k].queue_free();o.pts.erase(k)
	var perto=D<80;var ab=abre(I,pos);var yo=I.sink;var ge=[]
	if perto:
		for g in jogo.gt.l.values():if g.on and g.modo==0 and g.x-I.x>L.x0-2 and g.x-I.x<L.x1+2 and g.z-I.z>L.z0-2 and g.z-I.z<L.z1+2:ge.append(g)
	var mo=mora(I) if ge.size() else [];var px=pos.x-I.x;var pz=pos.z-I.z
	for p in L.prt:
		var eu=perto and ab and absf(px-p.x)<2 and absf(pz-p.z)<2
		if p.ab==0 and not eu and ge.is_empty():continue
		L.mexe=true
		var al=0.0
		if perto and not p.q[8]:
			if eu:al=empurra(p,px-p.x,pos.y+yo-p.y,pz-p.z,jogo.vel,1.9)
			if al==0:
				for g in ge:
					if absf(g.x-I.x-p.x)>2 or absf(g.z-I.z-p.z)>2:continue
					var d=g.get("n") in mo or L.no_comodo(g.x-I.x,g.z-I.z);al=empurra(p,g.x-I.x-p.x,g.y+yo-p.y,g.z-I.z-p.z,g.vel,1.9 if d else .34)
					if not d and al>0:al=1.0
					if al>0:break
		if al>0 and not p.get("so",false):
			p.so=true;if D<60:som("porta_abre",I.x+p.x,I.z+p.z,pos)
		elif al==0 and p.get("so",false):
			p.so=false;if D<60:som("porta_fecha",I.x+p.x,I.z+p.z,pos)
		if p.ab!=al:var v=lerpf(p.ab,al,firme(20.0 if al>p.ab else 5.0,dt));p.ab=al if absf(v-al)<.004 else v;o.ptS=""
	if o.ptS==L.es+"-":return
	o.ptS=L.es+"-";var c={}
	for p in L.prt:
		var x=o.pts.get(p.nv);if x==null:o.ptS="";continue
		var i=c.get(p.nv,0);c[p.nv]=i+1;var R=PI/2 if p.r else 0.0;var f=p.la*p.ab*1.72;var e=1e-4 if p.q[8] else 1.0
		for k in 2:
			var u=.655 if k else -.655;x.multimesh.set_instance_transform(i*2+k,Transform3D(Basis(Vector3.UP,R+PI-f if k else R+f).scaled(Vector3(e,e,e)),Vector3(p.x+(0.0 if p.r else u),p.y,p.z+(-u if p.r else 0.0))))
static func empurra(p:Dictionary,dx:float,dy:float,dz:float,v:float,R:float)->float:
	var n=dx if p.r else dz;var u=dz if p.r else dx;if absf(dy)>=1.9 or absf(n)>=R or absf(u)>=1.5:return 0.0
	if n==0:n=.01
	if p.ab<.04:p.la=1.0 if n>0 else -1.0
	return Lar.alvo(n*p.la,u,v,.50,.80,p.ab)
func som(k:String,x:float,z:float,_pos:Vector3)->void:jogo.sn.em(k,x,z,24)
static func firme(k:float,dt:float)->float:return k*dt/(1.0+k*dt)
# ───────── o capim e as flores embaixo do piso somem: não é visto e a placa não desenha
# some com o capim que ficaria dentro da casa e embaixo das coisas. Vai aos poucos (capF): numa ilha cheia, de uma vez só, travava ao chegar perto dela
var capF:=[]
func capim(I,area=null)->void:
	var n=jogo.il.nos.get(I.i);if n==null or n.perto==null:return
	capF=capF.filter(func(e):return e[0]!=I);var L:Lar=I.lar if I.lar and not I.lar.P.is_empty() else null;var G=I.cap;var S=I.sl!=null and I.sl.size()>0;var ps:bool=jogo.pas.tem(I);var vazio=L==null and G.is_empty() and not S and not ps
	var ra=Vector2(1e9,1e9);var rb=-ra
	for g in G:ra=ra.min(Vector2(g));rb=rb.max(Vector2(g)+Vector2.ONE)
	if L:ra=ra.min(Vector2(L.x0,L.z0));rb=rb.max(Vector2(L.x1,L.z1))
	if S:for k in I.sl:var p=Vector2((k%321-160)*.5,(k/321-160)*.5);ra=ra.min(p);rb=rb.max(p)
	if ps:for k in jogo.pas.D[I.i].c:var p=Vector2((k/81-40)*3.0,(k%81-40)*3.0);ra=ra.min(p);rb=rb.max(p+Vector2(3,3))
	if area!=null:ra=area.position;rb=area.end
	for k in n.perto.get_children():
		if not(k is MultiMeshInstance3D and k.has_meta("lo")) or not k.get_meta("lo")[0] in["capim","flor","enf"]:continue
		if area!=null or not k.has_meta("mm0"):
			if vazio and not k.has_meta("mm0"):continue
			var b=k.multimesh.get_aabb();if b.position.x>rb.x+.2 or b.position.z>rb.y+.2 or b.end.x<ra.x-.2 or b.end.z<ra.y-.2:continue      # pedaço longe de tudo
		capF.append([I,k,vazio])
func corta(t0:int)->void:
	while capF.size() and Time.get_ticks_usec()-t0<orc:
		var e=capF.pop_front();var I=e[0];var k=e[1];var vazio=e[2];if not is_instance_valid(k):continue
		var L:Lar=I.lar if I.lar and not I.lar.P.is_empty() else null;var G=I.cap;var S=I.sl!=null and I.sl.size()>0;var ps:bool=jogo.pas.tem(I)
		var mm:MultiMesh=k.get_meta("mm0") if k.has_meta("mm0") else k.multimesh;var bf=mm.buffer;var w=bf.size()/maxi(1,mm.instance_count);var f=PackedFloat32Array();var c=0;var fora=0
		for i in(0 if vazio else jogo.quantas(k.get_meta("lo"),mm.instance_count)):
			var x=bf[i*w+3];var z=bf[i*w+11]
			if L and x>L.x0-.2 and x<L.x1+.2 and z>L.z0-.2 and z<L.z1+.2 and L.P.has(Lar.ch(L.cel(x),L.cel(z),0)):fora+=1;continue
			var cb=false;for g in G.get(Vector2i(floori(x),floori(z)),[]):if (x-g[0])*(x-g[0])+(z-g[1])*(z-g[1])<g[2]*g[2]:cb=true;break
			if cb or S and Cava.fura(I,x,z) or ps and jogo.pas.sem(I,x,z):fora+=1;continue
			f.append_array(bf.slice(i*w,i*w+w));c+=1
		if fora==0:
			if k.has_meta("mm0"):k.multimesh=mm;k.remove_meta("mm0")
			k.visible=true;continue
		if not k.has_meta("mm0"):k.set_meta("mm0",mm)
		var q=MultiMesh.new();q.transform_format=MultiMesh.TRANSFORM_3D;q.use_colors=mm.use_colors;q.use_custom_data=mm.use_custom_data;q.mesh=mm.mesh;q.instance_count=c;if c:q.buffer=f
		k.multimesh=q
