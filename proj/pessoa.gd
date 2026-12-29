class_name Pessoa extends Node3D
# o boneco: os mesmos ossos e as mesmas poses do jogo, guardadas quadro a quadro. Cada corpo é a base (homem ou mulher) com a cabeça do corte e do chapéu escolhidos, e as cores vêm no material
static var D={};static var C={};static var mex:PackedInt32Array;static var cad:Array;static var SK:Skin;static var V={};static var MC={};static var MT={}
var sk:=Skeleton3D.new();var qA:Array[Quaternion]=[];var hA:=Vector3.ZERO;var ms:=[]
var fem:=0;var vis:=[0,0,0,0,0,0];var slot:=0;var Q:=-1;var longe:=false;var ch:=""
static func le()->void:
	if D.size():return
	D=JSON.parse_string(FileAccess.get_file_as_string("res://g/pose.json"));V=JSON.parse_string(FileAccess.get_file_as_string("res://g/gente.json"));mex=PackedInt32Array(D.mex);cad=D.cad;SK=Skin.new()
	for i in 37:var m=D.inv[i];SK.add_bind(i,Transform3D(Vector3(m[0],m[1],m[2]),Vector3(m[4],m[5],m[6]),Vector3(m[8],m[9],m[10]),Vector3(m[12],m[13],m[14])))
	for n in D.clipes:
		var k=D.clipes[n];var q:Array[Quaternion]=[];var h=PackedVector3Array()
		for f in k.q:
			for i in mex.size():q.append(Quaternion(f[i*4],f[i*4+1],f[i*4+2],f[i*4+3]).normalized())
		for f in k.h:h.append(Vector3(f[0],f[1],f[2]))
		C[n]={"q":q,"h":h,"n":h.size(),"per":k.per}
func _init()->void:
	le();var d=D
	for i in 37:sk.add_bone("o%d"%i)
	for i in 37:
		var pa=int(d.pais[i]);if pa>=0:sk.set_bone_parent(i,pa)
		sk.set_bone_pose_position(i,Vector3(d.pos[i*3],d.pos[i*3+1],d.pos[i*3+2]));sk.set_bone_pose_rotation(i,Quaternion(d.q0[i*4],d.q0[i*4+1],d.q0[i*4+2],d.q0[i*4+3]).normalized());sk.set_bone_pose_scale(i,Vector3.ONE*maxf(d.esc[i],.0001))
	for i in mex.size():qA.append(sk.get_bone_pose_rotation(mex[i]))
	hA=sk.get_bone_pose_position(0);add_child(sk)
	# o corpo que se vê e o que só faz sombra (o de longe, bem mais simples)
	for j in 2:
		var m=MeshInstance3D.new();m.skin=SK;sk.add_child(m);m.skeleton=NodePath("..");m.extra_cull_margin=1.0;m.layers=3 if j==0 else 1;m.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_SHADOWS_ONLY if j else GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;ms.append(m)
# visual que veio do servidor: só entra se todos os números existem nas listas
static func vis_ok(v,s:int)->Array:
	le()
	if v is Array and v.size()==6:
		var r=[];for i in 6:
			var n=int(v[i]);if n<0 or n>=int(V.lim[i]):return [s%4,s%4,0,s%4,s%4,s%4]
			r.append(n)
		var k=r[2]&31;var h=r[2]>>5;r[2]=(k if k<8 else 0)+32*(h if h<4 else 0);return r
	return [s%4,s%4,0,s%4,s%4,s%4]
static func arquivos(q:String,f:int,k:int)->Array:return ["res://g/gente/%s%d.res"%[q,f],"res://g/gente/%s%d_%d.res"%[q,f,k]]
# a malha pronta: base e cabeça em uma só. Fica guardada para quem tiver o mesmo corte
# AR: os pontos de cada arquivo, já lidos. Ler de volta o que está na placa faz o jogo inteiro esperar por ela: por isso é feito atrás da tela de carregar (adianta). PD: as que uma linha à parte está juntando
static var AR={};static var PD={}
static func arr(a:String)->Array:return AR[a] if AR.has(a) else load(a).surface_get_arrays(0)
# tudo: todos os cortes de cabelo e chapéu, para o aparelho com memória de sobra; senão só os dois corpos
static func adianta(q:int,tudo:bool)->void:
	var n={}
	for t in["L",str(q)]:for f in 2:
		var b="res://g/gente/%s%d.res"%[t,f];n[b]=arr(b)
		if tudo:for h in 4:for k in 8:var c="res://g/gente/%s%d_%d.res"%[t,f,k+32*h];if ResourceLoader.exists(c):n[c]=arr(c)
	AR=n
static func junta(q:String,f:int,k:int)->ArrayMesh:
	var ar=arquivos(q,f,k);var A=arr(ar[0]).duplicate();var B=arr(ar[1]).duplicate();var n=A[Mesh.ARRAY_VERTEX].size();var x:PackedInt32Array=B[Mesh.ARRAY_INDEX].duplicate()
	for i in x.size():x[i]+=n
	B[Mesh.ARRAY_INDEX]=x
	for i in A.size():
		if A[i]!=null and B[i]!=null:A[i]=A[i]+B[i]
	var m=ArrayMesh.new();m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,A,[],{},Mesh.ARRAY_CUSTOM_RGBA_FLOAT<<Mesh.ARRAY_FORMAT_CUSTOM0_SHIFT if q=="2" else 0);return m
static func malha(q:String,f:int,k:int)->ArrayMesh:
	var c="%s%d.%d"%[q,f,k];if not MC.has(c):MC[c]=junta(q,f,k)
	return MC[c]
# já dá para mostrar esta pessoa? Se não, uma linha à parte junta a malha dela, e o jogo não espera
static func tem(q:String,f:int,k:int)->bool:
	var c="%s%d.%d"%[q,f,k];if MC.has(c):return true
	if not PD.has(c):PD[c]=WorkerThreadPool.add_task(func():_guarda.call_deferred(c,junta(q,f,k)))
	return false
static func _guarda(c:String,m:ArrayMesh)->void:
	WorkerThreadPool.wait_for_task_completion(PD[c]);PD.erase(c);if not MC.has(c):MC[c]=m
static func tinta(q:int,v:Array,s:int)->ShaderMaterial:
	var c="%d.%d.%s"%[q,s,str([v[0],v[1],v[3],v[4],v[5]])]
	if MT.has(c):return MT[c]
	var L=func(h):var o=Color(h).srgb_to_linear();return Vector3(o.r,o.g,o.b)
	var pe=L.call(V.cor.pele[v[0]]);var ro=L.call("ef6f6a");var p=PackedVector3Array([Vector3.ONE,pe,L.call(V.cor.cab[v[1]]),L.call(V.cor.cam[v[3]]),L.call(V.cor.cal[v[4]]),L.call(V.cor.len[v[5]]),L.call(V.cha[s%4]),pe.lerp(ro,.38),pe.lerp(ro,.17)])
	var m:ShaderMaterial=load("res://g/pessoa_%d.tres"%q).duplicate();m.set_shader_parameter("pal",p);MT[c]=m;return m
func veste(f:int,v:Array,s:int,q:int,lg:=false)->void:
	var c="%d%s%d%d%s"%[f,str(v),s,q,"L" if lg else ""]
	if c==ch:return
	ch=c;fem=f;vis=v;slot=s;Q=q;longe=lg;ms[0].mesh=malha("L" if lg else str(q),f,v[2]);ms[1].mesh=malha("L",f,v[2]);ms[0].material_override=tinta(1 if lg and q>1 else q,v,s);ms[1].material_override=load("res://g/sombra.tres")
func sombra(on:bool)->void:ms[1].visible=on
var _q:Array[Quaternion]=[];var _h:=Vector3.ZERO
# lê o clipe n na fase f (0 a 1); cic: dá a volta
func amostra(n:String,f:float,cic:=true)->void:
	var k=C[n];var t=(fposmod(f,1.0)*k.n) if cic else clampf(f,0.0,.9999)*(k.n-1);var a=int(t);var b=(a+1)%k.n if cic else mini(a+1,k.n-1);var w=t-a;var m=mex.size();var q=k.q;_q.resize(m)
	for i in m:_q[i]=q[a*m+i].slerp(q[b*m+i],w)
	_h=k.h[a].lerp(k.h[b],w)
func mistura(n:String,f:float,w:float,cic:=true)->void:
	if w<.002:return
	var g=_q.duplicate();var h=_h;amostra(n,f,cic)
	for i in _q.size():_q[i]=g[i].slerp(_q[i],w)
	_h=h.lerp(_h,w)
# ───────── em pé em um barco: o pé fica colado no convés, o corpo inclina um pouco com ele, e a pessoa se equilibra. Chamado depois de poe()
# pe: onde o pé está; T: a inclinação do convés, sem o rumo; vel: andando, as pernas já se mexem sozinhas
var eqN:=Vector3.UP;var eqV:=Vector3.ZERO;var eqL:=Vector3.ZERO;var eqW:=0.0;var eqT:=-1.0;const EQ=.42
func equilibra(pe:Vector3,T:Basis,yaw:float,vel:float,t:float,mexe:=true)->void:
	var dt=t-eqT;var N=T.y;if dt<0 or dt>.5:eqN=N;eqV=Vector3.ZERO;eqL=Vector3.ZERO;eqW=0.0;dt=0.0
	eqT=t;if dt>0:eqV=eqV.lerp((N-eqN)/maxf(dt,.004),1-exp(-dt*7));eqN=N
	var q=T.get_rotation_quaternion();var Y=Basis(Vector3.UP,yaw);position=pe;basis=Basis(Quaternion.IDENTITY.slerp(q,EQ))*Y
	if not mexe:return
	# o tronco vai contra o balanço, como quem segura o equilíbrio: tanto mais quanto mais depressa o convés vira
	var k=1-exp(-dt*5.0);eqL=eqL.lerp((eqV*-.55-Vector3(N.x,0,N.z)*.30).limit_length(.30),k);eqW=lerpf(eqW,clampf(eqV.length()*2.6+Vector2(N.x,N.z).length()*1.5-.10,0,1),k)
	var pa=1.0-Mundo.ss(.4,2.0,vel);var L=Y.inverse()*eqL;var tr=Quaternion.from_euler(Vector3(L.z*.6,0,-L.x*.6));var w=eqW
	var pq=Basis(Quaternion.IDENTITY.slerp(q,1.0-EQ));var pn=(Y.inverse()*pq*Y).get_rotation_quaternion();var jo=.36*w*pa
	var g=[];g.resize(13);var X=Vector3.RIGHT
	for i in 13:
		var b=qA[i];var p=-1 if i==0 else sk.get_bone_parent(i);var G:Quaternion=Quaternion.IDENTITY if p<0 else g[p];var d=Quaternion.IDENTITY
		match i:
			1:d=tr*Quaternion(X,.10*w*pa)
			2:d=tr.inverse()
			3:d=Quaternion(Vector3.BACK,.62*w*(.5+.5*pa))
			5:d=Quaternion(Vector3.BACK,-.62*w*(.5+.5*pa))
			7,9:d=Quaternion(X,-jo)*Quaternion(Vector3.BACK,(.10 if i==7 else -.10)*w*pa)
			8,10:d=Quaternion(X,jo*2.0)
			11,12:d=pn*Quaternion(X,-jo)
		var r=(G.inverse()*d*G*b).normalized() if d!=Quaternion.IDENTITY else b;g[i]=(G*r).normalized();sk.set_bone_pose_rotation(mex[i],r)
	sk.set_bone_pose_position(0,hA-Vector3(0,.72*(1-cos(jo)),0))
static func cadencia(v:float)->float:
	var i=0
	while i<cad.size()-2 and v>cad[i+1][0]:i+=1
	return lerpf(cad[i][1],cad[i+1][1],clampf((v-cad[i][0])/(cad[i+1][0]-cad[i][0]),0,1))
# põe a pose, chegando nela depressa em vez de pular
func poe(k:float)->void:
	for i in mex.size():
		qA[i]=qA[i].slerp(_q[i],k);sk.set_bone_pose_rotation(mex[i],qA[i])
	hA=hA.lerp(_h,k);sk.set_bone_pose_position(0,hA)
# o corpo na água: deitado para a frente, na altura da onda. Devolve o quanto o nado anda na fase
func nado(M:Mundo,p:Vector3,yaw:float,vel:float,fn:float,t:float,k_:float)->void:
	var ss=Mundo.ss;var k=ss.call(.3,1.2,vel);var c=ss.call(3,3.7,vel);amostra("boia",fn);mistura("nada",fn,k);mistura("crawl",fn,c)
	var s=sin(yaw);var co=cos(yaw);var w=M.onda(p.x,p.z,t);var on=atan2(M.onda(p.x+s*.7,p.z+co*.7,t)-M.onda(p.x-s*.7,p.z-co*.7,t),1.4);var L=lerpf(.10,lerpf(1.33,1.45,c),k)-on*.85*k;var h=w+lerpf(-.455+.035*sin(fn*4*PI),lerpf(-.215+.075*sin(TAU*(fn-.18)),-.135,c),k)
	basis=Basis.from_euler(Vector3(L,yaw,0),EULER_ORDER_YXZ);position=Vector3(p.x-s*.84*sin(L)*lerpf(.3,1,k),h-.84*cos(L),p.z-co*.84*sin(L)*lerpf(.3,1,k));poe(k_)
static func ritmo(vel:float)->float:return lerpf(.52,lerpf(.60,.86,Mundo.ss(3,3.7,vel)),Mundo.ss(.3,1.2,vel))
# em pé: parado, andando, correndo ou no ar
func passada(vel:float,passo:float,t:float,vy:float,ar:bool)->void:
	var f=passo/TAU;if ar:amostra("salto",clampf((6.6-vy)/15.6,0,1),false);return
	# o movimento que cobre os outros por inteiro dispensa as contas deles
	if vel>=6.2:amostra("corre",f)
	elif vel>=3.8:amostra("anda",f);mistura("corre",f,Mundo.ss(4.2,6.2,vel))
	elif vel>=1.2:amostra("devagar",f);mistura("anda",f,Mundo.ss(2.2,3.8,vel))
	else:amostra("parado",t/17.0);mistura("devagar",f,Mundo.ss(.05,1.2,vel))
