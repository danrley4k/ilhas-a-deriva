class_name Conversa extends Control
# a conversa: local (este mar), global (todos) e amigos. Fechada, mostra as últimas mensagens no canto; aberta, cresce ali mesmo e o jogo continua. As mesmas regras do navegador (pintaChat e chegaFala, em jogo.js)
var ui:Interface;var aberta:=false;var canal:="l";var parc:="";var F={"l":[],"g":[]};var A={};var todas:=[];var am:=[];var nle={};var mudos={};var calma:=0.0;var tec:=0.0
var campo:=LineEdit.new();var corpo:=Control.new();var rol:=0.0;var lim:=0.0;var hits:=[];var linhas:=[];var cr:=Rect2();var r_:=Rect2();var ch:="";var cala:="";var tCala:=0.0;var env:=false
const AR=Color("ffe3ae");const TX=Color("fdf3e0");const OURO=Color("ffcf6b")
func _ready()->void:
	mouse_filter=MOUSE_FILTER_IGNORE;corpo.mouse_filter=MOUSE_FILTER_IGNORE;corpo.clip_contents=true;add_child(corpo);corpo.draw.connect(_pinta);campo.max_length=120;campo.visible=false;campo.context_menu_enabled=false;campo.keep_editing_on_text_submit=true;add_child(campo);campo.text_submitted.connect(func(_t):envia());visible=false
	campo.focus_entered.connect(func():muda());var d=JSON.parse_string(FileAccess.get_file_as_string("user://mudos.json")) if FileAccess.file_exists("user://mudos.json") else null
	if d is Array:for n in d:mudos[str(n)]=1
func escreve()->bool:return aberta and campo.has_focus() or ui.jogo.tu.escreve()
func fila()->Array:return A.get(parc,[]) if canal=="a" else F[canal]
func ouve(m)->bool:return m.eu or not mudos.has(m.n)
func nao_lidas()->int:
	var n=0;for k in nle:n+=nle[k]
	return n
func muda()->void:calma=12.0;mede();queue_redraw();corpo.queue_redraw()
func limpa()->void:F={"l":[],"g":[]};A={};todas=[];nle={};am=[];if aberta:fecha()
# ───────── o que chega do servidor
func msg(c:String,n,x,em,eu:bool)->Dictionary:return {"c":c,"n":Rede.limpa(str(n)),"x":str(x).substr(0,120),"em":float(em) if em!=null else 0.0,"eu":eu}
func historico(d:Dictionary)->void:
	var meu=ui.jogo.rd.nome
	for c in["g","l"]:F[c]=[];for m in(d.get(c) if d.get(c) else []):F[c].append(msg(c,m[0],m[1],m[2] if m.size()>2 else 0,Rede.limpa(str(m[0]))==meu))
	todas=F.g+F.l+todas.filter(func(m):return m.c=="a");todas.sort_custom(func(a,b):return a.em<b.em);todas=todas.slice(-40);muda()
func amigos(d:Dictionary)->void:
	am=[];for a in(d.get("l") if d.get("l") else []):am.append({"id":str(a.id),"n":Rede.limpa(str(a.n)),"m":int(a.get("m",0))})
	am.sort_custom(func(a,b):return a.m>0 and b.m==0 or(a.m>0)==(b.m>0) and a.n.naturalnocasecmp_to(b.n)<0);muda()
func chega(d:Dictionary)->void:
	var c="a" if d.get("c")=="a" else "g" if d.get("c")=="g" else "l";var eu=bool(d.get("eu",0)) if c=="a" else int(d.get("i",-1))==ui.jogo.rd.eu;var m=msg(c,d.n,d.x,d.get("em",ui.jogo.rd.agora()*1000.0),eu)
	if not ouve(m):return
	var f
	if c=="a":
		if not A.has(str(d.o)):A[str(d.o)]=[]
		f=A[str(d.o)]
	else:f=F[c]
	f.append(m);if f.size()>80:f.pop_front()
	todas.append(m);if todas.size()>40:todas.pop_front()
	var vendo=aberta and canal==c and(c!="a" or parc==str(d.o));if c=="a" and not eu and not vendo:nle[str(d.o)]=nle.get(str(d.o),0)+1
	if not eu:ui.jogo.som("pega" if c=="a" or vendo else "msg")
	if c=="l":ui.balao(0 if eu else int(d.get("i",-1)),m.x)
	muda()
func apagou(d:Dictionary)->void:
	var c="g" if d.get("c")=="g" else "l";var f=func(m):return not(m.c==c and m.em==float(d.em))
	F[c]=F[c].filter(f);todas=todas.filter(f);muda()
# ───────── abrir, fechar e mandar
func abre()->void:
	if aberta:return
	if nao_lidas()>0:
		canal="a";for k in nle:if nle[k]>0:parc=k
	aberta=true;rol=0;env=false;muda();if not ui.toque:campo.grab_focus()
# o toque no campo. No celular o Godot não passa o toque para ele (emulate_mouse_from_touch fica desligado por causa dos dois dedos), então quem abre o teclado é daqui. unedit: o teclado pode ter sido fechado com o campo ainda em uso
func digita()->void:
	if not campo.editable:return
	if ui.toque and campo.has_focus():campo.unedit()
	campo.grab_focus();campo.edit()
func fecha()->void:
	if not aberta:return
	aberta=false;campo.release_focus();campo.visible=false;cala="";muda()
func envia()->void:
	var x=campo.text.strip_edges();if x=="":
		if not ui.toque:fecha()
		return
	campo.text="";if x.begins_with("/"):
		var p=x.substr(1).split(" ",false,1);var k=p[0].to_lower() if p.size() else "";var c="l" if k in["l","local","mar"] else "g" if k in["g","global","todos"] else "a" if k in["a","amigo","amigos"] else ""
		if c=="":ui.avisa("Use /local ou /global","Sozinho, abre o canal. Com um texto depois, já manda.",3.2);return
		canal=c;rol=0;muda();x=p[1].strip_edges() if p.size()>1 else "";if x=="":return
	if canal=="a" and not vivo():return
	var o={"a":"fala","c":canal,"x":x};if canal=="a":o.o=parc
	ui.jogo.rd.manda(o);rol=0;muda()
func amigo():
	for a in am:if a.id==parc:return a
	return null
func vivo()->bool:var a=amigo();return a!=null and a.m>0
# ───────── medidas
func largo(t:String,s:float,w:float,f:Font)->Array:
	var l=[];var a=""
	for q in t.split(" ",false):
		var n=q if a=="" else a+" "+q
		if ui.larg(f,n,s)<=w:a=n;continue
		if a!="":l.append(a)
		a=q
		while ui.larg(f,a,s)>w and a.length()>1:      # palavra que não cabe na linha: corta
			var k=a.length()-1;while k>1 and ui.larg(f,a.substr(0,k),s)>w:k-=1
			l.append(a.substr(0,k));a=a.substr(k)
	if a!="":l.append(a)
	return l
func ret()->Rect2:return r_
func mede()->void:
	visible=ui.tl=="jogo" and ui.E.has("cht") and not ui.jogo.carr and ui.jogo.vis==null and not ui.janela() and ui.jogo.tst==null
	if not visible:
		campo.visible=false;return
	var W=ui.LW;var H=ui.LH;var pc=ui.fmt=="pc";var pe=ui.fmt=="pe";var v=ui.E.vida.r;var mt=ui.mc.liga();var y0=146.0 if pe else 117.0;var x0=6.0 if pe else 5.0 if not pc else 12.0
	if not pc and mt:
		if pe:y0=v.end.y+6+132+6
		else:x0=v.position.x+206+8;y0=v.end.y+6
	if pe and ui.jogo.tu.SEL!=null:y0+=ui.jogo.tu.alt_alvo()+4
	var tb:Rect2=ui.jogo.tut.onde;if not aberta and tb.size.y>0 and x0<tb.end.x:y0=maxf(y0,tb.end.y+6)
	var rm:Rect2=ui.mr.ret();if not aberta and rm.size.y>0 and rm.position.x<x0+232 and x0<rm.end.x:y0=maxf(y0,rm.end.y+6)
	if aberta:
		var w=minf(316,W-12) if pe else 300.0 if not pc else clampf(W*.5-308,292,370);var h=minf(262,H*.42) if pe else H-128 if not pc else minf(310,H*.56);var y=y0 if pe else 5.0 if not pc else H-12-h
		if not pe and not pc:x0=maxf(5.0,v.end.x+8.0) if W>640 else 5.0
		if pc:y-=0.0
		if tec>1:
			var f=H-tec-6;h=minf(h,f-6);y=minf(y,f-h)
		r_=Rect2(x0,y,w,h);var e=ui.esc;var pd=9.0;var hf=38.0;hits=[];var x=r_.position.x+pd;var L=w-pd*2;var yy=y+9
		var ta=[["l","Local"],["g","Global"],["a","Amigos"+(" (%d)"%nao_lidas() if nao_lidas() else "")]];var q=(L-39-6)/3.0
		for i in 3:hits.append({"k":"aba","c":ta[i][0],"t":ta[i][1],"r":Rect2(x+3+i*q,yy+3,q,28),"f":func():canal=ta[i][0];rol=0;muda()})
		hits.append({"k":"x","r":Rect2(x+L-32,yy+1,32,32),"f":fecha});yy+=34+7
		if canal=="a":
			if amigo()==null:parc=am[0].id if am.size() else ""
			nle.erase(parc);var cx=x
			for a in am:
				var t=a.n+(" (%d)"%nle[a.id] if nle.get(a.id,0) else "");var cw=ui.larg(ui.fb,t,13)+34;if cx+cw>x+L:break
				hits.append({"k":"am","t":t,"on":a.id==parc,"ol":a.m>0,"r":Rect2(cx,yy,cw,30),"f":func():parc=a.id;rol=0;muda()});cx+=cw+6
			if am.size():yy+=37
		if mudos.size() and canal!="a":hits.append({"k":"mu","t":"%d silenciado%s. Ouvir de novo"%[mudos.size(),"s" if mudos.size()>1 else ""],"r":Rect2(x,yy,L,20),"f":func():mudos={};grava();muda()});yy+=24
		cr=Rect2(x,yy,L,r_.end.y-9-hf-7-yy);corpo.position=cr.position*e;corpo.size=cr.size*e;campo.position=Vector2(x,r_.end.y-9-hf)*e;campo.size=Vector2(L-46-7,hf)*e;hits.append({"k":"env","r":Rect2(x+L-46,r_.end.y-9-hf,46,hf),"f":envia});hits.append({"k":"cp","r":Rect2(x,r_.end.y-9-hf,L-46-7,hf),"f":digita});estilo(e)
		var a=amigo();var fora=canal=="a" and not vivo();campo.editable=not fora;campo.placeholder_text="Sem amigos ainda" if canal=="a" and a==null else a.n+" está fora do jogo" if fora else "Falar com este mar" if canal=="l" else "Falar com todo mundo" if canal=="g" else "Mensagem para "+a.n
		linhas=[];var yl=0.0
		for m in fila():
			if not ouve(m):continue
			var ls=largo(m.x,14,L*.94-20,ui.fb);var hh=hora(m.em);var wn=ui.larg(ui.fb,m.n,12.5)+7+ui.larg(ui.fb,hh,11);for t in ls:wn=maxf(wn,ui.larg(ui.fb,t,14))
			var b={"m":m,"ls":ls,"hh":hh,"r":Rect2(L-wn-20 if m.eu else 0.0,yl,wn+20,9+16+ls.size()*18.5)};linhas.append(b);yl+=b.r.size.y+4
		if linhas.is_empty():
			var t="Ninguém falou neste mar ainda." if canal=="l" else "Ninguém falou no global ainda." if canal=="g" else "Nenhuma mensagem ainda. A conversa some quando você fecha o jogo." if a!=null else "Para adicionar um amigo, toque no botão Amigos, no alto da tela."
			linhas.append({"p":largo(t,13,L,ui.fb)});yl=20.0*linhas[0].p.size()
		lim=maxf(0,yl-4-cr.size.y);rol=clampf(rol,0,lim);campo.visible=true;return
	campo.visible=false;var s=13.0 if pc else 12.0 if pe else 11.5;var w=clampf(W*.5-312,188,330) if pc else minf(232,W-150) if pe else 188.0;var l=[];var f=todas.filter(ouve).slice(-5);var pd=9.0 if pc else 8.0
	for i in f.size():
		var m=f[i];var n=("Global · " if m.c=="g" else "Amigo · " if m.c=="a" else "")+("Você" if m.eu and m.c=="a" else m.n)+": ";var q=largo(n+m.x,s,w-pd*2,ui.fb);var mx=2 if i>=f.size()-2 else 1
		if q.size()>mx:q=q.slice(0,mx);q[-1]=q[-1].substr(0,maxi(1,q[-1].length()-2))+"…"
		l.append({"n":n.strip_edges(),"ls":q,"c":AR if m.c=="l" else Color("8fd8ff") if m.c=="g" else Color("ffe14d")})
	linhas=l;var hl=s*1.32;var h=10.0;for o in l:h+=o.ls.size()*hl+2
	var bt=pc or pe or l.is_empty();if bt:h+=20
	var y=H-12-h if pc else y0;r_=Rect2(x0,y,w,h);hits=[{"k":"ab","r":r_,"bt":bt,"s":s,"f":abre}]
func hora(em:float)->String:
	if em<=0:return ""
	var z=Time.get_time_zone_from_system().bias*60;var a=Time.get_datetime_dict_from_unix_time(int(em/1000.0)+z);var b=Time.get_datetime_dict_from_unix_time(int(Time.get_unix_time_from_system())+z);return("" if a.day==b.day else "ontem ")+"%02d:%02d"%[a.hour,a.minute]
func estilo(e:float)->void:
	for k in["normal","focus","read_only"]:var s=StyleBoxFlat.new();s.bg_color=Color("00161f",.55);s.set_corner_radius_all(int(12*e));s.border_color=Color("4fd8d0") if k=="focus" else Color(1,1,1,.25);s.set_border_width_all(maxi(1,int(1.6*e)));s.content_margin_left=11*e;s.content_margin_right=8*e;campo.add_theme_stylebox_override(k,s)
	campo.add_theme_font_override("font",ui.fb);campo.add_theme_font_size_override("font_size",int(15.5*e));campo.add_theme_color_override("font_color",TX);campo.add_theme_color_override("caret_color",AR);campo.add_theme_color_override("font_placeholder_color",Color(TX,.55));campo.add_theme_color_override("font_uneditable_color",Color(TX,.5))
func grava()->void:var f=FileAccess.open("user://mudos.json",FileAccess.WRITE);if f:f.store_string(JSON.stringify(mudos.keys()))
# ───────── toques
func dentro(p:Vector2)->bool:return visible and r_.grow(3).has_point(p)
func toca(p:Vector2)->void:
	for h in hits:
		if h.r.grow(3).has_point(p):ui.jogo.som("clique");h.f.call();return
	if aberta and cr.has_point(p):
		var q=p-cr.position;q.y+=topo()
		for b in linhas:
			if b.has("m") and b.r.has_point(q):ui.jogo.som("clique");ui.jogo.tu.pede_perfil(b.m.n);return      # o perfil de quem falou; silenciar fica lá
func arrasta(v:Vector2)->void:if aberta and lim>0:rol=clampf(rol+v.y,0,lim);corpo.queue_redraw()
# de onde a lista começa a ser vista. rol conta do fim para cima
func topo()->float:return lim-rol if lim>0 else -(cr.size.y-alto())
func alto()->float:
	if linhas.is_empty():return 0.0
	return linhas[-1].r.end.y if linhas[-1].has("m") else 20.0*linhas[0].p.size()
var ve_:=""
func _process(dt:float)->void:
	var k="%s%s%s%s%s%s"%[ui.tl,ui.jogo.carr,ui.jogo.vis==null,ui.janela(),ui.jogo.tst==null,str(ui.mc.liga())+str(ui.jogo.tu.alt_alvo())];if k!=ve_:ve_=k;mede();queue_redraw();corpo.queue_redraw()
	if not visible:return
	if tCala>0:tCala-=dt;if tCala<=0:cala="";muda()
	if calma>0 and not aberta:calma-=dt;if calma<=0:queue_redraw()
	modulate.a=1.0 if aberta or calma>0 else .62
	var t=DisplayServer.virtual_keyboard_get_height()/ui.esc if aberta and campo.has_focus() and ui.toque and DisplayServer.has_feature(DisplayServer.FEATURE_VIRTUAL_KEYBOARD) else 0.0;if ui.jogo.args.has("tec") and aberta:t=float(ui.jogo.args.tec)
	if absf(t-tec)>2:tec=t;muda()
# ───────── desenho
func _draw()->void:
	if not visible:return
	if not aberta:
		ui.caixa(self,r_,Color("04202c",.4),14);var h=hits[0];var s=h.s;var pd=9.0 if ui.fmt=="pc" else 8.0;var x=r_.position.x+pd;var y=r_.position.y+5
		for o in linhas:
			for i in o.ls.size():
				var t=o.ls[i];var b=Vector2(x,y+s);ui.texto(self,ui.fb,b+Vector2(0,1),t,s,Color(0,.08,.12,.7))
				if i==0:
					var n=o.n if t.begins_with(o.n) else t;ui.texto(self,ui.fb,b,n,s,o.c);ui.texto(self,ui.fb,b+Vector2(ui.larg(ui.fb,n,s),0),t.substr(n.length()),s,TX)
				else:ui.texto(self,ui.fb,b,t,s,TX)
				y+=s*1.32
			y+=2
		if h.bt:
			var n=nao_lidas();ui.poe_ico(self,"conversa",Rect2(x,y+1,16,16));ui.texto(self,ui.fb,Vector2(x+21,y+13.5),"Conversar (%d)"%n if n else "Conversar",12.5,OURO if n else TX)
			if ui.fmt=="pc":var q=Rect2(r_.end.x-pd-38,y+1,38,17);ui.caixa(self,q,AR,5);ui.texto(self,ui.fb,q.position+Vector2(5.5,12.5),"Enter",10.5,Color("2b1606"))
		return
	ui.caixa(self,r_,Color("04202c",.90),17,Color(1,1,1,.17));var x=r_.position.x+9;ui.caixa(self,Rect2(x,r_.position.y+9,r_.size.x-18-39,34),Color("00161f",.45),12)
	for h in hits:
		var r=h.r;var m=r.get_center()
		match h.k:
			"aba":
				var on=h.c==canal;if on:ui.caixa(self,r,AR,9)
				var s=13.5;var w=ui.larg(ui.fb,h.t,s);if w>r.size.x-6:s*=(r.size.x-6)/w;w=ui.larg(ui.fb,h.t,s)
				ui.texto(self,ui.fb,Vector2(m.x-w/2,m.y+s*.35),h.t,s,Color("2b1606") if on else OURO if h.c=="a" and nao_lidas() else TX)
			"x":ui.caixa(self,r,Color(1,1,1,.13),10);ui.poe_ico(self,"fechar",Rect2(m-Vector2(8,8),Vector2(16,16)))
			"am":ui.caixa(self,r,AR if h.on else Color(1,1,1,.11),10);draw_circle((r.position+Vector2(14,15))*ui.esc,4.5*ui.esc,Color("5fd98a") if h.ol else Color("8d9ba0"));ui.texto(self,ui.fb,r.position+Vector2(24,19.5),h.t,13,Color("2b1606") if h.on else TX)
			"mu":ui.texto(self,ui.fb,r.position+Vector2(2,14),h.t,12.5,OURO)
			"env":var fora=canal=="a" and not vivo();ui.caixa(self,r,Color("5d6a6e") if fora else Color("f4744a"),12);ui.poe_ico(self,"enviar",Rect2(m-Vector2(12.5,12.5),Vector2(25,25)))
func _pinta()->void:
	if not aberta or not visible:return
	var t=topo()
	for b in linhas:
		if b.has("p"):for i in b.p.size():ui.texto(corpo,ui.fb,Vector2(2,-t+14+i*20),b.p[i],13,Color(TX,.85))
		else:
			var r:Rect2=b.r;r.position.y-=t;if r.end.y<0 or r.position.y>cr.size.y:continue
			ui.caixa(corpo,r,Color(OURO,.2) if b.m.eu else Color(1,1,1,.09),10);var c=cala!="" and cala==b.m.n and not b.m.eu
			ui.texto(corpo,ui.fb,r.position+Vector2(10,16),b.m.n,12.5,Color("ffe14d") if eh_amigo(b.m.n) else OURO);ui.texto(corpo,ui.fb,r.position+Vector2(17+ui.larg(ui.fb,b.m.n,12.5),16),"Silenciar?" if c else b.hh,11,Color("ff9a80") if c else Color(TX,.62))
			for i in b.ls.size():ui.texto(corpo,ui.fb,r.position+Vector2(10,33+i*18.5),b.ls[i],14,TX)
	if lim>0:var h=cr.size.y;var k=h/(h+lim);ui.caixa(corpo,Rect2(cr.size.x-3,(1-k)*h*(1-rol/lim),3,maxf(14,k*h)),Color(1,1,1,.3),1.5)
func eh_amigo(n:String)->bool:
	for a in am:if a.n==n:return true
	return false
