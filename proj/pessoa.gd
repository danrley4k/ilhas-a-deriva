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
		var k=D.clipes[n];var q:Array[Quaternion]=[];var h=PackedVector3Array();var m=k.so.size() if k.has("so") else mex.size()
		for f in k.q:
			for i in m:q.append(Quaternion(f[i*4],f[i*4+1],f[i*4+2],f[i*4+3]).normalized())
		for f in k.h:h.append(Vector3(f[0],f[1],f[2]))
		C[n]={"q":q,"h":h,"n":h.size(),"per":k.per}
		if k.has("fer"):
			var l:Array[Quaternion]=[];for f in k.fer[1]:l.append(q4(f))
			C[n].fo=int(k.fer[0]);C[n].fer=l
		for e in["cd","mv"]:if k.has(e):C[n][e]=k[e]
		if k.has("so"):C[n].so=PackedInt32Array(k.so.map(func(b):return mex.find(int(b))))
		if k.has("it"):
			# onde está o que a pessoa come ou bebe, contado do tronco: assim acompanha quem come andando
			var l=[];var P1=Vector3(D.pos[3],D.pos[4],D.pos[5])
			for i in h.size():
				var e=k.it[i];var G=Transform3D(Basis(q[i*m]),h[i])*Transform3D(Basis(q[i*m+1]),P1);l.append([G.affine_inverse()*Transform3D(Basis(Quaternion(e[3],e[4],e[5],e[6]).normalized()),Vector3(e[0],e[1],e[2])),float(e[7])])
			C[n].it=l
	for i in 2:DP.append(q4(D.fer.dp[i]))
	for k in D.fer.desc:DESC[int(k)]=q4(D.fer.desc[k])
	for e in D.fer.arco:ARC.append(q4(e[1]))
static func q4(f)->Quaternion:return Quaternion(f[0],f[1],f[2],f[3]).normalized()
# ───────── o que vai na mão. DP: quanto o braço direito muda quando ela segura algo; DESC: como cada ferramenta descansa; ARC: o braço do arco. OF: em que osso mora cada uma
static var DP:Array[Quaternion]=[];static var DESC={};static var ARC:Array[Quaternion]=[];static var MF={}
const OF={"machado":13,"machado2":13,"espada":13,"espada2":13,"picareta":14,"picareta2":14,"picareta3":14,"enxada":14,"pa":14,"lanca":15,"martelo":16,"arco":17,"facao":15,"cutelo":15,"espfogo":13,"martelof":13,"sabre":13,"arpao":15,"adaga":13,"machadog":13,"lancav":15,"lamina":13}
var fer:="";var fo:=-1;var fq:=Quaternion.IDENTITY;var mf:MeshInstance3D=null;var fA:=Quaternion.IDENTITY;var esc:=false;var me_:MeshInstance3D=null
static func ferr(n:String,q:int)->Mesh:
	var c="%s_%d"%[n,q];if not MF.has(c):MF[c]=load("res://g/fer/%s.res"%c)
	return MF[c]
func peca_()->MeshInstance3D:var m=MeshInstance3D.new();m.skin=SK;sk.add_child(m);m.skeleton=NodePath("..");m.extra_cull_margin=1.0;m.layers=ms[0].layers;return m
func mao(n:String,com:=false)->void:
	if n==fer and com==esc:return
	if n!=fer:
		var o=int(OF.get(n,-1))
		if o!=fo:
			if fo>=0:sk.set_bone_pose_scale(fo,Vector3.ONE*.0001)
			if o>=0:sk.set_bone_pose_scale(o,Vector3.ONE);fA=DESC[o];sk.set_bone_pose_rotation(o,fA)
		fer=n;fo=o;cor_=-2.0;if o==17:corda(-1.0,false)
	esc=com;poe_fer()
# a corda e as pontas do arco seguem a mão que puxa; na soltura a corda estala, passa do ponto e treme (corda, em jogo.js, quadro a quadro em pose.json). f: a fase do tiro, ou -1. eu: só em quem joga a flecha encaixada aparece
var cor_:=-2.0
func corda(f:float,eu:bool)->void:
	if fo!=17 or f<0 and cor_==-1.0:return
	cor_=f;var e=[0,.207,0,0,0,0,0,0,0,1]
	if f>=0:
		var l=C.arco.cd;var t=clampf(f,0,.9999)*(l.size()-1);var a=l[int(t)];var b=l[mini(int(t)+1,l.size()-1)];e=a.duplicate();for i in 5:e[i]=lerpf(a[i],b[i],t-int(t))
	sk.set_bone_pose_position(20,Vector3(e[0],e[1],e[2]));sk.set_bone_pose_rotation(18,Quaternion(Vector3.RIGHT,e[3]));sk.set_bone_pose_rotation(19,Quaternion(Vector3.RIGHT,e[4]));var on=eu and e[5]>.5;sk.set_bone_pose_scale(21,Vector3.ONE*(1.0 if on else .0001));if on:sk.set_bone_pose_rotation(21,Quaternion(e[6],e[7],e[8],e[9]).normalized())
# com o arco na mão, a aljava fica nas costas, no lugar do rolo
var alj:=false;var mA:MeshInstance3D=null
func aljava(on:bool)->void:
	if on==alj or pir:return
	alj=on;sk.set_bone_pose_scale(22,Vector3.ONE*(1.0 if on else .0001));sk.set_bone_pose_scale(23,Vector3.ONE*(.0001 if on else 1.0));poe_fer()
# a malha e a cor do que está na mão, na qualidade do corpo
# o material é sempre o do corpo: um só para a ferramenta de quem está longe fazia a placa preparar outro programa no meio do jogo
func poe_fer()->void:
	if Q<0:return
	var q=0 if longe else mini(Q,2)
	if fer!="" and mf==null:mf=peca_()
	if mf:
		mf.visible=fer!="";if fer!="":mf.mesh=ferr(fer,q);mf.material_override=tinta_mel() if mel>0 else ms[0].material_override;mf.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_ON if ms[1].visible and not longe else GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	if alj and mA==null:mA=peca_()
	if mA:
		mA.visible=alj;if alj:mA.mesh=ferr("aljava",q);mA.material_override=ms[0].material_override;mA.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	if esc and me_==null:me_=peca_()
	if me_:
		me_.visible=esc;if esc:me_.mesh=ferr("escudo",q);me_.material_override=ms[0].material_override;me_.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
# a arma aprimorada: o mesmo material do corpo, só que com o nível (não muda o programa da placa)
var mel:=0;var melB:Material=null;var melM:ShaderMaterial=null;var melN:=0
const MELF={"espada":0,"espada2":0,"lanca":1,"machado":2,"machado2":2,"arco":3,"espfogo":4,"martelof":4,"sabre":4,"arpao":4,"adaga":4,"machadog":4,"lancav":4,"lamina":4}
# ml: um número por família de arma ("30010"), como o servidor manda. Chamado depois de mao()
func aprimora(ml:String)->void:
	var n=int(ml[MELF[fer]]) if ml.length()==5 and MELF.has(fer) else 0
	if n==mel and(n==0 or melB==ms[0].material_override):return
	mel=n;poe_fer()
# um ponto da lâmina (frac: 0 no cabo, 1 na ponta), no mundo
func ponta(frac:float)->Vector3:
	var ab=ferr(fer,0).get_aabb();var p=ab.get_center();p.z=ab.position.z+ab.size.z*frac
	return sk.global_transform*(sk.get_bone_global_pose(fo)*(SK.get_bind_pose(fo)*p))
var efA=null      # o efeito vivo da arma (efeitos.gd): onde a ponta estava
func tinta_mel()->Material:
	var b=ms[0].material_override as ShaderMaterial;if b==null:return ms[0].material_override
	if b!=melB or mel!=melN:melB=b;melN=mel;melM=b.duplicate();melM.set_shader_parameter("mel",float(mel))
	return melM
# quem leva algo balança menos esse braço e fecha a mão
func braco(vel:float,f:float)->void:
	if fo<0:return
	fq=DESC[fo];var w=Mundo.ss(.05,1.2,vel);var id=Quaternion.IDENTITY
	if fo==17:
		if w<1:for i in 2:_q[3+i]=_q[3+i].slerp(ARC[i],1-w)
		_q[18]=ARC[2];return
	_q[19]=id;if w<1:for i in 2:_q[5+i]=_q[5+i]*id.slerp(DP[i],1-w)
	if w>0:
		var a="correF" if vel>=6.2 else "andaF" if vel>=3.8 else "devagarF";var b="correF" if vel>=3.8 else "andaF";var k=Mundo.ss(4.2,6.2,vel) if vel>=3.8 else Mundo.ss(2.2,3.8,vel);if vel>=6.2:k=0.0
		for i in 2:
			var q=doi(a,f,i);if k>.002:q=q.slerp(doi(b,f,i),k)
			_q[5+i]=_q[5+i].slerp(q,w)
static func doi(n:String,f:float,i:int)->Quaternion:var k=C[n];var t=fposmod(f,1.0)*k.n;var a=int(t);return k.q[a*2+i].slerp(k.q[((a+1)%k.n)*2+i],t-a)
# andar furtivo: agachado, por cima da pose em pé. São os quadros do jogo do navegador (pose10.js): parado olhando em volta e andando devagar, com o braço de quem leva arma, escudo ou arco. agac: de 0 (em pé) a 1
var agac:=0.0
func furtivo(passo:float,t:float,vel:float)->void:
	if agac<=.002:return
	var A=Mundo.ss(.05,1.0,vel);var f=passo/TAU;var p=t/float(C.furtP.per);var g=_q.duplicate();var h=_h
	amostra("furtP",p);if A>0:mistura("furtA",f,A)
	if fo==17:_parte("A",p,f,A)
	else:
		if esc:_parte("E",p,f,A)
		if fo>=0:
			_parte("D",p,f,A)
			var a=C.furtPD;var b=C.furtAD;var x:Quaternion=a.fer[int(fposmod(p,1.0)*a.n)%int(a.n)];var y:Quaternion=b.fer[int(fposmod(f,1.0)*b.n)%int(b.n)];fq=fq.slerp(x.slerp(y,A),agac)
	for i in _q.size():_q[i]=g[i].slerp(_q[i],agac)
	_h=h.lerp(_h,agac)
# só alguns ossos (um braço): parado e andando misturados
func _parte(s:String,p:float,f:float,A:float)->void:
	var a=C["furtP"+s];var b=C["furtA"+s]
	for i in a.so.size():
		var q=_de(a,p,i);if A>0:q=q.slerp(_de(b,f,i),A)
		_q[a.so[i]]=q
static func _de(k:Dictionary,f:float,i:int)->Quaternion:var m=k.so.size();var t=fposmod(f,1.0)*k.n;var a=int(t)%int(k.n);return k.q[a*m+i].slerp(k.q[((a+1)%int(k.n))*m+i],t-int(t))
# um gesto (cortar, minerar, colher, lutar): a parte de cima inteira; as pernas só acompanham em quem está parado
func gesto(n:String,f:float,vel:float)->void:
	var k=C.get(n);if k==null:return
	var w=Mundo.ss(0,.08,f)*(1-Mundo.ss(.9,1,f));var pe=w*(1-Mundo.ss(.4,2.5,vel))*(1.0-agac);var g=_q.duplicate();var h=_h;amostra(n,f,false)
	for i in _q.size():_q[i]=g[i].slerp(_q[i],pe if i==0 or i>6 and i<13 else w)
	_h=h.lerp(_h,pe)
	if agac>.002:_q[1]=Quaternion(Vector3.RIGHT,.16*agac*w)*_q[1];_q[2]=Quaternion(Vector3.RIGHT,-.22*agac*w)*_q[2]      # agachado, o golpe curva mais o tronco
	if k.has("fer") and k.fo==fo:var t=clampf(f,0,.9999)*(k.n-1);var a=int(t);fq=fq.slerp(k.fer[a].slerp(k.fer[mini(a+1,k.n-1)],t-a),w)
# comer e beber: só o braço direito e a cabeça. it: a malha do que ela segura
var itm:MeshInstance3D=null
func boca(n:String,f:float,m:Mesh,mt:Material,raio:float)->void:
	var k=C[n];var g=_q.duplicate();var h=_h;amostra(n,f,false);var w=Mundo.ss(0,.10,f)*(1-Mundo.ss(.9,1,f));_h=h
	for i in _q.size():_q[i]=g[i].slerp(_q[i],w) if i in[2,5,6] else g[i]
	_q[19]=Quaternion.IDENTITY;if itm==null:itm=MeshInstance3D.new();itm.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;add_child(itm)
	itm.visible=m!=null;if m==null:return
	var t=clampf(f,0,.9999)*(k.n-1);var a=int(t);var A=k.it[a];var B=k.it[mini(a+1,k.n-1)];var ab=m.get_aabb();var R=ab.size[ab.get_longest_axis_index()]*.53;var s=(B[1] if absf(B[1]-A[1])>.15 else lerpf(A[1],B[1],t-a))*raio/maxf(R,.001);itm.visible=s>.01;if s<=.01:return
	itm.mesh=m;itm.material_override=mt;itm.transform=sk.get_bone_global_pose(1)*(A[0] as Transform3D).interpolate_with(B[0],t-a)*Transform3D(Basis.from_scale(Vector3.ONE*s),-ab.get_center()*s)
# um item preso a um ponto da mão, na direção do corpo (as tarefas do dia)
func na_mao(m:Mesh,mt:Material,raio:float,p:Vector3,rx:float,rz:float)->void:
	if itm==null:itm=MeshInstance3D.new();itm.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;add_child(itm)
	itm.visible=m!=null and raio>.001;if not itm.visible:return
	var ab=m.get_aabb();var s=raio/maxf(ab.size[ab.get_longest_axis_index()]*.53,.001);itm.mesh=m;itm.material_override=mt
	itm.transform=Transform3D(sk.get_bone_global_pose(1).basis.orthonormalized()*Basis.from_euler(Vector3(rx,0,rz),EULER_ORDER_XYZ)*Basis.from_scale(Vector3.ONE*s),p)*Transform3D(Basis.IDENTITY,-ab.get_center())
func larga_boca()->void:
	if itm:itm.visible=false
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
	ch=c;fem=f;vis=v;slot=s;Q=q;longe=lg;ms[0].mesh=malha("L" if lg else str(q),f,v[2]);ms[1].mesh=malha("L",f,v[2]);ms[0].material_override=tinta(1 if lg and q>1 else q,v,s);ms[1].material_override=load("res://g/sombra.tres");poe_fer()
# ───────── piratas e fantasmas. pi: de 1 a 4 a tripulação, 5 o capitão, 6 o que atira (PIC, em jogo.js). fan: fantasma
static var PIC=null;var pir:=0
static func _ap(pi:int,nv:int)->String:
	if PIC==null:PIC=JSON.parse_string(FileAccess.get_file_as_string("res://g/piratas.json"))
	return "res://g/gente/p%s%s.res"%[PIC[pi-1].m,"L" if nv==0 else str(nv)]
# já está na memória? Se não, começa a ler em outra linha
static func tem_pi(pi:int,nv:int)->bool:
	var a=_ap(pi,nv);if MC.has(a):return true
	var st=ResourceLoader.load_threaded_get_status(a);if st==ResourceLoader.THREAD_LOAD_LOADED:MC[a]=ResourceLoader.load_threaded_get(a);return true
	if st!=ResourceLoader.THREAD_LOAD_IN_PROGRESS:ResourceLoader.load_threaded_request(a)
	return false
static func tinta_pi(q:int,pi:int,fan:bool)->ShaderMaterial:
	var c="pi%d.%d.%s"%[q,pi,fan];if MT.has(c):return MT[c]
	var p=PackedVector3Array();for v in PIC[pi-1].p:p.append(Vector3(v[0],v[1],v[2]))
	var m:ShaderMaterial=load("res://g/pessoa_f.tres" if fan else "res://g/pessoa_%d.tres"%q).duplicate();m.set_shader_parameter("pal",p);MT[c]=m;return m
func veste_pi(pi:int,q:int,lg:bool,fan:=false)->void:
	var c="p%d%d%s%s"%[pi,q,lg,fan];if c==ch:return
	ch=c;pir=pi;Q=q;longe=lg;var L=MC[_ap(pi,0)];ms[0].mesh=L if lg else MC[_ap(pi,q)];ms[1].mesh=L;ms[0].material_override=tinta_pi(mini(q,1) if lg else q,pi,fan);ms[1].material_override=load("res://g/sombra.tres");poe_fer()
# ───────── a tripulação do Navio Mercante: o corpo de sempre com o traje (g/gente/t*.res, de ferramentas/tripulacao.js), que traz as peças a mais, o cabelo e, em "tira", o que sai do corpo (a mochila)
static func junta_tr(q:String,f:int,k:int,tr:String)->ArrayMesh:
	var B:Mesh=load("res://g/gente/t%s%d%d_%s.res"%[tr,f,k,q]);var A=arr("res://g/gente/%s%d.res"%[q,f]).duplicate();var E=B.surface_get_arrays(0);var n=A[Mesh.ARRAY_VERTEX].size();var ti={};for i in B.get_meta("tira"):ti[i]=1
	var bx:PackedInt32Array=A[Mesh.ARRAY_INDEX];var x=PackedInt32Array();for i in range(0,bx.size(),3):if not ti.has(i/3):x.append(bx[i]);x.append(bx[i+1]);x.append(bx[i+2])
	for v in E[Mesh.ARRAY_INDEX]:x.append(v+n)
	for i in A.size():if i!=Mesh.ARRAY_INDEX and A[i]!=null and E[i]!=null:A[i]=A[i]+E[i]
	A[Mesh.ARRAY_INDEX]=x;var m=ArrayMesh.new();m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,A,[],{},Mesh.ARRAY_CUSTOM_RGBA_FLOAT<<Mesh.ARRAY_FORMAT_CUSTOM0_SHIFT if q=="2" else 0);return m
static func tem_tr(q:String,f:int,k:int,tr:String)->bool:
	if tr=="":return tem(q,f,k)
	var c="t%s%s%d.%d"%[tr,q,f,k];if MC.has(c):return true
	if not PD.has(c):PD[c]=WorkerThreadPool.add_task(func():_guarda.call_deferred(c,junta_tr(q,f,k,tr)))
	return false
func veste_tr(f:int,v:Array,s:int,q:int,lg:bool,tr:String)->void:
	if tr=="":veste(f,v,s,q,lg);return
	var c="t%s%d%s%d%d%s"%[tr,f,str(v),s,q,lg];if c==ch:return
	ch=c;fem=f;vis=v;slot=s;Q=q;longe=lg;var L=MC["t%s%s%d.%d"%[tr,"L",f,v[2]]];ms[0].mesh=L if lg else MC["t%s%d%d.%d"%[tr,q,f,v[2]]];ms[1].mesh=L;ms[0].material_override=tinta(1 if lg and q>1 else q,v,s);ms[1].material_override=load("res://g/sombra.tres");poe_fer()
func sombra(on:bool)->void:
	if ms[1].visible!=on:ms[1].visible=on;poe_fer()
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
	if fo>=0 and not fA.is_equal_approx(fq):fA=fA.slerp(fq,k);sk.set_bone_pose_rotation(fo,fA)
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
	braco(vel,f)
