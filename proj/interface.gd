class_name Interface extends CanvasLayer
# os botões e painéis: recortes da tela do jogo no navegador, no mesmo lugar e no mesmo tamanho
var jogo;var LW:=360.0;var LH:=658.0;var arr:=false;var joy:=Vector2.ZERO;var pula:=false;var toque:=true
var D:Dictionary;var fmt:="";var tl:="ini";var E:Dictionary={};var esc:=1.0;var tex:Texture2D;var fundo:Texture2D
var cg:=Carregando.new();var pn:=Painel.new();var fr:FontFile;var fb:FontFile;var pai:=Control.new();var med:=Control.new();var fn:FontFile;var ft:FontFile
var ded:={};var aperta:="";var perto:=false;var gr:=0;var mostra_int:=false
var av:="";var avT:=0.0;var esm:=1.0
const FIXO=["bolsa","auB","onJ","bInt"]
# medidor: guarda o tempo dos quadros dos últimos segundos
var ign:=2.0;var tq:=PackedFloat32Array();var iq:=0;var nq:=0;var fA:=0;var fM:=0;var fP:=0;var tP:=0.0
func _ready()->void:
	D=JSON.parse_string(FileAccess.get_file_as_string("res://ui/ui.json"));fn=load("res://ui/nunito.woff2");ft=load("res://ui/deriva.woff2");fr=load("res://ui/nunito6.woff2");fb=fn;cg.ui=self;pn.ui=self;toque=DisplayServer.is_touchscreen_available()or OS.has_feature("mobile")or jogo.args.has("toque")
	tq.resize(4000);pai.mouse_filter=Control.MOUSE_FILTER_IGNORE;med.mouse_filter=Control.MOUSE_FILTER_IGNORE;add_child(pai);add_child(med);add_child(pn);add_child(cg);pai.draw.connect(_pinta);med.draw.connect(_pinta_med);pai.texture_filter=CanvasItem.TEXTURE_FILTER_LINEAR_WITH_MIPMAPS
	get_viewport().size_changed.connect(mede);mede()
func tela(m:String)->void:
	tl=m;ded.clear();joy=Vector2.ZERO;aperta="";zera();if D:mede()
func zera()->void:nq=0;iq=0;tP=0;ign=2.0
func dpr()->float:
	if not toque:return 1.0
	var d=DisplayServer.screen_get_dpi()/160.0;return clampf(d,1.0,4.0)
func mede()->void:
	var s=Vector2(get_viewport().get_visible_rect().size);if s.x<8:return
	var pe=s.x<s.y*1.05;fmt="pe" if pe else("deitado" if toque else "pc");var f=D[fmt]
	esc=minf(s.x/360.0,s.y/600.0) if pe else(minf(s.y/360.0,s.x/640.0) if toque else minf(s.y/720.0,s.x/1100.0));LW=s.x/esc;LH=s.y/esc
	tex=load("res://ui/%s_%s.png"%[fmt,tl]);fundo=load("res://ui/%s_fundo.png"%fmt);E={}
	for k in f[tl]:
		var e=f[tl][k];var c=e.c;var r=e.r if e.r else e.c;var cx=r[0]+r[2]/2;var cyy=r[1]+r[3]/2;var dx=0.0;var dy=0.0
		if tl=="ini" and pe or k in FIXO or fmt=="pc" and k in["fazB","obA","mocB0","mocB1"]:dx=(LW-f.W)/2
		elif cx>f.W*.6 and tl=="jogo":dx=LW-f.W
		elif cx>f.W*.4 and tl=="jogo":dx=(LW-f.W)/2
		if cyy>f.H*.5 and(pe or tl=="jogo"):dy=LH-f.H
		elif not pe and tl=="ini":dy=(LH-f.H)/2
		if tl=="ini" and pe and LH<f.H and cyy<=f.H*.5:pass
		E[k]={"a":Rect2(e.a[0],e.a[1],e.a[2],e.a[3]),"c":Rect2(c[0]+dx,c[1]+dy,c[2],c[3]),"r":Rect2(r[0]+dx,r[1]+dy,r[2],r[3])}
	if fmt=="deitado" and E.has("auB") and E.auB.r.grow(2).intersects(E.obA.r):E.erase("auB")      # tela mais quadrada: não cabe
	if tl=="ini":
		var b=E.beta.r;var j=E.jogar.r;jogo.livre=Rect2(0,b.end.y+6,LW,maxf(40,j.position.y-10-b.end.y-6)) if pe else Rect2(j.end.x,0,LW-j.end.x,LH)
	var ng=minf(1.0,1.5/dpr()) if toque else 1.0;var res=[minf(.6,1.0/dpr()) if toque else .75,ng,1.0][jogo.cfg.nit] if jogo.cfg.nit<3 else ng;var mudou=esm!=res;get_viewport().scaling_3d_scale=res;esm=res
	pai.queue_redraw();med.queue_redraw();cg.queue_redraw();pn.monta();if jogo.M and not jogo.carr:jogo.lod()
func caixa(c:Control,r:Rect2,cor:Color,raio:float,borda:=Color(0,0,0,0),lb:=1.0)->void:
	var s=StyleBoxFlat.new();s.bg_color=cor;s.set_corner_radius_all(int(raio*esc));if borda.a>0:s.border_color=borda;s.set_border_width_all(maxi(1,int(lb*esc)))
	c.draw_style_box(s,Rect2(r.position*esc,r.size*esc))
func larg(f:Font,t:String,s:float)->float:return f.get_string_size(t,HORIZONTAL_ALIGNMENT_LEFT,-1,int(s*esc)).x/esc
func texto(c:Control,f:Font,p:Vector2,t:String,s:float,cor:Color)->void:c.draw_string(f,p*esc,t,HORIZONTAL_ALIGNMENT_LEFT,-1,int(s*esc),cor)
func quebra(f:Font,t:String,s:float,w:float)->Array:
	var l=[];var a=""
	for q in t.split(" "):
		if a!="" and larg(f,a+" "+q,s)>w:l.append(a);a=q
		else:a=q if a=="" else a+" "+q
	if a!="":l.append(a)
	return l
func _quad(k:String,f:=1.0)->void:
	if not E.has(k):return
	var e=E[k];var c=e.c;if f!=1.0:var m=e.r.get_center();c=Rect2(m+(c.position-m)*f,c.size*f)
	pai.draw_texture_rect_region(tex,Rect2(c.position*esc,c.size*esc),e.a)
func _pinta()->void:
	if tl=="ini":
		pai.draw_texture_rect(fundo,Rect2(0,0,LW*esc,LH*esc),false)
		for k in["logo","frase","beta","jogar","pers","ajuda","rank","priv"]:_quad(k,.96 if aperta==k else 1.0)
		return
	for k in["vida","tempo","mapaB","onJ","menuB","chatB","atzH","misB","cht","meta0","mb%d"%gr,"bolsa","auB","mocB1" if gr else "mocB0","obA","fazB","joy","bBate","bPula","bFur"]:_quad(k,.92 if aperta==k else 1.0)
	if E.has("bola"):
		var e=E.bola;pai.draw_texture_rect_region(tex,Rect2((e.c.position+Vector2(joy.x,-joy.y)*36.0)*esc,e.c.size*esc),e.a)
	if perto:_quad("bInt",.92 if aperta=="bInt" else 1.0)
func _txt(c:Control,f:Font,p:Vector2,t:String,s:float,cor:Color)->void:c.draw_string(f,p*esc,t,HORIZONTAL_ALIGNMENT_LEFT,-1,int(s*esc),cor)
func _pinta_med()->void:
	var g=jogo.tst;var r=ret_med()
	if g!=null:
		var t="Teste de FPS: %s"%jogo.UN[g.q];var w=maxf(230,larg(fb,t,15)+36);var q=Rect2(LW/2-w/2,LH*.16,w,52);caixa(med,q,Color("04202c",.86),14);texto(med,fb,Vector2(LW/2-larg(fb,t,15)/2,q.position.y+21),t,15,Color("ffe27a"));var k=clampf((g.q+g.t/jogo.SEG)/3.0,0,1);caixa(med,Rect2(q.position.x+16,q.position.y+32,w-32,8),Color(1,1,1,.18),4);caixa(med,Rect2(q.position.x+16,q.position.y+32,maxf(8,(w-32)*k),8),Color("f5b861"),4)
	if not jogo.cfg.fps and g==null:pinta_av();return
	med.draw_style_box(cx,Rect2(r.position*esc,r.size*esc));var p=r.position;if ign>0:_txt(med,fn,p+Vector2(9,21),"Medindo...",13,Color("ffe27a"));linha2(p);pinta_av();return
	_txt(med,ft,p+Vector2(9,21),str(fA),19,Color("ffe27a"));var x=9+ft.get_string_size(str(fA),HORIZONTAL_ALIGNMENT_LEFT,-1,19).x+4
	_txt(med,fn,p+Vector2(x,21),"fps",12,Color("ffe27a"));_txt(med,fn,p+Vector2(82,14),"média %d"%fM,11.5,Color("fff6e2"));_txt(med,fn,p+Vector2(82,27),"pior %d"%fP,11.5,Color("fff6e2"))
	linha2(p);pinta_av()
func linha2(p:Vector2)->void:
	if tl!="ini":_txt(med,fn,p+Vector2(9,42),"Qualidade: "+jogo.UN[jogo.cfg.q],11.5,Color("9fd8e6"))
	else:
		_txt(med,fn,p+Vector2(9,42),"Configurações",12.5,Color("fff6e2"));_txt(med,fn,p+Vector2(104,42),jogo.UN[jogo.cfg.q]+"  >",11.5,Color("9fd8e6"))
func pinta_av()->void:
	if avT>0:
		var w=fn.get_string_size(av,HORIZONTAL_ALIGNMENT_LEFT,-1,13).x;var q=Rect2(LW/2-w/2-14,LH*.40,w+28,34);var s=cx.duplicate();s.bg_color.a=.9;med.draw_style_box(s,Rect2(q.position*esc,q.size*esc));_txt(med,fn,q.position+Vector2(14,22),av,13,Color.WHITE)
var cx:=StyleBoxFlat.new()
func ret_med()->Rect2:
	cx.bg_color=Color("04202c",.72);cx.set_corner_radius_all(int(10*esc))
	if tl=="ini":return Rect2(LW-176,E.priv.r.position.y-12,160,50) if fmt=="pe" else Rect2(LW-170,10,160,50)
	if fmt=="deitado":return Rect2(LW-166,128,160,50)
	var b=E.cht.r if fmt!="pc" else E.meta0.r;return Rect2(b.position.x,b.end.y+6,160,50)
func avisa(t:String)->void:av=t;avT=2.2;med.queue_redraw()
func _process(dt:float)->void:
	tP-=dt
	if ign>0:ign-=minf(dt,.1)      # os primeiros 2 segundos, ainda carregando, não contam
	else:tq[iq]=dt;iq=(iq+1)%tq.size();nq=mini(nq+1,tq.size())
	if avT>0:avT-=dt;if avT<=0:med.queue_redraw()
	if tP<=0:
		tP=.5;var n=mini(nq,tq.size());if n<3:return
		var s=0.0;var l=PackedFloat32Array();var i=iq;var u=0.0;var c=0
		for k in n:
			i=(i-1+tq.size())%tq.size();var v=tq[i];if s+v>8.0:break
			s+=v;l.append(v);if u<.5:u+=v;c+=1
		l.sort();fA=roundi(c/maxf(u,1e-5));fM=roundi(l.size()/maxf(s,1e-5));fP=roundi(1.0/maxf(l[int((l.size()-1)*.99)],1e-5));med.queue_redraw()
	if tl=="jogo":
		var p=jogo.item_perto();if (p!=null)!=perto:perto=p!=null;pai.queue_redraw()
func _acha(p:Vector2)->String:
	if jogo.cfg.fps and ret_med().has_point(p):return "med"
	for k in(["jogar","pers","ajuda","rank","priv"] if tl=="ini" else["bInt","bBate","bPula","bFur","menuB","chatB","atzH","misB","mapaB","fazB","obA","auB","mocB0","bolsa","cht","onJ"]):
		if k=="bInt" and not perto or not E.has(k):continue
		var r=E[k].r
		if k in["bBate","bPula","bFur","bInt"]:
			if p.distance_to(r.get_center())<r.size.x/2+6:return k
		elif r.grow(3).has_point(p):return k
	if E.has("joy") and p.distance_to(E.joy.r.get_center())<E.joy.r.size.x/2+16:return "joy"
	return ""
func _joy(p:Vector2)->void:
	var v=(p-E.joy.r.get_center())/46.0;if v.length()>1:v=v.normalized()
	joy=Vector2(v.x,-v.y);pai.queue_redraw()
func _abaixa(id:int,q:Vector2)->void:
	var p=q/esc
	if jogo.carr or jogo.tst!=null:return
	if pn.modo!="":ded[id]={"p":p,"k":"pn","m":0.0};pn.desce(p);return
	var k=_acha(p);ded[id]={"p":p,"k":k,"m":0.0};if k!="" and k!="joy":aperta=k;pai.queue_redraw()
	if k=="joy":_joy(p)
	elif k=="bPula":pula=true
	elif k=="bBate":jogo.bate()
	elif k=="bInt":jogo.pega_item()
	elif k==""and tl=="ini":arr=true
func _solta(id:int)->void:
	if not ded.has(id):return
	var d=ded[id];ded.erase(id);arr=false
	if d.k=="pn":pn.sobe(d.p);return
	if d.k=="joy":joy=Vector2.ZERO;pai.queue_redraw()
	if d.k!="" and d.k==aperta:
		aperta="";pai.queue_redraw()
		match d.k:
			"med":jogo.som("clique");pn.abre("cfg")
			"jogar":jogo.som("clique");jogo.vai("jogo")
			"menuB":jogo.som("clique");pn.abre("cfg")
			"bBate","bPula","bInt":pass
			_:jogo.som("clique");avisa("Este botão não faz parte do teste")
	elif d.k=="" and tl=="jogo" and not toque and d.m<5:jogo.bate()
func _move(id:int,q:Vector2)->void:
	if not ded.has(id):return
	var p=q/esc;var d=ded[id];var v=p-d.p;d.p=p;d.m+=absf(v.x)+absf(v.y)
	if d.k=="pn":pn.move(p);return
	if d.k=="joy":_joy(p);return
	if d.k!="":return
	if tl=="ini":jogo.gir+=v.x*.012;return
	var o=null
	for i in ded:if i!=id and ded[i].k=="":o=ded[i]
	if o!=null:
		var a=(p-v).distance_to(o.p);var b=p.distance_to(o.p);if b>20:jogo.cDz=clampf(jogo.cDz*a/b,4,16)
		return
	jogo.olha(v,2.0 if toque else 1.6)
func _input(e:InputEvent)->void:
	if e is InputEventScreenTouch:
		if e.pressed:_abaixa(e.index,e.position)
		else:_solta(e.index)
	elif e is InputEventScreenDrag:_move(e.index,e.position)
	elif e is InputEventMouseButton and e.device!=InputEvent.DEVICE_ID_EMULATION:
		if pn.modo!="" and e.button_index in[MOUSE_BUTTON_WHEEL_UP,MOUSE_BUTTON_WHEEL_DOWN]:pn.roda(-24.0 if e.button_index==MOUSE_BUTTON_WHEEL_UP else 24.0)
		elif e.button_index==MOUSE_BUTTON_WHEEL_UP and e.pressed:jogo.cDz=clampf(jogo.cDz*.92,4,16)
		elif e.button_index==MOUSE_BUTTON_WHEEL_DOWN and e.pressed:jogo.cDz=clampf(jogo.cDz*1.08,4,16)
		elif e.button_index in[MOUSE_BUTTON_LEFT,MOUSE_BUTTON_RIGHT]:
			if e.pressed:_abaixa(99,e.position)
			else:_solta(99)
	elif e is InputEventMouseMotion and ded.has(99):_move(99,e.position)
	elif e is InputEventKey and e.pressed and not e.echo:
		if jogo.carr:return
		if jogo.tst!=null:
			if e.physical_keycode==KEY_ESCAPE:jogo.tst=null
			return
		if pn.modo!="" and e.physical_keycode==KEY_ESCAPE:pn.abre("");return
		if e.physical_keycode==KEY_E:jogo.pega_item()
		elif e.physical_keycode==KEY_F:jogo.bate()
		elif e.physical_keycode==KEY_ESCAPE:pn.abre("cfg")
		elif e.physical_keycode==KEY_F11:DisplayServer.window_set_mode(DisplayServer.WINDOW_MODE_WINDOWED if DisplayServer.window_get_mode()==DisplayServer.WINDOW_MODE_FULLSCREEN else DisplayServer.WINDOW_MODE_FULLSCREEN)
		elif e.physical_keycode in[KEY_ENTER,KEY_KP_ENTER] and tl=="ini":jogo.vai("jogo")
func _notification(w:int)->void:
	if w==NOTIFICATION_WM_GO_BACK_REQUEST:
		if jogo.carr:return
		if jogo.tst!=null:jogo.tst=null
		elif pn.modo!="":pn.abre("")
		elif tl=="jogo":pn.abre("cfg")
		else:get_tree().quit()
	elif w==NOTIFICATION_APPLICATION_FOCUS_OUT:ded.clear();joy=Vector2.ZERO;aperta="";if is_node_ready():pai.queue_redraw()
	elif w==NOTIFICATION_APPLICATION_RESUMED or w==NOTIFICATION_APPLICATION_FOCUS_IN:zera()
