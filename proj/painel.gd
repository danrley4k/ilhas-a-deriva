class_name Painel extends Control
# o menu do jogo, o teste de FPS, a tela de criar o personagem e os recados que pedem resposta
var ui:Interface;var modo:="";var Y:=0.0;var its:=[];var rol:=0.0;var lim:=0.0;var cx:=Rect2();var corpo:=Control.new();var dn=null;var res:=[];var rodape:="";var copiado:=0.0;var raio:="";var msg={};var atz:="";var aba:=1;var livre=null;var falta:=false;var campo:=LineEdit.new();var tN:=0.0;var tec:=0.0
const AR=Color("ffe3ae");const TX=Color("fdf3e0");const ESC=Color("2b1606")
const DQ=["Mais fluida: sombra simples embaixo de cada coisa, menos capim e água mais simples.","Sombras de verdade, árvores e capim completos e água com luz e espuma.","Sombras macias, mais capim e detalhe, e água realista que reflete as ilhas. Pede uma placa de vídeo boa.","Para celular muito forte. Árvores, plantas e pedras caprichadas até 50 metros, mais capim, sombras mais finas e longe, e reflexo em todo quadro."]
func _init()->void:
	mouse_filter=Control.MOUSE_FILTER_IGNORE;corpo.mouse_filter=Control.MOUSE_FILTER_IGNORE;corpo.clip_contents=true;add_child(corpo);corpo.draw.connect(_pinta);visible=false
	campo.max_length=14;campo.placeholder_text="Seu nome no jogo";campo.context_menu_enabled=false;campo.visible=false;campo.virtual_keyboard_enabled=true;corpo.add_child(campo);campo.text_changed.connect(func(t):
		if modo=="cod":ui.jogo.rd.gc=t.to_upper().strip_edges();return
		var n=Rede.limpa(t);if ui.jogo.vis!=null:ui.jogo.vis.n=n
		livre=null;falta=false;tN=.45;ui.rec="";monta());campo.text_submitted.connect(func(_t):campo.release_focus())
func abre(m:String)->void:
	atz="";modo=m;rol=0;visible=m!="";dn=null;campo.max_length=6 if m=="cod" else 14;campo.placeholder_text="Ex.: ABC234" if m=="cod" else "Seu nome no jogo"
	if m=="cod":campo.release_focus();campo.text="";livre=null;falta=false
	elif m!="criar":campo.release_focus();campo.visible=false
	else:campo.text=ui.jogo.vis.n;livre=null;falta=false
	monta();ui.pai.queue_redraw()
# voltar (botão do celular, Esc ou o x)
func volta()->void:
	if modo=="msg":
		if msg.has("c"):msg.c.call()
		return
	if modo=="cod":ui.jogo.rd.larga_g();ui.jogo.fecha_msg();return
	if modo=="criar":ui.jogo.fecha_visual(false)
	else:abre("")
func monta()->void:
	if not visible or not ui or modo=="criar" and ui.jogo.vis==null:return
	var W=ui.LW;var H=ui.LH;var pe=W<560;var b=H<=480;var e=ui.esc;var g=ui.jogo;var c=g.cfg;var pd=14.0 if b else(15.0 if pe else 20.0);var w=minf(W-(20 if pe else 28),560.0 if modo in["res","exa"] else 440.0 if modo in["msg","cod"] else 780.0);var cria=modo=="criar"
	if cria:w=minf(W-12,460) if W<H*1.05 else minf(400.0 if b else 456.0,W*.54)
	Y=0.0;var L=w-pd*2;its=[]
	var tp=38.0 if b else 52.0
	var tit=func(t):its.append({"k":"tit","t":t,"r":Rect2(0,Y,L,22)});Y+=24.0 if b else 28.0
	var seg=func(ops,v,f,lar=L,xx=0.0):
		var h=(34.0 if cria else 42.0) if b else 48.0;its.append({"k":"cx","r":Rect2(xx,Y,lar,h)});var q=(lar-8.0-4.0*(ops.size()-1))/ops.size()
		for i in ops.size():its.append({"k":"op","t":ops[i],"on":i==v,"r":Rect2(xx+4+i*(q+4),Y+4,q,h-8),"f":f.bind(i)})
		Y+=h
	var txt=func(t,s=13.5,cor=TX):
		var ls=ui.quebra(ui.fr,t,s,L);for l in ls:its.append({"k":"txt","t":l,"s":s,"c":cor,"r":Rect2(0,Y,L,s*1.35)});Y+=s*1.35
	var linha=func(l):
		var n=l.size() if not pe else 1;var q=(L-8.0*(n-1))/n;var h=(40.0 if cria else 48.0) if b else 56.0;var i=0
		for o in l:
			o.r=Rect2((i%n)*(q+8),Y,q,h);its.append(o);i+=1
			if i%n==0 or i==l.size():Y+=h+8
	if modo=="cfg":
		if g.nova!="":linha.call([{"k":"bt","t":"Atualizar agora para a versão "+g.nova,"on":true,"f":func():g.velho(true)}]);Y+=4
		tit.call("Qualidade do gráfico");seg.call(["Leve","Média","Alta","Ultra"] if g.forte() else["Leve","Média","Alta"],g.qi(),func(i):g.muda("q",i));Y+=6;txt.call(DQ[g.qi()]);Y+=10
		linha.call([{"k":"bt","t":"Fazer o teste de FPS","on":true,"f":func():g.teste_fps()}]);Y+=2;linha.call([{"k":"bt","t":"Exame completo: o que pesa aqui","on":false,"f":func():g.exame()}]);Y+=6
		tit.call("Sombras");seg.call(["Baixa","Média","Alta"],g.nsom(),func(i):g.muda("s",i));Y+=12
		tit.call("Nitidez");seg.call(["Menor","Automática","Máxima"],c.nit,func(i):g.muda("nit",i));Y+=6;txt.call("Automática: igual à do navegador. Baixa sozinha se o jogo pesar e volta quando sobra." if c.nit==1 else "Máxima: todos os pontos da tela. É a que mais pesa." if c.nit==2 else "Menor: a mais leve, com a imagem menos nítida.");Y+=10
		var vd=g.DIST.find(c.dist);tit.call("Distância de renderização: %d%%"%c.dist);its.append({"k":"sl","v":vd,"n":g.DIST.size(),"r":Rect2(0,Y,L,44),"f":func(i,fim):g.muda_dist(i,fim)});Y+=48;txt.call(g.txt_dist());Y+=10
		linha.call([{"k":"ch","t":"Bordas lisas","s":"Tira o serrilhado (antialiasing)","on":c.aa,"f":func():g.muda("aa",not c.aa)},{"k":"ch","t":"Reflexo na água","s":"As ilhas aparecem no mar" if c.q==2 else "Só existe na qualidade Alta","on":c.re and c.q==2,"no":c.q!=2,"f":func():g.muda("re",not c.re)}])
		linha.call([{"k":"ch","t":"Limite de 60 fps","s":"Gasta menos bateria e esquenta menos","on":c.lim,"f":func():g.muda("lim",not c.lim)}]+([{"k":"ch","t":"Reforço do processador","s":"Pede o núcleo mais rápido. Gasta mais bateria","on":c.ref,"f":func():g.muda("ref",not c.ref)}] if Reforco.pode() or g.args.has("tela") else []))
		Y+=4;tit.call("Medidor de fps");seg.call(["Desligado","Simples","Completo"],0 if not c.fps else 2 if c.cmp else 1,func(i):g.muda_med(i));Y+=8
		if c.fps and c.cmp:txt.call("Mostra o gráfico dos quadros e guarda cada queda, com o que estava na tela.");Y+=6;linha.call([{"k":"bt","t":"Copiado!" if copiado>0 else "Copiar medidor e quedas (%d)"%ui.mc.quedas.size(),"on":false,"f":func():DisplayServer.clipboard_set(ui.mc.texto());copiado=2.0;monta()}])
		linha.call([{"k":"ch","t":"Som do jogo","s":"Liga e desliga tudo de uma vez","on":c.som,"f":func():g.muda("som",not c.som)},{"k":"ir","t":"Personagem","s":"Muda o corpo, o cabelo e as cores","f":func():abre("");g.abre_visual()}] if ui.tl=="jogo" else[{"k":"ch","t":"Som do jogo","s":"Liga e desliga tudo de uma vez","on":c.som,"f":func():g.muda("som",not c.som)}])
		if ui.tl=="jogo":linha.call([{"k":"ir","t":"Tela inicial","s":"Sai do mar. Fica tudo guardado","f":func():abre("");g.sair()}])
		if ui.tl=="ini" and g.rd.tem_antes():linha.call([{"k":"ir","t":"Voltar para a ilha de antes","s":"A que estava neste aparelho antes do Google","f":func():abre("");g.rd.volta_antes();g.troca_boneco()}])
		linha.call([{"k":"ir","t":"Procurar atualização","s":atz if atz!="" else "Versão %s. Baixa e entra sozinho"%g.VER.get("nome",""),"f":func():atz="Procurando…";monta();g.velho(true)}])
		txt.call(g.sobre());if g.rd.ligado and g.rd.ping()>=0:txt.call("Resposta do servidor: %d ms."%g.rd.ping())
	elif modo=="msg":
		txt.call(msg.p,15.5);Y+=12
		if msg.b!="":linha.call([{"k":"bt","t":msg.b,"on":true,"f":func():msg.f.call()}])
		if msg.has("c"):linha.call([{"k":"bt","t":"Cancelar","on":false,"f":func():msg.c.call()}])
		elif ui.tl=="ini" and not ui.trava:linha.call([{"k":"bt","t":"Voltar","on":false,"f":func():g.fecha_msg()}])
		if ui.tl=="jogo" and not g.rd.ligado:linha.call([{"k":"bt","t":"Tela inicial","on":false,"f":func():abre("");g.sair()}])
	elif modo=="cod":
		txt.call(msg.p,15.5);Y+=8;var h=46.0;campo.position=Vector2(0,Y)*e;campo.size=Vector2(L,h)*e;estilo(e,h);Y+=h+12
		linha.call([{"k":"bt","t":"Entrar","on":true,"f":func():g.manda_codigo()},{"k":"bt","t":"Cancelar","on":false,"f":func():volta()}])
	elif cria:
		var v=g.vis;var V=Pessoa.V;var h=34.0 if b else 42.0
		if v.ini:
			if not b:txt.call("Google confirmado. Escolha como os outros vão ver você." if g.rd.gN else "Sem conta, sua ilha fica só neste aparelho." if g.rd.conta=="" else "Mude o que quiser e entre.");Y+=6
			its.append({"k":"rot","t":"Apelido","r":Rect2(0,Y,66,h)});campo.position=Vector2(70,Y)*e;campo.size=Vector2(L-70,h)*e;estilo(e,h);Y+=h+4
			if falta:txt.call("Escolha um apelido com 2 letras ou mais.",13.5,Color("ffc2b3"))
			elif livre!=null:
				txt.call(("“%s” está livre." if livre.livre else "“%s” já existe no jogo. Escolha outro.")%livre.n,13.5,Color("8ff0b4") if livre.livre else Color("ffc2b3"))
				if not livre.livre:
					var l=[];for n in livre.s.slice(0,3):l.append({"k":"bt","t":str(n),"on":false,"f":func():campo.text=str(n);campo.text_changed.emit(campo.text)})
					if l.size():linha.call(l)
			Y+=4
		seg.call(["Homem","Mulher"],v.f,func(i):v.f=i;g.veste_vis();monta());Y+=8
		seg.call(["Pele","Cabelo","Chapéu","Camisa","Calça","Lenço"],aba,func(i):aba=i;monta());Y+=8
		var cores=func(k,i,ord=[0,1,2,3,4,5,6,7]):
			var q=minf((L-7*7.0)/8.0,34.0 if b else 46.0);for j in 8:its.append({"k":"cor","c":Color(V.cor[k][ord[j]]),"on":v.v[i]==ord[j],"r":Rect2(j*(q+7),Y,q,q),"f":func():v.v[i]=ord[j];g.veste_vis();monta()})
			Y+=q+8
		var ops=func(l,atual,f):
			var n=4;var q=(L-6.0*(n-1))/n;var hh=28.0 if b else 38.0;for j in l.size():its.append({"k":"op2","t":l[j],"on":j==atual,"r":Rect2((j%n)*(q+6),Y+(j/n)*(hh+6),q,hh),"f":f.bind(j)})
			Y+=ceilf(l.size()/float(n))*(hh+6)+2
		match aba:
			0:cores.call("pele",0,[4,2,0,3,5,1,6,7])
			1:cores.call("cab",1);ops.call(V.corte[v.f],int(v.v[2])&31,func(j):v.v[2]=j+32*(int(v.v[2])>>5);g.veste_vis();monta())
			2:ops.call(V.ncha,int(v.v[2])>>5,func(j):v.v[2]=(int(v.v[2])&31)+32*j;g.veste_vis();monta())
			3:cores.call("cam",3)
			4:cores.call("cal",4)
			5:cores.call("len",5)
		if ui.rec!="":txt.call(ui.rec,13.5,AR)
		Y+=4;linha.call([{"k":"bt","t":("Criar minha ilha" if g.rd.conta=="" else "Salvar e jogar") if v.ini else "Pronto","on":true,"no":ui.trava,"f":func():g.fecha_visual(true)}]);var t=its[-1];t.r.size.x=L*.64;its.append({"k":"bt","t":"Sortear","on":false,"no":ui.trava,"r":Rect2(L*.64+8,t.r.position.y,L*.36-8,t.r.size.y),"f":func():sorteia()})
	elif modo=="exa":
		txt.call(rodape,13.5);Y+=8;var col=[0.0,L*.50,L*.74,L-4];var h=27.0 if b else 32.0
		its.append({"k":"lin","v":["Desligando","Total","Jogo","Desenho"],"col":col,"cab":true,"r":Rect2(0,Y,L,h*.8)});Y+=h*.8
		var f=func(v):return ("%.1f"%maxf(0,v)).replace(".",",")
		for r in res:its.append({"k":"lin","v":[r.n if r.n.length()<24 else "capim e plantas",f.call(r.t),f.call(r.c),f.call(r.d)],"col":col,"cab":false,"r":Rect2(0,Y,L,h)});Y+=h+4
		Y+=6;txt.call("Milésimos de segundo que cada quadro ganha sem aquela parte. A 120 fps cada quadro tem 8,3.",12.5);Y+=10
		linha.call([{"k":"bt","t":"Copiado!" if copiado>0 else "Copiar resultado","on":true,"f":func():copia()},{"k":"bt","t":"Fechar","on":false,"f":func():abre("")}])
	elif modo=="res":
		txt.call("Correndo pela ilha e girando a câmera, %d segundos em cada qualidade."%int(g.SEG));Y+=10
		var col=[0.0,L*.36,L*.62,L-4];var h=30.0 if b else 36.0
		its.append({"k":"lin","v":["Qualidade","Média","Pior 1%","Travou"],"col":col,"cab":true,"r":Rect2(0,Y,L,h*.8)});Y+=h*.8
		for r in res:its.append({"k":"lin","v":[r.n,"%d fps"%r.m,"%d fps"%r.p,"%d ms"%r.x],"col":col,"cab":false,"r":Rect2(0,Y,L,h)});Y+=h+5
		Y+=6;txt.call("Pior 1%: os quadros mais lentos. Travou: o quadro que mais demorou; a 60 fps cada quadro leva 17 ms.",12.5);txt.call(rodape,12.5);Y+=12
		linha.call([{"k":"bt","t":"Copiado!" if copiado>0 else "Copiar resultado","on":true,"f":func():copia()},{"k":"bt","t":"Fechar","on":false,"f":func():abre("")}])
	Y+=2;var hh=minf((H-tec)*(.72 if W<H*1.05 and tec<1 else 1.0)-10 if cria else H-(10 if b else 24),Y+tp+pd*2-6);cx=Rect2(W/2-w/2,H/2-hh/2,w,hh)
	if cria:cx.position=Vector2(W/2-w/2 if W<H*1.05 else W-w-maxf(8,W*.03),H-tec-hh-6 if W<H*1.05 else maxf(5,(H-tec-hh)/2))
	if modo=="cod":cx.position.y=maxf(6,H*.10)
	campo.visible=cria and g.vis!=null and g.vis.ini or modo=="cod";var ar=hh-tp-pd*1.2;lim=maxf(0,Y-ar);rol=clampf(rol,0,lim)
	corpo.position=Vector2(cx.position.x+pd,cx.position.y+tp)*e;corpo.size=Vector2(L,ar)*e;campo.position.y-=rol*e;if not modo in["msg","cod"]:its.append({"k":"x","r":Rect2(cx.end.x-pd-40,cx.position.y+(5 if b else 9),40,34.0 if b else 40.0),"t":"Fechar janela","f":func():volta()})
	queue_redraw();corpo.queue_redraw()
func copia()->void:
	if modo=="exa":
		var u="Exame completo (Godot)\n%s\nO que cada quadro ganha, em ms, sem cada parte (total / jogo / desenho):\n"%rodape;for r in res:u+="%s: %.2f / %.2f / %.2f\n"%[r.n,r.t,r.c,r.d]
		DisplayServer.clipboard_set(u+raio);copiado=2.0;monta();return
	var t="Teste de FPS (Godot)\n";for r in res:t+="%s: média %d, pior 1%% %d, travou %d ms%s\n"%[r.n,r.m,r.p,r.x,", em "+r.r if r.get("r") else ""]
	DisplayServer.clipboard_set(t+rodape+raio);copiado=2.0;monta()
# o campo do apelido com a cara dos outros
func estilo(e:float,h:float)->void:
	for k in["normal","focus"]:var s=StyleBoxFlat.new();s.bg_color=Color("00161f",.6);s.set_corner_radius_all(int(12*e));s.border_color=Color("ff8f7a") if falta or livre!=null and not livre.livre else Color("4fd8d0") if k=="focus" else Color(1,1,1,.25);s.set_border_width_all(maxi(1,int(2*e)));s.content_margin_left=12*e;s.content_margin_right=12*e;campo.add_theme_stylebox_override(k,s)
	campo.add_theme_font_override("font",ui.fb);campo.add_theme_font_size_override("font_size",int((16.0 if h<40 else 17.5)*e));campo.add_theme_color_override("font_color",TX);campo.add_theme_color_override("caret_color",AR);campo.add_theme_color_override("font_placeholder_color",Color(TX,.5));campo.editable=not ui.trava
func sorteia()->void:
	var v=ui.jogo.vis;for i in 6:v.v[i]=randi()%8
	v.v[2]=randi()%8+32*(randi()%4);ui.jogo.veste_vis();monta()
func _process(dt:float)->void:
	if copiado>0:copiado-=dt;if copiado<=0:monta()
	if modo!="criar":return
	var t=DisplayServer.virtual_keyboard_get_height()/ui.esc if ui.toque and campo.has_focus() and DisplayServer.has_feature(DisplayServer.FEATURE_VIRTUAL_KEYBOARD) else 0.0;if absf(t-tec)>2:tec=t;monta()
	if tN>0:
		tN-=dt;if tN<=0 and ui.jogo.vis!=null and ui.jogo.vis.n.length()>1 and ui.jogo.vis.n!=ui.jogo.rd.nome:
			var n=ui.jogo.vis.n;ui.jogo.rd.pede("/nome?n="+n.uri_encode(),func(d):if d is Dictionary and ui.jogo.vis!=null and ui.jogo.vis.n==n and d.get("vale"):livre=d;monta())
# o toque no campo é dele, e fora dele fecha o teclado
func solto(_p:Vector2,v:Vector2)->bool:
	if modo=="criar" and dn!=null and dn.fora:ui.jogo.vis.g+=v.x*.012;ui.jogo.vis.b=0.0;return true
	return false
func _draw()->void:
	if modo=="":return
	if modo!="criar":draw_rect(Rect2(Vector2.ZERO,Vector2(ui.LW,ui.LH)*ui.esc),Color("04141c",.35))
	ui.caixa(self,cx,Color("06303f",.88),20,Color(1,1,1,.16))
	var b=ui.LH<=480;var x=corpo.position.x/ui.esc;ui.texto(self,ui.ft,Vector2(x,cx.position.y+(28 if b else 37)),"Menu" if modo=="cfg" else msg.t if modo in["msg","cod"] else("Crie seu personagem" if ui.jogo.rd.conta=="" else "Seu personagem") if modo=="criar" else "Exame completo" if modo=="exa" else "Teste de FPS",22.0 if b else 26.0,AR)
	if modo in["msg","cod"]:return
	var r=its[-1].r;ui.caixa(self,r,Color(1,1,1,.13),12);var c=r.get_center()*ui.esc;var q=7.0*ui.esc;for s in[1.0,-1.0]:draw_line(c+Vector2(-q,-q*s),c+Vector2(q,q*s),Color("5a1a10"),6*ui.esc,true);
	for s in[1.0,-1.0]:draw_line(c+Vector2(-q,-q*s),c+Vector2(q,q*s),Color("f0693f"),3.4*ui.esc,true)
func _pinta()->void:
	for o in its:
		if o.k=="x":continue
		var r=o.r;r.position.y-=rol;var ap=dn!=null and dn is Dictionary and dn.has("o") and dn.o==o;var m=r.get_center().y
		match o.k:
			"tit":ui.texto(corpo,ui.ft,r.position+Vector2(0,17),o.t,17,AR)
			"rot":ui.texto(corpo,ui.fb,Vector2(0,m+5.5),o.t,15.5,TX)
			"cor":
				var c=r.get_center()*ui.esc;var q=r.size.x/2*ui.esc;if o.on:corpo.draw_circle(c,q,Color("4fd8d0"));corpo.draw_circle(c,q-2.5*ui.esc,Color.WHITE)
				else:corpo.draw_circle(c,q-1.5*ui.esc,Color("1d1007"))
				corpo.draw_circle(c,q-4.6*ui.esc,o.c)
			"op2":
				ui.caixa(corpo,r,AR if o.on else Color(1,1,1,.2 if ap else .12),10);var s=14.0;var tw=ui.larg(ui.fb,o.t,s);if tw>r.size.x-6:s*=(r.size.x-6)/tw;tw=ui.larg(ui.fb,o.t,s)
				ui.texto(corpo,ui.fb,Vector2(r.get_center().x-tw/2,m+s*.35),o.t,s,Color("0b2a35") if o.on else TX)
			"txt":ui.texto(corpo,ui.fr,r.position+Vector2(0,o.s),o.t,o.s,o.c)
			"cx":ui.caixa(corpo,r,Color("00161f",.45),14)
			"op":
				if o.on:ui.caixa(corpo,r,AR,10)
				elif ap:ui.caixa(corpo,r,Color(1,1,1,.12),10)
				var s=15.0;var tw=ui.larg(ui.fb,o.t,s);if tw>r.size.x-6:s*=(r.size.x-6)/tw;tw=ui.larg(ui.fb,o.t,s)
				ui.texto(corpo,ui.fb,Vector2(r.get_center().x-tw/2,m+s*.35),o.t,s,ESC if o.on else TX)
			"ch","ir":
				var a=.45 if o.get("no",false) else 1.0;ui.caixa(corpo,r,Color(1,1,1,(.20 if ap else .13)*a),14);ui.texto(corpo,ui.fb,Vector2(r.position.x+14,m-3),o.t,15.5,Color(TX,a));ui.texto(corpo,ui.fb,Vector2(r.position.x+14,m+15),o.s,12.5,Color(TX,.8*a))
				if o.k=="ch":
					var q=Rect2(r.end.x-14-46,m-13,46,26);ui.caixa(corpo,q,Color("43b86a",a) if o.on else Color("00161f",.55*a),13,Color("8fe6a5",a) if o.on else Color(1,1,1,.3*a),2);corpo.draw_circle(Vector2(q.end.x-13 if o.on else q.position.x+13,m)*ui.esc,9*ui.esc,Color(1,1,1,a if o.on else .85*a))
				else:
					var p=Vector2(r.end.x-22,m)*ui.esc;var q=7.0*ui.esc;corpo.draw_polyline(PackedVector2Array([p+Vector2(-q*.5,-q),p+Vector2(q*.5,0),p+Vector2(-q*.5,q)]),TX,2.4*ui.esc,true)
			"sl":
				var x0=r.position.x+16;var lw=r.size.x-32;var X=x0+lw*o.v/(o.n-1.0);ui.caixa(corpo,Rect2(x0-6,m-5,lw+12,10),Color("00161f",.55),5);ui.caixa(corpo,Rect2(x0-6,m-5,X-x0+12,10),Color("f5b861"),5)
				for i in o.n:corpo.draw_circle(Vector2(x0+lw*i/(o.n-1.0),m)*ui.esc,2.2*ui.esc,Color(1,1,1,.55) if i>o.v else Color("0b2a35",.5))
				corpo.draw_circle(Vector2(X,m)*ui.esc,14*ui.esc,Color("0b2a35"));corpo.draw_circle(Vector2(X,m)*ui.esc,12*ui.esc,AR)
			"bt":
				var no=o.get("no",false);ui.caixa(corpo,r.grow_individual(0,-2,0,-2),Color(1,1,1,.10) if no else(Color("f0693f") if o.on else Color(1,1,1,.13)) if not ap else(Color("d9572f") if o.on else Color(1,1,1,.2)),14);var s=16.0;var tw=ui.larg(ui.fb,o.t,s);if tw>r.size.x-10:s*=(r.size.x-10)/tw;tw=ui.larg(ui.fb,o.t,s)
				ui.texto(corpo,ui.fb,Vector2(r.get_center().x-tw/2,m+s*.35),o.t,s,Color(TX,.6) if no else Color.WHITE if o.on else TX)
			"lin":
				if not o.cab:ui.caixa(corpo,r,Color("00161f",.40),10)
				for i in 4:
					var f=ui.fb if o.cab or i in[0,3] else ui.ft;var s=12.5 if o.cab else(16.0 if i==0 else 14.0 if i==3 else 17.0);var x=o.col[i]+(10 if i==0 else 0);if i==3:x-=ui.larg(f,o.v[i],s)+8
					ui.texto(corpo,f,Vector2(r.position.x+x,m+s*.35),o.v[i],s,Color(TX,.75) if o.cab else(AR if i in[1,2] else TX))
	if lim>0:var a=corpo.size.y/ui.esc;var h=a*a/(a+lim);ui.caixa(corpo,Rect2(corpo.size.x/ui.esc-4,rol/lim*(a-h),4,h),Color(1,1,1,.25),2)
func _em(p:Vector2):
	for i in range(its.size()-1,-1,-1):
		var o=its[i];if not o.has("f"):continue
		if o.k=="x":
			if o.r.grow(6).has_point(p):return o
			continue
		var q=p-corpo.position/ui.esc;if q.y<0 or q.y>corpo.size.y/ui.esc:continue
		if o.r.has_point(q+Vector2(0,rol)):return o
	return null
func desce(p:Vector2)->void:
	if modo in["criar","cod"] and campo.visible:
		if Rect2(campo.global_position,campo.size).grow(6).has_point(p*ui.esc):
			if campo.has_focus():campo.unedit()
			campo.grab_focus();campo.edit()
		else:campo.release_focus()
	var o=_em(p);dn={"p":p,"y":p.y,"r":rol,"m":false,"fora":not cx.has_point(p)};if o!=null:dn.o=o
	corpo.queue_redraw()
func move(p:Vector2)->void:
	if dn==null:return
	if dn.has("o") and dn.o.k=="sl" and not dn.m and absf(p.x-dn.p.x)>5 and absf(p.x-dn.p.x)>absf(p.y-dn.y):dn.sl=dn.o;dn.erase("o")
	if dn.has("sl"):
		var i=val_sl(dn.sl,p);if i!=dn.get("i",dn.sl.v):dn.i=i;dn.sl.f.call(i,false);monta()
		return
	if absf(p.y-dn.y)>8 or dn.m:dn.m=true;dn.erase("o");rol=clampf(dn.r-(p.y-dn.y),0,lim);monta()
func val_sl(o,p:Vector2)->int:return clampi(roundi((p.x-corpo.position.x/ui.esc-o.r.position.x-16)/(o.r.size.x-32)*(o.n-1)),0,o.n-1)
func sobe(p:Vector2)->void:
	if dn==null:return
	var d=dn;dn=null;corpo.queue_redraw()
	if d.has("sl"):d.sl.f.call(d.get("i",d.sl.v),true);monta();return
	if d.has("o") and d.o.k=="sl" and not d.m:d.o.f.call(val_sl(d.o,p),true);monta();return
	if d.m:return
	if d.has("o"):
		if not d.o.get("no",false):ui.jogo.som("clique");d.o.f.call()
	elif d.fora and modo=="cfg":abre("")
func roda(v:float)->void:rol=clampf(rol+v,0,lim);monta()
