class_name Tempestade extends Node
# a tempestade no mar aberto (jogo.js, "tempestade no mar aberto"; as regras são de servidor/tempestade.js): quanto ela
# pesa agora (vai para o tempo, cl.tp, que mexe nas ondas, no céu e no vento), a onda que bate no barco, os raios que
# caem perto, o borrifo das cristas e o aviso no alto da tela
const AV:=60.0;const CH:=240.0;const FIM:=25.0;const DIR:=PI/4;const PRAIA:=132.0      # os tempos e o rumo: TMP, em mundo.js

var jogo
var ativa:=false;var em:=0.0;var no_mar:=false;var forT:=0.0;var forE:=0.0
var rzs:=[];var ral:={};var onk:={};var tV:=0.0;var tP:=0.0
var pn:=Control.new();var pq:={}

func _ready()->void:
	pn.mouse_filter=Control.MOUSE_FILTER_IGNORE;pn.visible=false;pn.draw.connect(_pinta)
static func agora()->float:return Time.get_ticks_msec()/1000.0
# segundos desde o começo do aviso; -1 sem tempestade
func s()->float:return agora()-em if ativa else -1.0
static func forca_em(q:float)->float:
	if q<=0 or q>=AV+CH+FIM:return 0.0
	if q<AV:return .3*Mundo.ss(0,AV,q)
	if q<AV+9:return .3+.7*Mundo.ss(AV,AV+9,q)
	return 1-Mundo.ss(AV+CH,AV+CH+FIM,q)
# a força sobe e desce sem pulo, até quando o dono para a tempestade no meio. Quem entra com ela em curso já encontra o mar bravo
func forca(fora:bool)->float:
	var a:=agora();var q:=a-forE;var v:=0.0 if fora else forca_em(s());forE=a
	forT=v if fora or q>2 else forT+clampf(v-forT,-.16*q,.35*q)
	return forT
func limpa()->void:ativa=false;forT=0.0;rzs.clear();ral={};onk={};pn.visible=false
# estou no mar aberto, onde ela pega? A mesma regra do servidor
func mar_bravo()->bool:
	if jogo.M==null or jogo.nm.na_zona():return false
	var p:Vector3=jogo.pos
	for I in jogo.M.L:
		if I.m and Vector2(p.x-I.x,p.z-I.z).length()<=I.m.r+45:return false
	return true
# nas ilhas ela é chuva como a outra (tmpMolha): apaga a fogueira sem telhado
func molha()->bool:
	var q:=s();return q>AV*.5 and q<AV+CH+FIM*.5
# para onde a onda anda num lugar do mar: longe das ilhas sempre para o mesmo lado, perto de uma praia para a ilha (ondaDir, mundo.js)
func rumo(x:float,z:float)->float:
	var perto:=PRAIA;var outra:=999.0;var q=null
	for I in jogo.M.L:
		if not I.m:continue
		var a:float=x-I.x;var b:float=z-I.z;var D:=sqrt(a*a+b*b)
		if D>I.m.r*1.6+PRAIA+40:continue
		var f=I.m.forma;var an:=atan2(b,a)
		var v:float=D-(f[0]+f[1]*cos(an)+f[2]*sin(an)+f[3]*cos(2*an)+f[4]*sin(2*an)+f[5]*cos(3*an)+f[6]*sin(3*an))
		if v<perto:outra=perto;perto=v;q=I
		elif v<outra:outra=v
	return atan2(q.x-x,q.z-z) if q!=null and outra-perto>12 else DIR

# ───────── o que o servidor manda ─────────
# { s }: há quantos segundos o aviso começou. Sem s: acabou
func chega(d:Dictionary,quieto:=false)->void:
	if not d.has("s"):
		if ativa and not quieto and s()>AV and jogo.estado=="jogo":jogo.ui.avisa("A tempestade passou","",2.6)
		ativa=false;pn.visible=false;return
	var novo:=not ativa;var q:=float(d.s);ativa=true;em=agora()-q;no_mar=q>AV;tP=0.0
	if novo and not quieto and jogo.estado=="jogo" and q<20:
		jogo.ui.avisa("Tempestade em 1 minuto","Vá para uma ilha ou prepare o barco." if mar_bravo() else "O mar aberto vai ficar perigoso.",5.2)
		jogo.som("alerta");jogo.cl.trovoes.append([.3,.4])
# uma onda grande: k é o quanto ela pegou de lado (0 a 1). O casco já foi descontado pelo servidor
func onda(d:Dictionary)->void:
	var k:=float(d.get("k",0));onk={"k":k,"em":agora()}
	var br=jogo.br;var F:=.45+.8*k
	if(br.bordo or br.na_minha()) and br.meu.on:
		var b=br.meu;var sn:=sin(b.yaw);var cs:=cos(b.yaw);var l:=1 if sn-cs>0 else 2
		br.batida(b,sn,cs,l if k>.12 else 0,F)
		if k>.5:br.batida(b,sn,cs,l,F*.8)
		b.vr+=(-1.0 if l>1 else 1.0)*.42*k*(.5 if b.K.nau else 1.0);b.vp-=.16*(1-k)
	else:jogo.som("agua",.22+.5*minf(1.2,F))
	br.tremor=maxf(br.tremor,.08+.26*k);tP=0.0
# um raio vai cair aqui daqui a T segundos: o círculo na água (ou no chão)
func raio(d:Dictionary)->void:
	var x:=float(d.x);var z:=float(d.z);var T:=float(d.get("T",2.4))
	rzs.append([x,z,agora()+T])
	jogo.lt.aviso(x,z,float(d.get("r",3.2)),T,150.0)
# o clarão do raio que acabou de cair perto
func luz()->float:
	if ral.is_empty():return 0.0
	var q:float=agora()-ral.em;if q>=.7:return 0.0
	var D:=Vector2(ral.x-jogo.pos.x,ral.z-jogo.pos.z).length()
	return(exp(-q*13)+.8*exp(-absf(q-.2)*24))*minf(1,q*60)*(1-.7*minf(1,D/300))

# ───────── cada quadro ─────────
func quadro(dt:float)->void:
	if jogo.estado!="jogo" or jogo.M==null:pn.visible=false;return
	var a:=agora();var M=jogo.M;var p:Vector3=jogo.pos;var Q:=int(jogo.cfg.q);var ag=jogo.br.ag
	for i in range(rzs.size()-1,-1,-1):
		var x:float=rzs[i][0];var z:float=rzs[i][1];var cai:float=rzs[i][2];var D:=Vector2(x-p.x,z-p.z).length()
		if a<cai:
			# a água solta faíscas dentro do círculo até o raio cair
			if D<150 and M.alt(x,z)<0 and randf()<.25+.12*Q:
				var an:=randf()*TAU;var rr:=randf()*2.9;var X:=x+cos(an)*rr;var Z:=z+sin(an)*rr
				ag.solta(X,M.onda(X,Z,jogo.uT)+.32,Z,Color("bfe2ff"),1,{"k":2,"e":.1,"f":.5,"vy":2.6,"g":-2.0,"s":.05,"v":.5})
			continue
		rzs.remove_at(i)
		if a-cai>1.5:continue      # ficou para trás (o aplicativo estava parado)
		if ral.is_empty() or a-ral.em>.26 or D<Vector2(ral.x-p.x,ral.z-p.z).length():ral={"x":x,"z":z,"em":a,"k":1+int(ral.get("k",0))%997}
		jogo.cl.trovoes.append([minf(1.2,D/340),clampf(1.15-D/330,.3,1)])
		if D<90:
			var mar:bool=M.alt(x,z)<0;var y:float=M.onda(x,z,jogo.uT) if mar else M.chao(x,z)
			ag.solta(x,y+.2,z,Color("eafffb"),[10,20,30][Q],{"e":1.2,"f":3.6,"vy":7.0,"g":-11.0,"s":.10,"v":.95})
			ag.solta(x,y+.3,z,Color("cfe6ff"),[5,9,14][Q],{"k":2,"e":.6,"f":4.5,"vy":4.0,"g":-7.0,"s":.06,"v":.5})
			if mar:ag.lencol(x,z,randf()*TAU,1.6,1.2,0,0,1)
			jogo.br.tremor=maxf(jogo.br.tremor,.5*(1-D/90))
	jogo.cl.caiu=[] if ral.is_empty() or a-ral.em>=.34 else[ral.x,ral.z,ral.k,a-ral.em]
	# o vento arranca borrifo das cristas em volta; no celular, menos, e não na qualidade leve
	var tp:float=jogo.cl.tp
	if tp>.35 and Q>0:
		tV+=dt*tp*(5.0 if jogo.cel else(20.0 if Q>1 else 11.0));var n:=0
		while tV>1:
			tV-=1;n+=1
			if n>4:tV=fmod(tV,1.0);break
			var g:float=jogo.cy+(randf()-.5)*2;var r:=5+randf()*20;var x:float=p.x+sin(g)*r;var z:float=p.z+cos(g)*r
			if M.alt(x,z)>-8:continue
			var y:float=M.onda(x,z,jogo.uT)
			if y>=1.5:ag.solta(x,y+.05,z,Color("eafffb"),2,{"k":0,"e":.9,"f":.7,"vx":5.2,"vz":3.6,"vy":1.1,"g":-3.0,"s":.10,"c":1.6,"v":.6,"a":.5})
	if a-tP>.14:tP=a;_aviso()

# quanto falta e, no meu barco em mar aberto, para que lado a onda corre em relação à câmera
func _aviso()->void:
	var q:=s();var F:=AV+CH
	if q<0 or q>F+FIM:pn.visible=false;return
	var mb:=mar_bravo()
	if q>=AV and not no_mar:
		no_mar=true;jogo.ui.avisa("A tempestade chegou","Aponte a proa para as ondas." if mb else "Há caixas de naufrágio boiando no mar.",4.2);jogo.som("alerta")
	# em terra ele só aparece no começo; com uma janela ou um aviso na tela ele sai da frente
	if(not mb and q>AV+8) or jogo.vis!=null or jogo.ui.janela() or jogo.ui.avT>0:pn.visible=false;return
	var br=jogo.br;var lado:=-1.0;var dir:=0.0
	if mb and(br.bordo or br.na_minha()) and q>AV-15 and q<F:
		var b=br.meu;dir=rumo(b.x,b.z);lado=absf(sin(b.yaw-dir))
	var mal:=lado>.45;var bateu:bool=not onk.is_empty() and agora()-onk.em<1.5 and onk.k>.3
	var t:="Tempestade em %d s"%maxi(1,ceili(AV-q)) if q<AV else("Tempestade" if q<F else "O mar está acalmando")
	if q>=AV and q<F:t+=" · %d:%02d"%[int((F-q)/60),int(F-q)%60]
	var sub:="Perigo no mar aberto"
	if lado>=0:sub=("A onda pegou de lado!" if bateu else "Onda de lado: vire a proa") if mal else "Bom rumo: siga assim"
	elif q<AV:sub="Vá para uma ilha ou prepare o barco" if mb else "Fique em terra ou perto dela"
	var novo:={"t":t,"b":sub,"mal":mal,"seta":lado>=0,"a":snappedf(wrapf(jogo.cy-dir,-PI,PI),.06) if lado>=0 else 0.0,"f":jogo.ui.fmt,"e":jogo.ui.esc}
	if pn.get_parent()==null:jogo.ui.med.add_child(pn)
	if novo!=pq or not pn.visible:pq=novo;pn.queue_redraw()
	pn.visible=true
func _pinta()->void:
	var ui=jogo.ui;var baixo:bool=ui.fmt=="deitado";var ic:=24.0 if baixo else 30.0;var zt:=15.0 if baixo else 17.0;var zs:=12.0 if baixo else 13.0;var pe:=4.0 if baixo else 6.0
	var w:=maxf(ui.larg(ui.ft,pq.t,zt),ui.larg(ui.fb,pq.b,zs))
	var r:=Rect2(0,46.0 if baixo else(196.0 if ui.fmt=="pe" else 62.0),10+ic+9+w+16,pe*2+zt*1.15+zs*1.25);r.position.x=ui.LW/2-r.size.x/2
	ui.caixa(pn,r,Color("a02a14",.94) if pq.mal else Color("0c2230",.88),15,Color("ffd98a") if pq.mal else Color("8fd3e8",.65),1.5)
	var ci:=Vector2(r.position.x+10+ic/2,r.get_center().y)
	if pq.seta:
		var v:=PackedVector2Array()
		for e in[[12,1.8],[19.6,10.2],[15.2,10.2],[15.2,21.7],[8.8,21.7],[8.8,10.2],[4.4,10.2]]:v.append((ci+Vector2(e[0]-12,e[1]-12).rotated(pq.a)*ic/24)*ui.esc)
		pn.draw_colored_polygon(v,Color("9fe4f2"));v.append(v[0]);pn.draw_polyline(v,Color("0b2530"),1.6*ic/24*ui.esc,true)
	else:ui.poe_ico(pn,"onda",Rect2(ci-Vector2(ic,ic)/2,Vector2(ic,ic)))
	var x:float=r.position.x+10+ic+9
	ui.texto(pn,ui.ft,Vector2(x,r.position.y+pe+zt*.93),pq.t,zt,Color("d8f3fb"))
	ui.texto(pn,ui.fb,Vector2(x,r.position.y+pe+zt*1.15+zs*.96),pq.b,zs,Color("fff6e2"))
