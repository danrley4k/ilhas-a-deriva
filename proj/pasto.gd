class_name Pasto extends Node3D
# a grama que os animais comeram (servidor/pasto.js; poePasto e pastoG, em jogo.js). O mato some aos poucos (sem) e aparece uma mancha de terra que segue o chão, com a beirada enterrada
var jogo
var D:={}      # ilha → {"c": quadrado → quanto resta de grama, "l": o nível das poças, "m": [[x, z, quanto está molhada]…], "no": a malha}
# as poças em que os animais bebem são as da chuva, no desenho do chão. Quanto resta de água na ilha em que se está
func nivel()->float:return float(D[jogo.area.i].l) if jogo.area!=null and D.has(jogo.area.i) else 0.0
# a terra que recebeu água do balde fica escura até secar (main.manchas): [x, z, quanto, inclinação em x, em z]
func molhada()->Array:return D[jogo.area.i].m if jogo.area!=null and D.has(jogo.area.i) else []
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
	var era=D.get(I.i);var c:={};var l:=0.0;var m:=[]
	if s is Dictionary:
		for e in s.get("c",[]):c[int(e[0])]=float(e[1])
		l=Coleta.n1(s.get("l",0.0))
		if I.m!=null:for e in s.get("m",[]):var x:float=I.x+float(e[0]);var z:float=I.z+float(e[1]);m.append([x,z,float(e[2]),(jogo.M.alt(x+.7,z)-jogo.M.alt(x-.7,z))/1.4,(jogo.M.alt(x,z+.7)-jogo.M.alt(x,z-.7))/1.4])
	if era==null and c.is_empty() and l<=0 and m.is_empty():return
	var a:=Vector2(1e9,1e9);var b:=-a;var mu:bool=era!=null
	for k in c.keys()+(era.c.keys() if mu else []):
		if mu and is_equal_approx(era.c.get(k,1.0),c.get(k,1.0)):continue
		var q:=Vector2((k/81-40)*3.0,(k%81-40)*3.0);a=a.min(q);b=b.max(q+Vector2(3,3))
	# só mudou a água: a malha da terra continua a mesma
	if mu and b.x<=a.x and era.no:era.l=l;era.m=m;return
	if mu and era.no:era.no.queue_free()
	D[I.i]={"c":c,"l":l,"m":m,"no":null};if I.m==null:return
	if b.x>a.x:jogo.cs.capim(I,Rect2(a,b-a))
	var g=malha(I,c);if g==null:return
	var n:=MeshInstance3D.new();n.mesh=g;n.material_override=load("res://g/lambert_0.tres");n.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;n.position=Vector3(I.x,-I.sink,I.z);n.visibility_range_end=130.0;add_child(n);D[I.i].no=n
static func cor(c:Color)->Color:var k:=c.srgb_to_linear();return Color(sqrt(k.r/1.3),sqrt(k.g/1.3),sqrt(k.b/1.3))
func malha(I,C:Dictionary):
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
func _balde(agua:bool)->ArrayMesh:
	var p:=PackedVector3Array();var n:=PackedVector3Array();var c:=PackedColorArray()
	var anel:=func(r0:float,y0:float,r1:float,y1:float,k:Color)->void:
		for i in 12:
			var a:=i/12.0*TAU;var b:=(i+1)/12.0*TAU;var A:=Vector3(cos(a)*r0,y0,sin(a)*r0);var B:=Vector3(cos(b)*r0,y0,sin(b)*r0);var C:=Vector3(cos(b)*r1,y1,sin(b)*r1);var E:=Vector3(cos(a)*r1,y1,sin(a)*r1)
			var m:=Vector3.UP if is_equal_approx(y0,y1) else Vector3(cos((a+b)/2),.1,sin((a+b)/2)).normalized()
			for v in[A,C,B,A,E,C] if (C-A).cross(B-A).dot(m)>0 else[A,B,C,A,C,E]:p.append(v);n.append(m);c.append(cor(k))
	anel.call(.10,-.24,.135,-.02,Color("9a6538"));anel.call(.139,-.065,.143,-.035,Color("5d7f8e"));anel.call(.110,-.205,.115,-.175,Color("5d7f8e"));if agua:anel.call(.0,-.035,.128,-.035,Color("53c9dd"))
	else:anel.call(.0,-.215,.105,-.215,Color("3d2818"))
	var A_:=[];A_.resize(Mesh.ARRAY_MAX);A_[Mesh.ARRAY_VERTEX]=p;A_[Mesh.ARRAY_NORMAL]=n;A_[Mesh.ARRAY_COLOR]=c;var g:=ArrayMesh.new();g.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,A_);return g
# na mão enquanto está cheio, e no gesto de derramar (a tarefa "rega", em coleta.gd): vira para a frente e a água sai de uma vez
var bG:=[];var tB:=0.0
func _process(dt:float)->void:
	var co:Coleta=jogo.co;var rg:bool=jogo.pega>=0 and co.tn=="rega"
	var ve:bool=(balde and jogo.golpe<0 or rg) and jogo.estado=="jogo" and not jogo.nada and not jogo.br.bordo and jogo.P.visible
	if not ve:
		if bN:bN.visible=false
		return
	if bN==null:bG=[_balde(false),_balde(true)];bN=MeshInstance3D.new();bN.material_override=load("res://g/lambert_0.tres");add_child(bN)
	var t:float=jogo.pega if rg else 0.0;var v:float=Mundo.ss(.16,.34,t)*(1-Mundo.ss(.76,.90,t)) if rg else 0.0;bN.mesh=bG[1 if not rg or t<.30 else 0]
	var P:Pessoa=jogo.P;var h:Vector3=P.global_transform*(P.sk.transform*P.sk.get_bone_global_pose(30).origin);var f:=Vector3(sin(jogo.yaw),0,cos(jogo.yaw))
	bN.global_transform=Transform3D(Basis.from_euler(Vector3(1.95*v,jogo.yaw,0),EULER_ORDER_YXZ),h+Vector3(0,-.10+.10*v,0)+f*.10*v);bN.visible=true
	if rg and t>.26 and t<.62:
		tB-=dt;if tB>0:return
		var q:int=int(jogo.cfg.q);tB=.016 if q else .045;var ag=jogo.br.ag;var p:=bN.global_position+f*.16-Vector3(0,.04,0);var c:float=jogo.pos.y+.04;var l:=Vector3(f.z,0,-f.x)
		for i in(5 if q else 3):var w:=(randf()-.5)*.8;ag.uma(p+l*w*.12,f*(1.2+randf()*1.1)+l*w-Vector3(0,.1+randf()*.4,0),Color("bfeaff" if randf()<.5 else "8fd6ea"),.026+randf()*.018,sqrt(maxf(.05,p.y-c)/4.6)*.98,-9.2,1)
		ag.solta(p.x+f.x*.75,c+.03,p.z+f.z*.75,Color("d9f4ff"),3 if q else 1,{"e":.35,"f":.9,"vy":1.1,"g":-7,"s":.018,"v":.35,"k":1})
