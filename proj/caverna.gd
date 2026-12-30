class_name Caverna extends Node
# a caverna da Ilha do Abismo por dentro: o que o jogo do navegador faz quando a pessoa está em uma (NAC): vigiaCava, climaCava, luzCava, escondeC, a parede, a câmera e o que se vê através da pedra.
# Os modelos saem de ferramentas/tira_cava.sh (g/cav/ e g/cavas.*); descer, subir, maré, baús e bichos são regras do servidor
var jogo
var I=null      # a caverna em que a pessoa está (um lugar do mapa, Mundo.Ilha), ou nulo
var mts:=[];var pingo:=0.0
const CAVAS:=48      # o primeiro lugar de caverna (CAVAS, em mundo.js)

static func _grade(m,G:PackedFloat32Array,x:float,z:float,fora:float)->float:
	var gx:float=(x-m.x0)/Mundo.CEL;var gz:float=(z-m.x0)/Mundo.CEL;var i:=floori(gx);var j:=floori(gz);var n:int=m.N
	if i<0 or j<0 or i>=n-1 or j>=n-1:return fora
	var u:=gx-i;var v:=gz-j;var q:=j*n+i
	return lerpf(lerpf(G[q],G[q+1],u),lerpf(G[q+n],G[q+n+1],u),v)
# distância até a parede: negativa no vão, positiva dentro da pedra
static func cavD(m,x:float,z:float)->float:return _grade(m,m.CD,x,z,9.0)
# altura do vão, pela distância até a parede: baixo nos túneis, alto no meio das salas
static func vao(d:float)->float:return 2.35+2.7*(1.0-exp(d*.55))+.28*maxf(0,-d-2) if d<0 else 2.35-1.5*d
# o ponto está dentro da pedra, do chão ou do teto? (x, z) da caverna, y já com o que ela afundou
static func tapa(m,x:float,y:float,z:float)->bool:
	var d:=cavD(m,x,z)
	if d>-.22:return true
	var c:=_grade(m,m.Y,x,z,0.0);return y>c+vao(d)-.45 or y<c+.22
# dá para ver de um ponto ao outro?
static func ve(m,a:float,b:float,c:float,d:float)->bool:
	var l:=Vector2(c-a,d-b).length();var n:=ceili(l/.8)
	for k in range(1,n):
		if cavD(m,lerpf(a,c,float(k)/n),lerpf(b,d,float(k)/n))>-.05:return false
	return true

# daqui dá para ver (x, z) do mundo?
func ve_em(x:float,z:float)->bool:return I==null or ve(I.m,jogo.pos.x-I.x,jogo.pos.z-I.z,x-I.x,z-I.z)
# ninguém entra na parede: um passo só vale se não for para mais fundo na pedra
func passa(x:float,z:float,folga:=-.42)->bool:
	if I==null:return true
	var d:=cavD(I.m,x-I.x,z-I.z);return not(d>folga and d>=cavD(I.m,jogo.pos.x-I.x,jogo.pos.z-I.z))
# o Auto só anda em linha reta por onde sobra chão longe da parede (passaR)
func livre(x:float,z:float)->bool:return I==null or cavD(I.m,x-I.x,z-I.z)<=-.45
# há um Guardião de pé? Os baús trancados só abrem sem ele
func guardiao()->bool:
	if I==null:return false
	for e in jogo.fr.l.values():
		if e.k==22 and not e.cai:return true
	return false
# até onde a câmera vai sem entrar na pedra
func camera(em:Callable,dm:float)->float:
	var d:=minf(dm,5.6);var q:=.5
	while q<=d:
		var a:Vector3=em.call(q)
		if tapa(I.m,a.x-I.x,a.y+I.sink,a.z-I.z):return maxf(.35,q-.3)
		q+=.25
	return d

# atrás da tela de carregar: a placa desenha uma vez a pedra, as chamas, os fachos e a boca, para não engasgar na primeira descida
var aq_:=[]
func aquece(o)->void:
	for n in aq_:n.queue_free()
	aq_=[]
	if o==null:return
	for c in ["res://g/cav/20_%d.scn"%jogo.il.Q,"res://g/cav/boca.scn"]:
		var n:Node3D=load(c).instantiate();n.position=o+(Vector3(0,-12,0) if aq_.is_empty() else Vector3(0,0,-3));add_child(n);aq_.append(n)
# o servidor manda descer (cv 1) ou subir (cv 2): a tela escurece, a pessoa muda de lugar atrás do escuro e clareia (entraCav)
var pano:ColorRect=null
func leva(d:Dictionary)->void:
	if pano==null:
		var c:=CanvasLayer.new();c.layer=-1;add_child(c);pano=ColorRect.new();pano.color=Color.BLACK;pano.set_anchors_preset(Control.PRESET_FULL_RECT);pano.mouse_filter=Control.MOUSE_FILTER_IGNORE;pano.modulate.a=0.0;c.add_child(pano)
	jogo.som("pega")
	var tw:=create_tween();tw.tween_property(pano,"modulate:a",1.0,.17);tw.tween_callback(_chega.bind(d));tw.tween_interval(.6);tw.tween_property(pano,"modulate:a",0.0,.9)
func _chega(d:Dictionary)->void:
	# a época nova só vale junto com o lugar novo: um passo mandado antes disso o servidor joga fora
	# na saída (cv 2) a câmera fica na frente da pessoa: atrás, como no navegador, ela entrava na pedra da boca
	jogo.rd.ep=int(d.ep);jogo.rd.ult="";jogo.br.voltou(d);jogo.pos.x=float(d.x);jogo.pos.z=float(d.z);jogo.M.perto(jogo.pos.x,jogo.pos.z);jogo.pos.y=jogo.M.chao(jogo.pos.x,jogo.pos.z)
	jogo.vy=0.0;jogo.vel=0.0;jogo.nada=false;jogo.chao=true;jogo.golpe=-1.0;jogo.yaw=float(d.y);jogo.cy=jogo.yaw+(PI if int(d.cv)==2 else 0.0);jogo.cL=2.0;jogo.br.ir=null;jogo.alv=jogo.pos+Vector3(0,1.45,0)
	vigia();jogo.il.quadro(jogo.pos,0,true);jogo.area=jogo.M.ilha(jogo.pos.x,jogo.pos.z,1.25)
	if int(d.cv)==1 and I:jogo.ui.avisa("Caverna do Abismo","O Guardião está no fundo, com o melhor tesouro. A água começa a subir em %d min."%maxi(1,roundi(maxf(0.0,float(I.m.T)*.74-I.t)/60.0)),5.2)

func vigia()->void:
	var n=null;var p:Vector3=jogo.pos
	if jogo.estado=="jogo" and absf(p.x)>1310 and absf(p.z)>1310 and jogo.M!=null:
		for k in range(CAVAS,jogo.M.L.size()):
			var J=jogo.M.L[k]
			if J.m!=null and J.m.get("cava",false) and Vector2(p.x-J.x,p.z-J.z).length()<J.m.r*1.4:n=J
	if n!=I:troca(n)
func troca(n)->void:
	I=n
	if I:
		if mts.is_empty():for q in 3:mts.append(load("res://g/cav/pedra%d.tres"%q))
		jogo.sol.shadow_enabled=false;jogo.ceu.visible=false;jogo.nuv.visible=false
	else:
		jogo.sol.shadow_enabled=jogo.sombra;jogo.ceu.visible=true;jogo.mar.visible=true;jogo.cs.ob_.fgs=Vector4(1e9,0,0,0)
	jogo.tut.t_=0.0;jogo.luz(true)
# cada quadro lá embaixo: a luz que a pessoa leva, a água que sobe e o que não se vê
func quadro(dt:float)->void:
	if I==null:return
	# o mar só aparece quando a água começa a subir lá dentro
	jogo.mar.visible=I.sink>.5;jogo.ceu.visible=false;jogo.nuv.visible=false
	var t:float=jogo.uT;var p:Vector3=jogo.pos;var cy:float=jogo.cy;var k:=1.0+.05*sin(t*9.1)+.04*sin(t*14.3)
	for m in mts:m.set_shader_parameter("uPl",Vector3(p.x+sin(cy)*.5,p.y+1.9,p.z+cos(cy)*.5))
	RenderingServer.global_shader_parameter_set("g_bra",Vector4(p.x-sin(cy)*1.1,p.y+2.5,p.z-cos(cy)*1.1,15.0*k))
# o som: vento baixo, o ronco do fundo, o estalo da tocha mais perto e pingos
func som(d:float)->void:
	var p:Vector3=jogo.pos;var m=99.0
	for t in I.m.tocha:m=minf(m,Vector2(float(t[0])+I.x-p.x,float(t[1])+I.z-p.z).length())
	jogo.sn.ambiente({"vento":.07,"vulcao":.10,"fogo":Mundo.ss(6,1.5,m)},d)
	pingo-=d
	if pingo<=0:
		pingo=randf_range(.8,3.6);var a:=randf()*TAU;var r:=randf_range(3,9)
		jogo.sn.em("agua",p.x+sin(a)*r,p.z+cos(a)*r,30.0,randf_range(.2,.4),randf_range(1.5,2.3))

# o mapinha lá embaixo: a planta (2 px por metro), com a saída, os baús, as mochilas, os bichos perto e quem mais estiver lá (mapaCava)
var plantas:={}
func mapinha(c:Control,o:Vector2,k:float,mp:Mapa)->void:
	var m=I.m;var P:Vector3=jogo.pos;var cy:float=jogo.cy;var e:=Mapa.Q/34.0;var C:=cos(cy)*e;var S:=sin(cy)*e
	var pr:=func(x:float,z:float)->Vector2:return Vector2(-(x-P.x)*C+(z-P.z)*S,-(x-P.x)*S-(z-P.z)*C)
	if not plantas.has(m.i):plantas[m.i]=load("res://g/cav/planta_%d.res"%m.i)
	c.draw_circle(o,(Mapa.Q+.8)*k,Color("15131b"),true,-1,true)
	# o círculo com a planta por dentro: para cada ponto da borda, que lugar da caverna cai ali
	var pts:=PackedVector2Array();var uv:=PackedVector2Array();var r:float=m.r
	for i in 48:
		var a:=i*TAU/48;var s:=Vector2(cos(a),sin(a))*(Mapa.Q+.8);pts.append(o+s*k)
		var dx:=(-cos(cy)*s.x-sin(cy)*s.y)/e;var dz:=(sin(cy)*s.x-cos(cy)*s.y)/e
		uv.append(Vector2(P.x+dx-I.x+r,P.z+dz-I.z+r)/(2.0*r))
	c.draw_colored_polygon(pts,Color.WHITE,uv,plantas[m.i])
	var ponto:=func(x:float,z:float,raio:float,cor:Color,borda=null)->void:
		var q:Vector2=pr.call(x,z);if q.length()>Mapa.Q-4:return
		c.draw_circle(o+q*k,raio*k,cor,true,-1,true)
		if borda!=null:c.draw_arc(o+q*k,raio*k,0,TAU,24,borda,2.5*k,true)
	for b in I.cxs:
		if b.ab:continue
		var q:Vector2=pr.call(I.x+b.x,I.z+b.z);if q.length()>Mapa.Q-6:continue
		Mapa.poli(c,[[-6,-6],[6,-6],[6,6],[-6,6]],o+q*k,k,Color("ff9a3d") if b.get("tr",false) else Color("ffd35c"),Color("2a180c"),2.5)
	for b in jogo.co.BOL.values():ponto.call(b.x,b.z,5.0,Color("ffe9a0"),Color("2a180c"))
	for b in jogo.fr.l.values():
		if not b.cai and Vector2(b.x-P.x,b.z-P.z).length()<26:ponto.call(b.x,b.z,9.0 if b.k==22 else 4.5,Color("ff4a30"),Color.WHITE if b.k==22 else null)
	for p in jogo.gt.l.values():
		if p.on:ponto.call(p.x,p.z,8.0,Color("7cc4ff") if mp.tem(mp.GR,p.n) else Color("ffe14d") if mp.tem(mp.AM,p.n) else Color(Interface.CORES[p.slot%4]),Color.WHITE)
	var s:Vector2=pr.call(I.x+m.saida[0],I.z+m.saida[1])
	if s.length()>Mapa.Q-14:s=s.normalized()*(Mapa.Q-14)
	Mapa.poli(c,[[0,-11],[10,3],[4,3],[4,10],[-4,10],[-4,3],[-10,3]],o+s*k,k,Color("bfe6ff"),Color("1c3a4a"),3)
	Mapa.poli(c,[[0,-14],[10,11],[0,5],[-10,11]],o,k,Color.WHITE,Color("2a180c"),2.5,-wrapf(jogo.yaw-cy,-PI,PI))
