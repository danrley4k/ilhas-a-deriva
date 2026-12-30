class_name Mare extends Control
# o relógio da maré no alto da tela e os avisos dela (mare e mareS, no navegador): quanto falta para a ilha em que a pessoa está
# afundar, ou para a caverna encher. O tempo é o do servidor, que manda uma vez por segundo
var jogo;var I=null;var r_:=Rect2();var tM:=0.0;var mu:="";var gente:={};var avisou:={}
func _init()->void:
	mouse_filter=Control.MOUSE_FILTER_IGNORE;set_anchors_preset(Control.PRESET_FULL_RECT);visible=false
# onde o relógio está (para o resto da tela desviar dele); vazio quando não aparece
func ret()->Rect2:return r_ if visible else Rect2()
func _mol(J)->Dictionary:return jogo.mp.mol(J.id)

# cada notícia de maré do servidor, antes de ela mudar a ilha
func chega(J,e:Array)->void:
	var m:=_mol(J);if jogo.estado!="jogo" or not m.get("T"):return
	var est:=int(e[1]);var t:=float(e[2]);var g:=int(e[4]) if e.size()>4 else 0
	var aqui:bool=Vector2(jogo.pos.x-J.x,jogo.pos.z-J.z).length()<J.m.r*1.3;var era:=int(gente.get(J.i,0))
	if est==1 and J.est==1 and aqui and g>era:
		if m.get("ev") and not era:jogo.ui.avisa(str(m.n),str(m.per)+".",3.8)
		elif g>1 and g<5:jogo.ui.avisa("Chegou mais gente","Com %d pessoas na ilha há mais monstros, e as caixas rendem mais."%g,3.8)
	gente[J.i]=g if est==1 else 0
	if est==1 and J.est!=1 and aqui and not m.get("ev") and not J.m.get("cava",false):
		var d:int=jogo.mp.dif_de(J);var f:=maxi(0,floori(float(m.T)-t))
		jogo.ui.avisa(str(m.n),"Ilha %s. A maré cobre tudo em %d min%s."%["de dificuldade média" if d==1 else str(jogo.mp.DD.N[maxi(0,d)]),f/60," %d s"%(f%60) if f%60 else ""],4.2);jogo.som("alerta")

var antes:=Rect2()
func _process(dt:float)->void:
	tM-=dt;if tM>0:return
	tM=.2
	# o "Conversar" fica embaixo do relógio: ele se mede de novo quando o relógio aparece, some ou muda de lugar
	var agora:=ret()
	if agora!=antes:antes=agora;var c=jogo.ui.ch;c.mede();c.queue_redraw();c.corpo.queue_redraw()
	var ui=jogo.ui;I=null
	if jogo.estado=="jogo" and ui.tl=="jogo" and not jogo.carr and jogo.vis==null and jogo.M!=null and jogo.tst==null and jogo.exa==null:
		var p:Vector3=jogo.pos
		for J in jogo.M.viz:
			if J.m!=null and J.est==1 and J.id>=0 and Vector2(p.x-J.x,p.z-J.z).length()<J.m.r+45 and _mol(J).get("T"):I=J;break
	for k in avisou.keys():
		if jogo.M==null or jogo.M.L[k].est!=1:avisou.erase(k)
	if I==null:
		visible=false;return
	var T:=float(_mol(I).T);var falta:float=T-float(I.t)
	if not avisou.has(I.i) and falta<60 and falta>5:
		avisou[I.i]=true
		if Vector2(jogo.pos.x-I.x,jogo.pos.z-I.z).length()<I.m.r*1.4:jogo.ui.avisa("Falta 1 minuto","Corra para a saída!" if I.m.get("cava",false) else "Corra para a jangada!",3.0);jogo.som("alerta")
	if ui.janela():
		visible=false;return
	visible=true
	var r:=ceili(falta)
	var q:=_lugar()
	var k:=str(q,r,ui.esc,floori(float(I.t)/T*200))
	if k!=mu:mu=k;r_=q;queue_redraw()

# o lugar e o tamanho, como no navegador: de pé, na esquerda, embaixo da barra de vida; deitado e no computador, no meio, no alto
func _lugar()->Rect2:
	var ui=jogo.ui;var pe:bool=ui.fmt=="pe";var pc:bool=ui.fmt=="pc"
	var w:=178.0 if pc else 142.0;var h:=_altura(w)
	var x:float=6.0 if pe else ui.LW/2-w/2
	var y:=36.0 if pc else maxf(142.0,ui.E.vida.r.end.y+6) if pe and ui.E.has("vida") else 27.0
	if pe and ui.mc.liga():y+=132
	var q:=Rect2(x,y,w,h)
	# quem já está ali em cima: a ficha de outra pessoa e a faixa do objetivo
	var a:Rect2=jogo.tu.rS if jogo.tu.visible and jogo.tu.SEL!=null else Rect2()
	if a.size.y>0 and a.grow(4).intersects(q):q.position.y=a.end.y+6
	var t:Rect2=jogo.tut.onde
	if t.size.y>0 and t.grow(4).intersects(q):q.position.y=t.end.y+6
	return q
func _linhas(w:float)->Array:
	var ui=jogo.ui;var s:=12.5 if ui.fmt=="pc" else 11.0
	return ui.quebra(ui.fr,_titulo(),s,w-22)
func _titulo()->String:
	var m:=_mol(I);var r:=ceili(float(m.T)-float(I.t))
	if r<=0:return "Outra ilha surge quando todos saírem"
	return "A caverna enche em" if I.m.get("cava",false) else "A ilha afunda em" if m.get("ev") and r>170 else "A maré está subindo"
func _altura(w:float)->float:
	var pc:bool=jogo.ui.fmt=="pc";var s:=12.5 if pc else 11.0;var g:=18.0 if pc else 14.5 if jogo.ui.fmt=="pe" else 14.0
	return 5+_linhas(w).size()*s*1.2+g*1.2+3+(6.0 if pc else 5.0)+8

func _draw()->void:
	if I==null:return
	var ui=jogo.ui;var pc:bool=ui.fmt=="pc";var s:=12.5 if pc else 11.0;var g:=18.0 if pc else 14.5 if ui.fmt=="pe" else 14.0
	var T:=float(_mol(I).T);var r:=ceili(T-float(I.t));var fim:=r<60;var q:=r_
	ui.caixa(self,q,Color("9a2e1a",.95) if fim else Color("04202c",.62),13,Color(1,1,1,.12))
	var y:=q.position.y+5
	for l in _linhas(q.size.x):
		ui.texto(self,ui.fr,Vector2(q.get_center().x-ui.larg(ui.fr,l,s)/2,y+s),l,s,Color("fdf3e0"));y+=s*1.2
	var n:="%d:%02d"%[r/60,r%60] if r>0 else "Ilha submersa"
	ui.texto(self,ui.fb,Vector2(q.get_center().x-ui.larg(ui.fb,n,g)/2,y+g),n,g,Color("fdf3e0"));y+=g*1.2+3
	var hb:=6.0 if pc else 5.0;var b:=Rect2(q.position.x+11,y,q.size.x-22,hb)
	ui.caixa(self,b,Color("120904"),hb/2)
	var f:=clampf(float(I.t)/T,0,1)
	if f>0:ui.caixa(self,Rect2(b.position.x,b.position.y,maxf(hb,b.size.x*f),hb),Color("ffe3ae") if fim else Color("4fd8d0"),hb/2)
