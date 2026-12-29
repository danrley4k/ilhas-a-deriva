class_name Medidor extends Control
# o medidor completo: gráfico dos quadros, tempo de cada parte e a lista das quedas, com o que estava na tela em cada uma. Só conta e desenha quando está ligado no menu
# a lista não leva apelido, conta nem hora: só há quanto tempo o jogo estava aberto
var ui;var jogo;var hz:=60.0
var b:=PackedFloat32Array();var ib:=0;var bt:=0.0;var bm:=0.0      # barras: o pior quadro de cada 1/15 de segundo
var t0:=0;var uJ:=0.0;var uD:=0.0;var aJ:=0.0;var aD:=0.0;var aP:=0.0;var aS:=0.0;var sP:=0.0;var tri:=0;var pc:=0;var mem:=0.0
var j={"t":0.0,"n":0,"x":0.0,"tr":0,"pc":0,"J":0.0,"D":0.0,"S":0.0,"gi":0.0};var hist=[];var cyA:=0.0;var acorda:=3.0
var lin:=Linhas.new();var tP_:=1.0;var nP:=0;var pM:={};var q=null;var quedas:=PackedStringArray();var tT:=0.0;var tot:=0.0;var ultima:=""
func _ready()->void:
	b.resize(90);mouse_filter=Control.MOUSE_FILTER_IGNORE;var h=DisplayServer.screen_get_refresh_rate();if h>20:hz=h
	RenderingServer.viewport_set_measure_render_time(get_viewport().get_viewport_rid(),true)
	# o tempo de verdade entre dois quadros: o do Godot (delta) nunca passa de 133 ms, e esconderia uma travada grande
	get_tree().process_frame.connect(func():var a=Time.get_ticks_usec();jogo.dtR=(a-t0)/1e6 if t0>0 else .016;t0=a);RenderingServer.frame_pre_draw.connect(func():uJ=(Time.get_ticks_usec()-t0)/1000.0-jogo.rit.dormiu)
func liga()->bool:return jogo.cfg.fps and jogo.cfg.cmp
func parado()->bool:return jogo.carr or jogo.estado!="jogo" or jogo.tst!=null or jogo.exa!=null or jogo.vis!=null or ui.pn.modo!="" or not DisplayServer.window_is_focused()
func n1(v:float)->String:return("%.1f"%v).replace(".",",")
func _process(_d:float)->void:
	var dt:float=jogo.dtR;tot+=dt;var R=RenderingServer;var vp=get_viewport().get_viewport_rid();uD=R.get_frame_setup_time_cpu()+R.viewport_get_measured_render_time_cpu(vp)
	if not liga() and jogo.exa==null:
		if lin.tent:lin.desliga()
		return
	lin.liga()
	tri=0;pc=0
	for k in 2:tri+=R.viewport_get_render_info(vp,k,R.VIEWPORT_RENDER_INFO_PRIMITIVES_IN_FRAME);pc+=R.viewport_get_render_info(vp,k,R.VIEWPORT_RENDER_INFO_DRAW_CALLS_IN_FRAME)
	var ms=dt*1000.0;aJ=lerpf(aJ,uJ,.08);aD=lerpf(aD,uD,.08);aP=lerpf(aP,maxf(0,ms-uJ-uD-sP),.08);aS=lerpf(aS,sP,.08);sP=jogo.rit.dormiu;bm=maxf(bm,ms);bt+=dt
	if bt>=.1:bt=0;b[ib]=bm;ib=(ib+1)%b.size();bm=0;queue_redraw()
	tT-=dt;if tT<=0:tT=1.0;mem=(Performance.get_monitor(Performance.MEMORY_STATIC)+Performance.get_monitor(Performance.RENDER_VIDEO_MEM_USED))/1048576.0
	if jogo.exa==null and tP_<=0:
		tP_=1.0;var n=maxi(1,nP);for k in jogo.pS:pM[k]=lerpf(pM.get(k,jogo.pS[k]/1000.0/n),jogo.pS[k]/1000.0/n,.3)
		jogo.pS={};nP=0
	tP_-=dt;nP+=1
	if parado():acorda=3.0;q=null;hist=[];j.t=0.0;j.n=0;cyA=jogo.cy;return
	if acorda>0:acorda-=dt;cyA=jogo.cy;return
	j.t+=dt;j.n+=1;j.x=maxf(j.x,ms);j.tr+=tri;j.pc+=pc;j.J+=uJ;j.D+=uD;j.S+=sP;j.gi+=absf(angle_difference(cyA,jogo.cy));cyA=jogo.cy
	if j.t<.25:return
	var a={"S":j.S/j.n,"f":j.n/j.t,"x":j.x,"tr":j.tr/j.n,"pc":j.pc/j.n,"J":j.J/j.n,"D":j.D/j.n,"gi":j.gi/j.t,"v":jogo.vel};a.P=maxf(0,1000.0/a.f-a.J-a.D-a.S);j={"t":0.0,"n":0,"x":0.0,"tr":0,"pc":0,"J":0.0,"D":0.0,"S":0.0,"gi":0.0};janela(a)
# uma janela de um quarto de segundo. nor: o normal dos últimos 10 segundos. Queda: 14% abaixo dele, ou um quadro que demorou o triplo
func janela(a:Dictionary)->void:
	if hist.size()<8:hist.append(a);return
	var o=hist.map(func(h):return h.f);o.sort();var nor=o[o.size()/2];var cai=a.f<nor*.86 and a.f<hz*.92;var trava=a.x>maxf(28.0,3000.0/nor)
	if q==null:
		if cai or trava:
			var e={"tr":0.0,"pc":0.0,"J":0.0,"D":0.0,"P":0.0}
			for h in hist.slice(-8):for k in e:e[k]+=h[k]/8.0
			q={"nor":nor,"e":e,"m":a,"d":.25,"x":a.x,"cai":cai,"n":1};return
		hist.append(a);if hist.size()>40:hist.pop_front()
		return
	q.d+=.25;q.x=maxf(q.x,a.x);q.cai=q.cai or cai;if a.f<q.m.f:q.m=a
	if cai and q.d<6:return
	fecha();hist.append(a)
func fecha()->void:
	var m=q.m;var e=q.e;var c=PackedStringArray();var T=int(tot)
	c.append("%dm%02ds %s"%[T/60,T%60,"queda %d>%d fps por %s s"%[roundi(q.nor),roundi(m.f),n1(q.d)] if q.cai else "travada de %d ms"%roundi(q.x)])
	if q.cai and q.x>28:c.append("pior quadro %d ms"%roundi(q.x))
	var mv=PackedStringArray();if m.gi>.5:mv.append("girando")
	if m.v>.6:mv.append("andando")
	c.append(" e ".join(mv) if mv.size() else "parado");c.append(jogo.onde())
	c.append("tri %d>%d mil"%[roundi(e.tr/1000),roundi(m.tr/1000)]);c.append("peças %d>%d"%[roundi(e.pc),roundi(m.pc)]);c.append("jogo %s>%s, desenho %s>%s, placa %s>%s ms"%[n1(e.J),n1(m.J),n1(e.D),n1(m.D),n1(e.P),n1(m.P)])
	if Time.get_ticks_msec()-jogo.fezT<2500:c.append(jogo.fez)
	var pu=lin.texto(5);if pu!="":c.append(pu)
	if jogo.cs.of.trabalha():c.append("montando "+jogo.cs.of.oque)
	quedas.append("; ".join(c));if quedas.size()>40:quedas.remove_at(0)
	ultima=("%d para %d"%[roundi(q.nor),roundi(m.f)] if q.cai else "travou %d ms"%roundi(q.x))+(", "+" e ".join(mv) if mv.size() else ", parado");q=null
func texto()->String:
	return "Medidor (Godot)\n%s Qualidade %s, distância %d%%, tela de %d Hz.\nAgora: jogo %s, desenho %s, placa %s, sobra %s ms, %d mil tri, %d peças, memória %d MB.\nRitmo da tela: %s, %d fora do lugar em %d.\nQuedas: %d\n"%[jogo.sobre(),jogo.UN[jogo.qi()],jogo.cfg.dist,roundi(hz),n1(aJ),n1(aD),n1(aP),n1(aS),roundi(tri/1000.0),pc,roundi(mem),jogo.rit.diz,jogo.rit.pulos,jogo.rit.qs,quedas.size()]+"\n".join(quedas)+contas()
func contas()->String:
	var l=[];for k in pM:l.append([pM[k],k])
	l.sort();l.reverse();return "\nContas do jogo (ms por quadro): "+", ".join(l.map(func(e):return "%s %s"%[e[1],("%.2f"%e[0]).replace(".",",")]))+"\nProcessador agora: "+lin.texto(12)
func _draw()->void:
	if not liga() or jogo.vis!=null or jogo.tst!=null or jogo.exa!=null:return
	var r:Rect2=ui.ret_med();var p=r.position;var e=ui.esc;var W=r.size.x-18;var y=p.y+34;var alvo=1000.0/minf(hz,60.0 if jogo.lim60() else hz);var teto=maxf(alvo*3.2,34.0);var gh=34.0
	# linha do quadro ideal e as barras: verde no ritmo da tela, amarela um pouco abaixo, vermelha na queda
	draw_rect(Rect2(Vector2(p.x+9,y)*e,Vector2(W,gh)*e),Color(0,0,0,.35));var lw=W/b.size();var pl=PackedVector2Array();var co=PackedColorArray()
	# todas as barras em um desenho só: uma por uma, o medidor custava 1 ms por quadro
	for i in b.size():
		var v=b[(ib+i)%b.size()];if v<=0:continue
		var h=clampf(v/teto,.03,1.0)*gh;var x_=p.x+9+(i+.5)*lw;pl.append(Vector2(x_,y+gh)*e);pl.append(Vector2(x_,y+gh-h)*e);co.append(Color("6fe09b") if v<alvo*1.45 else Color("ffd257") if v<alvo*2.3 else Color("ff6b4a"))
	if pl.size():draw_multiline_colors(pl,co,maxf(lw-.3,.7)*e)
	var yl=y+gh-alvo/teto*gh;draw_line(Vector2(p.x+9,yl)*e,Vector2(p.x+9+W,yl)*e,Color(1,1,1,.45),maxf(1,.8*e));y+=gh+13
	for l in["jogo %s  desenho %s  placa %s  sobra %s ms"%[n1(aJ),n1(aD),n1(aP),n1(aS)],"%d mil triângulos em %d peças"%[roundi(tri/1000.0),pc],"%s, memória %d MB"%[jogo.pontos(),roundi(mem)],"Quedas: %d"%quedas.size()+(". "+ultima if ultima!="" else "")]:
		var s=11.0;var w=ui.larg(ui.fn,l,s);if w>W:s*=W/w
		ui.texto(self,ui.fn,Vector2(p.x+9,y),l,s,Color("ffc2a8") if l.begins_with("Q") and quedas.size() else Color("fff6e2"));y+=14.5

func _exit_tree()->void:lin.desliga()
