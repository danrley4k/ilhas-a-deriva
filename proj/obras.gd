class_name Obras extends Node
# o que a pessoa fez na ilha, fora a casa: obras (píer, bancada, forja, farol…), coisas (baús, camas, luzes, plantas, cercas) e a muralha. A malha vem do código do navegador (js/app.js app_obra e app_muro), em blocos por lugar e por andar
var jogo;var of:Oficina
class Coisas extends RefCounted:
	var I;var raiz:Node3D;var no:Node3D=null;var velho:Node3D=null;var bl:=[];var so:=[];var po:=[];var cl=null;var viva:=false;var poe:=[];var pede:=0;var q:=-1;var r={};var sig:="";var prox:=0.0;var cha:=[];var troca:=false;var muro:=false;var obra:=false;var f={}
var ob={};var co={};var mu={}      # por ilha: as obras, as coisas e a muralha
var apg:={};var tApg:=0.0      # as fogueiras que a chuva apagou
static var PL=null
static var HT={};static var CL:ShaderMaterial=null;static var FO:ShaderMaterial=null;static var SO:Material=null
static func ht(q:int)->ShaderMaterial:
	if not HT.has(q):HT[q]=load("res://g/horta_%d.tres"%q)
	return HT[q]
static func claro()->ShaderMaterial:
	if CL==null:CL=load("res://g/claro.tres")
	return CL
static func fogo()->ShaderMaterial:
	if FO==null:FO=load("res://g/fogo.tres")
	return FO
static func sombra()->Material:
	if SO==null:SO=load("res://g/sombra.tres")
	return SO
const SOMB=GeometryInstance3D.SHADOW_CASTING_SETTING_SHADOWS_ONLY
func tira(i:int)->void:
	for D in[ob,co,mu]:
		var c=D.get(i);if c==null:continue
		D.erase(i);for n in[c.no,c.velho]:if n and is_instance_valid(n):n.queue_free()
		if D==ob:c.I.tor=null
func limpa()->void:for i in ob.keys()+co.keys()+mu.keys():tira(i)
func lod()->void:for c in ob.values()+co.values()+mu.values():alcance(c)
func sombras()->void:
	for c in ob.values()+co.values()+mu.values():for n in c.so:if is_instance_valid(n):n.visible=jogo.sombra
func pronta()->bool:
	for c in ob.values()+co.values()+mu.values():if c.poe.size():return false
	return true
# ───────── pedidos. Chegou uma lista nova de coisas (l), ou mudou o que está feito na ilha
func coisas(I,l)->void:
	if I.m==null or not I.m.casa:return
	I.co=l if l is Array else [];I.coT=jogo.rd.ms();pede(I)
func pega(D:Dictionary,I)->Coisas:
	var c=D.get(I.i);if c and(not is_instance_valid(c.raiz) or c.raiz!=jogo.il.nos[I.i].raiz):c=null
	if c==null:c=Coisas.new();c.I=I;c.raiz=jogo.il.nos[I.i].raiz;D[I.i]=c
	return c
# a fase de cada planta (faseC): para o desenho basta ela, e assim o que já foi feito uma vez fica guardado no aparelho. Devolve também daqui a quantos segundos alguma muda
func fases(I)->Array:
	if PL==null:PL=JSON.parse_string(FileAccess.get_file_as_string("res://g/plantas.json"))
	var l=[];var prox=0.0;var dt=(jogo.rd.ms()-I.coT)/1000.0
	for o in I.co:
		if o.size()<7 or not o[5] is String or not PL.T.has(o[5]):l.append(o);continue
		var T=float(PL.T[o[5]]);var v=(1.0 if o.size()>7 and o[7] else .5)*float(PL.rap.get(o[1],1));var g=minf(T,float(o[6])+dt*v);var k=g/T;var q=o.duplicate();q[6]=T*(1.0 if k>=1 else .7 if k>.5 else .3 if k>.12 else 0.0);l.append(q)
		for e in[.12,.5,1.0]:
			if k<=e and k<1:var s=(T*e-g)/v+1.0;prox=s if prox==0 else minf(prox,s);break
	return [l,prox]
func pede(I)->void:
	if I.m==null or not I.m.casa or not Oficina.tem() or not jogo.il.nos.has(I.i):return
	# perto assim, o servidor ainda vai mandar as peças e as coisas dela (PERTO, em servidor/mar.js): antes disso a conta sairia errada e seria feita de novo
	if not I.det and Vector2(jogo.pos.x-I.x,jogo.pos.z-I.z).length()<375 and not jogo.args.has("semdet"):return
	var d=I.d if I.d is Dictionary else {};var f=int(d.get("f",0));var u=d.get("u")
	if d.get("n")==null and f==0 and I.co.is_empty() and I.i!=jogo.minha:return
	var a={"i":I.i,"q":int(jogo.cfg.q),"cel":1 if jogo.celq() else 0,"pt":1,"m":I.rm,"g":I.rg,"f":f,"mv":d.get("mv",{}),"cq":I.cq if I.cq is Array else [],"l":I.lar.l.map(func(p):return p.slice(0,7)) if I.lar else [],"co":[],"u":0 if u is float and u==0 else u}
	manda(ob,I,"obra",a).obra=true
	a=a.duplicate();a.pt=2;a.f=0;a.u=0;var F=fases(I);a.co=F[0]
	if F[0].size():manda(co,I,"coisa",a).prox=F[1];return
	# nenhuma coisa: nem chama o motor
	var c=co.get(I.i);if c:
		co.erase(I.i);for n in[c.no,c.velho]:if n and is_instance_valid(n):n.queue_free()
		junta(I)
func manda(D:Dictionary,I,k:String,a:Dictionary)->Coisas:
	var lg=k=="obra" and not I.det;var c=pega(D,I);var s=JSON.stringify(a)+("g" if lg else "");if c.sig==s:return c
	# ilha de longe, que o servidor ainda não detalhou: mostra as obras se já estiverem guardadas; senão fica o píer de fábrica até a pessoa chegar perto. Montar todas tirava 25 quadros por segundo de quem estava parado na própria ilha
	c.sig=s;c.pede+=1;var v=c.pede;of.pede(k+str(I.i),"app_muro" if k=="muro" else "app_obra",a,func(r):
		if r is Dictionary and D.get(I.i)==c and c.pede==v:chegou(c,r)
	,jogo.cs.longe(I)+(1.0 if k=="coisa" else 2.0 if k=="muro" else 0.0),lg)
	return c
# a muralha: l = [trecho, nível, portão, vida, altura]; ab: portões abertos
func muro(I,d,ab)->void:
	if I.m==null or not I.m.casa:return
	I.mq=d.q if d is Dictionary and d.get("q") is Array else [];I.mu={};for p in(d.get("l",[]) if d is Dictionary else []):I.mu[int(p[0])]={"nv":int(p[1]),"g":int(p[2]),"h":float(p[3]),"a":int(p[4]) if p.size()>4 else 0}
	if ab is Array or not d is Dictionary:I.mua={};for s in(ab if ab is Array else []):I.mua[int(s)]=1
	pede_muro(I)
func pede_muro(I)->void:
	if not Oficina.tem() or not jogo.il.nos.has(I.i) or I.m==null:return
	if I.mu.is_empty():
		var c=mu.get(I.i);if c:
			mu.erase(I.i);for n in[c.no,c.velho]:if n and is_instance_valid(n):n.queue_free()
		I.mur=[];return
	var l=[];for s in I.mu:var p=I.mu[s];l.append([s,p.nv,p.g,2 if p.h<34 else 1 if p.h<67 else 0,p.a])
	var a={"i":I.i,"q":int(jogo.cfg.q),"m":I.rm,"g":I.rg,"l":l};manda(mu,I,"muro",a).muro=true
# ───────── a malha ficou pronta: vai para a placa aos poucos, e a velha só sai quando a nova está inteira
func chegou(c:Coisas,r:Dictionary)->void:
	if not is_instance_valid(c.raiz):return
	if c.velho and is_instance_valid(c.velho):c.no.queue_free()
	else:c.velho=c.no
	c.no=Node3D.new();c.no.visible=false;c.raiz.add_child(c.no);c.cha=[];c.bl=[];c.so=[];c.cl=null;c.q=int(jogo.cfg.q);c.r=r;c.troca=bool(r.get("troca",0))
	var K={};for p in r.p:
		if p.has("k"):K[p.k]=K.get(p.k,[]);K[p.k].append(p)
	# o de perto e o de longe do mesmo bloco têm a mesma caixa: um sai no exato metro em que o outro entra
	for k in K:
		var x=K[k][0].ab;for p in K[k]:x=x.merge(p.ab)
		for p in K[k]:p.ab=x
	c.poe=range(r.p.size()+r.get("som",[]).size());c.poe.append(-1);var I=c.I
	if c.muro:I.mur=r.mur;return
	c.f=r;junta(I)
	if c.obra:I.coc=r.get("coc");cocho(I);I.tor=r.get("tw")
	if c.obra:I.bauL=r.get("bau");if jogo.il.nos.has(I.i) and jogo.il.nos[I.i].perto:jogo.il.bau(jogo.il.nos[I.i])
# o que segura e o que se pisa: valem assim que a conta chega. Antes das obras, o píer de fábrica
func junta(I)->void:
	var o=ob.get(I.i);var c=co.get(I.i);var A=o.f if o else {};var B=c.f if c else {}
	I.sol=(A.col if A.has("col") else postes(I.m.pier) if I.m.pier else [])+B.get("col",[]);I.seg=B.get("seg",[]);I.deq=A.get("deq");I.qd=A.get("qd",[]);I.gr=A.get("gr",[])
	var cp=A.get("cap",[])+B.get("cap",[]);var gs=str(cp);if gs==I.capS:return
	var G={};for g in cp:
		var R=float(g[2]);for x in range(floori(g[0]-R),floori(g[0]+R)+1):for z in range(floori(g[1]-R),floori(g[1]+R)+1):
			var k=Vector2i(x,z);if not G.has(k):G[k]=[]
			G[k].append(g)
	I.capS=gs;I.cap=G;jogo.cs.capim(I)
func mi(c:Coisas,m:Mesh,mat:Material,ab:AABB,som:=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF,cam:=1)->MeshInstance3D:
	var n=MeshInstance3D.new();n.mesh=m;n.material_override=mat;n.custom_aabb=ab;n.cast_shadow=som;n.layers=cam;c.no.add_child(n);return n
func poe(c:Coisas)->void:
	var k=c.poe.pop_front();var r=c.r
	if k>=0 and k<r.p.size():
		var p=r.p[k];var t=int(p.t)
		if t==4:return
		if t>=6:      # o farol (farol.gd diz o que aparece)
			var f=mi(c,p.malha,Casas.mt(c.q),p.ab,0,1);f.name=["tf","tu","td","td0"][t-6];f.visible=t==6 or t==8;return
		if t==5:
			var s=mi(c,p.malha,sombra(),p.ab,SOMB);s.visible=jogo.sombra;c.so.append(s);c.bl.append({"n":s,"t":5,"a":int(p.a),"dn":int(p.dn),"on":true,"ab":p.ab});return
		var re=p.has("re");var n=mi(c,p.malha,ht(c.q) if t==2 else Casas.mt(0 if p.has("q0") else c.q),p.ab,0,2 if re else 1)
		if not re:c.bl.append({"n":n,"t":t,"a":int(p.get("a",0)),"dn":int(p.get("dn",0)),"v":int(p.get("v",0)),"de":float(p.get("de",0)),"ate":float(p.get("ate",0)),"on":true,"ab":p.ab})
		return
	if k>=0:
		var n=mi(c,r.som[k-r.p.size()],sombra(),r.soab[k-r.p.size()],SOMB);n.visible=jogo.sombra;c.so.append(n);if k-r.p.size()==int(r.get("tso",-1)):n.name="tso"
		return
	# por último: porteiras, portões, chamas e brilhos; e a troca
	var era={};for p in c.po:era[p.id]=p.ab
	c.po=[]
	for p in r.get("po",[]):
		var x=r.p[int(p[5])];var n=mi(c,x.malha,Casas.mt(c.q),x.ab,GeometryInstance3D.SHADOW_CASTING_SETTING_ON);n.position=Vector3(p[1],p[2],p[3])
		var o={"id":int(p[0]),"n":n,"r":float(p[4]),"x":float(p[6]),"z":float(p[7]),"ab":era.get(int(p[0]),0.0),"la":1.0,"so":false,"e":int(p[8]) if p.size()>8 else 0};c.po.append(o);gira(o)
	for p in r.get("fo",[]):var n=mi(c,load("res://g/quad.res"),fogo(),AABB(Vector3(-2,-1,-2),Vector3(4,4,4)));n.position=Vector3(p[0],p[1],p[2]);n.visible=not apg.has(chave_f(c,p));c.cha.append(n)
	if r.has("lg"):c.I.lg=r.lg
	c.viva=false
	if r.has("clm"):c.viva=bool(r.clv);c.cl=mi(c,r.clm,claro(),r.clab)
	c.r={};c.no.visible=true;alcance(c);if c.velho and is_instance_valid(c.velho):c.velho.queue_free()
	c.velho=null;jogo.fiz(("muralha pronta: " if c.muro else "obras prontas: " if c.obra else "coisas prontas: ")+jogo.lugar(c.I));if c.obra:fabrica(c)
# o píer simples e a sombra dele, que vêm com a ilha, somem quando há obras feitas
func fabrica(c:Coisas)->void:
	var n=jogo.il.nos.get(c.I.i);if n==null or n.perto==null:return
	for k in["casa","casaS"]:var x=n.perto.get_node_or_null(k);if x:x.set_meta("fora",c.troca);x.visible=not c.troca and(k=="casa" or jogo.sombra)
# ───────── coisas soltas (js app_item): a malha de cada uma, uma vez só. Devolve nada enquanto não fica pronta
static var IT={};var itP={}
func item(k:String,nv:int):
	var c="%s.%d"%[k,nv];if IT.has(c):return IT[c]
	if not itP.has(c):itP[c]=1;of.pede("item"+c,"app_item",{"k":k,"nv":nv},func(r):
		itP.erase(c);if r is Dictionary and r.has("malha"):IT[c]=r.malha;if k.begins_with("cocho") and jogo.minha>=0:cocho(jogo.M.L[jogo.minha]))
	return null
# o que tem no cocho da própria ilha (J.rc: comida e água, até 60). Nas dos outros ele aparece vazio
func cocho(I)->void:
	var c=ob.get(I.i);if c==null or c.no==null:return
	var g=c.no.get_node_or_null("coc");var rc=jogo.J.get("rc")
	if I.coc==null or I.i!=jogo.minha or not rc is Array:
		if g:g.queue_free()
		return
	var q=int(jogo.cfg.q);if g==null:
		g=Node3D.new();g.name="coc";c.no.add_child(g);for i in 2:var n=MeshInstance3D.new();n.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;n.visibility_range_end=45;g.add_child(n)
	g.position=Vector3(I.coc[0],I.coc[1],I.coc[2]);g.rotation.y=I.coc[3]
	for i in 2:var n=g.get_child(i);var m=item("cocho%d"%i,q);n.visible=m!=null and float(rc[i])>0;n.mesh=m;n.material_override=Casas.mt(q);n.scale.y=.25+clampf(float(rc[i])/60.0,0,1)
# a placa dos moradores: os nomes por cima das tábuas (TXM, em jogo.js)
func nomes(I,D:float)->void:
	var o=null;if I.d and D<60:for q in I.co:if q[1]=="moradores":o=q;break
	var c=co.get(I.i);if c==null or c.no==null:return
	var g=c.no.get_node_or_null("nomes");if o==null:
		if g:g.queue_free()
		return
	var l=[str(I.d.get("n",""))]+(I.d.get("mo") if I.d.get("mo") else []);var s=str(l)
	if g and g.get_meta("s")==s:return
	if g:g.free()
	g=Node3D.new();g.name="nomes";g.set_meta("s",s);c.no.add_child(g);g.position=Vector3(o[2],maxf(I.altura(I.x+o[2],I.z+o[3]),I.lar.piso(o[2],o[3],99.0,99.0,-99.0) if I.lar and I.lar.no_comodo(o[2],o[3]) else -99.0),o[3]);g.rotation.y=float(o[4])
	for i in mini(5,l.size()+1):
		var t=Label3D.new();t.text="Quem mora aqui" if i==0 else Rede.limpa(str(l[i-1]));t.font=jogo.ui.ft if i==0 else jogo.ui.fb;t.font_size=60 if i==0 else 50;t.outline_size=0;t.modulate=Color("24130a");t.shaded=false;t.pixel_size=(.20/96.0 if i==0 else .155/78.0);t.position=Vector3(0,1.655,.058) if i==0 else Vector3(0,1.375-(i-1)*.232,.046);t.visibility_range_end=40;g.add_child(t)
# até onde vai cada versão das coisas, como na horta do navegador: 17 e 36 m. Na Ultra, 28 e 65: dali para longe os triângulos da versão melhor ficam menores que um ponto da tela (uma batata tem 9 mil), e a placa trabalha sem ninguém ver. O que está dentro de casa some a 70 m
func alcance(c:Coisas)->void:
	var k=jogo.cs.kd();var ul=jogo.ultra();var R=[65.0,28.0] if ul else [36.0,17.0];var kk=1.0 if ul else maxf(.5,jogo.kD())
	for b in c.bl:
		if not is_instance_valid(b.n):continue
		if b.t==5:b.n.visibility_range_end=50.0*k
		elif b.t==2:b.n.visibility_range_begin=0.0 if b.v==c.q or b.v>1 else R[b.v]*kk;b.n.visibility_range_end=R[b.v-1]*kk if b.v>0 else(70.0 if b.dn else 200.0)*k
		else:b.n.visibility_range_begin=b.de*k;b.n.visibility_range_end=b.ate*k
var tA:=0.0
# a luz viva é uma só: a da fogueira mais perto, que apaga aos poucos em uma antes de acender na outra
var fg=null;var fgA=null;var fgK:=1.0;var fgs:=Vector4.ZERO
func brasa(pos:Vector3,dt:float,ve:bool)->void:
	if ve:
		var md=70.0;var dP=99.0;var m=null
		for c in ob.values()+co.values():
			for p in c.f.get("fo",[]):
				if apg.has(chave_f(c,p)):continue
				var q=Vector3(c.I.x+p[0],p[1]+1.3-c.I.sink,c.I.z+p[2]);var e=Vector2(pos.x-q.x,pos.z-q.z).length()
				if fg!=null and Vector2(fg.x-q.x,fg.z-q.z).length()<.1:dP=e;fg=q
				if e<md:md=e;m=q
		fgA=fg if fg!=null and dP<md+1 else m
	if (fgA==null)!=(fg==null) or fgA!=null and Vector2(fgA.x-fg.x,fgA.z-fg.z).length()>.1:
		fgK-=dt*3;if fgK<=0 or fg==null:fg=fgA;fgK=0
	else:fgK=minf(1,fgK+dt*3)
	var v=Vector4.ZERO;var u=jogo.dia.luz;var k=clampf((.9-u)*12,0,1)
	if fg!=null and k>0:var t=jogo.uT;v=Vector4(fg.x,fg.y,fg.z,fgK*36.0*(1.0+sin(t*11)*.09+sin(t*23)*.07+sin(t*4.3+sin(t*1.7)*2)*.10)*(1.25-u)*k)
	if v!=fgs:fgs=v;RenderingServer.global_shader_parameter_set("g_bra",v)
# a chuva apaga a fogueira a céu aberto (fogoChuva, em jogo.js); um telhado por cima protege. Ela volta sozinha quando a chuva passa
static func chave_f(c,p)->String:return "%d,%d,%d"%[c.I.i,roundi(p[0]*10),roundi(p[2]*10)]
func molha_fogo()->bool:
	if jogo.cl.forca>=0:return jogo.cl.forca>.1
	var t:float=jogo.rd.agora();var k:=t/480.0-floorf(t/480.0);return(k>.06 and k<.94 and Clima.chuva_em(t)>0) or jogo.mau.molha()
# a fogueira deste fogo está sem madeira? (o servidor conta: fogo.js)
func sem_lenha(I,p)->bool:
	for e in jogo.co.ofis(I,"fogueira"):
		if absf(e.x-I.x-p[0])<.8 and absf(e.z-I.z-p[2])<.8:var g=I.fgo.get(e.id);return g!=null and g.le==0
	return false
func fogos(dt:float)->void:
	tApg-=dt;if tApg>0:return
	tApg=.4;var chove:bool=jogo.estado=="jogo" and molha_fogo()
	for c in ob.values()+co.values():
		var l=c.f.get("fo",[])
		for i in l.size():
			var p=l[i];var k:=chave_f(c,p)
			var mo:bool=chove and not(c.I.lar and c.I.lar.tem_teto(c.I.lar.cel(p[0]),c.I.lar.cel(p[2])));var v:bool=mo or sem_lenha(c.I,p)
			if i<c.cha.size() and is_instance_valid(c.cha[i]):c.cha[i].visible=not v
			if v==apg.has(k):continue
			if v:apg[k]=true
			else:apg.erase(k)
			var x:float=c.I.x+p[0];var z:float=c.I.z+p[2];var D:=Vector2(x-jogo.pos.x,z-jogo.pos.z).length()
			if D<30 and jogo.estado=="jogo":
				var q:=int(jogo.cfg.q);jogo.som("chia")
				jogo.br.ag.solta(x,p[1]+.45-c.I.sink,z,Color("e6e6e3" if v else "ffb04a"),(9 if q else 5) if v else(12 if q else 6),{"e":.5,"f":.5,"vy":1.5,"g":.5,"s":.07,"c":2,"v":1.5,"a":.45} if v else{"e":.35,"f":.9,"vy":2.4,"g":-1.0,"s":.03,"v":1.0})
			if mo and v and c.I.i==jogo.minha and D<60 and(c.I.fgo.values().any(func(g):return g.n>0) or c.I.ofi.has("cz") and c.I.ofi.cz.l):
				jogo.ui.avisa("A chuva apagou a fogueira","Ela continua sozinha quando a chuva passar. Um telhado por cima protege.",4.2)
func quadro(pos:Vector3,dt:float,t0:int)->void:
	fogos(dt)
	tA-=dt;var ve=tA<=0;if ve:tA=.2
	var ace=1.0-Mundo.ss(.3,.84,jogo.dia.luz);brasa(pos,dt,ve)
	for D in[ob,co,mu]:
		for i in D.keys():
			var c=D[i];if not is_instance_valid(c.raiz):D.erase(i);continue
			while c.poe.size() and Time.get_ticks_usec()-t0<jogo.cs.orc:poe(c)
			if c.no==null or not c.no.visible:continue
			if c.prox>0:c.prox-=dt;if c.prox<=0:pede(c.I)
			if ve:
				if c.cl:c.cl.visible=c.viva or ace>.01
				if not c.muro:andares(c,pos)
				if D==co:nomes(c.I,Vector2(pos.x-c.I.x,pos.z-c.I.z).length())
			if c.po.size():
				if c.muro:portoes(c,pos,dt)
				else:porteiras(c,pos,dt)
# quem está dentro da casa só tem na placa as coisas do andar dele, e as do andar ligado quando está perto da escada. De fora, todas, até onde se vê (pedido do dono, 28/12)
func andares(c:Coisas,pos:Vector3)->void:
	var L:Lar=c.I.lar;if L==null:return
	var x=pos.x-c.I.x;var z=pos.z-c.I.z;var y=pos.y+c.I.sink;var den=jogo.naCasa==c.I;var A=0;var esc={}
	if den:
		for a in[2,1]:
			var p=L.P.get(Lar.ch(L.cel(x),L.cel(z),a));if p and y>p[4]-.6:A=a;break
		for e in L.E.values():if Vector2(x-(e[1]+.5)*3.0,z-(e[2]+.5)*3.0).length()<5.5:esc[e[6]]=1
	for b in c.bl:
		if not b.get("dn",0):continue
		var on=not den or b.a==A or b.a==A+1 and esc.has(A) or b.a==A-1 and esc.has(A-1)
		if on!=b.on:b.on=on;b.n.visible=on and(b.t!=5 or jogo.sombra)
# ───────── porteiras da cerca e portões da muralha
static func gira(p:Dictionary)->void:p.n.rotation.y=(p.r+p.la*p.ab*1.75) if p.e==0 else p.r-p.ab*1.52 if p.e<0 else p.r+PI+p.ab*1.52
func porteiras(c:Coisas,pos:Vector3,dt:float)->void:
	var I=c.I;if Vector2(pos.x-I.x,pos.z-I.z).length()>100:return
	for p in c.po:
		var X=I.x+p.x;var Z=I.z+p.z;var al=0.0;var cz=sin(p.r);var sz=cos(p.r)
		if absf(pos.x-X)<2.1 and absf(pos.z-Z)<2.1:al=chega_p(p,pos.x-X,pos.z-Z,cz,sz,jogo.vel)
		if al==0:
			for g in jogo.gt.l.values():
				if not g.on or g.modo or absf(g.x-X)>2.1 or absf(g.z-Z)>2.1:continue
				al=chega_p(p,g.x-X,g.z-Z,cz,sz,g.vel);if al>0:break
		abre(p,al,16.0 if al>p.ab else 4.0,X,Z,pos,dt)
func abre(p:Dictionary,al:float,k:float,X:float,Z:float,pos:Vector3,dt:float)->void:
	if al==p.ab:return
	if al>0 and not p.so:p.so=true;jogo.cs.som("porta_abre",X,Z,pos)
	elif al==0 and p.so:p.so=false;jogo.cs.som("porta_fecha",X,Z,pos)
	var v=lerpf(p.ab,al,Casas.firme(k,dt));p.ab=al if absf(v-al)<.002 else v;gira(p)
static func chega_p(p:Dictionary,dx:float,dz:float,cz:float,sz:float,v:float)->float:
	if dx*dx+dz*dz>2.1*2.1:return 0.0
	var n=dx*cz+dz*sz;var u=dx*sz-dz*cz;if p.ab<.04:p.la=1.0 if n>0 else -1.0
	return Lar.alvo(n*p.la,u,v,.95,1.25,p.ab)
# meia largura da passagem do portão em um trecho de L metros (a mesma conta de MURO.vao, em mundo.js)
static func vao(L:float)->float:return clampf(L/2-.5,1.15,1.7)
# o portão está aberto? O servidor diz; para quem é de casa, e para quem está do lado de dentro, a própria tela já abre quando a pessoa chega perto
func aberto(I,t:Dictionary,pos:Vector3)->bool:
	if I.mua.has(int(t.s)):return true
	var x=pos.x-I.x;var z=pos.z-I.z;if Vector2(x-t.x,z-t.z).length()>3.6:return false
	return jogo.cs.dono(I) or Vector2(x,z).length()<Vector2(t.x,t.z).length()
func portoes(c:Coisas,pos:Vector3,dt:float)->void:
	var I=c.I;if Vector2(pos.x-I.x,pos.z-I.z).length()>150:return
	for p in c.po:
		if p.ab==0.0 and absf(pos.x-I.x-p.x)>6 and not I.mua.has(int(p.id)):continue
		if not is_same(p.get("mr"),I.mur):
			p.mr=I.mur;p.t=null;for t in I.mur:if int(t.s)==p.id:p.t=t;break
		var al=1.0 if p.t!=null and aberto(I,p.t,pos) else 0.0
		if p.e<0:abre(p,al,6.0,I.x+p.x,I.z+p.z,pos,dt)
		elif p.ab!=al:var v=lerpf(p.ab,al,Casas.firme(6.0,dt));p.ab=al if absf(v-al)<.002 else v;gira(p)
# os postes e as estacas do píer de fábrica, para as ilhas em que ninguém fez nada (as outras vêm do app_obra)
static func postes(p)->Array:
	var l=[];for s in[-1.0,1.0]:for z in[.4,3.7,7.0,10.3]:l.append([s*1.35,p.z0+z,.04,p.y-1.8,p.y+(2.4 if s<0 and z<1 or s>0 and z>10 else .9)]);l.append([s*1.35,p.z0+z,.08,-9.0,p.y-.2])
	return l
# ───────── o que segura a pessoa. p e o: contados da ilha, com a altura dos pés
func anda(I,p:Vector3,o:Vector3,chaoY:float,pos:Vector3)->Vector3:
	I.obras_perto(p)
	for s in I.oS:
		var dx=p.x-s[0];var dz=p.z-s[1];var m=s[2]+.38;var d=dx*dx+dz*dz
		if d<m*m and d>1e-6 and p.y>s[3] and p.y<s[4]:d=sqrt(d);p.x=s[0]+dx/d*m;p.z=s[1]+dz/d*m
	# o depósito e as caixas grandes do píer, e as grades de corda dele: seguram quem anda; pulando, passa por cima
	for q in I.qd:
		if p.x<=q[0] or p.x>=q[2] or p.z<=q[1] or p.z>=q[3] or p.y>=q[5] or p.y<=q[4]:continue
		var a=p.x-q[0];var b=q[2]-p.x;var c=p.z-q[1];var d=q[3]-p.z;var m=minf(minf(a,b),minf(c,d))
		if m==a:p.x=q[0]
		elif m==b:p.x=q[2]
		elif m==c:p.z=q[1]
		else:p.z=q[3]
	for g in I.gr:
		if p.y<=g[4]-.3 or p.y>=g[4]+.5:continue
		if g[0]==g[2]:
			var l=-1.0 if o.x<g[0] else 1.0;if p.z>minf(g[1],g[3])-.1 and p.z<maxf(g[1],g[3])+.1 and (p.x-g[0])*l<.24 and absf(o.x-g[0])<.9:p.x=g[0]+l*.24
		else:
			var l=-1.0 if o.z<g[1] else 1.0;if p.x>minf(g[0],g[2])-.1 and p.x<maxf(g[0],g[2])+.1 and (p.z-g[1])*l<.24 and absf(o.z-g[1])<.9:p.z=g[1]+l*.24
	if I.oG.size() and p.y-chaoY<=.95:
		for g in I.oG:
			var L2=Vector2(g[2]-g[0],g[3]-g[1]);var L=L2.length();if L<.01:continue
			var u=L2/L;var t=(p.x-g[0])*u.x+(p.z-g[1])*u.y;if t<-.3 or t>L+.3 or int(g[4]) and t>.42 and t<L-.42:continue
			if int(g[4]):
				var k=0.0 if t<=.42 else L;var c=Vector2(g[0]+u.x*k,g[1]+u.y*k);var e=Vector2(p.x,p.z)-c;var h=e.length();if h<.42 and h>.001:p.x=c.x+e.x/h*.42;p.z=c.y+e.y/h*.42
				continue
			p=empurra(p,o,g[0],g[1],u,L,t,.36,.36,1.0)
	if I.oM.size() and p.y-chaoY<3.6:
		for t in I.oM:
			var g=t.t;var cx=(g[0]+g[2])/2;var cz=(g[1]+g[3])/2;if absf(p.x-cx)>9 or absf(p.z-cz)>9 or p.y-chaoY>2.6+t.a-.35:continue
			var L2=Vector2(g[2]-g[0],g[3]-g[1]);var L=L2.length();var u=L2/L;var k=(p.x-g[0])*u.x+(p.z-g[1])*u.y;var R=.76 if t.nv>1 else .60
			if int(t.g) and aberto(I,t,pos):
				var f=L/2-vao(L);p=empurra(p,o,g[0],g[1],u,f,k,R,.42,1.5);p=empurra(p,o,g[2]-u.x*f,g[3]-u.y*f,u,f,k-(L-f),R,.42,1.5)
			else:p=empurra(p,o,g[0],g[1],u,L,k,R,R,1.5)
	return p
# segura do lado de que a pessoa veio. R: distância; rp: nas pontas; F: até quanto para dentro ainda puxa de volta
static func empurra(p:Vector3,o:Vector3,x:float,z:float,u:Vector2,L:float,t:float,R:float,rp:float,F:float)->Vector3:
	if t<-rp or t>L+rp:return p
	var k=clampf(t,0,L);var px=x+u.x*k;var pz=z+u.y*k
	if t<0 or t>L:
		var e=Vector2(p.x-px,p.z-pz);var h=e.length();if h<rp and h>.001:p.x=px+e.x/h*rp;p.z=pz+e.y/h*rp
		return p
	var l=1.0 if(o.x-x)*u.y-(o.z-z)*u.x>=0 else -1.0;var nx=u.y*l;var nz=-u.x*l;var d=(p.x-px)*nx+(p.z-pz)*nz;if d<R and d>-F:p.x+=nx*(R-d);p.z+=nz*(R-d)
	return p
