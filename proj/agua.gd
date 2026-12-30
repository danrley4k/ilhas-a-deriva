class_name Agua extends Node3D
# o que a água faz em volta dos barcos e de quem nada: a espuma colada no casco, o lençol que sobe quando a onda bate, a mancha que fica, e as partículas (gotas, lascas, poeira, faíscas). As contas são do navegador (mCas, mLen, mMaE e solta(), em jogo.js); os materiais, de ferramentas/orig/sh_agua.py
# cada peça leva os dados dela dentro da matriz da instância: três vetores e a posição
var jogo;var esp:=MultiMeshInstance3D.new();var len_:=MultiMeshInstance3D.new();var man:=MultiMeshInstance3D.new();var pt:=MultiMeshInstance3D.new()
const NCAS=28;const NLEN=[8,11,14];const NMA=[7,11,16];const NP=260
const LONGE=AABB(Vector3(-2000,-60,-2000),Vector3(4000,300,4000))
var iL:=0;var tL:=0.0;var iM:=0;var tM:=0.0;var iP:=0;var P:=[];var vivas:={};var q:=-1       # vivas: as partículas que estão no ar
static func malha(l:Array,ix:PackedInt32Array)->ArrayMesh:
	var a=[];a.resize(Mesh.ARRAY_MAX);a[Mesh.ARRAY_VERTEX]=PackedVector3Array(l);a[Mesh.ARRAY_INDEX]=ix;var m=ArrayMesh.new();m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,a);return m
static func grade(A:int,H:int,f:Callable)->ArrayMesh:
	var p=[];var x=PackedInt32Array()
	for j in H+1:for i in A+1:p.append(f.call(i/float(A),j/float(H)))
	for j in H:for i in A:var a=j*(A+1)+i;x.append_array([a,a+1,a+A+1,a+1,a+A+2,a+A+1])
	return malha(p,x)
func _ready()->void:
	var G=[[esp,grade(2,56,func(j,i):return Vector3(i,0,j)),NCAS,false],[len_,grade(12,6,func(u,v):return Vector3(u*2-1,v,0)),14,false],[man,grade(8,8,func(u,v):return Vector3(u*2-1,0,v*2-1)),16,false],[pt,malha([Vector3(-1,-1,0),Vector3(1,-1,0),Vector3(1,1,0),Vector3(-1,1,0)],PackedInt32Array([0,1,2,0,2,3])),NP,true]]
	for g in G:
		var mm=MultiMesh.new();mm.transform_format=MultiMesh.TRANSFORM_3D;mm.use_colors=g[3];mm.mesh=g[1];mm.instance_count=g[2];mm.visible_instance_count=0;var n=g[0];n.multimesh=mm;n.custom_aabb=LONGE;n.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;n.visible=false;add_child(n)
		for i in g[2]:mm.set_instance_transform(i,Transform3D(Basis(Vector3.ZERO,Vector3(0,0,-9999) if n!=len_ else Vector3(-9999,0,0),Vector3(0,0,1)),Vector3.ZERO))
	for i in NP:P.append({"v":0.0})
var ul:=false
static var MT={}
static func mt(n:String,k:int)->ShaderMaterial:
	var c=n+str(k);if not MT.has(c):MT[c]=load("res://g/%s_%d.tres"%[n,k])
	return MT[c]
# os que boiam na água usam a mesma onda do mar: recebem os mesmos valores que ele
func da_agua()->Array:var k=int(jogo.cfg.q);var e=3 if jogo.ultra() else k;return [mt("espuma",e),mt("lencol",k),mt("manchaE",e)]
func troca()->void:
	q=int(jogo.cfg.q);ul=jogo.ultra();var e=3 if ul else q;if ul:for n in["espuma","manchaE"]:mt(n,3).set_shader_parameter("uEs",Ondas.espuma())
	esp.material_override=mt("espuma",e);len_.material_override=mt("lencol",q);man.material_override=mt("manchaE",e);pt.material_override=mt("pt",q)
func limpa()->void:
	tL=0;tM=0;for n in[esp,len_,man,pt]:n.visible=false
	for p in P:p.v=0.0
	vivas={}
# atrás da tela de carregar: deixa tudo à mostra para a placa preparar os programas (as instâncias vazias ficam fora da tela)
func aquece(on:bool)->void:
	if q!=int(jogo.cfg.q) or ul!=jogo.ultra():troca()
	for n in[esp,len_,man,pt]:n.visible=on;n.multimesh.visible_instance_count=1 if on else 0
# ───────── espuma no casco: [x, z, rumo, meia largura, meio comprimento, formato (1 tem proa, 2 corpo de gente), velocidade, força]
func cascos(l:Array)->void:
	var n=mini(NCAS,l.size());esp.visible=n>0;esp.multimesh.visible_instance_count=n
	for i in n:var e=l[i];esp.multimesh.set_instance_transform(i,Transform3D(Basis(Vector3(e[0],e[1],e[2]),Vector3(e[3],e[4],e[5]),Vector3(e[6],e[7],0)),Vector3.ZERO))
# ───────── folha de água. coroa: 1 abre em volta
func lencol(x:float,z:float,yaw:float,larg:float,F:float,vx:=0.0,vz:=0.0,coroa:=0.0)->void:
	var N=NLEN[maxi(q,0)];iL=(iL+1)%N;var mm=len_.multimesh;mm.visible_instance_count=N;mm.set_instance_transform(iL,Transform3D(Basis(Vector3(x,z,yaw),Vector3(jogo.uT,F,larg),Vector3(randf(),vx,vz)),Vector3(coroa,0,0)));tL=1.3;len_.visible=true
# ───────── mancha de espuma que fica. l, c: meia largura e meio comprimento
func mancha(x:float,z:float,yaw:float,l:float,c:float,F:float,d:=7.0)->void:
	# na Ultra, perto da pessoa, quem espuma é a própria água (agito.gd)
	if jogo.agt.dentro(x,z):
		for k in[-.5,0.0,.5]:jogo.agt.espuma(x+sin(yaw)*c*k,z+cos(yaw)*c*k,maxf(.3,minf(l,c)*.75),.75*F)
		return
	var N=NMA[maxi(q,0)];iM=(iM+1)%N;var mm=man.multimesh;mm.visible_instance_count=N;mm.set_instance_transform(iM,Transform3D(Basis(Vector3(x,z,yaw),Vector3(l,c,jogo.uT),Vector3(F,randf(),d*(.8+randf()*.5))),Vector3.ZERO));tM=d*1.35;man.visible=true
func cai_agua(x:float,z:float,F:float)->void:
	jogo.agt.bate(x,z,.45+.25*F,F)
	lencol(x,z,0,.34+.12*F,F,0,0,1);solta(x,jogo.M.onda(x,z,jogo.uT)+.05,z,Color("f2fbff"),int((8+16*F)*(1.0 if q else .6)),{"e":.5,"f":1.1+F,"vy":2+2.4*F,"g":-9.0,"s":.036,"v":.7})
# ───────── partículas. k: 0 poeira e fumaça, 1 água, 2 faísca, 3 fogo, 4 lasca, 5 pedaço redondo, 6 lã. Sem k, descobre pela cor. o: e espalha, f força, vy para cima, g peso, s tamanho, v vida, c cresce, vx e vz embalo
static func tipo(c:Color,o:Dictionary)->int:
	var M=maxf(c.r,maxf(c.g,c.b));var m=minf(c.r,minf(c.g,c.b));if o.get("fixo"):return 5
	return (3 if o.get("c") or float(o.get("s",0))>.25 else 2) if M>253/255.0 and m<214/255.0 else 0 if o.get("c") else 1 if c.b>=c.r and c.b>=c.g*.95 else 4
func solta(x:float,y:float,z:float,cor:Color,n:int,o:={})->void:
	var k=int(o.get("k",tipo(cor,o)));var L=cor.srgb_to_linear();var e=float(o.get("e",.4));var mm=pt.multimesh
	for i in n:
		var a=randf()*TAU;var f=float(o.get("f",3.0))*(.4+randf());var v=float(o.get("v",.8))*(.7+randf()*.6);var B=1.0 if k==2 or k==3 else .85+randf()*.3
		P[iP]={"p":Vector3(x+(randf()-.5)*e,y+(randf()-.5)*e*.6,z+(randf()-.5)*e),"d":Vector3(cos(a)*f*.6+float(o.get("vx",0)),float(o.get("vy",3.0))*(.6+randf()*.7),sin(a)*f*.6+float(o.get("vz",0))),"g":float(o.get("g",-11.0)),"s":float(o.get("s",.09))*(.6+randf()*.8),"c":float(o.get("c",0)),"a":float(o.get("a",1)),"v":v,"t":v,"k":k,"w":0.0,"wv":(randf()-.5)*(26.0 if k==4 else 8.0 if k==5 else 3.0),"r":randf(),"q":o.get("q")};vivas[iP]=1
		mm.set_instance_color(iP,Color(L.r*B,L.g*B,L.b*B));iP=(iP+1)%NP
	if q>0 and k!=0 and not o.get("c") and(k==1 and n>=8 or k==4 and n>=12 and cor.g<cor.r):solta(x,y+.12,z,Color("eefbff") if k==1 else cor.lerp(Color("d8ccb2"),.6),4 if q==2 else 3,{"k":0,"e":e*1.3,"f":float(o.get("f",3.0))*.3,"vy":1.1,"g":-1.2,"s":.10,"c":2.2,"v":.75 if k==1 else .6})
# uma só, com o rumo certo: a gota que sai do cantil, a semente que voa da mão
func uma(p:Vector3,d:Vector3,cor:Color,s:float,v:float,g:float,k:int)->void:
	var L=cor.srgb_to_linear();P[iP]={"p":p,"d":d,"g":g,"s":s,"c":0.0,"a":1.0,"v":v*.94,"t":v,"k":k,"w":randf()*6,"wv":(randf()-.5)*2.4,"r":randf(),"q":null};vivas[iP]=1;var B=.92+randf()*.14;pt.multimesh.set_instance_color(iP,Color(L.r*B,L.g*B,L.b*B));iP=(iP+1)%NP
func quadro(dt:float)->void:
	if q!=int(jogo.cfg.q) or ul!=jogo.ultra():troca()
	if tL>0:tL-=dt;len_.visible=tL>0
	if tM>0:tM-=dt;man.visible=tM>0
	if vivas.is_empty():return
	var u=-1;var ar=exp(-dt*2.4);var mm=pt.multimesh
	for i in vivas.keys():
		var p=P[i];p.v-=dt;if p.v<=0:vivas.erase(i);mm.set_instance_transform(i,Transform3D(Basis(Vector3.ZERO,Vector3.ZERO,Vector3.ZERO),Vector3.ZERO));continue
		u=maxi(u,i);var d:Vector3=p.d
		if p.k==0:d.x*=ar;d.z*=ar;d.y=d.y*ar+p.g*dt*(.3 if p.g<0 else 1.0)
		else:d.y+=p.g*dt
		p.p+=d*dt;p.w+=p.wv*dt;if p.q!=null and p.p.y<p.q and d.y<0:p.p.y=p.q;d=Vector3(d.x*.6,d.y*-.42,d.z*.6);p.wv*=.45
		p.d=d;var k=p.v/p.t;var S=p.s*((1+(1-k)*p.c)*(1.0 if p.k==0 or p.k==3 else minf(1,k*3)) if p.c else minf(1,k*2.5))
		mm.set_instance_transform(i,Transform3D(Basis(p.p+Vector3(0,S*1.1 if p.k==0 else 0.0,0),d,Vector3(k,p.r,p.a)),Vector3(S,p.k,p.w)))
	mm.visible_instance_count=u+1;pt.visible=u>=0
