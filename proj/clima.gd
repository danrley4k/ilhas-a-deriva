class_name Clima extends Node3D
# o tempo: chuva, neve na ilha gelada, cinzas no vulcão, chão molhado, arco-íris, raio ao longe e a neblina de manhã. As contas são do navegador (clima, molhado, precipita e bruma, em jogo.js).
# Sai do relógio do servidor: chove ao mesmo tempo para todo mundo. A luz (dia.gd) e os materiais leem os valores daqui

var jogo
var c:=0.0;var nu:=0.0;var neve:=0.0;var cinza:=0.0      # quanto chove aqui, quanto o céu está fechado, neve e cinzas
var clarao:=0.0;var raio:=0;var tp:=0.0;var mo:=-1.0     # o relâmpago, a tempestade do mar aberto, o quanto está molhado
var seco:=0.0;var teto_:=false;var piscava:=false
var forca:=-1.0;var forca_mo:=-1.0                       # nos testes: chuva=0.8 e molhado=1 na linha de comando
var caiu:=[];var caiuK:=0;var caiuF:=Vector2.ZERO        # o raio que acabou de cair perto (tempestade.gd): x, z, qual, há quanto tempo

var gotas:=MultiMeshInstance3D.new();var cortina:=MeshInstance3D.new();var pingos:=MultiMeshInstance3D.new();var raio_no:=MeshInstance3D.new();var brm:=MultiMeshInstance3D.new()
const NGO=700;const NPI=[20,64,110];const NBM=[11,22,38];const RBM=[36.0,50.0,66.0];const CBM=15.0;const NSR=110
var iP:=0;var tPi:=0.0;var tGot:=0.0;var tCal:=0.0;var vento:=Vector4.ZERO;var tipoA:=-1
var mA=null;var uaA:=-1.0;var gA:=Vector4(-1,0,0,0);var gB:=Vector4(-1,0,0,0)
var raioS:=0;var raioF:=Vector2.ZERO;var raioD:=0;var trovoes:=[]
var brC:={};var brT:=0.0;var brU:=Vector3(0,0,-1)

func _ready()->void:
	var quad=Agua.malha([Vector3(-1,-1,0),Vector3(1,-1,0),Vector3(1,1,0),Vector3(-1,1,0)],PackedInt32Array([0,1,2,0,2,3]))
	_multi(gotas,quad,NGO,"gota")
	for i in NGO:gotas.multimesh.set_instance_transform(i,Transform3D(Basis(),Vector3(randf(),randf(),randf())))
	cortina.mesh=Agua.grade(20,1,func(u,v):return Vector3(u,v,0));_solto(cortina,"cortina")
	var p=[];var x=PackedInt32Array()
	for k in 2:
		var b=p.size()
		for q in[[-1,-1],[1,-1],[1,1],[-1,1]]:p.append(Vector3(q[0],q[1],k))
		x.append_array([b,b+1,b+2,b,b+2,b+3])
	_multi(pingos,Agua.malha(p,x),NPI[2],"pingo")
	for i in NPI[2]:pingos.multimesh.set_instance_transform(i,Transform3D(Basis(Vector3(0,-999,0),Vector3(-99,0,0),Vector3(1,0,0)),Vector3.ZERO))
	# o cartão da neblina já vem recortado: fora destes cantos ela daria menos de meio tom
	var L=[[.978,.145,.73],[.9,.05,.93],[.6,.028,.982],[0.0,.028,.982]];var P=[]
	for e in L:P.append([-e[0],e[1],e[2]])
	for i in[2,1,0]:P.append([L[i][0],L[i][1],L[i][2]])
	p=[];x=PackedInt32Array()
	for i in P.size():
		p.append(Vector3(P[i][0],P[i][1],0));p.append(Vector3(P[i][0],P[i][2],0))
		if i:var k=i*2;x.append_array([k-2,k,k-1,k,k+1,k-1])
	_multi(brm,Agua.malha(p,x),NBM[2],"bruma")
	_solto(raio_no,"raio");_desenha(1)

func _multi(no:MultiMeshInstance3D,m:Mesh,n:int,mat:String)->void:
	var mm=MultiMesh.new();mm.transform_format=MultiMesh.TRANSFORM_3D;mm.mesh=m;mm.instance_count=n;mm.visible_instance_count=0;no.multimesh=mm;_solto(no,mat)
func _solto(no:GeometryInstance3D,mat:String)->void:
	no.material_override=load("res://g/%s.tres"%mat);no.custom_aabb=Agua.LONGE;no.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;no.visible=false;add_child(no)
# os pingos na água andam com a onda: recebem os mesmos valores que o mar
func da_agua()->ShaderMaterial:return pingos.material_override

# ───────── o relógio da chuva (mundo.js) ─────────
static func h(x:float,y:float)->float:
	var v=sin(x*127.1+y*311.7)*43758.5453;return v-floorf(v)
const CHOVE=.12      # a chance de cada pedaço de 8 minutos ser de chuva (chove, em mundo.js)
static func chuva_em(t:float)->float:
	var s=floorf(t/480.0);var k=t/480.0-s
	if h(s*3.7+1.3,s*.91+5.1)>=CHOVE:return 0.0
	return (.6+.4*h(s+9.1,2.3))*Mundo.ss(0,.13,k)*Mundo.ss(1,.87,k)

# o calor de agora, de 0 a 1 (calorEm, em mundo.js): de dia, em parte dos pedaços sem chuva
var cal:=0.0;var calAv:=false
var poc:=0.0      # quanto as poças da ilha em que se está ainda têm de água (g_tmp.w, no chão): valem depois que a chuva para
static func calor_em(t:float)->float:
	var s=floorf(t/480.0);var k=t/480.0-s
	if h(s*3.7+1.3,s*.91+5.1)<CHOVE or h(s*2.9+4.7,s*1.3+8.8)>=.38:return 0.0
	var d:float=Mundo.dia(t)
	return (.7+.3*h(s+4.4,6.1))*Mundo.ss(0,.12,k)*Mundo.ss(1,.88,k)*Mundo.ss(.05,.16,d)*Mundo.ss(.6,.48,d)
# quanto se está perto de uma ilha deste tipo (gelo ou vulcao)
func _perto(b:String)->float:
	var k=0.0
	for I in jogo.M.viz:
		if str(I.m.get("b",""))==b:k=maxf(k,Mundo.ss(I.m.r+75,I.m.r+8,Vector2(I.x-jogo.pos.x,I.z-jogo.pos.z).length()))
	return k
# está debaixo de telhado, de casa ou de barco
func sob_teto()->bool:
	var p=jogo.pos
	for I in jogo.M.viz:
		var x=p.x-I.x;var z=p.z-I.z
		if I.lar and absf(x)<54 and absf(z)<54 and I.lar.tem_teto(I.lar.cel(x),I.lar.cel(z)):return true
	var Z=jogo.br.zona();return Z!=null and Z.z!=""

# ───────── os valores de agora. Chamado antes da luz ─────────
func tempo(dt:float)->void:
	var M=jogo.M;var fora:bool=jogo.estado!="jogo" or M==null
	# dentro da caverna não chove, não neva e nada fica molhado
	if jogo.cvn.I:
		cal=0.0;nu=0.0;c=0.0;neve=0.0;cinza=0.0;piscava=false;clarao=0.0;raio=0
		if gA!=Vector4.ZERO:gA=Vector4.ZERO;RenderingServer.global_shader_parameter_set("g_mol",gA)
		if gB!=Vector4.ZERO:gB=Vector4.ZERO;RenderingServer.global_shader_parameter_set("g_tmp",gB)
		return
	var t:float=jogo.rd.agora()
	var c_:float=0.0 if fora else(forca if forca>=0 else chuva_em(t))
	var tp_:float=0.0 if fora else tp
	nu=maxf(c_,minf(1,tp_*2.2));var f:float=0.0 if fora else _perto("gelo");var v:float=0.0 if fora else _perto("vulcao")
	c=maxf(c_,minf(1,maxf(0,tp_-.06)*1.8))*(1-f)*(1-v*.75);neve=f*(.35+.65*nu);cinza=v*(1-f)*(.55+.45*nu)
	piscava=clarao>0;clarao=0.0;raio=0
	cal=0.0 if fora else calor_em(t)*(1-f)*(1-minf(1,nu*2))
	if cal>.25 and not calAv and not jogo.carr:calAv=true;jogo.ui.avisa("Onda de calor","Dá mais sede e as coisas gastam mais rápido. Fique na sombra ou na água.",4.2)
	elif cal<=0:calAv=false
	# relâmpago: com o céu bem fechado, um clarão duplo de tempos em tempos
	if nu>.62:
		var P:=4.5 if tp_>.2 else 9.0;var s:=floorf(t/P)
		if h(s*1.9+.7,s*.37+8.2)<(.6 if tp_>.2 else .42):
			var q:=t-s*P-1-(P-3)*h(s+.5,3.1)
			if q>0 and q<.7:
				clarao=(exp(-q*15)+.75*exp(-absf(q-.24)*26))*minf(1,q*40)
				if q<.3:raio=int(s)
	if not fora:
		if mo<0:
			# ao entrar: o quanto choveu nos últimos minutos
			mo=0.0
			for k in range(100,0,-10):mo=clampf(mo+(.5 if chuva_em(t-k)>.1 else -.1),0,1)
			if neve>.3:mo=0.0
		mo=clampf(mo+dt*(c*.06 if c>.1 else -.010-.05*neve),0,1)
		if forca_mo>=0:mo=forca_mo
	var m:float=0.0 if fora else Mundo.ss(0,1,maxf(mo,0))
	var ch:float=0.0 if neve>.2 or cinza>.2 else c
	var arco:float=0.0 if fora else m*(1-Mundo.ss(.12,.65,nu))*Mundo.ss(.45,.85,jogo.dia.luz)
	var a:=Vector4(m,m if int(jogo.cfg.q)>1 else 0.0,minf(1,ch*1.3),nu);var np:float=0.0 if fora else jogo.pas.nivel();poc=move_toward(poc,.70+.30*np if np>0 else 0.0,dt*.25);var b:=Vector4(tp_,arco,ch,poc)
	if (a-gA).length_squared()>.000004:gA=a;RenderingServer.global_shader_parameter_set("g_mol",a)
	if (b-gB).length_squared()>.000004:gB=b;RenderingServer.global_shader_parameter_set("g_tmp",b)
	# a força do mar: a chuva levanta um pouco, a tempestade muito. O barco e quem nada usam a mesma conta
	if M:
		var u:=lerpf(.82+.55*nu,2.05,tp_)
		if M!=mA or absf(u-uaA)>.004:
			mA=M;uaA=u;M.uma=u
			if jogo.mar.material_override:
				for mt in jogo.aguas():mt.set_shader_parameter("uMa",Vector4(u,0,0,Mundo.calmo))

func limpa()->void:
	caiu=[];mo=-1.0;mA=null;trovoes.clear();brC.clear();brU.z=-1;tPi=0;seco=0.0
	for n in[gotas,cortina,pingos,raio_no,brm]:n.visible=false
# atrás da tela de carregar: deixa tudo à mostra para a placa preparar os programas
func aquece(on:bool)->void:
	for n in[gotas,cortina,pingos,raio_no,brm]:n.visible=on
	for n in[gotas,pingos,brm]:n.multimesh.visible_instance_count=1 if on else 0

# ───────── o que aparece. Chamado depois da câmera ─────────
func quadro(dt:float)->void:
	var M=jogo.M
	if M==null or jogo.estado!="jogo" or jogo.cvn.I:
		for no in[gotas,cortina,pingos,raio_no,brm]:no.visible=false
		return
	var Q:=int(jogo.cfg.q)
	var tipo:=1 if neve>c and neve>=cinza else(2 if cinza>c else 0);var k:float=neve if tipo==1 else(cinza if tipo==2 else c)
	var cai:=k>.03;var ch:=tipo==0 and cai
	gotas.visible=cai
	var p:Vector3=jogo.pos
	if cai:
		var n:int=(280 if jogo.cel else 460) if tipo>0 else(420 if jogo.cel else NGO)
		gotas.multimesh.visible_instance_count=roundi(n*((.5 if tipo>0 else .4+.18*tp) if Q==0 else(.75 if Q==1 else 1.0))*minf(1,.4+k*.7))
		tCal-=dt;if tCal<=0:tCal=.15;teto_=sob_teto()
		seco=lerpf(seco,1.0 if teto_ else 0.0,1-exp(-dt*6))
		if tp>0:vento=Vector4(fmod(vento.x+dt*9*tp,2400),fmod(vento.y+dt*6*tp,2400),.50*tp,.33*tp)
		else:vento.z=0;vento.w=0
		var mt:ShaderMaterial=gotas.material_override
		if tipo!=tipoA:tipoA=tipo;mt.set_shader_parameter("uTp",float(tipo))
		mt.set_shader_parameter("uA",minf(1,.55+k));mt.set_shader_parameter("uSeco",Vector4(p.x,p.z,seco*4.6,p.y+7));mt.set_shader_parameter("uVe",vento)
	cortina.visible=Q>1 and ch
	if cortina.visible:cortina.material_override.set_shader_parameter("uA",.30*k*(1-.75*seco))
	pingos.visible=ch and k>.08
	if pingos.visible:
		pingos.multimesh.visible_instance_count=NPI[Q]
		tPi+=dt*k*float([30,95,170][Q]);var n:=0;var fr:Vector3=-jogo.cam.global_transform.basis.z;var az:=atan2(fr.x,fr.z)
		while tPi>=1 and n<6:
			tPi-=1;n+=1;var a:=az+(randf()-.5)*2.4;var d:float=1.2+randf()*randf()*float([7,11,14][Q])
			var x:float=p.x+sin(a)*d;var z:float=p.z+cos(a)*d
			if not _telhado(x,z):_pingo(x,z,Q)
		if tPi>6:tPi=6
	_goteiras(dt,Q,ch,k)
	_raios(dt)
	_bruma(dt,Q)

func _telhado(x:float,z:float)->bool:
	for I in jogo.M.viz:
		if I.lar and absf(x-I.x)<54 and absf(z-I.z)<54 and I.lar.tem_teto(I.lar.cel(x-I.x),I.lar.cel(z-I.z)):return true
	return false
func _pingo(x:float,z:float,Q:int)->void:
	var M=jogo.M;var y:float=M.chao(x,z);var w:=0.0;var k:=0.0;var f:float=-M.alt(x,z)
	if f>0:
		var o:float=M.onda(x,z,jogo.uT)
		if o>y:y=o;w=1.0;k=clampf(f/4,.12,1)
	if y<-3:return
	iP=(iP+1)%NPI[Q]
	pingos.multimesh.set_instance_transform(iP,Transform3D(Basis(Vector3(x,y,z),Vector3(jogo.uT,w,k),Vector3(.75+randf()*.7,0,0)),Vector3.ZERO))

# a água que ainda escorre: pela beirada dos telhados e pelo coletor de chuva
func _goteiras(dt:float,Q:int,ch:bool,k:float)->void:
	var p:Vector3=jogo.pos
	if Q>0 and mo>.25:
		tGot+=dt*(26.0 if c>.1 else 5.0)*mo
		if tGot>1:
			tGot=fmod(tGot,1.0)
			for I in jogo.M.viz:
				if not I.lar or Vector2(p.x-I.x,p.z-I.z).length()>I.m.r+12:continue
				var i:int=I.lar.cel(p.x-I.x)+randi()%5-2;var j:int=I.lar.cel(p.z-I.z)+randi()%5-2;var T=I.lar.T.get(Lar.ch(i,j,0))
				if not T:continue
				for v in[[1,0],[-1,0],[0,1],[0,-1]]:
					var a:int=v[0];var b:int=v[1]
					if I.lar.T.has(Lar.ch(i+a,j+b,0)):continue
					var s:=randf()*3;var x:float=I.x+((i+(1 if a>0 else 0))*3+a*.24 if a else i*3+s);var z:float=I.z+((j+(1 if b>0 else 0))*3+b*.24 if b else j*3+s)
					jogo.br.ag.solta(x,T[4]-I.sink-.12,z,Color("cfeaf4"),1,{"e":.03,"f":.05,"vy":-.3,"g":-9.0,"s":.026,"a":2.2,"v":.62});break
	if ch and k>.1 and jogo.minha>=0:
		var I=jogo.M.L[jogo.minha];var lg=I.lg.get("chuva") if I.m else null
		if lg:
			var x:float=I.x+float(lg[0]);var z:float=I.z+float(lg[1])
			if Vector2(p.x-x,p.z-z).length()<18 and randf()<dt*24*k:jogo.br.ag.solta(x,float(lg[3])-I.sink+1.72,z,Color("bfe8f2"),1,{"e":.05,"f":.05,"vy":-.4,"g":-9.0,"s":.035,"a":1.8,"v":.32})

# ───────── o raio e o trovão ─────────
var _V:=PackedVector3Array();var _U:=PackedVector2Array();var _X:=PackedInt32Array();var _n:=0
func _linha(r:RandomNumberGenerator,x:float,y:float,dx:float,dy:float,seg:int,w:float,f:float,prof:int,Q:int)->Vector2:
	var ox:=0.0
	for i in seg:
		if _n>=NSR:break
		var t:=(i+1)/float(seg);var nx:=x+dx/seg+(r.randf()-.5)*absf(dy)*.95/seg+ox;var ny:=y+dy/seg*(.65+r.randf()*.7);ox=(r.randf()-.5)*.012
		var lx:=-(ny-y);var ly:=nx-x;var l:=maxf(Vector2(lx,ly).length(),.00001);var a:=w*(1-.55*(i/float(seg)));var b:=w*(1-.55*t);var e:=f*(1-t*.75 if prof else minf(1,i*.3+.05))
		var q:=_V.size()
		_V.append_array(PackedVector3Array([Vector3(x+lx/l*a,y+ly/l*a,0),Vector3(x-lx/l*a,y-ly/l*a,0),Vector3(nx+lx/l*b,ny+ly/l*b,0),Vector3(nx-lx/l*b,ny-ly/l*b,0)]))
		_U.append_array(PackedVector2Array([Vector2(1,e),Vector2(-1,e),Vector2(1,e),Vector2(-1,e)]))
		_X.append_array(PackedInt32Array([q,q+1,q+2,q+2,q+1,q+3]));_n+=1
		if prof<(2 if Q>1 else 1) and i>1 and r.randf()<(.16 if prof else .30):
			var s:=-1.0 if r.randf()<.5 else 1.0
			_linha(r,nx,ny,s*(.10+r.randf()*.20),dy*(.22+r.randf()*.25),8 if Q>0 else 4,w*.55,f*.55,prof+1,Q)
		x=nx;y=ny
	return Vector2(x,y)
# um caminho quebrado com galhos, sorteado para cada trovão. Devolve onde ele termina
func _desenha(semente:int)->Vector2:
	var r:=RandomNumberGenerator.new();r.seed=semente*7+3;var Q:=int(jogo.cfg.q) if jogo else 2
	_V.clear();_U.clear();_X.clear();_n=0
	var fim:=_linha(r,0,1,(r.randf()-.5)*.5,-1,26 if Q>0 else 14,.024,1.0,0,Q)
	var a=[];a.resize(Mesh.ARRAY_MAX);a[Mesh.ARRAY_VERTEX]=_V;a[Mesh.ARRAY_TEX_UV]=_U;a[Mesh.ARRAY_INDEX]=_X
	var m:=ArrayMesh.new();m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,a);raio_no.mesh=m;return fim
func _raios(dt:float)->void:
	if raio and raio!=raioS:raioS=raio;trovoes.append([.25+randf()*2.2,.35+randf()*.65])
	var i:=trovoes.size()-1
	while i>=0:
		var t=trovoes[i];t[0]-=dt
		if t[0]<=0:jogo.som("trovao" if t[1]>.65 else "trovao_longe",t[1]);trovoes.remove_at(i)
		i-=1
	# o clarão ao longe, num ponto do céu sorteado para aquele trovão
	if raio and raio!=raioD:
		raioD=raio;_desenha(raio%100000)
		var cp:Vector3=jogo.cam.global_position;var a:=h(raio*.77+.2,5.5)*TAU
		raio_no.transform=Transform3D(Basis(Vector3.UP,a+PI).scaled_local(Vector3(170,165,1)),Vector3(cp.x+sin(a)*430,-4,cp.z+cos(a)*430));raio_no.visible=true
	# o da tempestade cai num lugar de verdade, com a ponta na água
	if caiu:
		var x:float=caiu[0];var z:float=caiu[1];var q:float=caiu[3]
		if int(caiu[2])!=caiuK:caiuK=int(caiu[2]);caiuF=_desenha(caiuK)
		var cp:Vector3=jogo.cam.global_position;var D:=Vector2(x-cp.x,z-cp.z).length();var a:=atan2(cp.x-x,cp.z-z);var l:=clampf(D*.45,26,120);var al:=clampf(D*1.6,70,165)
		var y:float=jogo.M.onda(x,z,jogo.uT) if jogo.M.alt(x,z)<0 else jogo.M.chao(x,z)
		raio_no.transform=Transform3D(Basis(Vector3.UP,a).scaled_local(Vector3(l,al,1)),Vector3(x-cos(a)*caiuF.x*l,y-caiuF.y*al-.4,z+sin(a)*caiuF.x*l));raio_no.visible=true
		raio_no.material_override.set_shader_parameter("uK",1.5 if q<.09 or q>.17 else .5);raioD=0
	elif raio_no.visible:
		if clarao<=0 or raio==0 and raioD==0:raio_no.visible=false
		else:raio_no.material_override.set_shader_parameter("uK",.45+1.1*minf(1,clarao))

# ───────── a neblina da manhã: farrapos em lugares sorteados numa grade presa ao mundo ─────────
func _bruma(dt:float,Q:int)->void:
	var nv:float=jogo.dia.nevoa;var v:=nv>.02
	brm.visible=v
	if not v:
		if not brC.is_empty():brC.clear()
		brU.z=-1;return
	brm.material_override.set_shader_parameter("uNb",nv)
	brT-=dt;if brT>0:return
	brT=.35;var R:float=RBM[Q];var X:float=jogo.cam.global_position.x;var Z:float=jogo.cam.global_position.z
	if brU.z==Q and Vector2(X-brU.x,Z-brU.y).length()<.5:return
	brU=Vector3(X,Z,Q);var l=[];var k:=ceili((R+4)/CBM);var i0:=floori(X/CBM);var j0:=floori(Z/CBM);var M=jogo.M
	if brC.size()>400:brC.clear()
	for i in range(i0-k,i0+k+1):
		for j in range(j0-k,j0+k+1):
			var ck:=Vector2i(i,j);var e=brC.get(ck,false)
			if not brC.has(ck):
				var s:=h(i*1.31+4.7,j*1.77+2.3);var x:=(i+.12+.76*h(i*2.3,j*1.9+8))*CBM;var z:=(j+.12+.76*h(i*1.7+5,j*2.9))*CBM;var a:float=M.alt(x,z);var no_mar:=a<.12
				e=false
				if s<(.52 if no_mar else(.66 if a<8 else .22)) and(no_mar or M.deque(x,z)<-50 and M.piso(x,z,1e9,1e9)<-50):
					e=[Vector3(x,.05 if no_mar else a,z),Vector3((11.0 if no_mar else 8.0)+7*h(i*3.1,j*4.3+1),fmod(s*7.7,1.0),.24 if no_mar else .40)]
				brC[ck]=e
			if e:
				var D:=Vector2(e[0].x-X,e[0].z-Z).length()
				if D<R+4:l.append([D,e])
	l.sort_custom(func(a,b):return a[0]<b[0])
	var n:=mini(l.size(),NBM[Q]);var mm:=brm.multimesh
	for i in n:var e=l[i][1];mm.set_instance_transform(i,Transform3D(Basis(e[0],e[1],Vector3.ZERO),Vector3.ZERO))
	mm.visible_instance_count=n;brm.material_override.set_shader_parameter("uRb",R)
