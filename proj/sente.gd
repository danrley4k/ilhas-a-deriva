class_name Sente extends RefCounted
# a pessoa sente o clima (sente, ocioC e qualOcio, em jogo.js): sai da água pingando, com a roupa escura até onde molhou; no frio solta bafo, treme e esfrega os braços; na chuva se encolhe
# e protege os olhos. E, parada, faz de vez em quando um gesto. Tudo sai do lugar em que a pessoa está, então nada vai para o servidor. Por enquanto só na própria pessoa.
var jogo
var m:=0.0;var h:=0.0;var f:=0.0;var c:=0.0;var tf:=0.0;var tc:=0.0;var quente:=false;var fo:=0.0;var ag:=0.0;var ts:=0.0;var go:=0.0;var ci:=0;var re:=0.0;var saiu:=false;var fase:=randf()*6
var MB:Material=null;var MM:ShaderMaterial=null      # o material seco e a cópia molhada desta pessoa (os outros com a mesma roupa não molham juntos)
var oG:=0;var oA:=0.0;var oT:=0.0;var oN:=0.0;var oF:="";var vel_mo:=Vector2.ZERO
const PING=[29,30,29,30,8,10,7,9,2]      # de onde caem as gotas: mãos, pernas, quadril e cabeça
func _fogo()->float:
	var O=jogo.cs.ob_;var d:=9.0;var p:Vector3=jogo.pos
	for k in O.ob.values()+O.co.values():
		var l=k.f.get("fo",[])
		for i in l.size():
			if O.apg.has(Obras.chave_f(k,l[i])):continue
			d=minf(d,Vector2(p.x-k.I.x-l[i][0],p.z-k.I.z-l[i][2]).length())
	return Mundo.ss(4.6,2.2,d)
# os valores de agora; anda antes da pose, também no barco e nadando
# as faíscas das armas de fogo e das +5 (faiscaA), seis vezes por segundo: a própria pessoa e quem está perto
var tFa:=0.0
func faiscas(dt:float)->void:
	tFa-=dt;if tFa>0:return
	tFa=.16;var g=jogo
	if not g.nada and not g.br.bordo:faisca(g.P)
	for o in g.gt.l.values():if o.p and o.p.visible and o.modo==0 and Vector2(o.x-g.pos.x,o.z-g.pos.z).length()<18:faisca(o.p)
func faisca(q:Pessoa)->void:
	if q==null or q.fer=="" or q.fo<0:return
	var fogo=q.fer=="martelof" or q.fer=="espfogo"
	if not fogo and q.mel<5 or randf()>(.70 if fogo else .22):return
	var p=q.ponta(.92 if q.fer=="martelof" else .4+randf()*.6)
	jogo.br.ag.solta(p.x,p.y,p.z,Color("ff9a3c") if fogo else Color("ffd35c"),1,{"e":.06,"f":.25,"vy":.7,"g":.6 if fogo else -.4,"s":.022 if fogo else .016,"v":.8})
func tempo(dt:float)->void:
	faiscas(dt)
	var M=jogo.M;if M==null or jogo.estado!="jogo":f=0.0;c=0.0;m=0.0;tf=0.0;tc=0.0;return
	var cl=jogo.cl;var nd:bool=jogo.nada;var p:Vector3=jogo.pos
	ts-=dt
	if ts<=0:
		ts=.35+randf()*.2
		var I=null
		for J in M.viz:
			if Vector2(J.x-p.x,J.z-p.z).length()<J.m.r*1.1:I=J;break
		var b:String="" if I==null or nd else str(I.m.get("b",""));var teto:bool=cl.teto_
		fo=_fogo();ag=-p.y if not nd and jogo.chao and p.y<0 and jogo.br.aqui()==null else 0.0
		tc=0.0 if teto or nd else cl.c;quente=b=="vulcao" or cl.cal>.35 and not teto and not nd;var noite:bool=jogo.dia.luz<.35
		tf=maxf(maxf(1.0 if b=="gelo" else 0.0,cl.neve*.75),maxf((.7 if noite else .32)*Mundo.ss(.35,.8,m) if m>.35 else 0.0,.45 if cl.c>.3 and not teto and noite else 0.0))*(.55 if teto else 1.0)*(1.0-fo)*(0.0 if quente else 1.0)
	f+=clampf(tf-f,-dt*.45,dt*.16);c+=clampf(tc-c,-dt*.9,dt*.9)
	if nd:m=1.0;h=2.0;saiu=true
	elif ag>.06:var a:=ag+.05;h=a if m<.25 else maxf(h,a);m=minf(1.0,m+dt*2.5)
	else:m=maxf(0.0,m-dt*(.020+.045*fo+(.02 if quente else 0.0)));h=maxf(.25,h-dt*.011)
func _osso(P:Pessoa,i:int)->Vector3:return P.global_transform*(P.sk.transform*P.sk.get_bone_global_pose(i).origin)
func _gira(P:Pessoa,i:int,eixo:Vector3,a:float)->void:P._q[i]=Quaternion(eixo,a)*P._q[i]
func _escolhe(P:Pessoa)->int:
	var um:bool=P.fer=="arco" or P.esc;var r:=randf()
	if not um:
		if saiu and m>.55:saiu=false;return 9
		if f>.5:return 5 if r<.55 else 6
		if c>.35 and r<.75:return 7 if r<.5 else 3
		if quente and r<.7:return 8 if r<.4 else 3
	return 4 if um else 1+randi()%4
# por cima da pose de sempre, antes de P.poe
func pose(P:Pessoa,dt:float)->void:
	var q:=clampi(int(jogo.cfg.q),0,2);var vel:float=jogo.vel;var t:float=jogo.uT
	var mo:=Vector2(snappedf(m,.02),snappedf(h,.02)) if m>.01 else Vector2.ZERO
	var at:Material=P.ms[0].material_override
	if mo!=Vector2.ZERO:
		if at!=MM or MM==null:
			if at is ShaderMaterial:MB=at;MM=at.duplicate();MM.set_shader_parameter("mo",mo);P.ms[0].material_override=MM;vel_mo=mo
		elif mo!=vel_mo:vel_mo=mo;MM.set_shader_parameter("mo",mo)
	elif MM!=null:
		if at==MM:P.ms[0].material_override=MB
		MM=null;vel_mo=Vector2.ZERO
	var ocupado:bool=jogo.golpe>=0 or jogo.pega>=0 or jogo.co.mart>=0 or jogo.co.bo!=null or jogo.co.fes>=0 or jogo.co.ace>=0 or jogo.fur.on or jogo.ar>.05 or jogo.br.bordo or jogo.br.pil!=null or jogo.so.caido() or jogo.arb.ms>0 or jogo.psc.c!=null or jogo.psc.fis!=null or jogo.arq.M!=null or jogo.arq.seg or jogo.uT-jogo.arq.fim<1.0
	# gotas que caem das mãos, das pernas e do cabelo
	if m>.12 and ag<=0:
		var sc:=oG==9;go+=dt*([14.0,30.0,55.0][q] if sc else m*m*[3.0,7.0,13.0][q])
		if go>1:
			var n:=mini(3,int(go));go=fmod(go,1.0)
			for i in n:
				var k:int=PING[randi()%4] if sc else PING[randi()%PING.size()]
				if not sc and h<1.15:k=8 if randf()<.5 else 10
				var v:=_osso(P,k);jogo.br.ag.solta(v.x,v.y,v.z,Color("c4e8f3"),1,{"e":.10,"f":1.5 if sc else .06,"vy":1.1 if sc else -.25,"g":-8,"s":.024,"v":.55 if sc else .42})
	# bafo no frio, no ritmo da respiração: quem corre solta mais vezes
	re+=dt*(5.2 if vel>3 else 2.4)
	var cic:=int(re*.38)
	if cic!=ci:
		ci=cic
		if f>.3 and tf>.6 and P.sk.get_bone_count()>34:
			var v:=_osso(P,34);var s:=sin(jogo.yaw);var co_:=cos(jogo.yaw);var k:=Mundo.ss(.3,.8,f)
			jogo.br.ag.solta(v.x+s*.07,v.y,v.z+co_*.07,Color("f3f8fb"),[1,2,4][q],{"e":.03,"f":.07,"vx":s*.62,"vy":-.06,"vz":co_*.62,"g":.10,"s":.030+.012*k,"c":[2.4,2.6,3.0][q],"v":1.0+.3*k,"a":[.34,.26,.17][q]*(.6+.4*k)})
	if ocupado:
		oG=0;oT=0.0;if oN<=0:oN=5+randf()*8
		return
	var pa:=1.0-Mundo.ss(.4,3.0,vel);var F:=Mundo.ss(.25,.85,f);var k:=maxf(F*.75,c)
	var parada:bool=vel<=.05
	if not parada:
		oG=0;oT=0.0;if oN<=0:oN=5+randf()*8
	else:
		if saiu and m<.55:saiu=false
		if saiu and oT>.7:oN=0.0
		elif oG==0 and(f>.5 or c>.35 or quente) and oN>5.5:oN=2.5+randf()*3
		if oG==0:
			oT+=dt
			if oT>(oN if oN>0 or saiu else 8.0):
				oG=_escolhe(P);oA=0.0;oF="ocio%d"%oG
				if P.fer!="" or P.esc:
					if Pessoa.C.has(oF+"F"):oF+="F"
	# encolhe: o tronco curva, a cabeça abaixa na chuva e os braços chegam para junto do corpo
	if k>.01:
		_gira(P,1,Vector3.RIGHT,.10*k*(.5+.5*pa));_gira(P,2,Vector3.RIGHT,(.13*c-.03*F)*(.6+.4*pa))
		if oG==0 and pa>0:
			_gira(P,3,Vector3.BACK,-.07*k*pa);_gira(P,5,Vector3.BACK,.07*k*pa);_gira(P,4,Vector3.RIGHT,-.30*F*pa);if P.fer=="":_gira(P,6,Vector3.RIGHT,-.30*F*pa)
	# treme de frio, em ondas
	if F>.05:
		var tt:=t+fase;var r:=F*(.3+.7*pa)*Mundo.ss(-.35,.4,sin(tt*.9)+.4*sin(tt*2.3));var a:=sin(tt*58);var b:=sin(tt*51+1)
		_gira(P,1,Vector3.BACK,a*.022*r);_gira(P,2,Vector3.BACK,b*.030*r);_gira(P,2,Vector3.RIGHT,a*.016*r);_gira(P,3,Vector3.RIGHT,b*.055*r);_gira(P,5,Vector3.RIGHT,a*.050*r)
	if oG!=0:
		var K=Pessoa.C.get(oF)
		if K==null:oG=0;return
		oA+=dt/float(K.per)
		if oA>=1:oG=0;oT=0.0;oN=9+randf()*12
		else:
			var w:=Mundo.ss(0,.08,oA)*(1.0-Mundo.ss(.92,1.0,oA))
			if P.fer!="" or P.esc:
				# com algo na mão, só o tronco, a cabeça e o braço esquerdo
				var g=P._q.duplicate();var hh=P._h;P.mistura(oF,oA,w,false)
				for i in P._q.size():
					if not i in[1,2,3,4,18]:P._q[i]=g[i]
				P._h=hh
			else:P.mistura(oF,oA,w,false)
