class_name Construir extends Control
# o modo construir: a barra de peças, os botões e a sombra colorida do lugar em que a peça vai ficar. Quem decide é regras.gd; aqui é o desenho e o dedo
const AR=Color("ffe3ae");const TX=Color("fdf3e0");const OU=Color("ffcf6b")
var jogo;var o=null;var fa:=MeshInstance3D.new();var mt:=ShaderMaterial.new();var FM:={};var fk:="";var fA:=Vector3.ZERO;var ch:="";var ap:=""
func ui()->Interface:return jogo.ui
func _init()->void:mouse_filter=Control.MOUSE_FILTER_IGNORE;visible=false;fa.visible=false;fa.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;fa.extra_cull_margin=2
func pronto()->void:mt.shader=load("res://sh/obra.gdshader");mt.render_priority=7;fa.material_override=mt;jogo.add_child(fa)
# atrás da tela de carregar: a placa prepara a cor da sombra antes, para o modo construir não engasgar ao abrir
func aquece(p)->void:
	fa.visible=p!=null;if p!=null:fa.mesh=BoxMesh.new();fa.position=p;fa.scale=Vector3.ONE*.2
func on()->bool:return o!=null
func chega(n)->void:
	if n==null or jogo.estado!="jogo":
		if o!=null:some()
		return
	var era=o!=null;o=n;var f=o.fan;var k=str(o.b,o.t,o.nao,o.ok,o.g,o.n,o.d)
	if not era:visible=true;ui().pai.queue_redraw()
	if str(o.b[1][0])!=br_:br_=str(o.b[1][0]);adianta()
	if k!=ch:ch=k;queue_redraw()
	if f==null:fa.visible=false;fk="";return
	var fc=str(f[0])+"/"+str(int(f[1]));molde(str(f[0]),int(f[1]));fA=Vector3(f[2],f[3],f[4]);if fk!=fc or not fa.visible or fa.position.distance_to(fA)>7 or not desliza(str(f[0])):fa.position=fA
	fk=fc;fa.rotation.y=float(f[5]);fa.scale=Vector3(f[6],f[7],f[8]);var c=Color(str(f[9]));mt.set_shader_parameter("cor",Vector3(c.r,c.g,c.b));fa.mesh=FM.get(fc);fa.visible=fa.mesh!=null
# os móveis andam macio com a pessoa; as peças da casa pulam de lugar em lugar
static func desliza(k:String)->bool:return not k in["p","w","d","j","t","e","muro"]
func molde(t:String,r:int)->void:
	var k="%s/%d"%[t,r];if FM.has(k):return
	FM[k]=null
	if t=="muro":
		var b=BoxMesh.new();b.size=Vector3(1,2.7,.62);var A=b.get_mesh_arrays();var V:PackedVector3Array=A[Mesh.ARRAY_VERTEX];for i in V.size():V[i].y+=1.0
		A[Mesh.ARRAY_VERTEX]=V;var a=ArrayMesh.new();a.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,A);FM[k]=a;return
	jogo.cs.of.pede("fan"+k,"app_fan",{"t":t,"r":r},func(q):
		if q is Dictionary and q.get("sam"):FM[k]=q.sam
		if fk==k and o!=null:fa.mesh=FM[k];fa.visible=fa.mesh!=null
	,0.0)
# as sombras das peças desta barra ficam prontas antes de serem escolhidas (e guardadas no aparelho)
var br_:=""
func adianta()->void:
	for b in o.b:
		var k=str(b[0]);if k[0]==">" or k=="x" or k.begins_with("mur"):continue
		for r in({"w":2,"d":2,"j":2,"e":4}.get(k,1)):molde(k,r)
func some()->void:o=null;visible=false;fa.visible=false;fk="";ch="";ap="";ui().pai.queue_redraw()
func sai()->void:
	if o!=null:jogo.rg.faz(["sai"])
func fecha()->void:
	if o!=null:some();jogo.rg.obra=false;jogo.rg.faz(["para"])
func _process(dt:float)->void:
	if o==null:return
	if fa.visible and fk!="":fa.position=fa.position.lerp(fA,1-exp(-dt*16))
# ───────── o lugar de cada coisa: as mesmas medidas do navegador nos três formatos
func med()->Dictionary:
	var f=ui().fmt;return {"pe":{"s":Vector2(32,50),"g":3.0,"p":5.0,"b":8.0,"t":74.0,"ok":[12,122,74,74],"g_":[80,178,48,48],"x":[94,122,48,48],"n":[12,204,74,46],"d":[12,256,74,46],"ic":22.0,"z":9.0},"deitado":{"s":Vector2(39,46),"g":3.0,"p":4.0,"b":4.0,"t":61.0,"ok":[14,12,70,70],"g_":[80,66,46,46],"x":[92,12,46,46],"n":[14,90,70,42],"d":[14,138,70,42],"ic":20.0,"z":9.0},"pc":{"s":Vector2(54,58),"g":5.0,"p":6.0,"b":8.0,"t":84.0,"ok":[22,20,78,78],"g_":[94,80,52,52],"x":[110,20,52,52],"n":[22,108,78,50],"d":[22,166,78,50],"ic":27.0,"z":10.5}}[f]
func ret(a:Array)->Rect2:var u=ui();return Rect2(u.LW-a[0]-a[2],u.LH-a[1]-a[3],a[2],a[3])
func barra()->Array:
	var u=ui();var M=med();var n=o.b.size();var w=minf(M.s.x,(u.LW-4-M.p*2-M.g*(n-1))/n);var W=n*w+(n-1)*M.g+M.p*2;var h=M.s.y+M.p*2;var r=Rect2(u.LW/2-W/2,u.LH-M.b-h,W,h);var l=[];for i in n:l.append(Rect2(r.position.x+M.p+i*(w+M.g),r.position.y+M.p,w,M.s.y))
	return [r,l]
func _draw()->void:
	if o==null:return
	var u=ui();var M=med();var B=barra();u.caixa(self,B[0],Color("0b3b48",.84),M.s.y*.38,Color(1,1,1,.16))
	for i in o.b.size():
		var b=o.b[i];var r:Rect2=B[1][i];var on_=int(b[4])>0;var pg=int(b[3])>0;u.caixa(self,r,Color(1,1,1,.24 if ap=="b%d"%i else .15),minf(14,r.size.x*.38),OU if on_ else Color("8fe6a5") if pg else Color(1,1,1,.12),2.5 if on_ else 1.5)
		var k=minf(M.ic,r.size.x-6);u.poe_ico(self,b[1],Rect2(r.get_center().x-k/2,r.position.y+(r.size.y-k-12)/2,k,k));var z=M.z;var t=str(b[2]);while u.larg(u.fb,t,z)>r.size.x+2 and z>6.5:z-=.25
		u.texto(self,u.fb,Vector2(r.get_center().x-u.larg(u.fb,t,z)/2,r.end.y-(r.size.y-k-12)/2-2),t,z,Color("c9ffd6") if pg else TX)
		if u.fmt=="pc":u.texto(self,u.fb,r.position+Vector2(5,12),str(i+1),9.5,Color(TX,.7))
	# o recado: o que vai ser feito e quanto custa, ou por que não dá
	var z=14.0 if u.fmt!="deitado" else 12.5;var l=u.quebra(u.fb,str(o.t),z,minf(u.LW-46,560));var w=0.0;for q in l:w=maxf(w,u.larg(u.fb,q,z))
	var h=l.size()*z*1.22+(10 if u.fmt!="deitado" else 7);var r=Rect2(u.LW/2-w/2-13,u.LH-M.t-h,w+26,h);u.caixa(self,r,Color("a3301b") if o.nao else AR,10);for i in l.size():u.texto(self,u.fb,Vector2(u.LW/2-u.larg(u.fb,l[i],z)/2,r.position.y+(5 if u.fmt!="deitado" else 3.5)+z*.95+i*z*1.22),l[i],z,Color.WHITE if o.nao else Color("2b1606"))
	redondo(ret(M.ok),o.ok[0],o.ok[1],32.0 if u.fmt!="deitado" else 28.0,14.0 if u.fmt!="deitado" else 13.0,"ok",Color("04202c",.58) if o.nao else Color("3f7a2c",.8),Color("ead9b6",.5) if o.nao else Color("a7f08b"),.72 if o.nao else 1.0,3.0)
	redondo(ret(M.x),"fechar","Sair",21,11.5,"x",Color("04202c",.72),Color("ead9b6",.55),1,2.0);if o.g:redondo(ret(M.g_),"trocar","Girar",21,11.5,"g",Color("04202c",.72),Color("ead9b6",.55),1,2.0)
	for q in["n","d"]:
		if not o[q][0]:continue
		var R=ret(M[q]);u.caixa(self,R,Color("04202c",.9 if ap==q else .72),14,Color("ead9b6",.55),2);u.poe_ico(self,o[q][1] if q=="n" else "escada",Rect2(R.get_center().x-10,R.position.y+5,20,20));var t=str(o[q][2]);u.texto(self,u.fb,Vector2(R.get_center().x-u.larg(u.fb,t,12)/2,R.end.y-7),t,12,TX)
func redondo(r:Rect2,i:String,t:String,k:float,z:float,q:String,fu:Color,bo:Color,op:float,lb:float)->void:
	var u=ui();var m=r.get_center();var R=r.size.x/2*(.93 if ap==q else 1.0);draw_circle(m*u.esc,R*u.esc,Color(fu,fu.a*op),true,-1,true);draw_circle(m*u.esc,(R-lb/2)*u.esc,Color(bo,bo.a*op),false,lb*u.esc,true);u.poe_ico(self,i,Rect2(m.x-k/2,m.y-k/2-z*.55,k,k),op);u.texto(self,u.fb,Vector2(m.x-u.larg(u.fb,t,z)/2,m.y+k/2+z*.45),t,z,Color(TX,op))
# ───────── o dedo: devolve o que foi tocado, ou vazio
func acha(p:Vector2)->String:
	var M=med();var B=barra();for i in B[1].size():if B[1][i].grow(1.5).has_point(p):return "b%d"%i
	if B[0].has_point(p):return "nada"
	for q in[["ok","ok"],["x","x"],["g","g_"],["n","n"],["d","d"]]:
		if q[0]=="g" and not o.g or q[0] in["n","d"] and not o[q[0]][0]:continue
		var r=ret(M[q[1]]);if q[0] in["n","d"] and r.grow(2).has_point(p) or not q[0] in["n","d"] and p.distance_to(r.get_center())<r.size.x/2+4:return q[0]
	return ""
func toca(q:String)->void:
	var R=jogo.rg;ap=q;queue_redraw()
	if q[0]=="b":R.faz(["esc",o.b[int(q.substr(1))][0]])
	else:
		match q:
			"ok":R.faz(["ok"])
			"x":R.faz(["sai"])
			"g":R.faz(["gira"])
			"n":R.faz(["mat"])
			"d":R.faz(["andar"])
func solta()->void:
	if ap!="":ap="";queue_redraw()
# tocou no chão: a peça vai para lá
func chao(p:Vector2)->void:var s=jogo.cam.get_viewport().get_visible_rect().size;var q=p*ui().esc;jogo.rg.faz(["toca",q.x/s.x*2-1,1-q.y/s.y*2],jogo.rg.camera())
# teclas, como no navegador
func tecla(k:int)->bool:
	match k:
		KEY_N:jogo.rg.faz(["mat"])
		KEY_G:jogo.rg.faz(["andar"])
		KEY_R:jogo.rg.faz(["gira"])
		KEY_E,KEY_ENTER,KEY_KP_ENTER,KEY_F:jogo.rg.faz(["ok"])
		KEY_B,KEY_ESCAPE:sai()
		_:
			if k>=KEY_1 and k<=KEY_9 and k-KEY_1<o.b.size():jogo.rg.faz(["esc",o.b[k-KEY_1][0]])
			else:return false
	return true
