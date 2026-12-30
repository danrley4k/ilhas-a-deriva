class_name Interface extends CanvasLayer
# os botões e painéis, no mesmo lugar e no mesmo tamanho do jogo no navegador. O que muda (nomes, barras, hora) é desenhado aqui; os botões fixos ainda são recortes
var jogo;var LW:=360.0;var LH:=658.0;var arr:=false;var joy:=Vector2.ZERO;var pula:=false;var toque:=true
var D:Dictionary;var fmt:="";var tl:="ini";var E:Dictionary={};var esc:=1.0;var tex:Texture2D;var fundo:Texture2D
var mc:=Medidor.new();var cg:=Carregando.new();var pn:=Painel.new();var ch:=Conversa.new();var fr:FontFile;var fb:FontFile;var pai:=Control.new();var med:=Control.new();var fn:FontFile;var ft:FontFile
var mr:=Mare.new()      # o relógio da maré (mare.gd)
var avn:=Control.new()      # onde os avisos são desenhados
var ded:={};var aperta:="";
var av:="";var avP:="";var avT:=0.0;var esm:=1.0;var trava:=false;var rec:="";var nomes:=Control.new();var IC={};var TI={};var tHud:=0.0;var hud:=""
const FIXO=["bolsa","auB","onJ","bInt"]
# medidor: guarda o tempo dos quadros dos últimos segundos
var ign:=2.0;var tq:=PackedFloat32Array();var iq:=0;var nq:=0;var fA:=0;var fM:=0;var fP:=0;var tP:=0.0
func _ready()->void:
	D=JSON.parse_string(FileAccess.get_file_as_string("res://ui/ui.json"));fn=load("res://ui/nunito.woff2");ft=load("res://ui/deriva.woff2");fr=load("res://ui/nunito6.woff2");fb=fn;cg.ui=self;pn.ui=self;ch.ui=self;toque=DisplayServer.is_touchscreen_available()or OS.has_feature("mobile")or jogo.args.has("toque")
	tq.resize(4000);pai.mouse_filter=Control.MOUSE_FILTER_IGNORE;med.mouse_filter=Control.MOUSE_FILTER_IGNORE;nomes.mouse_filter=Control.MOUSE_FILTER_IGNORE;jogo.so.jogo=jogo;add_child(nomes);add_child(pai);add_child(jogo.mp);add_child(jogo.tu);add_child(jogo.ct);add_child(jogo.mo);add_child(jogo.cr);add_child(med);add_child(jogo.so);add_child(jogo.arb);add_child(jogo.fur);add_child(ch);jogo.tut.jogo=jogo;jogo.tut.ui=self;add_child(jogo.tut);jogo.add_child(jogo.tut.rastro);mc.ui=self;mc.jogo=jogo;add_child(mc);nomes.draw.connect(_pinta_nomes);IC=JSON.parse_string(FileAccess.get_file_as_string("res://ui/icones.json"));add_child(pn);add_child(cg);pai.draw.connect(_pinta);med.draw.connect(_pinta_med);pai.texture_filter=CanvasItem.TEXTURE_FILTER_LINEAR_WITH_MIPMAPS
	mr.jogo=jogo;add_child(mr)
	avn.mouse_filter=Control.MOUSE_FILTER_IGNORE;add_child(avn);avn.draw.connect(_pinta_avn)      # os avisos, por cima do tutorial e da maré
	get_viewport().size_changed.connect(mede);mede()
func tela(m:String)->void:
	tl=m;falas=[];ch.fecha();ded.clear();joy=Vector2.ZERO;aperta="";zera();if D:mede()
func zera()->void:nq=0;iq=0;tP=0;ign=2.0
func dpr()->float:
	if jogo.args.has("dpr"):return float(jogo.args.dpr)
	if not toque:return 1.0
	var d=DisplayServer.screen_get_dpi()/160.0;return clampf(d,1.0,4.0)
# as resoluções de cada qualidade, como no jogo do navegador (AJ.res, em jogo.js): pontos desenhados para cada ponto da página. A automática começa na primeira e desce se a placa não der conta
const NIVC=[[1.5,1.3,1.15,1.0,.85,.72],[1.5,1.3,1.15,1.0],[2.0,1.75,1.5,1.3],[2.5,2.25,2.0,1.75,1.5]]
const NIVP=[[1.3,1.0,.8],[2.0,1.6,1.3,1.0,.8],[2.0,1.6,1.3,1.0,.8],[2.0,1.6,1.3,1.0]]
func nivs(q:int)->Array:
	var d=dpr();var r=[]
	for v in(NIVC if toque else NIVP)[q]:
		var e=minf(1.0,v/d);if r.is_empty() or e<r[-1]-.01:r.append(e)
	return r
func nitidez()->void:
	var q=jogo.qi();var N=nivs(q);var e=1.0 if jogo.cfg.nit==2 else N[-1] if jogo.cfg.nit==0 else N[clampi(int(jogo.cfg["nv%d"%q]),0,N.size()-1)]
	if absf(get_viewport().scaling_3d_scale-e)>.001:get_viewport().scaling_3d_scale=e
	esm=e
# o tamanho dos botões e menus que a pessoa escolheu, igual ao do navegador
const TAMS={"p":.87,"a":1.0,"g":1.15}
func mede()->void:
	var s=Vector2(get_viewport().get_visible_rect().size);if s.x<8:return
	var pe=s.x<s.y*1.05;fmt="pe" if pe else("deitado" if toque else "pc");var f=D[fmt]
	esc=minf(s.x/360.0,s.y/600.0) if pe else(minf(s.y/360.0,s.x/640.0) if toque else minf(s.y/720.0,s.x/1100.0));esc*=TAMS.get(str(jogo.cfg.get("tam","a")),1.0);LW=s.x/esc;LH=s.y/esc
	tex=load("res://ui/%s_%s.png"%[fmt,tl]);fundo=load("res://ui/%s_fundo.png"%fmt);E={}
	E={};for k in f[tl]:
		var e=f[tl][k];var c=e.c;var r=e.r if e.r else e.c;var cx=r[0]+r[2]/2;var cyy=r[1]+r[3]/2;var dx=0.0;var dy=0.0
		if k=="bInt" and fmt!="pc":dx=LW-f.W
		elif tl=="ini" and pe or k in FIXO or fmt=="pc" and k in["fazB","obA","mocB0","mocB1"]:dx=(LW-f.W)/2
		elif cx>f.W*.6 and tl=="jogo":dx=LW-f.W
		elif cx>f.W*.4 and tl=="jogo":dx=(LW-f.W)/2
		if cyy>f.H*.5 and(pe or tl=="jogo"):dy=LH-f.H
		elif not pe and tl=="ini":dy=(LH-f.H)/2
		if tl=="ini" and pe and LH<f.H and cyy<=f.H*.5:pass
		E[k]={"a":Rect2(e.a[0],e.a[1],e.a[2],e.a[3]),"c":Rect2(c[0]+dx,c[1]+dy,c[2],c[3]),"r":Rect2(r[0]+dx,r[1]+dy,r[2],r[3])}
	# no computador, os botões de criar e construir não ficam em cima da conversa: ela sobe
	if fmt=="pc" and E.has("cht") and E.has("fazB") and E.cht.r.end.x>E.fazB.r.position.x-4:var d_=E.cht.r.end.y-(E.fazB.r.position.y-8);E.cht.r.position.y-=d_;E.cht.c.position.y-=d_
	if fmt=="deitado" and E.has("auB") and E.auB.r.grow(2).intersects(E.obA.r):var qa:=Rect2(E.fazB.r.end.x+8,E.fazB.r.get_center().y-2,34,34);E.auB.r=qa;E.auB.c=qa.grow(8)      # tela mais quadrada: ao lado do botão de criar, como no navegador
	if tl=="ini":
		var b=E.beta.r;var j=E.jogar.r;jogo.livre=Rect2(0,b.end.y+6,LW,maxf(40,j.position.y-10-b.end.y-6)) if pe else Rect2(j.end.x,0,LW-j.end.x,LH)
	nitidez()
	pai.queue_redraw();med.queue_redraw();cg.queue_redraw();pn.monta();ch.muda();if jogo.M and not jogo.carr:jogo.lod()
	TI={} if TI.size()>60 else TI
# as caixas e as larguras dos textos são as mesmas de um quadro para o outro: ficam guardadas
var SB={};var LG={}
func caixa(c:Control,r:Rect2,cor:Color,raio:float,borda:=Color(0,0,0,0),lb:=1.0)->void:
	var ra=int(raio*esc);var bo=maxi(1,int(lb*esc)) if borda.a>0 else 0;var k=[cor.to_rgba32(),ra,borda.to_rgba32() if bo else 0,bo];var s=SB.get(k)
	if s==null:
		if SB.size()>300:SB={}
		s=StyleBoxFlat.new();s.bg_color=cor;s.set_corner_radius_all(ra);if bo:s.border_color=borda;s.set_border_width_all(bo)
		SB[k]=s
	c.draw_style_box(s,Rect2(r.position*esc,r.size*esc))
func larg(f:Font,t:String,s:float)->float:
	var n=maxi(1,int(s*esc));var k=[f.get_instance_id(),n,t];var w=LG.get(k)
	if w==null:
		if LG.size()>600:LG={}
		w=f.get_string_size(t,HORIZONTAL_ALIGNMENT_LEFT,-1,n).x;LG[k]=w
	return w/esc
func texto(c:Control,f:Font,p:Vector2,t:String,s:float,cor:Color)->void:c.draw_string(f,p*esc,t,HORIZONTAL_ALIGNMENT_LEFT,-1,maxi(1,int(s*esc)),cor)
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
func recado(t:String)->void:
	rec=t;pai.queue_redraw();if pn.visible:pn.monta()
# ícone do jogo no tamanho pedido: o desenho é o mesmo do navegador, pintado na hora no tamanho da tela
func ico(k:String,px:float)->Texture2D:
	if k.begins_with("m_"):k={"m_bau2":"bau","m_tanque":"chuva"}.get(k,k.substr(2).trim_suffix("2"))      # móvel na mochila: o desenho do próprio móvel
	var n=maxi(8,int(ceilf(px*esc)));var c=k+str(n)
	if not TI.has(c):
		var v=IC.i.get(k,"");if v=="":return null
		if not v.begins_with("<svg"):v=IC.a.replace("aria-hidden=\"true\"","xmlns=\"http://www.w3.org/2000/svg\"")+v+("</g></svg>" if IC.a.contains("<g") else "</svg>")
		elif not v.contains("xmlns"):v=v.replace("<svg","<svg xmlns=\"http://www.w3.org/2000/svg\"")
		TI[c]=svg(v.replace("currentColor","#fdf3e0"),n,24.0)
	return TI[c]
func svg(t:String,n:int,vb:float)->Texture2D:
	var im=Image.new();if im.load_svg_from_string(t,n/vb)!=OK:return null
	return ImageTexture.create_from_image(im)
func poe_ico(c:Control,k:String,r:Rect2,o:=1.0)->void:
	var t=ico(k,r.size.x);if t:c.draw_texture_rect(t,Rect2(r.position*esc,r.size*esc),false,Color(1,1,1,o))
# o retrato redondo, com as cores que a pessoa escolheu
func retrato(f:int,v:Array,sl:int,px:float)->Texture2D:
	var n=int(ceilf(px*esc));var c="r%d%d%s%d"%[f,sl,str(v),n];if TI.has(c):return TI[c]
	var C=Pessoa.V.cor;var p=C.pele[v[0]];var h=C.cab[v[1]];var k=int(v[2])&31;var ch=int(v[2])>>5;var ca=f==0 and k==1;var le=C.len[v[5]];var t='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100"><rect width="100" height="100" fill="#7fc4d6"/><path fill="#e9d29a" d="M0 78q50-14 100 0v22H0z"/>'
	if (k<3 if f else k==2 or k==7):t+='<path fill="%s" d="M27 42q-6 34 4 44h38q10-10 4-44z"/>'%h
	elif k==6:t+='<ellipse cx="50" cy="41" rx="31" ry="27" fill="%s"/>'%h
	elif f and k==5:t+='<path fill="%s" d="M29 48q-20 4-14 34q12-6 16-28zM71 48q20 4 14 34q-12-6-16-28z"/>'%h
	t+='<path fill="%s" d="M16 100q2-24 24-27h20q22 3 24 27z"/><path fill="#f6eedc" d="M42 73h16l-8 15z"/><path fill="%s" d="M43 62h14v13q-7 6-14 0z"/><path fill="%s" d="M37 71q13 9 26 0l2 7q-15 9-30 0z"/><rect x="30" y="34" width="40" height="33" rx="16" fill="%s"/>'%[C.cam[v[3]],p,le,p]
	if not ca:t+='<path fill="%s" d="M29 48q-1-16 6-18h30q7 2 6 18l-5-9H34z"/>'%h
	t+='<circle cx="42" cy="52" r="2.7" fill="#2a1a14"/><circle cx="58" cy="52" r="2.7" fill="#2a1a14"/><path d="M44 60q6 4 12 0" stroke="#7a3b2c" stroke-width="2" fill="none" stroke-linecap="round"/>'
	if ch==1:t+=('<path fill="%s" d="M43 30l1-20 5 7 4-9 3 10 4-3-3 17z"/>'%h if f==0 and k==4 else "")+'<path fill="%s" d="M30 %dq-1-24 20-24t20 24q-20-9-40 0z"/>'%[p if ca else h,46 if ca else 42]
	elif ch==2:t+='<path fill="%s" d="M27 41q0-26 23-26t23 26q-23-7-46 0z"/><path fill="%s" d="M71 38l12 6-3 5 2 8-12-14z"/>'%[le,le]
	elif ch==3:t+='<path fill="%s" d="M29 38q0-23 21-23t21 23q-21-5-42 0z"/><path fill="%s" d="M32 36q26-6 50 4q-2 5-6 4-20-8-42-2z"/>'%[le,le]
	else:t+='<ellipse cx="50" cy="35" rx="37" ry="7.5" fill="#dcbd78"/><path fill="%s" d="M31 34q1-20 19-20t19 20q-19 5-38 0z"/><path fill="%s" d="M31 33q19 6 38 0l-.6-5q-18 5-36.8 0z"/>'%[Pessoa.V.cha[sl%4],le]
	TI[c]=svg(t+"</svg>",n,100.0);return TI[c]
func _sombreado(c:Control,f:Font,p:Vector2,t:String,s:float,cor:Color)->void:texto(c,f,p+Vector2(0,1.2),t,s,Color(0,.08,.12,.55));texto(c,f,p,t,s,cor)
# o botão do Google na tela inicial: largo para quem não tem ilha aqui, pequeno ao lado do Personagem para quem tem
func ret_g()->Rect2:
	var p=E.pers.r;var lim=LW-184.0 if fmt=="pe" and jogo.cfg.fps else LW-16.0
	if jogo.rd.conta!="":return Rect2(p.end.x+7,p.position.y,minf(p.size.x,lim-p.end.x-7),p.size.y)
	return Rect2(p.position.x,p.position.y,minf(232.0,lim-p.position.x),p.size.y)
const NUVEM="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><path fill=\"#fdf3e0\" d=\"M7 19a5 5 0 0 1-.6-10A6 6 0 0 1 18 9.500 4.800 4.800 0 0 1 17.500 19z\"/><path d=\"M12 16.500v-5.500M9.300 13.300 12 10.600l2.700 2.700\" fill=\"none\" stroke=\"#0b4a5c\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>"
func pinta_g()->void:
	var r=ret_g();var ap=aperta=="google";var cor=Color("fdf3e0",.5 if trava else 1.0);caixa(pai,r,Color("04202c",.72 if not ap else .9),14,Color(1,1,1,.22));var k="nuvemG%d"%int(24*esc);if not TI.has(k):TI[k]=svg(NUVEM,int(24*esc),24.0)
	if jogo.rd.conta!="":
		var t="Google" if r.size.x<80 else "Trocar conta" if jogo.rd.gLig else "Ligar Google";var s=11.5;var w=larg(fb,t,s);if w>r.size.x-6:s*=(r.size.x-6)/w;w=larg(fb,t,s)
		pai.draw_texture_rect(TI[k],Rect2(Vector2(r.get_center().x-12,r.position.y+8)*esc,Vector2(24,24)*esc),false);texto(pai,fb,Vector2(r.get_center().x-w/2,r.end.y-9),t,s,cor)
	else:
		var t="Entrar com o Google";var s=15.0;var w=larg(fb,t,s);var m=r.size.x-46;if w>m:s*=m/w;w=larg(fb,t,s)
		var x=r.position.x+(r.size.x-w-28)/2
		pai.draw_texture_rect(TI[k],Rect2(Vector2(x,r.get_center().y-12)*esc,Vector2(24,24)*esc),false);texto(pai,fb,Vector2(x+29,r.get_center().y+s*.35),t,s,cor)
func _pinta()->void:
	if tl=="ini":
		if jogo.vis!=null:return
		pai.draw_texture_rect(fundo,Rect2(0,0,LW*esc,LH*esc),false)
		for k in["logo","frase","beta"]:_quad(k)
		var tem=jogo.rd.conta!="";var r:Rect2=E.jogar.r;var ap=aperta=="jogar" and not trava;var q=Rect2(r.position+Vector2(0,4 if ap else 0),r.size-Vector2(0,5));caixa(pai,Rect2(r.position+Vector2(0,5),r.size-Vector2(0,5)),Color("4a2a1a") if trava else Color("9c3514"),20);caixa(pai,q,Color("7d5a4a") if trava else Color("f4744a"),20);caixa(pai,Rect2(q.position,Vector2(q.size.x,q.size.y*.5)),Color(1,.75,.6,.12),20)
		var a=q.size.y-12;var cor=Color("ffe9d6") if trava else Color("2a0a02")
		if tem:
			var c=(q.position+Vector2(8+a/2,q.size.y/2))*esc;pai.draw_circle(c,a/2*esc,Color("fff1d2"));var im=retrato(jogo.rd.fem,Pessoa.vis_ok(jogo.rd.vis,jogo.rd.cor),jogo.rd.cor,a-5);if im:disco(pai,im,c,(a/2-2.5)*esc)
			texto(pai,ft,q.position+Vector2(a+24,q.size.y*.46),"Continuar",24,cor);texto(pai,fb,q.position+Vector2(a+24,q.size.y*.76),jogo.rd.nome if jogo.rd.nome!="" else "Náufrago",16,cor)
			var z=q.end+Vector2(-26,-q.size.y/2);pai.draw_polyline(PackedVector2Array([(z+Vector2(-4,-8))*esc,(z+Vector2(4,0))*esc,(z+Vector2(-4,8))*esc]),cor,2.6*esc,true)
			_quad("pers",.96 if aperta=="pers" else 1.0)
		else:texto(pai,ft,q.get_center()+Vector2(-larg(ft,"Jogar",28)/2,10),"Jogar",28,cor)
		if jogo.rd.gOn:pinta_g()
		var on=jogo.rd.on;var tx=rec if rec!="" else("" if on<0 else "Ninguém jogando agora" if on==0 else "%d jogando agora"%on);var y=(E.pers.r.end.y if tem or LW<LH or jogo.rd.gOn else r.end.y)+20
		if tx!="":
			var l=quebra(fb,tx,14,r.size.x);for i in l.size():
				var w=larg(fb,l[i],14);var x=r.position.x+(r.size.x-w)/2;_sombreado(pai,fb,Vector2(x,y+i*18),l[i],14,Color("fff1d2"))
				if i==0 and rec=="":pai.draw_circle(Vector2(x-11,y-5)*esc,4*esc,Color("6fe09b") if on>0 else Color("b9c9cf"))
		var vn=str(jogo.VER.get("nome",""));if vn!="":_sombreado(pai,fb,Vector2(16,LH-16),"Versão "+vn,12,Color("fff1d2",.75))
		return
	if jogo.vis!=null or jogo.mo.ab or jogo.cr.ab or jogo.mp.ab:return
	_vida();rT=_tempo();var n=maxi(jogo.rd.on,1);var t="%d jogando"%n;var o=E.onJ.r;var w=larg(fb,t,13)+34;var x0=E.vida.r.end.x+6;var x1=E.menuB.r.position.x-6;if w>x1-x0:t=str(n);w=larg(fb,t,13)+34
	var b=Rect2(clampf(LW/2-w/2,x0,maxf(x0,x1-w)),o.position.y,w,22);rO=b;caixa(pai,b,Color("04202c",.45),11);pai.draw_circle((b.position+Vector2(13,11))*esc,4*esc,Color("6fe09b"));texto(pai,fb,b.position+Vector2(23,15.5),t,13,Color("fdf3e0"))
	var ob_:bool=jogo.ct.on();for k in(["menuB","chatB"] if jogo.so.caido() else["menuB","joy"] if ob_ else["menuB","atzH","misB","chatB","joy","bBate","bPula","auB"]+([] if jogo.nada else["fazB"]+(["bFur"] if jogo.fur.pode() else[]))+(["obA"] if em_casa() else[])):
		if k=="bBate":pinta_bate()
		else:_quad(k,.92 if aperta==k else 1.0)
		if k=="auB" and jogo.au.on and E.has(k):var ra=E.auB.r;pai.draw_circle(ra.get_center()*esc,ra.size.x/2*esc,Color("1f6b4a",.45),true,-1,true);pai.draw_circle(ra.get_center()*esc,(ra.size.x/2-1.2)*esc,Color("8fe3a8"),false,2.5*esc,true)
		if k=="bFur" and jogo.fur.on and E.has(k):var rf=E.bFur.r;pai.draw_circle(rf.get_center()*esc,rf.size.x/2*esc,Color("1f6b4a",.45),true,-1,true);pai.draw_circle(rf.get_center()*esc,(rf.size.x/2-1.2)*esc,Color("8fe3a8"),false,2.5*esc,true)
	if not ob_ and E.has("atzH") and not jogo.so.caido():var na:int=pn.novas_n();if na:num_bola(Vector2(E.atzH.r.end.x-3,E.atzH.r.position.y+3),"9+" if na>9 else str(na))
	if jogo.nova!="":var z=(E.menuB.r.position+Vector2(E.menuB.r.size.x-5,5))*esc;pai.draw_circle(z,6.5*esc,Color.WHITE);pai.draw_circle(z,5*esc,Color("f0693f"))
	if not ob_ and jogo.tu.PED.size():num_bola(Vector2(E.chatB.r.end.x-3,E.chatB.r.position.y+3),str(jogo.tu.PED.size()))
	if not ob_ and jogo.misN>0:num_bola(Vector2(E.misB.r.end.x-3,E.misB.r.position.y+3),str(jogo.misN))
	if not ob_ and not jogo.so.caido():pinta_ac();pinta_barra(pai)
	pinta_ganhos();_pir()
	if E.has("bola"):
		var e=E.bola;pai.draw_texture_rect_region(tex,Rect2((e.c.position+Vector2(joy.x,-joy.y)*36.0)*esc,e.c.size*esc),e.a)
	if jogo.dor>0:pai.draw_rect(Rect2(0,0,LW*esc,LH*esc),Color(.75,.05,.02,clampf(jogo.dor,0,1)*.28))
# o botão de atacar mostra a arma que está na mão, e diz o que ela faz
func pinta_bate()->void:
	if not E.has("bBate"):return
	var co=jogo.co;var c=jogo.psc.c;var w=co.esp if co.esp!="" else co.arma();var ja=c!=null and c.f==2 and not c.p;var r=E.bBate.r;var m=r.get_center();var R=r.size.x/2*(.92 if aperta=="bBate" else 1.0)*(1.065+.065*sin(jogo.uT*22.4) if ja else 1.0);var i=w
	if w=="especial":i=str(co.F().get("especial"));if not tem_ico(i):i="espada"
	elif co.esp=="":i=co.desenho(w);if i=="" or not tem_ico(i):i=w
	if jogo.cn.M:w="arco";i="bala"
	if w=="soco":_quad("bBate",.92 if aperta=="bBate" else 1.0);return
	var t="Atirar" if w=="arco" else("Puxar!" if ja else "Recolher" if c else "Pescar") if w=="vara" else "Arar" if w=="enxada" else "Cavar" if w=="pa" else "Atacar"
	pai.draw_circle(m*esc+Vector2(0,2*esc),(R+3)*esc,Color(0,0,0,.18),true,-1,true);pai.draw_circle(m*esc,R*esc,Color("c9402a",.90) if ja else Color("a83d1a",.62),true,-1,true);pai.draw_circle(m*esc,(R-1.5)*esc,Color("ffd23f") if ja else Color("ffb45c"),false,3*esc,true)
	var k=36.0*R/37.0;var s=12.5*R/37.0;var l=larg(fb,t,s);if l>2*R-12:s*=(2*R-12)/l;l=larg(fb,t,s)
	poe_ico(pai,i,Rect2(m.x-k/2,m.y-k/2-8*R/37.0,k,k));_sombreado(pai,fb,Vector2(m.x-l/2,m.y+R*.60),t,s,Color("fff1d2"))
	if fmt=="pc":caixa(pai,Rect2(r.end.x-13,r.position.y-3,18,18),Color("04202c",.9),5,Color(1,1,1,.25));texto(pai,fb,Vector2(r.end.x-7.5,r.position.y+10),"F",11,Color("fdf3e0"))
# a pesca: o aviso de esperar e o de puxar
func _pesca()->void:
	var c=jogo.psc.c;if c==null or c.p or tl!="jogo" or janela():return
	if c.f<2:
		var t="Espere a boia afundar";var w=larg(fb,t,14)+30;var r=Rect2((LW-w)/2,LH*.64,w,30);caixa(nomes,r,Color("04202c",.6),13);texto(nomes,fb,Vector2(r.position.x+15,r.position.y+20),t,14,Color("fdf3e0"));return
	var t="Puxe agora!"+("  F" if fmt=="pc" else "");var s=28.0*(1.03+.03*sin(jogo.uT*22.4));var w=larg(ft,t,s)+48;var r=Rect2((LW-w)/2,LH*.30-s*.2,w,s*1.2+18);caixa(nomes,r,Color("c9402a",.95),17,Color("ffd23f"),2.5);texto(nomes,ft,Vector2(r.position.x+24,r.position.y+r.size.y/2+s*.36),t,s,Color("fff6dd"))
# o botão da ação que dá para fazer aqui (subir, remar, descer…)
var ac=null;var acS:="";var tAc:=0.0
func pinta_ac()->void:
	if ac==null or not E.has("bInt"):return
	var r=E.bInt.r;var on=ac.get("f")!=null;var m=r.get_center();var R=r.size.x/2*(.92 if aperta=="bInt" else 1.0);var o=1.0 if on else .72
	pai.draw_circle(m*esc,R*esc,Color(Color("6b4413") if on else Color("04202c"),(.85 if on else .72)*o),true,-1,true);pai.draw_circle(m*esc,(R-1.25)*esc,Color(Color("ffcf6b") if on else Color("ead9b6",.42),(1.0 if on else .42)*o),false,2.5*esc,true)
	var k=32.0 if fmt!="deitado" else 30.0;var s=11.5 if fmt!="deitado" else 11.0;var w=larg(fb,ac.r,s);var mx_=2*sqrt(maxf(100,R*R-pow(k/2+1,2)))-3;if w>mx_:s*=mx_/w;w=larg(fb,ac.r,s)
	poe_ico(pai,ac.i,Rect2(m.x-k/2,m.y-k/2-6.5,k,k));texto(pai,fb,Vector2(m.x-w/2,m.y+k/2+4),ac.r,s,Color("fdf3e0",o))
	if fmt=="pc":caixa(pai,Rect2(r.end.x-13,r.position.y-3,18,18),Color("04202c",.9),5,Color(1,1,1,.25));texto(pai,fb,Vector2(r.end.x-7.5,r.position.y+10),"E",11,Color("fdf3e0"))
# ───────── a barra de cinco lugares e o botão da mochila
func lado_sl()->Array:return {"pe":[49.0,5.0,5.0],"deitado":[45.0,4.0,4.0],"pc":[54.0,6.0,6.0]}[fmt]
func ret_bolsa()->Rect2:var a=lado_sl();var w=a[0]*5+a[1]*4+a[2]*2;var b=E.bolsa.r if E.has("bolsa") else Rect2(LW/2,LH-66,0,59);return Rect2(maxf(LW/2,174.0 if fmt=="pe" else 0.0)-w/2,b.end.y-a[0]-a[2]*2,w,a[0]+a[2]*2)
func ret_sl(i:int)->Rect2:var a=lado_sl();var b=ret_bolsa();return Rect2(b.position.x+a[2]+i*(a[0]+a[1]),b.position.y+a[2],a[0],a[0])
func ret_moc()->Rect2:
	if E.has("mocB0"):return E.mocB0.r
	return Rect2(LW/2+170,LH-70,56,56)
func pinta_barra(c:Control)->void:
	if tl!="jogo" or not E.has("bolsa"):return
	var co=jogo.co;var b=ret_bolsa();var s=lado_sl()[0];caixa(c,b,Color("0b3b48d0"),s*.38,Color(1,1,1,.14))
	for i in 5:pinta_sl(c,ret_sl(i),co.BAR[i],i,co.segura(str(co.BAR[i])) if co.BAR[i] else false,aperta=="s%d"%i)
	var r=ret_moc();var u=co.usados();var t=co.cabe();var ch=u>=t;caixa(c,r,Color("a83419d9") if ch else Color("04202c",.72),14,Color(1,1,1,.18));var k=r.size.x*.5;poe_ico(c,"mochila",Rect2(r.get_center().x-k/2,r.position.y+3,k,k));var x="%d/%d"%[u,t];var z=10.5 if fmt!="pc" else 12.0;texto(c,fb,Vector2(r.get_center().x-larg(fb,x,z)/2,r.end.y-6),x,z,Color("fdf3e0"))
	if fmt=="pc":caixa(c,Rect2(r.end.x-11,r.position.y-4,16,17),Color("04202c",.9),5,Color(1,1,1,.25));texto(c,fb,Vector2(r.end.x-5,r.position.y+9),"I",11,Color("fdf3e0"))
# um lugar da barra: ferramenta (areia), comida (coral) ou material (branco)
func pinta_sl(c:Control,r:Rect2,k,i:int,mao:bool,ap:=false)->void:
	var co=jogo.co;var s=r.size.x;if k==null or k=="":
		caixa(c,r,Color("00161f",.30),s*.27,Color(1,1,1,.11));if fmt=="pc" and i>=0:texto(c,fb,r.position+Vector2(6,14),str(i+1),11,Color(1,1,1,.65))
		return
	var fe=k in Coleta.T.FERRA;var e=co.em_uso(k) if fe else null;var T=Color("ffcf6b") if fe else Color("ff9f80") if Coleta.T.COME.has(k) else Color.WHITE
	if e and e.r:T=Color("7fe07a") if e.r==1 else Color("5fbcff")
	if mao:r.position.y-=5
	if ap:r=r.grow(-2)
	caixa(c,r,Color(T,.20),s*.27,Color("ffcf6b") if mao else Color(T,.26),2.5 if mao else 1.0);var n=co.conta(k);var q=e and not Coleta.inteiro(e);if co.precisa(k):caixa(c,r,Color(1,.54,.42,.10),s*.27,Color("ff8a6b"),2.5)
	var w=s*.66;var ic=Coleta.ico_e(e) if e else k;poe_ico(c,ic,Rect2(r.get_center()-Vector2(w,w)/2,Vector2(w,w)));if n==0 or q:caixa(c,r,Color("052833",.62),s*.27,Color("ff6b4a") if q else Color(0,0,0,0),1.5)
	if fmt=="pc" and i>=0:texto(c,fb,r.position+Vector2(6,14),str(i+1),11,Color(1,1,1,.65))
	if e and e.u>=0:barra_uso(c,r,e)
	if n!=null:
		var t=("%.1fk"%(n/1000.0) if n>999 else str(n));var z=12.0;var lw=larg(fb,t,z)+9;caixa(c,Rect2(r.end.x-3-lw,r.end.y-19,lw,16),Color("031d27",.85),6);texto(c,fb,Vector2(r.end.x-3-lw+4.5,r.end.y-6.5),t,z,Color.WHITE)
	elif e and e.m:var t="+%d"%e.m;texto(c,fb,Vector2(r.end.x-4-larg(fb,t,12),r.position.y+13),t,12,Color(["ffffff","ffffff","8fc7ff","7ff0d2","dba6ff","ffd84d"][mini(5,e.m)]))
func barra_uso(c:Control,r:Rect2,e:Dictionary)->void:
	var p=clampf(e.u/maxf(1,Coleta.dur(e.k,e.r)),0,1) if Coleta.inteiro(e) else 0.0;var b=Rect2(r.position.x+r.size.x*.14,r.end.y-r.size.x*.07-4,r.size.x*.72,4);caixa(c,b,Color("00161f",.7),2);if p>0:caixa(c,Rect2(b.position,Vector2(maxf(4,b.size.x*p),4)),Color("8fe06a") if p>.5 else Color("ffcf4a") if p>.2 else Color("ff6b4a"),2)
# o que acabou de entrar na mochila sobe e some
var gan:=[]
func ganha(i:String,t:String,s:=1.9,cor:="fdf3e0")->void:
	gan.append({"i":i,"t":t,"v":s,"s":s,"c":cor});while gan.size()>6:gan.pop_front()
func num_bola(p:Vector2,t:String)->void:pai.draw_circle(p*esc,9.5*esc,Color("e5442f"),true,-1,true);texto(pai,fb,Vector2(p.x-larg(fb,t,12)/2,p.y+4.2),t,12,Color.WHITE)
func pinta_ganhos()->void:
	var y=LH*.46;for g in gan:
		var k=1-g.v/g.s;var o=1.0 if k<.7 else (1-k)/.3;var x=LW/2+64;var d=-k*18.0;if x+30+larg(fb,g.t,14)>LW-4:x=LW-34-larg(fb,g.t,14)
		poe_ico(pai,g.i,Rect2(x,y+d,18,18),o);for q in[Vector2(1,1),Vector2(-1,1)]:texto(pai,fb,Vector2(x+24,y+14+d)+q,g.t,14,Color(0,0,0,.45*o))
		texto(pai,fb,Vector2(x+24,y+14+d),g.t,14,Color(Color(g.c),o));y+=21
static func tem_ico(k:String)->bool:
	if TEMI.is_empty():TEMI=JSON.parse_string(FileAccess.get_file_as_string("res://ui/icones.json")).i
	return TEMI.has(k)
static var TEMI={}
func disco(c:Control,im:Texture2D,m:Vector2,r:float)->void:
	var p=PackedVector2Array();var u=PackedVector2Array()
	for i in 40:var a=i*TAU/40;p.append(m+Vector2(cos(a),sin(a))*r);u.append(Vector2(.5+cos(a)*.5,.5+sin(a)*.5))
	c.draw_colored_polygon(p,Color.WHITE,u,im)
func _vida()->void:
	var r=E.vida.r;caixa(pai,r,Color("04202c",.58),13,Color(1,1,1,.12));var pd=8.0 if fmt!="pc" else 11.0;var x=r.position.x+pd;var y=r.position.y+pd-1;var h=(r.size.y-pd*2+2)/4.0;var it=13.0 if fmt!="pc" else 15.0;var s=11.0 if fmt!="pc" else 13.0;var wn=24.0 if fmt!="pc" else 30.0;var mx:float=jogo.co.vida_max()
	for o in[["vida",jogo.hp,mx,"e8402c"],["fome",jogo.fome,100.0,"ee8b26"],["sede",jogo.sede,100.0,"3a9be0"]]:
		var m=y+h/2;poe_ico(pai,o[0],Rect2(x,m-it/2,it,it));var bx=x+it+6;var bw=r.end.x-pd-wn-bx;var hb=7.0 if fmt!="pc" else 9.0;caixa(pai,Rect2(bx,m-hb/2,bw,hb),Color("00161f",.62),hb/2);var k=clampf(o[1]/o[2],0,1);if k>.02:caixa(pai,Rect2(bx,m-hb/2,maxf(hb,bw*k),hb),Color(o[3]),hb/2);caixa(pai,Rect2(bx+1,m-hb/2+1,maxf(hb,bw*k)-2,hb*.3),Color(1,1,1,.22),hb*.15)
		var t=str(roundi(o[1]));texto(pai,fb,Vector2(r.end.x-pd-larg(fb,t,s),m+s*.36),t,s,Color("fdf3e0"));y+=h
	var bv=jogo.br.barra();if bv!=null:
		var m=y+h/2;poe_ico(pai,"barco",Rect2(x,m-it/2,it,it));var bx=x+it+6;var bw=r.end.x-pd-wn-bx;var hb=7.0 if fmt!="pc" else 9.0;var k=clampf(bv[0]/bv[1],0,1);caixa(pai,Rect2(bx,m-hb/2,bw,hb),Color("00161f",.62),hb/2);if k>.02:caixa(pai,Rect2(bx,m-hb/2,maxf(hb,bw*k),hb),Color("e0281f") if k<.35 else Color("b57a45"),hb/2)
		var t=str(ceili(bv[0]));texto(pai,fb,Vector2(r.end.x-pd-larg(fb,t,s),m+s*.36),t,s,Color("fdf3e0"));return
	var n=nivel(float(jogo.J.get("xp",0)));var t="Nível %d"%n[0];var m=y+h/2;texto(pai,fb,Vector2(x,m+s*.36),t,s,Color("fdf3e0"));var bx=x+larg(fb,t,s)+7;var bw=r.end.x-pd-bx;caixa(pai,Rect2(bx,m-2,bw,4),Color("00161f",.62),2);if n[1]>.02:caixa(pai,Rect2(bx,m-2,maxf(4,bw*n[1]),4),Color("ffcf6b"),2)
func J(k:String)->bool:var f=jogo.J.get("f");return true if f is Dictionary and f.get(k) else false
# nível e quanto falta para o próximo, pela experiência (a conta de NIV, em mundo.js)
static func nivel(x:float)->Array:
	var n=1
	while n<200 and x>=base(n+1):n+=1
	return [n,clampf((x-base(n))/maxf(1,base(n+1)-base(n)),0,1)]
static func base(n:int)->float:return 50.0*(n-1)*(n-1)
var rO:=Rect2();var rT:=Rect2(268,96,86,34)
func _tempo()->Rect2:
	var a=E.mapaB.r;var h=jogo.dia.relogio();var I=jogo.area;var lu=("Navio Mercante" if jogo.nm.a_bordo() else "Área segura" if jogo.nm.na_zona() else "Mar aberto") if I==null else "Sua ilha" if I.i==jogo.minha else "Ilha de "+Rede.limpa(str(I.d.n)) if I.d!=null and I.d.get("n") else NOMES.get(str(I.m.id),"Ilha deserta");if jogo.cl.cal>.2:lu+=" · Calor"
	var wh=larg(ft,h,16)+20;var wl=larg(fb,lu,12);var w=maxf(wh,wl)+22;var r=Rect2(clampf(a.get_center().x-w/2,0,LW-w-6),a.end.y+4,w,38);var ln:=[lu]
	# de pé, um nome comprido ficava por baixo do botão de atualizações: passa para duas linhas, ao lado dele
	if E.has("atzH") and r.intersects(E.atzH.r):
		ln=quebra(fb,lu,12,LW-4-E.atzH.r.end.x-12);w=wh+10
		for l in ln:w=maxf(w,larg(fb,l,12)+10)
		r=Rect2(LW-4-w,r.position.y,w,24+14*ln.size())
	caixa(pai,r,Color("04202c",.45),11)
	var x=r.get_center().x-wh/2;poe_ico(pai,"solz" if jogo.dia.d<.67 else "lua",Rect2(x,r.position.y+4,15,15));texto(pai,ft,Vector2(x+19,r.position.y+17),h,16,Color("ffe3ae"));
	for i in ln.size():texto(pai,fb,Vector2(r.get_center().x-larg(fb,ln[i],12)/2,r.position.y+31+i*14),ln[i],12,Color("fdf3e0"))
	return r
const NOMES={"mata":"Ilha da Mata","naufragio":"Praia do Naufrágio","gelo":"Ilha Gelada","vulcao":"Vulcão Negro","meteoro":"Cratera do Meteoro","fantasma":"Navio Fantasma","colosso":"Ilha do Colosso","lua":"Ilha Meia-Lua","atol":"Atol das Pérolas","gemeas":"Ilhas Gêmeas","canion":"Cânion Vermelho","geleira":"Geleira Partida","garra":"Garra do Vulcão","abismo":"Ilha do Abismo","cava1":"Caverna do Abismo","cava2":"Caverna do Abismo"}      # os mesmos nomes do navegador
# ───────── nomes em cima de cada pessoa e de cada ilha: desenhados por cima da imagem, no tamanho da tela
const CORES=["ff7f61","62b0ff","c9a2ff","6fe09b"]
func _pinta_nomes()->void:
	if tl!="jogo" or jogo.carr or jogo.vis!=null:return
	var cam:Camera3D=jogo.cam;var c=cam.position;var alt=18.0 if toque else 21.5;var ag=Time.get_unix_time_from_system()
	for I in jogo.M.L:
		if I.m==null or I.d==null or I.i==jogo.minha:continue
		var d=Vector2(c.x-I.x,c.z-I.z).length();if d<30 or d>470:continue
		var p=Vector3(I.x,minf(I.m.topo,8)+13-I.sink,I.z);if cam.is_position_behind(p):continue
		var o=clampf((470-d)/90.0,0,1);var q=cam.unproject_position(p)/esc;var n=Rede.limpa(str(I.d.get("n","")));var s="iniciante" if I.d.get("c") else "escudo de "+("%d h"%ceili(I.d.s/60.0) if I.d.s>=60 else "%d min"%int(I.d.s)) if float(I.d.get("s",0))>0 else "online" if I.d.get("o") else "fora do mar";var nv=str(int(I.d.get("v",1)));var w=maxf(larg(fb,n,11)+26,larg(fb,s,8))+14;var r=Rect2(q.x-w/2,q.y-28,w,28);caixa(nomes,r,Color("2a180c",.88*o),7);var wn=larg(fb,n,11);var x=q.x-(wn+18)/2;texto(nomes,fb,Vector2(x,r.position.y+12.5),n,11,Color(Color("ffe9bf"),o));var m=Vector2(x+wn+11,r.position.y+9)
		nomes.draw_circle(m*esc,6.5*esc,Color(Color("ff6b4a"),o));texto(nomes,fb,m+Vector2(-larg(fb,nv,7.5)/2,2.8),nv,7.5,Color(Color("2a0a02"),o));texto(nomes,fb,Vector2(q.x-larg(fb,s,8)/2,r.position.y+23.5),s,8,Color(Color("6fe09b") if I.d.get("o") else Color("c9d8dd"),o))
	var l=[]
	for P in jogo.gt.l.values():
		if P.p and P.p.visible and P.n!="" and P.fu==0 and P.dc>4.5 and P.dc<45:l.append(P)
	l.sort_custom(func(a,b):return a.dc>b.dc)
	baloes(get_process_delta_time())
	# a vida dos animais feridos
	for a in jogo.gd.l.values():
		if a.hp>=100 or a.D>32 or a.no==null or not a.no.visible:continue
		var p=Vector3(a.x,a.y+Gado.VIDA[a.k]*(.75 if a.fi else 1.0),a.z);if cam.is_position_behind(p):continue
		var q=cam.unproject_position(p);var w=cam.unproject_position(p+cam.basis.x*.77).distance_to(q);nomes.draw_rect(Rect2(q.x-w/2,q.y-w*.09,w,w*.18),Color("1a1012"));nomes.draw_rect(Rect2(q.x-w*.455,q.y-w*.052,w*.91*a.hp/100.0,w*.104),Color("ff6b4a"))
	briga(cam);_pesca();jogo.nm.nomes(self,alt)
	for P in l:placa(P.n,P.slot,P.alto,alt-4.0*Mundo.ss(20,90,P.dc),P.rub>ag,P.imu>ag,P.st,P.lv,.5 if P.f&4 else 1.0)
	if jogo.J.get("n") and not jogo.arq.pri:placa(str(jogo.J.n),jogo.rd.cor%4,jogo.P.position+Vector3(0,2.32,0) if not jogo.nada else jogo.pos+Vector3(0,1.9,0),alt,false,false,false,false,1.0)
	jogo.arq.pinta(nomes,esc,LW,LH);jogo.cn.pinta(nomes,esc)
# a vida dos inimigos e o aviso de quem vai atacar
func briga(cam:Camera3D)->void:
	for L in[jogo.fr.l,jogo.pi.l]:for a in L.values():
		if not a.bv or a.D>70 or cam.is_position_behind(a.bp):continue
		var q=cam.unproject_position(a.bp);var u=cam.unproject_position(a.bp+cam.basis.x).distance_to(q);var w=(a.bw+.08)*u;nomes.draw_rect(Rect2(q.x-w/2,q.y-.085*u,w,.17*u),Color("1a1012"));nomes.draw_rect(Rect2(q.x-a.bw*u/2,q.y-.05*u,a.bw*u*maxf(.001,a.hp/100.0),.1*u),Color("ff6b4a"))
	var S=[];for s in jogo.fr.si:S.append(s)
	var c=cam.position
	for e in jogo.pi.l.values():
		if e.avT<=0 or e.cai>0 or e.p==null:continue
		var k=1-e.avT/e.avM;var d=Vector2(e.x-c.x,e.z-c.z).length();if d<70:S.append([e.x,e.y+float(e.F.get("ht",1.85))+.75,e.z,clampf(d*.055,.55,2.2)*(1+.16*sin(e.avT*(9+k*22))*(.4+k)),1-.62*k,1-.75*k])
	for s in S:
		var p=Vector3(s[0],s[1],s[2]);if cam.is_position_behind(p):continue
		var q=cam.unproject_position(p);var u=cam.unproject_position(p+cam.basis.x*s[3]).distance_to(q)/128.0;var cor=Color(1,s[4],s[5]);var t=PackedVector2Array([q+Vector2(0,-54)*u,q+Vector2(56,48)*u,q+Vector2(-56,48)*u]);var f=t.duplicate();f.append(t[0]);nomes.draw_polyline(f,Color("2a0d08"),14*u,true);nomes.draw_colored_polygon(t,Color("ffce3a")*cor);nomes.draw_polyline(f,Color("fff3c4")*cor,5*u,true);nomes.draw_rect(Rect2(q+Vector2(-8,-22)*u,Vector2(16,38)*u),Color("8d1a10"));nomes.draw_circle(q+Vector2(0,31)*u,9*u,Color("8d1a10"))
# o quadro dos piratas, no alto
func _pir()->void:
	var o=jogo.pi.pir;if o==null or tl!="jogo":return
	var w=maxf(larg(ft,o[0],17),larg(fb,o[1],13))+30+9+32;var h=48.0 if o[3]>0 else 42.0;var y=62.0 if LW>LH else 196.0;var r=Rect2((LW-w)/2,y,w,h);caixa(pai,r,Color("a02a14",.94) if o[2] else Color("5a1c12",.90),16,Color("ffd98a") if o[2] else Color(1,1,1,.16),1.5);poe_ico(pai,"lanca",Rect2(r.position.x+16,r.position.y+6,30,30));var x=r.position.x+55;texto(pai,ft,Vector2(x,r.position.y+20),o[0],17,Color("ffd9c9"));texto(pai,fb,Vector2(x,r.position.y+35),o[1],13,Color("fdf3e0"))
	if o[3]>0:caixa(pai,Rect2(x,r.end.y-9,w-71,6),Color(0,0,0,.53),3);caixa(pai,Rect2(x,r.end.y-9,maxf(6,(w-71)*o[3]),6),Color("ffcf6b"),3)
# ───────── o balão de quem falou no chat local. id 0: eu
var falas:=[]
func balao(id:int,t:String)->void:
	falas=falas.filter(func(f):return f.id!=id);var l=ch.largo(t,17.0,225.0,fb);if l.size()>3:l=l.slice(0,3);l[2]+="…"
	var w=0.0;for x in l:w=maxf(w,larg(fb,x,17.0)*2)
	falas.append({"id":id,"l":l,"w":minf(500,w+44),"t":minf(8,3.5+t.length()*.05)})
func baloes(dt:float)->void:
	var cam:Camera3D=jogo.cam
	for f in falas:
		f.t-=dt;var P=jogo.gt.l.get(f.id) if f.id else null
		if f.id and(P==null or P.p==null):f.t=-1
		if f.t<=0 or P and not P.p.visible:continue
		var g=P.p.position if P else jogo.P.position;var d=cam.position.distance_to(g);if d>70:continue
		# no tamanho do navegador: 4,16 m de largura a 11 m, e igual na tela entre 8 e 44 m
		var k=clampf(d/11.0,.7,4.0);var p=g+Vector3(0,3.1+k*.95,0);if cam.is_position_behind(p):continue
		var pz=maxf(.5,-(cam.global_transform.affine_inverse()*p).z);var s=5.2*k*.8/512.0*(LH/2.0/tan(deg_to_rad(cam.fov/2)))/pz;var q=cam.unproject_position(p)/esc;var h=f.l.size()*42+18;var o=clampf(f.t*2,0,1);var r=Rect2(q.x-f.w/2*s,q.y+(70-h)*s,f.w*s,h*s)
		caixa(nomes,r,Color(Color("fff6e2"),.95*o),18*s)
		for i in f.l.size():texto(nomes,fb,Vector2(q.x-larg(fb,f.l[i],34*s)/2,r.position.y+(42+i*42)*s),f.l[i],34*s,Color(Color("2b1606"),o))
	falas=falas.filter(func(f):return f.t>0)
func placa(n:String,sl:int,p:Vector3,h:float,rub:bool,imu:bool,st:bool,lv:bool,o:float)->void:
	var cam:Camera3D=jogo.cam;if cam.is_position_behind(p):return
	var q=cam.unproject_position(p)/esc;var k=h/56.0;var s=36*k;var w=larg(fb,n,s)+34*k;var r=Rect2(q.x-w/2,q.y-h+4*k,w,48*k);caixa(nomes,r,Color("3a0606",.9*o) if rub else Color("2a180c",.85*o),16*k,Color("ff4a35",o) if rub else Color("86e2ff",o) if imu else Color(0,0,0,0),3*k);texto(nomes,fb,Vector2(q.x-larg(fb,n,s)/2,r.get_center().y+s*.35),n,s,Color(Color("ff6a55") if rub else Color("d5f6ff") if imu else Color(CORES[sl]),o));var y=r.position.y
	if st:var a=h*.72;texto(nomes,ft,Vector2(q.x-larg(ft,"Staff",a)/2,y-2),"Staff",a,Color("ffd23f"));y-=a+2
	if lv:var a=h*.62;var b=larg(fb,"LIVE",a)+10;caixa(nomes,Rect2(q.x-b/2,y-a-5,b,a+3),Color("ec1622"),4);texto(nomes,fb,Vector2(q.x-larg(fb,"LIVE",a)/2,y-5.5),"LIVE",a,Color.WHITE)
# o nome de quem trabalha no Navio Mercante
func placa_npc(n:String,p:Vector3,h:float,cor:Color)->void:
	var cam:Camera3D=jogo.cam;if cam.is_position_behind(p):return
	var q=cam.unproject_position(p)/esc;var k=h/56.0;var s=36*k;var w=larg(fb,n,s)+34*k;var r=Rect2(q.x-w/2,q.y-h+4*k,w,48*k);caixa(nomes,r,Color("2a180c",.85),16*k);texto(nomes,fb,Vector2(q.x-larg(fb,n,s)/2,r.get_center().y+s*.35),n,s,cor)
func _txt(c:Control,f:Font,p:Vector2,t:String,s:float,cor:Color)->void:c.draw_string(f,p*esc,t,HORIZONTAL_ALIGNMENT_LEFT,-1,int(s*esc),cor)
func _pinta_med()->void:
	if jogo.vis!=null or jogo.mo.ab or jogo.cr.ab or jogo.mp.ab:pinta_av();return
	var g=jogo.tst;var r=ret_med();if jogo.exa!=null:
		var t="Exame: "+jogo.exa.n;var w=maxf(230,larg(fb,t,15)+36);var q=Rect2(LW/2-w/2,LH*.16,w,70);caixa(med,q,Color("04202c",.86),14);texto(med,fb,Vector2(LW/2-larg(fb,t,15)/2,q.position.y+21),t,15,Color("ffe27a"));caixa(med,Rect2(q.position.x+16,q.position.y+32,w-32,8),Color(1,1,1,.18),4);caixa(med,Rect2(q.position.x+16,q.position.y+32,maxf(8,(w-32)*jogo.exa.k),8),Color("f5b861"),4);var u="Fique parado. As coisas somem e voltam.";texto(med,fr,Vector2(LW/2-larg(fr,u,12)/2,q.position.y+58),u,12,Color("fdf3e0"));return
	if g!=null:
		var t="Teste de FPS: %s"%jogo.UN[g.q];var w=maxf(230,larg(fb,t,15)+36);var q=Rect2(LW/2-w/2,LH*.16,w,52);caixa(med,q,Color("04202c",.86),14);texto(med,fb,Vector2(LW/2-larg(fb,t,15)/2,q.position.y+21),t,15,Color("ffe27a"));var k=clampf((g.q+g.t/jogo.SEG)/g.de,0,1);caixa(med,Rect2(q.position.x+16,q.position.y+32,w-32,8),Color(1,1,1,.18),4);caixa(med,Rect2(q.position.x+16,q.position.y+32,maxf(8,(w-32)*k),8),Color("f5b861"),4)
	if not jogo.cfg.fps and g==null:pinta_av();return
	med.draw_style_box(cx,Rect2(r.position*esc,r.size*esc));var p=r.position;if ign>0:_txt(med,fn,p+Vector2(9,21),"Medindo...",13,Color("ffe27a"));linha2(p);pinta_av();return
	_txt(med,ft,p+Vector2(9,21),str(fA),19,Color("ffe27a"));var x=9+ft.get_string_size(str(fA),HORIZONTAL_ALIGNMENT_LEFT,-1,19).x+4
	_txt(med,fn,p+Vector2(x,21),"fps",12,Color("ffe27a"));_txt(med,fn,p+Vector2(82,14),"média %d"%fM,11.5,Color("fff6e2"));_txt(med,fn,p+Vector2(82,27),"pior %d"%fP,11.5,Color("fff6e2"))
	if not(mc.liga() and tl!="ini"):linha2(p)
	pinta_av()
func linha2(p:Vector2)->void:
	if tl!="ini":_txt(med,fn,p+Vector2(9,42),"Qualidade: "+jogo.UN[jogo.qi()],11.5,Color("9fd8e6"))
	else:
		_txt(med,fn,p+Vector2(9,42),"Configurações",12.5,Color("fff6e2"));_txt(med,fn,p+Vector2(104,42),jogo.UN[jogo.qi()]+"  >",11.5,Color("9fd8e6"))
# achou um item raro: a faixa dourada no alto
var RAR=null
func raro(k:String,t:String)->void:jogo.som("raro");RAR=[k,t,5.2];med.queue_redraw()
func pinta_raro()->void:
	var o=clampf(RAR[2]/.3,0,1)*clampf((5.2-RAR[2])/.35,0,1);var pq=fmt!="pc";var k=52.0 if fmt=="pe" else 46.0 if pq else 66.0;var zt=21.0 if pq else 25.0;var L=quebra(fr,"Está na mochila. Guarde no baú: ele cai se você for derrotado",13,minf(LW-60-k,320));var w=larg(ft,RAR[1],zt);for l in L:w=maxf(w,larg(fr,l,13))
	var h=24+16+zt*1.15+L.size()*17.0+6;var q=Rect2(LW/2-(w+k+44)/2,LH*.08 if fmt=="deitado" else maxf(LH*.17,ch.ret().end.y+8 if fmt=="pe" else 0.0),w+k+44,h);caixa(med,q,Color("06303f",.95*o),20,Color("ffd23f",o),2);med.draw_circle(Vector2(q.position.x+14+k/2,q.get_center().y)*esc,k*.6*esc,Color("ffd23f",.2*o));poe_ico(med,"r_"+RAR[0],Rect2(q.position.x+14,q.get_center().y-k/2,k,k),o)
	var x=q.position.x+k+28;texto(med,fb,Vector2(x,q.position.y+24),"Item raro!",13,Color("ffd23f",o));texto(med,ft,Vector2(x,q.position.y+28+zt),RAR[1],zt,Color(Color("ffe3ae"),o));for i in L.size():texto(med,fr,Vector2(x,q.position.y+32+zt+17*(i+1)),L[i],13,Color(Color("fdf3e0"),o))
func pinta_av()->void:
	if RAR!=null:pinta_raro()
	avn.queue_redraw()
func _pinta_avn()->void:
	if avT<=0 or av=="":return
	var L=quebra(fb,avP,13.5,minf(LW-60,380)) if avP!="" else [];var w=larg(ft,av,19);for l in L:w=maxf(w,larg(fb,l,13.5))
	var o=clampf(avT/.35,0,1);var q=Rect2(LW/2-w/2-18,maxf(LH*.26,ret_med().end.y+8.0 if jogo.cfg.fps else 0.0) if fmt=="pe" and tl=="jogo" else maxf(LH*.17,jogo.tu.baixo()+8),w+36,34+L.size()*18.0);var rm:=mr.ret();if rm.size.y>0:q.position.y=maxf(q.position.y,rm.end.y+8)
	caixa(avn,q,Color("04202c",.82*o),14,Color(1,1,1,.14*o));texto(avn,ft,Vector2(LW/2-larg(ft,av,19)/2,q.position.y+23),av,19,Color(Color("ffe3ae"),o))
	for i in L.size():texto(avn,fb,Vector2(LW/2-larg(fb,L[i],13.5)/2,q.position.y+41+i*18),L[i],13.5,Color(Color("fdf3e0"),o))
var cx:=StyleBoxFlat.new()
func ret_med()->Rect2:
	cx.bg_color=Color("04202c",.72);cx.set_corner_radius_all(int(10*esc))
	if tl=="ini":return Rect2(LW-176,E.pers.r.position.y+6,160,50) if fmt=="pe" else Rect2(LW-170,10,160,50)
	var cm=mc.liga() and jogo.tst==null;var aw=206.0 if cm else 160.0;var ah=132.0 if cm else 50.0
	if cm:return Rect2(E.vida.r.position.x,E.vida.r.end.y+6,aw,ah)
	if fmt=="deitado":return Rect2(LW-166,134,160,50)
	var b=ch.ret() if fmt!="pc" and ch.visible else E.cht.r if fmt!="pc" else E.meta0.r;return Rect2(b.position.x,b.end.y+6,160,50)
# o botão de construir só aparece na própria ilha
func em_casa()->bool:return jogo.minha>=0 and jogo.area!=null and jogo.area.i==jogo.minha and not jogo.br.bordo and jogo.br.pil==null
func janela()->bool:return pn.modo!="" or jogo.mo.ab or jogo.cr.ab or jogo.mp.ab
func avisa(t:String,p:="",s:=2.6)->void:av=t;avP=p;avT=s;med.queue_redraw()
var tF=null      # há quanto tempo a tecla F está segura, com o arco na mão
func _process(dt:float)->void:
	jogo.pb();tP-=dt
	if tF!=null and tF>0:
		tF-=dt;if tF<=0:jogo.arq.seg=true
	for i in ded:
		var d=ded[i];if d.has("arq") and d.arq>0:
			d.arq-=dt;if d.arq<=0:
				if d.k!="" or d.m<7:jogo.arq.seg=true
				else:d.erase("arq")
	if ign>0:ign-=minf(dt,.1)      # os primeiros 2 segundos, ainda carregando, não contam
	else:tq[iq]=jogo.dtR;iq=(iq+1)%tq.size();nq=mini(nq+1,tq.size())
	if avT>0:avT-=dt;if avT<.4:med.queue_redraw()
	if RAR!=null:
		RAR[2]-=dt;if RAR[2]<.4 or RAR[2]>4.8:med.queue_redraw()
		if RAR[2]<=0:RAR=null
	nomes.queue_redraw()
	if tP<=0:
		tP=.5;var n=mini(nq,tq.size());if n<3:return
		var s=0.0;var l=PackedFloat32Array();var i=iq;var u=0.0;var c=0
		for k in n:
			i=(i-1+tq.size())%tq.size();var v=tq[i];if s+v>8.0:break
			s+=v;l.append(v);if u<.5:u+=v;c+=1
		l.sort();fA=roundi(c/maxf(u,1e-5));fM=roundi(l.size()/maxf(s,1e-5));fP=roundi(1.0/maxf(l[int((l.size()-1)*.99)],1e-5));med.queue_redraw()
	tHud-=dt;tAc-=dt
	if gan.size():
		for g in gan:g.v-=dt
		gan=gan.filter(func(g):return g.v>0);pai.queue_redraw()
	if tl=="jogo" and tAc<=0 and not jogo.carr:
		tAc=.16;ac=jogo.co.acao() if jogo.vis==null else null;var k=str(ac.r,ac.i,ac.get("f")!=null) if ac else "";if k!=acS:acS=k;pai.queue_redraw()
	if tl=="jogo" and tHud<=0:
		tHud=.2;var k=str([roundi(jogo.hp),roundi(jogo.fome),roundi(jogo.sede),jogo.dia.relogio(),jogo.area.i if jogo.area else -1,jogo.J.get("xp",0),jogo.rd.on,jogo.br.barra(),jogo.nada,em_casa(),jogo.cl.cal>.2]);if k!=hud or jogo.dor>0:hud=k;pai.queue_redraw()
	jogo.pa("botões e textos")
func _acha(p:Vector2)->String:
	if jogo.cfg.fps and jogo.vis==null and ret_med().has_point(p):return "med"
	if tl=="ini" and jogo.rd.gOn and ret_g().grow(3).has_point(p):return "google"
	if tl=="jogo" and jogo.ct.on():
		if E.menuB.r.grow(3).has_point(p):return "menuB"
		var q=jogo.ct.acha(p);if q!="":return "ct"+q
		return "joy" if E.has("joy") and p.distance_to(E.joy.r.get_center())<E.joy.r.size.x/2+16 else ""
	if tl=="jogo" and jogo.vis==null:
		if rO.grow(4).has_point(p):return "onJ"
		for i in 5:if ret_sl(i).grow(2).has_point(p):return "s%d"%i
		if ret_moc().grow(3).has_point(p):return "moc"
	for k in(["jogar","pers"] if tl=="ini" else["bBate","bPula","bFur","auB","menuB","atzH","mapaB","misB","chatB","bInt","fazB","obA"]):
		if k=="bInt" and ac==null or k=="fazB" and jogo.nada or k=="obA" and not em_casa():continue
		if not E.has(k) or k=="pers" and jogo.rd.conta=="":continue
		var r=E[k].r
		if k in["bBate","bPula","bFur","auB","bInt"]:
			if p.distance_to(r.get_center())<r.size.x/2+6:return k
		elif r.grow(3).has_point(p):return k
	if E.has("joy") and p.distance_to(E.joy.r.get_center())<E.joy.r.size.x/2+16:return "joy"
	return ""
func _joy(p:Vector2)->void:
	var v=(p-E.joy.r.get_center())/46.0;if v.length()>1:v=v.normalized()
	joy=Vector2(v.x,-v.y);pai.queue_redraw()
func _abaixa(id:int,q:Vector2)->void:
	var p=q/esc
	if jogo.carr or jogo.tst!=null or jogo.exa!=null:return
	if pn.modo!="":ded[id]={"p":p,"k":"pn","m":0.0};pn.desce(p);return
	if jogo.mo.ab:
		for i in ded:if ded[i].k=="mo":ded[id]={"p":p,"k":"nada","m":0.0};return
		ded[id]={"p":p,"k":"mo","m":0.0};jogo.mo.desce(p);return
	if jogo.cr.ab:
		for i in ded:if ded[i].k=="cr":ded[id]={"p":p,"k":"nada","m":0.0};return
		ded[id]={"p":p,"k":"cr","m":0.0};jogo.cr.desce(p);return
	if jogo.mp.ab:ded[id]={"p":p,"k":"mp","m":0.0};jogo.mp.toca(p);return
	var ht=jogo.tu.acha(p);if ht!=null:ded[id]={"p":p,"k":"tu","m":0.0,"h":ht};return
	if jogo.tut.toca(p):ded[id]={"p":p,"k":"nada","m":0.0};return
	if ch.dentro(p):ded[id]={"p":p,"k":"ch","m":0.0};return
	var k=_acha(p)
	if jogo.so.caido() and not k in["menuB","chatB","med"]:ded[id]={"p":p,"k":"nada" if jogo.so.toque(p) else "","m":99.0};return
	ded[id]={"p":p,"k":k,"m":0.0};if k!="" and k!="joy":aperta=k;pai.queue_redraw()
	if k=="joy":_joy(p)
	elif k=="bPula":pula=true
	elif k=="bFur":jogo.fur.agacha()
	elif k=="auB":jogo.au.liga(not jogo.au.on)
	elif k=="bBate":
		# com o arco, o toque rápido atira sozinho e segurar abre a mira
		if jogo.arq.pode():ded[id].arq=.17
		else:jogo.bate()
	elif k=="moc":jogo.mo.abre()
	elif k=="fazB":jogo.cr.abre("criar")
	elif k=="mapaB":jogo.mp.abre()
	elif k=="misB":jogo.cr.abre("mis")
	elif k=="chatB":jogo.tu.abre()
	elif k=="onJ":jogo.som("abreJ");pn.rkA=1;pn.abre("rank")
	elif k=="obA":jogo.som("clique");jogo.rg.faz(["obra"])
	elif k.begins_with("ct"):jogo.ct.toca(k.substr(2))
	elif k.length()==2 and k[0]=="s" and tl=="jogo":jogo.co.usa_barra(int(k[1]))
	elif k=="bInt":jogo.co.usa();tAc=0
	elif k==""and tl=="ini":arr=true
	elif k=="" and not toque and not ch.aberta and jogo.arq.pode():ded[id].arq=.18
	elif k=="" and ch.aberta:ch.fecha()
func _solta(id:int)->void:
	if not ded.has(id):return
	var d=ded[id];ded.erase(id);arr=false
	if d.has("arq"):
		if d.k==aperta:aperta="";pai.queue_redraw()
		if d.k=="" and d.m<5 and d.arq>0 and jogo.tu.toque(d.p):return
		if d.arq<=0:jogo.arq.larga()
		elif d.k!="" or d.m<5:jogo.bate()
		return
	if d.k=="pn":pn.sobe(d.p);return
	if d.k=="mo":jogo.mo.sobe(d.p);return
	if d.k=="cr":jogo.cr.sobe(d.p);return
	if d.k.begins_with("ct"):jogo.ct.solta();aperta="";return
	if d.k=="tu":
		if d.m<14:jogo.tu.toca(d.h)
		return
	if d.k=="ch":
		if d.m<8:ch.toca(d.p)
		return
	if d.k=="joy":joy=Vector2.ZERO;pai.queue_redraw()
	if d.k=="bInt":jogo.co.sg=null
	if d.k!="" and d.k==aperta:
		aperta="";pai.queue_redraw()
		match d.k:
			"med":jogo.som("clique");pn.abre("cfg")
			"jogar":
				if not trava:jogo.som("clique");jogo.entra()
			"google":
				if not trava:jogo.som("clique");jogo.com_google()
			"pers":
				if not trava:jogo.som("clique");jogo.abre_visual()
			"menuB":jogo.som("abreJ");pn.abre("cfg")
			"atzH":jogo.som("abreJ");pn.abre("atz");pn.daTela=true
	elif d.k=="" and tl=="jogo" and jogo.ct.on():
		if d.m<8:
			if toque:jogo.ct.chao(d.p)
			else:jogo.rg.faz(["ok"])
	elif d.k=="" and tl=="jogo" and d.m<(16 if toque else 5):
		if not jogo.tu.toque(d.p) and not toque:jogo.bate()
func _move(id:int,q:Vector2)->void:
	if not ded.has(id):return
	var p=q/esc;var d=ded[id];var v=p-d.p;d.p=p;d.m+=absf(v.x)+absf(v.y)
	if d.k=="pn":
		if pn.solto(p,v):return
		pn.move(p);return
	if d.k=="mo":jogo.mo.move(p);return
	if d.k=="cr":jogo.cr.move(p);return
	if d.k=="joy":_joy(p);return
	if d.k=="ch":ch.arrasta(v);return
	if d.k=="bBate" and d.get("arq",1.0)<=0:jogo.olha(v,2.0 if toque else 1.6);return
	if d.k!="":return
	if tl=="ini":jogo.gir+=v.x*.012;return
	var o=null
	for i in ded:if i!=id and ded[i].k=="":o=ded[i]
	if o!=null:
		var a=(p-v).distance_to(o.p);var b=p.distance_to(o.p);if b>20:jogo.cDz=clampf(jogo.cDz*a/b,4,16)
		return
	jogo.olha(v,2.0 if toque else 1.6)
func _input(e:InputEvent)->void:
	if e is InputEventMouseMotion and Input.mouse_mode==Input.MOUSE_MODE_CAPTURED:
		if jogo.arq.M:jogo.olha(e.relative/esc,1.6)
		return
	if e is InputEventScreenTouch:
		if e.pressed:_abaixa(e.index,e.position)
		else:_solta(e.index)
	elif e is InputEventScreenDrag:_move(e.index,e.position)
	elif e is InputEventMouseButton and e.device!=InputEvent.DEVICE_ID_EMULATION:
		if pn.modo!="" and e.button_index in[MOUSE_BUTTON_WHEEL_UP,MOUSE_BUTTON_WHEEL_DOWN]:pn.roda(-24.0 if e.button_index==MOUSE_BUTTON_WHEEL_UP else 24.0)
		elif jogo.cr.ab and e.button_index in[MOUSE_BUTTON_WHEEL_UP,MOUSE_BUTTON_WHEEL_DOWN]:
			if e.pressed:jogo.cr.roda(46.0 if e.button_index==MOUSE_BUTTON_WHEEL_UP else -46.0)
		elif jogo.ct.on() and e.button_index==MOUSE_BUTTON_RIGHT:
			if e.pressed:jogo.ct.sai()
		elif ch.aberta and ch.dentro(e.position/esc) and e.button_index in[MOUSE_BUTTON_WHEEL_UP,MOUSE_BUTTON_WHEEL_DOWN]:ch.arrasta(Vector2(0,24.0 if e.button_index==MOUSE_BUTTON_WHEEL_UP else -24.0))
		elif e.button_index==MOUSE_BUTTON_WHEEL_UP and e.pressed:jogo.cDz=clampf(jogo.cDz*.92,4,16)
		elif e.button_index==MOUSE_BUTTON_WHEEL_DOWN and e.pressed:jogo.cDz=clampf(jogo.cDz*1.08,4,16)
		elif e.button_index in[MOUSE_BUTTON_LEFT,MOUSE_BUTTON_RIGHT]:
			if e.pressed:_abaixa(99,e.position)
			else:_solta(99)
	elif e is InputEventMouseMotion and ded.has(99):_move(99,e.position)
	elif e is InputEventKey and not e.pressed and e.physical_keycode==KEY_E:jogo.co.sg=null
	elif e is InputEventKey and not e.pressed and e.physical_keycode==KEY_F and tF!=null:
		if tF<=0:jogo.arq.larga()
		else:jogo.bate()
		tF=null
	elif e is InputEventKey and e.pressed and not e.echo:
		if jogo.carr:return
		if jogo.tst!=null:
			if e.physical_keycode==KEY_ESCAPE:jogo.tst=null
			return
		if pn.modo!="" and e.physical_keycode==KEY_ESCAPE:pn.volta();return
		if pn.modo!="":return
		if jogo.mo.ab:
			if e.physical_keycode in[KEY_ESCAPE,KEY_I,KEY_E]:jogo.mo.fecha()
			elif e.physical_keycode>=KEY_1 and e.physical_keycode<=KEY_5:jogo.co.usa_barra(e.physical_keycode-KEY_1)
			return
		if jogo.cr.ab:
			if jogo.tu.escreve() and e.physical_keycode!=KEY_ESCAPE:return
			if e.physical_keycode in[KEY_ESCAPE,KEY_C,KEY_E]:
				if jogo.cr.v.get("tela")=="aj" and e.physical_keycode==KEY_ESCAPE:jogo.cr.ac(["volta"])
				else:jogo.cr.fecha()
			return
		if jogo.mp.ab:
			if e.physical_keycode in[KEY_ESCAPE,KEY_M,KEY_E]:jogo.mp.fecha()
			return
		if ch.aberta:
			if e.physical_keycode==KEY_ESCAPE:ch.fecha();return
			if ch.escreve():return
		if tl=="jogo" and jogo.so.caido() and not e.physical_keycode in[KEY_ENTER,KEY_KP_ENTER,KEY_ESCAPE]:return
		if tl=="jogo" and e.physical_keycode in[KEY_ENTER,KEY_KP_ENTER]:
			if ch.aberta:ch.campo.grab_focus()
			else:ch.abre()
			get_viewport().set_input_as_handled();return
		if tl=="jogo" and jogo.ct.on() and jogo.ct.tecla(e.physical_keycode):return
		if e.physical_keycode==KEY_F:
			if tl=="jogo" and jogo.arq.pode():tF=.18
			else:jogo.bate()
		elif e.physical_keycode==KEY_C and tl=="jogo":jogo.cr.abre("criar")
		elif e.physical_keycode==KEY_V and tl=="jogo":jogo.fur.agacha()
		elif e.physical_keycode==KEY_L and tl=="jogo":jogo.au.liga(not jogo.au.on)
		elif e.physical_keycode==KEY_M and tl=="jogo":jogo.mp.abre()
		elif e.physical_keycode==KEY_TAB and tl=="jogo":jogo.tu.proxima();get_viewport().set_input_as_handled()
		elif e.physical_keycode==KEY_G and tl=="jogo":
			if jogo.tu.SEL:jogo.tu.add_sel()
			else:jogo.tu.add_ilha()
		elif e.physical_keycode==KEY_H and tl=="jogo":jogo.tu.chama_sel()
		elif e.physical_keycode==KEY_X and tl=="jogo":jogo.tu.SEL=null
		elif e.physical_keycode in[KEY_Y,KEY_N] and tl=="jogo" and jogo.tu.PED.size():jogo.tu.responde(jogo.tu.PED[0],e.physical_keycode==KEY_Y)
		elif e.physical_keycode==KEY_J and tl=="jogo":jogo.cr.abre("mis")
		elif e.physical_keycode==KEY_B and tl=="jogo":jogo.rg.faz(["obra"])
		elif e.physical_keycode==KEY_E and tl=="jogo":jogo.co.usa();tAc=0
		elif e.physical_keycode==KEY_I and tl=="jogo":jogo.mo.abre()
		elif e.physical_keycode>=KEY_1 and e.physical_keycode<=KEY_5 and tl=="jogo":jogo.co.usa_barra(e.physical_keycode-KEY_1)
		elif e.physical_keycode==KEY_ESCAPE:pn.abre("cfg")
		elif e.physical_keycode==KEY_F11:DisplayServer.window_set_mode(DisplayServer.WINDOW_MODE_WINDOWED if DisplayServer.window_get_mode()==DisplayServer.WINDOW_MODE_FULLSCREEN else DisplayServer.WINDOW_MODE_FULLSCREEN)
		elif e.physical_keycode in[KEY_ENTER,KEY_KP_ENTER] and tl=="ini" and not trava:jogo.entra()
func _notification(w:int)->void:
	if w==NOTIFICATION_WM_GO_BACK_REQUEST:
		if jogo.carr:return
		if jogo.tst!=null:jogo.tst=null
		elif jogo.exa!=null:jogo.exa.fim=1
		elif pn.modo!="":pn.volta()
		elif jogo.mp.ab:jogo.mp.fecha()
		elif jogo.mo.ab:jogo.mo.fecha()
		elif jogo.cr.ab:
			if jogo.cr.v.get("tela")=="aj" or jogo.cr.v.get("volta"):jogo.cr.ac(["volta"])
			else:jogo.cr.fecha()
		elif jogo.ct.on():jogo.ct.sai()
		elif ch.aberta:ch.fecha()
		elif tl=="jogo":pn.abre("cfg")
		else:get_tree().quit()
	elif w==NOTIFICATION_APPLICATION_FOCUS_OUT:
		ded.clear();joy=Vector2.ZERO;aperta="";jogo.co.sg=null
		if is_node_ready():pai.queue_redraw()
	elif w==NOTIFICATION_APPLICATION_RESUMED or w==NOTIFICATION_APPLICATION_FOCUS_IN:zera()
