class_name Pasto extends Node3D
# a grama que os animais comeram e as poças de chuva (servidor/pasto.js; poePasto e pastoG, em jogo.js). O mato some aos poucos (sem) e aparece uma mancha de terra que segue o chão, com a beirada enterrada
var jogo
var D:={}      # ilha → {"c": quadrado → quanto resta de grama, "p": [[x, z, água]…], "no": a malha}
func limpa()->void:
	balde=false
	for k in D:if D[k].no:D[k].no.queue_free()
	D={}
static func quad(x:float,z:float)->int:return (floori(x/3.0)+40)*81+floori(z/3.0)+40
func tem(I)->bool:return D.has(I.i) and not D[I.i].c.is_empty()
# o mato deste ponto (contado do meio da ilha) já foi comido?
func sem(I,x:float,z:float)->bool:
	var v=D[I.i].c.get(quad(x,z));return v!=null and v<.2+.6*Clima.h(x*3.1,z*2.7)
func poe(I,s)->void:
	var era=D.get(I.i);var c:={};var p:=[]
	if s is Dictionary:
		for e in s.get("c",[]):c[int(e[0])]=float(e[1])
		p=s.get("p",[])
	if era==null and c.is_empty() and p.is_empty():return
	var a:=Vector2(1e9,1e9);var b:=-a;var mu:bool=era!=null
	for k in c.keys()+(era.c.keys() if mu else []):
		if mu and is_equal_approx(era.c.get(k,1.0),c.get(k,1.0)):continue
		var q:=Vector2((k/81-40)*3.0,(k%81-40)*3.0);a=a.min(q);b=b.max(q+Vector2(3,3))
	if mu and era.no:era.no.queue_free()
	D[I.i]={"c":c,"p":p,"no":null};if I.m==null:return
	if b.x>a.x:jogo.cs.capim(I,Rect2(a,b-a))
	var g=malha(I,c,p);if g==null:return
	var n:=MeshInstance3D.new();n.mesh=g;n.material_override=load("res://g/lambert_0.tres");n.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;n.position=Vector3(I.x,-I.sink,I.z);n.visibility_range_end=130.0;add_child(n);D[I.i].no=n
static func cor(c:Color)->Color:var k:=c.srgb_to_linear();return Color(sqrt(k.r/1.3),sqrt(k.g/1.3),sqrt(k.b/1.3))
func malha(I,C:Dictionary,poc:Array):
	var p:=PackedVector3Array();var n:=PackedVector3Array();var c:=PackedColorArray();var x:=PackedInt32Array();var V:={};var L:={}
	var alto:=func(X:float,Z:float)->float:return I.altura(I.x+X,I.z+Z)
	var ru:=func(X:float,Z:float)->float:
		var i:=floorf(X);var j:=floorf(Z);var u:=Mundo.ss(0,1,X-i);var w:=Mundo.ss(0,1,Z-j);return lerpf(lerpf(Clima.h(i,j),Clima.h(i+1,j),u),lerpf(Clima.h(i,j+1),Clima.h(i+1,j+1),u),w)
	var bota:=func(X:float,Y:float,Z:float,k:Color)->int:
		p.append(Vector3(X,Y,Z));n.append(Vector3(alto.call(X-.5,Z)-alto.call(X+.5,Z),1,alto.call(X,Z-.5)-alto.call(X,Z+.5)).normalized());c.append(cor(k));return p.size()-1
	var pt:=func(X:int,Z:int)->Array:
		var ch:=Vector2i(X,Z);if V.has(ch):return V[ch]
		var a:=X/3.0-.5;var b:=Z/3.0-.5;var i:=floori(a);var j:=floori(b);var u:=a-i;var w:=b-j
		var v:=lerpf(lerpf(C.get((i+40)*81+j+40,1.0),C.get((i+41)*81+j+40,1.0),u),lerpf(C.get((i+40)*81+j+41,1.0),C.get((i+41)*81+j+41,1.0),u),w)
		var r:float=ru.call(X*.8+4,Z*.8);var d:=Mundo.ss(.28,.70,1.0-v+(r-.5)*.35)
		var k:=Color("8a6a44").lerp(Color("67502f"),ru.call(X*.35,Z*.35+9)).lerp(Color("6f7a3a"),.75*(1.0-d))*(.82+.36*r)
		var q:=[d>.01,bota.call(float(X),alto.call(float(X),float(Z))+lerpf(-.10,.05,d),float(Z),k)];V[ch]=q;return q
	for k in C:
		if C[k]>=.85:continue
		for a in range(-1,2):for b in range(-1,2):L[k+a*81+b]=1
	for k in L:
		var X:int=(k/81-40)*3;var Z:int=(k%81-40)*3
		for a in 3:for b in 3:
			var q:=[pt.call(X+a,Z+b),pt.call(X+a+1,Z+b),pt.call(X+a+1,Z+b+1),pt.call(X+a,Z+b+1)]
			if q[0][0] or q[1][0] or q[2][0] or q[3][0]:x.append_array([q[0][1],q[1][1],q[3][1],q[1][1],q[2][1],q[3][1]])
	for e in poc:
		var X:=float(e[0]);var Z:=float(e[1]);var R:=.45+.85*sqrt(float(e[2]));var o:int=bota.call(X,alto.call(X,Z)+.045,Z,Color("9fd0e2"))
		for r in 2:for i in 14:
			var a:=i/14.0*TAU;var q:=R*(1.12 if r else .86)*(1.0+.16*sin(a*2+X)+.10*sin(a*3+Z));var u:=X+cos(a)*q;var w:=Z+sin(a)*q
			bota.call(u,alto.call(u,w)+(-.03 if r else .035),w,Color("5b4a33") if r else Color("7fb6cc"))
		for i in 14:var a:=o+1+i;var b:=o+1+(i+1)%14;x.append_array([o,a,b,a,a+14,b,b,a+14,b+14])
	if x.is_empty():return null
	var A:=[];A.resize(Mesh.ARRAY_MAX);A[Mesh.ARRAY_VERTEX]=p;A[Mesh.ARRAY_NORMAL]=n;A[Mesh.ARRAY_COLOR]=c;A[Mesh.ARRAY_INDEX]=x;var g:=ArrayMesh.new();g.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,A);return g
# ───────── o painel do animal (desenhado por turma.gd)
# fome, sede e vida, de 1 em 1% (ef). A vida é a menor entre a do corpo e a da briga (hp), para baixar na hora do golpe
static func estado(a)->Array:
	var l=[a.ef%101,(a.ef/101)%101,a.ef/10201] if a.ef>=0 else [a.es%21*5,(a.es/21)%21*5,a.es/441*5];l[2]=mini(l[2],int(a.hp));return l
static func frase(f:int,s:int)->String:
	if f<=0 or s<=0:return "Está morrendo de %s!"%("sede" if s<=0 else "fome")
	return "Com fome e com sede." if f<30 and s<30 else "Com fome: precisa de grama ou cocho." if f<30 else "Com sede: precisa de poça ou água no cocho." if s<30 else "Está bem."
# ───────── o balde do tanque de chuva: cheio na mão direita até jogar a água
var balde:=false;var bN:MeshInstance3D=null
func encheu(d:Dictionary)->void:
	balde=int(d.get("v",0))==1
	if balde:jogo.ui.avisa("Balde cheio","Jogue a água na grama, na horta, nas árvores ou no cocho.",2.4)
	elif not d.get("co"):
		var p:Vector3=jogo.pos;jogo.br.ag.solta(p.x+sin(jogo.yaw)*.9,p.y+.5,p.z+cos(jogo.yaw)*.9,Color("8fd6ea"),16 if int(jogo.cfg.q)==0 else 34,{"f":2.6,"vy":1.6,"g":-9,"s":.045,"v":.7})
func _balde()->ArrayMesh:
	var p:=PackedVector3Array();var n:=PackedVector3Array();var c:=PackedColorArray()
	var anel:=func(r0:float,y0:float,r1:float,y1:float,k:Color)->void:
		for i in 12:
			var a:=i/12.0*TAU;var b:=(i+1)/12.0*TAU;var A:=Vector3(cos(a)*r0,y0,sin(a)*r0);var B:=Vector3(cos(b)*r0,y0,sin(b)*r0);var C:=Vector3(cos(b)*r1,y1,sin(b)*r1);var E:=Vector3(cos(a)*r1,y1,sin(a)*r1)
			var m:=Vector3.UP if is_equal_approx(y0,y1) else Vector3(cos((a+b)/2),.1,sin((a+b)/2)).normalized()
			for v in[A,C,B,A,E,C] if (C-A).cross(B-A).dot(m)>0 else[A,B,C,A,C,E]:p.append(v);n.append(m);c.append(cor(k))
	anel.call(.10,-.24,.135,-.02,Color("9a6538"));anel.call(.139,-.065,.143,-.035,Color("5d7f8e"));anel.call(.110,-.205,.115,-.175,Color("5d7f8e"));anel.call(.0,-.035,.128,-.035,Color("53c9dd"))
	var A_:=[];A_.resize(Mesh.ARRAY_MAX);A_[Mesh.ARRAY_VERTEX]=p;A_[Mesh.ARRAY_NORMAL]=n;A_[Mesh.ARRAY_COLOR]=c;var g:=ArrayMesh.new();g.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,A_);return g
func _process(_dt:float)->void:
	var ve:bool=balde and jogo.estado=="jogo" and not jogo.nada and not jogo.br.bordo and jogo.P.visible
	if not ve:
		if bN:bN.visible=false
		return
	if bN==null:bN=MeshInstance3D.new();bN.mesh=_balde();bN.material_override=load("res://g/lambert_0.tres");add_child(bN)
	var P:Pessoa=jogo.P;var h:Vector3=P.global_transform*(P.sk.transform*P.sk.get_bone_global_pose(30).origin);bN.global_position=h+Vector3(0,-.10,0);bN.visible=true
