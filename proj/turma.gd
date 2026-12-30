class_name Turma extends Control
# amigos, grupo, morar junto, perfil e a pessoa escolhida com um toque (chegaAmigos, pintaAmigos, abrePerfil, pintaGrupo, pintaAlvo e abreMorar, em jogo.js). Na tela: o quadro de quem foi escolhido, o do grupo, o do pedido e o botão Adicionar. As janelas usam o desenho e o dedo de oficio.gd (jogo.cr), com este arquivo como dono
const AR=Color("ffe3ae");const TX=Color("fdf3e0");const PA=Color("04202c",.72)
var jogo;var PED:=[];var SEL=null;var PEDI:={};var CHAM:={};var GH:={};var li:=false;var conv:="";var hits:=[];var kP:="";var tQ:=0.0;var grAb:=0.0;var cer:="";var tCer:=0.0;var tPe:=-99999;var campo:=LineEdit.new();var tec:=0.0;var jan:="";var amv:="";var pf={};var moj=null;var REC=[];var de_:="";var est_:="";var rA:=Rect2()
# PED: quem pediu {id, n, g: grupo, m: morar, ate}. SEL: a pessoa escolhida (Gente.Par). GH: a vida e a coroa de cada um do grupo
func _init()->void:mouse_filter=Control.MOUSE_FILTER_IGNORE;set_anchors_preset(Control.PRESET_FULL_RECT);campo.max_length=14;campo.placeholder_text="apelido do amigo";campo.context_menu_enabled=false;campo.visible=false;campo.text_submitted.connect(func(_t):adiciona_nome())
func ui()->Interface:return jogo.ui
func limpa()->void:PED=[];SEL=null;PEDI={};CHAM={};GH={};li=false;grAb=0;REC=[];kP="";queue_redraw()
func GR()->Dictionary:return jogo.mp.GR
func ag()->int:return Time.get_ticks_msec()
func escreve()->bool:return campo.visible and campo.has_focus()
# ───────── do servidor
func recebe(t:String,d:Dictionary)->void:
	match t:
		"ams":
			conv=str(d.get("k","") if d.get("k") else "");PED=PED.filter(func(p):return p.g or p.m)+(d.get("p") if d.get("p") else []).map(func(p):return {"id":str(p.id),"n":Rede.limpa(str(p.n)),"g":false,"m":false,"ate":0})
			for a in ui().ch.am:PEDI.erase(a.n)
			if d.get("p"):pass
		"gr":
			li=bool(d.li) if d.get("li") else false;var m={};for a in(d.get("l") if d.get("l") else []):m[str(a.id)]={"h":int(a.get("h",100) if a.get("h")!=null else 100),"li":bool(a.li) if a.get("li") else false};CHAM.erase(Rede.limpa(str(a.n)))
			GH=m;if m.is_empty():grAb=0
		"gv":if GH.has(str(d.id)):GH[str(d.id)].h=int(d.h)
		"chg","mjc":
			var m=t=="mjc";var id=str(d.id);PED=[{"id":id,"n":Rede.limpa(str(d.n)),"g":not m,"m":m,"ate":ag()+(90000 if m else 60000)}]+PED.filter(func(q):return not(q.id==id and q.m==m and q.g!=m));jogo.som("chama")
		"pe":
			if ag()-tPe<6000 and jogo.estado=="jogo":tPe=-99999;pf=d;pf.n=Rede.limpa(str(d.n));de_="ami" if jan=="ami" and minha() else "";mostra("pf")
		"rec":REC=(d.get("l") if d.get("l") else []).map(recado).filter(func(x):return x!="")
	kP="";refaz()
func recado(r)->String:
	var g=func(o):return ", ".join(PackedStringArray((o.keys() if o is Dictionary else []).filter(func(k):return o[k]).map(func(k):return Coleta.nome(k,int(o[k])))))
	var q=Rede.limpa(str(r.get("q","")))
	if r.get("mu"):return "%s derrubou %d %s da sua muralha."%[q,int(r.mu),"trechos" if int(r.mu)>1 else "trecho"]
	if r.get("fj"):return "%s roubou da sua %s %s."%[q,{2:"bancada de carpinteiro",3:"bancada de pedra",4:"cozinha"}.get(int(r.fj),"forja"),g.call(r.g)]
	if r.get("mor"):return "Você não mora mais na ilha de %s. A sua ilha voltou ao mar, com tudo o que tinha."%Rede.limpa(str(r.mor))
	if r.get("afundou"):return "%s estava com o seu barco e ele afundou. Conserte na ponta do píer."%Rede.limpa(str(r.afundou))
	if r.get("caiu"):return "Você ficou tempo demais fora do ar longe de casa e a mochila se perdeu."
	if r.get("bi"):return "%s matou %s na sua ilha."%[q,str(r.bi)]
	if r.get("sa"):var n_:=int(r.sa);var r2_:Dictionary=r.duplicate();r2_.erase("sa");return ("%d árvores secaram sem água."%n_ if n_>1 else "Uma árvore secou sem água.")+(" "+recado(r2_) if r.get("fm") else "")
	if r.get("fm"):return "Morreram de fome ou sede: %s."%", ".join(PackedStringArray(r.fm.map(func(e):return "%d %s%s"%[int(e[1]),Coleta.T.GADO[int(e[0])].n,"s" if int(e[1])>1 else ""])))
	if r.get("ro"):return "%s roubou %s da sua ilha."%[q,str(r.ro)]
	if r.get("g") is Dictionary and q!="":return q+(" arrombou o baú do seu barco e levou " if r.get("bo") else " levou ")+g.call(r.g)+"."
	return ""
func responde(p:Dictionary,s:bool)->void:
	if p.m and s:moj={"p":p,"v":true};mostra("mor");return
	PED.erase(p);jogo.rd.manda({"a":"mj=" if p.m else "g=" if p.g else "=","id":p.id,"s":1 if s else 0});kP="";refaz()
func pede_perfil(n:String)->void:tPe=ag();jogo.rd.manda({"a":"pe","n":n})
# ───────── a pessoa escolhida: o ataque vai nela
func eh_am(n:String)->bool:return ui().ch.eh_amigo(n)
func escolhe(P)->void:SEL=P;kP="";if P:jogo.som("clique")
func pessoa_em(p:Vector2,folga:float):
	var cam:Camera3D=jogo.cam;var m=null;var md=1e9
	for P in jogo.gt.l.values():
		if not P.on or P.p==null or not P.p.visible or P.n=="":continue
		var d=Vector2(P.x-jogo.pos.x,P.z-jogo.pos.z).length();if d>90:continue
		var c:Vector3=P.p.position+Vector3(0,1,0);if cam.is_position_behind(c):continue
		var s=cam.unproject_position(c)/ui().esc;var alt=(cam.unproject_position(c-Vector3(0,.95,0))-cam.unproject_position(c+Vector3(0,.95,0))).length()/ui().esc;var q=Vector2((s.x-p.x)*1.3,s.y-p.y).length();if q<maxf(folga,alt*.7) and q+d<md:md=q+d;m=P
	return m
func toque(p:Vector2)->bool:
	var P=pessoa_em(p,34.0 if ui().toque else 26.0)
	if P==null:
		var a=animal_em(p,34.0 if ui().toque else 24.0);if a==null or a==BIC:return false
		SEL=null;BIC=a;kP="";jogo.som("clique");return true
	if P==SEL:return false
	escolhe(P);return true
# o animal tocado: o painel mostra a vida, a fome e a sede dele (Pasto)
var BIC=null
func animal_em(p:Vector2,folga:float):
	var cam:Camera3D=jogo.cam;var m=null;var md=1e9
	for a in jogo.gd.l.values():
		if a.es<0 or a.no==null or not a.no.visible or a.m>0:continue
		var d=Vector2(a.x-jogo.pos.x,a.z-jogo.pos.z).length();if d>26:continue
		var h:float=Gado.ALT[a.k]*a.te;var c:=Vector3(a.x,a.y+h*.6,a.z);if cam.is_position_behind(c):continue
		var s=cam.unproject_position(c)/ui().esc;var alt=(cam.unproject_position(c-Vector3(0,h*.6+.15,0))-cam.unproject_position(c+Vector3(0,h*.6+.15,0))).length()/ui().esc;var q=(s-p).length();if q<maxf(folga,alt*.6) and q+d<md:md=q+d;m=a
	return m
func proxima()->void:
	var l=jogo.gt.l.values().filter(func(P):return P.on and P.p and P.p.visible and P.n!="" and Vector2(P.x-jogo.pos.x,P.z-jogo.pos.z).length()<60);l.sort_custom(func(a,b):return Vector2(a.x-jogo.pos.x,a.z-jogo.pos.z).length()<Vector2(b.x-jogo.pos.x,b.z-jogo.pos.z).length());if l.size():escolhe(l[(l.find(SEL)+1)%l.size()])
func alvo(d:float):return SEL if SEL!=null and SEL.on and SEL.p and not SEL.n in jogo.grupo and not SEL.ini and SEL.modo!=1 and Vector2(SEL.x-jogo.pos.x,SEL.z-jogo.pos.z).length()<d else null
func na_ilha(x:float,z:float,I)->bool:return I!=null and I.m!=null and Vector2(x-I.x,z-I.z).length()<I.m.r*1.2
func pode_add()->bool:
	if SEL==null or jogo.br.bordo:return false
	var I=null;for q in jogo.M.L:if q.d is Dictionary and q.d.get("n") and Rede.limpa(str(q.d.n))==SEL.n:I=q
	return na_ilha(jogo.pos.x,jogo.pos.z,I) or jogo.minha>=0 and na_ilha(SEL.x,SEL.z,jogo.M.L[jogo.minha]) and Vector2(SEL.x-jogo.pos.x,SEL.z-jogo.pos.z).length()<38
func add_sel()->void:
	if SEL==null or eh_am(SEL.n) or PEDI.has(SEL.n) or not pode_add():return
	PEDI[SEL.n]=ag()+60000;jogo.rd.manda({"a":"+","o":SEL.id});kP=""
func chama_sel()->void:
	if SEL==null or SEL.n in jogo.grupo or CHAM.has(SEL.n) or GR().size()>2:return
	CHAM[SEL.n]=ag()+60000;jogo.rd.manda({"a":"g+","o":SEL.id});kP=""
# de quem é a ilha em que eu piso, se dá para pedir amizade
func dona_aqui()->String:
	var I=jogo.area;if SEL!=null or I==null or I.i==jogo.minha or jogo.br.bordo or not I.d is Dictionary or not I.d.get("n"):return ""
	var n=Rede.limpa(str(I.d.n));return "" if eh_am(n) else n
func add_ilha()->void:
	var n=dona_aqui();if n=="" or PEDI.has(n):return
	PEDI[n]=ag()+60000;jogo.rd.manda({"a":"+","i":jogo.area.i});kP=""
# ───────── cada quadro
func quadro(dt:float)->void:
	if BIC!=null and(SEL!=null or jogo.gd.l.get(BIC.id)!=BIC or BIC.es<0 or Vector2(BIC.x-jogo.pos.x,BIC.z-jogo.pos.z).length()>30):BIC=null
	if SEL!=null and(not SEL.on or not jogo.gt.l.has(SEL.id) or Vector2(SEL.x-jogo.pos.x,SEL.z-jogo.pos.z).length()>130):SEL=null
	if grAb>0:grAb-=dt
	if tCer>0:
		tCer-=dt;if tCer<=0:cer="";kP="";refaz()
	if minha():
		var t=DisplayServer.virtual_keyboard_get_height()/ui().esc if ui().toque and campo.has_focus() and DisplayServer.has_feature(DisplayServer.FEATURE_VIRTUAL_KEYBOARD) else 0.0;if absf(t-tec)>2:tec=t;jogo.cr.monta()
		if campo.visible:campo.position=Vector2(rA.position.x,rA.position.y-jogo.cr.rY)*ui().esc;campo.size=rA.size*ui().esc
	elif campo.visible:campo.visible=false;campo.release_focus()
	if REC.size() and jogo.estado=="jogo" and not jogo.carr and ui().tl=="jogo" and not ui().janela() and jogo.uT>4:mostra("rec")
	tQ-=dt;if tQ>0:return
	tQ=.12;var a=ag();for m in[PEDI,CHAM]:for k in m.keys():if m[k]<a:m.erase(k)
	PED=PED.filter(func(p):return p.ate==0 or p.ate>a);var on=ve();if visible!=on:visible=on;kP=""
	if PED.size()!=nPed:nPed=PED.size();ui().pai.queue_redraw()
	if not on:return
	var u=ui();var k=str([u.LW,u.LH,u.fmt,u.mc.liga(),PED.map(func(p):return p.n),PEDI.keys(),CHAM.keys(),cer,grAb>0,li,dona_aqui(),[BIC.id,BIC.es,BIC.ef,BIC.hp,BIC.lt,BIC.fi] if BIC else 0,[SEL.id,SEL.h,SEL.nv,SEL.n in jogo.grupo,eh_am(SEL.n),pode_add()] if SEL else 0,[roundi(jogo.hp),GR().values().map(func(g):return [g.n,g.m,GH.get(g.id,{}).get("h",0)]),jogo.marN] if GR().size() else 0]);if k!=kP:kP=k;queue_redraw()
func ve()->bool:return jogo.estado=="jogo" and ui().tl=="jogo" and not jogo.carr and jogo.vis==null and not ui().janela() and jogo.tst==null
func acha(p:Vector2):
	if not visible:return null
	for i in range(hits.size()-1,-1,-1):if hits[i].r.grow(3).has_point(p):return hits[i]
	return null
func toca(h:Dictionary)->void:
	if h.get("f"):jogo.som("clique");h.f.call();kP="";queue_redraw()
# ───────── o desenho na tela
func corta(f:Font,t:String,s:float,w:float)->String:
	if ui().larg(f,t,s)<=w:return t
	while t.length()>1 and ui().larg(f,t+"…",s)>w:t=t.substr(0,t.length()-1)
	return t+"…"
func bt(r:Rect2,t:String,e:int,f)->void:
	var u=ui();u.caixa(self,r,[Color(1,1,1,.07),Color("c93a20"),Color(1,1,1,.17),Color("f4744a")][e],9);var s=13.0;while u.larg(u.fb,t,s)>r.size.x-8 and s>8:s-=.5
	u.texto(self,u.fb,Vector2(r.get_center().x-u.larg(u.fb,t,s)/2,r.get_center().y+s*.36),t,s,Color("2a0a02") if e==3 else Color(TX,.5 if e==0 else 1.0));if f!=null:hits.append({"r":r,"f":f})
func barra(r:Rect2,k:float,c:Color)->void:var u=ui();u.caixa(self,r,Color("00161f",.7),r.size.y/2);if k>.02:u.caixa(self,Rect2(r.position,Vector2(maxf(r.size.y,r.size.x*clampf(k,0,1)),r.size.y)),c,r.size.y/2)
func alt_alvo()->float:return 0.0 if SEL==null and BIC==null or not visible else rS.size.y
var rS:=Rect2();var rP:=Rect2();var nPed:=0
# até onde vão os quadros do meio da tela: os avisos aparecem embaixo deles
func baixo()->float:return maxf(rS.end.y if(SEL!=null or BIC!=null) and rS.size.y>0 and ui().fmt!="pe" else 0.0,rP.end.y if PED.size() and visible and ui().fmt=="pc" else 0.0) if visible else 0.0
func _draw()->void:
	hits=[];if not ve():return
	var u=ui();if SEL!=null:_alvo(u)
	elif BIC!=null:_animal(u)
	else:rS=Rect2()
	var y:float=u.rT.end.y+6;var n=dona_aqui();if n!="":var t="Pedido enviado" if PEDI.has(n) else "Adicionar "+n;var w=minf(u.larg(u.fb,t,13)+24,170);bt(Rect2(clampf(u.rT.get_center().x-w/2,0,u.LW-w-6),y,w,32),t,0 if PEDI.has(n) else 3,null if PEDI.has(n) else add_ilha);y+=38
	if GR().size():_grupo(u,y)
	if PED.size():_pedido(u)
func _animal(u:Interface)->void:
	var pe=u.fmt=="pe";var pc=u.fmt=="pc";var w=270.0 if pc else minf(236,u.LW-150) if pe else clampf(u.LW-400,190,236);var x=6.0 if pe else u.LW/2-w/2;var y=36.0 if pc else maxf(142,u.E.vida.r.end.y+6) if pe else 27.0
	if pe and u.mc.liga():y+=132
	var a=BIC;var G=Coleta.T.GADO[a.k];var E=Pasto.estado(a);var fr=Pasto.frase(E[0],E[1]);var L=u.quebra(u.fb,fr,12.5,w-20);var h=84.0+L.size()*15;var mal=E[0]<=0 or E[1]<=0
	rS=Rect2(x,y,w,h);u.caixa(self,rS,Color("04202c",.86),12,Color("f0693f") if mal else Color("ffb44d") if E[0]<30 or E[1]<30 else Color("7fe07a"),2);hits.append({"r":rS,"f":null})
	var nm:String=Coleta.maiusc(str(G.fi if a.fi and G.get("fi") else G.n));u.texto(self,u.fb,Vector2(x+10,y+20),nm,15.5,AR)
	if a.lt>0 and not a.fi and G.get("da"):u.texto(self,u.fb,Vector2(x+17+u.larg(u.fb,nm,15.5),y+20),"%s: %d"%[G.da,a.lt],11.5,Color(TX,.8))
	var r=Rect2(x+w-36,y+4,30,26);u.caixa(self,r,Color(1,1,1,.14),8);u.poe_ico(self,"fechar",Rect2(r.get_center()-Vector2(7,7),Vector2(14,14)));hits.append({"r":r,"f":func():BIC=null})
	for i in 3:
		var v:int=E[[2,0,1][i]];var Y=y+34+i*16;u.texto(self,u.fb,Vector2(x+10,Y+9),["Vida","Fome","Sede"][i],12,TX);barra(Rect2(x+48,Y+1,w-98,8),v/100.0,Color(["e5442f","f0993f","3aa3dd"][i]));u.texto(self,u.fb,Vector2(x+w-42,Y+9),"%d%%"%v,12,TX)
	for i in L.size():u.texto(self,u.fb,Vector2(x+10,y+94+i*15),L[i],12.5,TX)
func _alvo(u:Interface)->void:
	var pe=u.fmt=="pe";var pc=u.fmt=="pc";var w=270.0 if pc else minf(236,u.LW-150) if pe else clampf(u.LW-400,190,236);var x=6.0 if pe else u.LW/2-w/2;var y=36.0 if pc else maxf(142,u.E.vida.r.end.y+6) if pe else 27.0;var g=SEL.n in jogo.grupo;var a=eh_am(SEL.n);var ch=CHAM.has(SEL.n);var ped=PEDI.has(SEL.n);var pd=pode_add()
	if pe and u.mc.liga():y+=132
	var B=[];if not a:B.append(["Pedido enviado" if ped else "Adicionar" if pd else "Adicionar: só na ilha",3 if pd and not ped else 0,add_sel if pd and not ped else null])
	if not g:var ch2=GR().size()>2;B.append(["Grupo cheio" if ch2 else "Convite enviado" if ch else "Chamar para o grupo" if w>250 or a else "+ Grupo",0 if ch or ch2 else 2,null if ch or ch2 else chama_sel])
	B.append(["Ver perfil",2,func():pede_perfil(SEL.n)]);var du=not pe and B.size()>1;var nl=ceili(B.size()/2.0) if B.size()>1 else 1;var h=52.0+nl*36
	rS=Rect2(x,y,w,h);var co=Color("62b0ff") if g else Color("ffe14d") if a else Color("f0693f");u.caixa(self,rS,PA,12,co,2);hits.append({"r":rS,"f":null})
	var t="nível %d"%SEL.nv+(" · grupo" if g else " · amigo" if a else " · iniciante" if SEL.ini else "");var nm=corta(u.fb,SEL.n,15.5,w-60);u.texto(self,u.fb,Vector2(x+10,y+20),nm,15.5,AR);u.texto(self,u.fb,Vector2(x+17+u.larg(u.fb,nm,15.5),y+20),corta(u.fb,t,11.5,w-60-u.larg(u.fb,nm,15.5)),11.5,Color(TX,.8))
	var r=Rect2(x+w-36,y+4,30,26);u.caixa(self,r,Color(1,1,1,.14),8);u.poe_ico(self,"fechar",Rect2(r.get_center()-Vector2(7,7),Vector2(14,14)));hits.append({"r":r,"f":func():SEL=null})
	barra(Rect2(x+10,y+33,w-58,8),SEL.h/100.0,Color("e5442f"));u.texto(self,u.fb,Vector2(x+w-42,y+41),"%d%%"%SEL.h,12,TX)
	for i in B.size():var wb=(w-26)/2.0 if B.size()>1 else w-20;var ul=B.size()%2==1 and i==B.size()-1;bt(Rect2(x+10+(i%2)*(wb+6),y+50+(i/2)*36,w-20 if ul else wb,31),B[i][0],B[i][1],B[i][2])
func _pedido(u:Interface)->void:
	var p=PED[0];var t=p.n+(" chamou você para morar junto" if p.m else " chamou você para o grupo" if p.g else " quer ser seu amigo");var L=u.quebra(u.fb,t,14.5,minf(u.LW-60,330));var w=190.0;for l in L:w=maxf(w,u.larg(u.fb,l,14.5))
	w+=30;var h=L.size()*19+58.0;var y=128.0 if u.fmt=="pc" else u.LH*(.36 if u.fmt=="pe" else .34);var r=Rect2(u.LW/2-w/2,y,w,h);if u.fmt=="pc" and SEL!=null:r.position.y=rS.end.y+8
	if u.fmt=="pe" and u.ch.visible:r.position.y=maxf(y,u.ch.ret().end.y+8)
	rP=r;u.caixa(self,r,Color("04202c",.86),13,Color("ffe14d"),2);hits.append({"r":r,"f":null});for i in L.size():u.texto(self,u.fb,Vector2(u.LW/2-u.larg(u.fb,L[i],14.5)/2,r.position.y+22+i*19),L[i],14.5,TX)
	var wb=(w-34)/2;var s=["Aceitar","Recusar"] if u.toque else["Aceitar (Y)","Recusar (N)"];for i in 2:bt(Rect2(r.position.x+12+i*(wb+10),r.end.y-46,wb,36),s[i],3-i,func():responde(p,i==0))
func _grupo(u:Interface,yT:float)->void:
	var ab=grAb>0;var g=GR().values();var pe=u.fmt=="pe";var pc=u.fmt=="pc";var w=(210.0 if pc else 200.0) if ab else 206.0 if pc else 96.0 if pe else 92.0;var x=10.0 if pc else u.LW-5-w if pe else 149.0;var y=u.E.vida.r.end.y+6 if pc else yT if pe else 5.0;if pc and u.mc.liga():y+=138
	var nc=2 if pc and not ab else 1;var hl=42.0 if ab else 21.0;var M=[{"n":"Você","m":jogo.marN,"h":100.0*jogo.hp/jogo.co.vida_max(),"li":li,"eu":true}];for a in g:var q=GH.get(a.id,{"h":100,"li":false});M.append({"n":a.n,"m":a.m,"h":q.h if a.m else 0,"li":q.li,"id":a.id})
	var h=(22.0 if ab else 6.0)+ceili(M.size()/float(nc))*hl+(40.0 if ab else 3.0);var r=Rect2(x,y,w,h);u.caixa(self,r,Color("04202c",.94) if ab else PA,12,Color("62b0ff",.35));hits.append({"r":r,"f":func():grAb=0.0 if grAb>0 else 9.0})
	if ab:u.texto(self,u.fb,Vector2(x+9,y+16),"Grupo",12,AR);var t="%d de 4"%M.size();u.texto(self,u.fb,Vector2(x+w-9-u.larg(u.fb,t,11),y+16),t,11,Color(TX,.7));y+=16
	var wc=(w-18-(nc-1)*11)/nc
	for i in M.size():
		var a=M[i];var X=x+9+(i%nc)*(wc+11);var Y=y+4+(i/nc)*hl;var lo=a.m!=jogo.marN;var op=1.0 if a.m else .45;var wn=wc-(82 if ab and li and not a.has("eu") else 0);var cx=X;if a.li:u.poe_ico(self,"coroa",Rect2(X,Y+1,13,13),op);cx+=16
		u.texto(self,u.fb,Vector2(cx,Y+11.5),corta(u.fb,a.n,12.0 if pc or ab else 11.0,wn-(cx-X)),12.0 if pc or ab else 11.0,Color(Color("d9c8a6") if lo else Color("9fd2ff"),op));barra(Rect2(X,Y+14.5,wn,5 if pc or ab else 4),a.h/100.0,Color("62b0ff",op))
		if ab and not a.has("eu"):
			u.texto(self,u.fr,Vector2(X,Y+33),"neste mar" if a.m==jogo.marN else "em outro mar" if a.m else "fora do jogo",11,Color(TX,.75))
			if li:var k="gx"+a.id;bt(Rect2(x+w-9-76,Y+3,76,30),"Certeza?" if cer==k else "Remover",1 if cer==k else 2,func():grAb=9.0;dois(k,func():jogo.rd.manda({"a":"gx","c":a.id})))
	if ab:bt(Rect2(x+9,r.end.y-38,w-18,31),"Sair mesmo?" if cer=="g-" else "Sair do grupo",1 if cer=="g-" else 2,func():grAb=9.0;dois("g-",func():grAb=0;jogo.rd.manda({"a":"g-"})))
# o que não tem volta pede um segundo toque
func dois(k:String,f:Callable)->void:
	if cer==k:cer="";tCer=0;f.call()
	else:cer=k;tCer=5.0
# ───────── as janelas (desenhadas por oficio.gd): ami, pf (perfil), mor (morar junto), rec (o que aconteceu com a pessoa fora)
func minha()->bool:return jogo.cr.ab and jogo.cr.dono==self
func abre(id:="")->void:
	if jogo.estado!="jogo" or jogo.carr or ui().janela() and not minha():return
	var am=ui().ch.am;amv="" if PED.size() or am.is_empty() else id if id!="" else amv if am.any(func(a):return a.id==amv) else am[0].id;mostra("ami")
func mostra(j:String)->void:
	if j!="rec" and ui().janela() and not minha():return
	jan=j;cer="";campo.release_focus();campo.visible=false;jogo.cr.mostra(janela_v(),self)
func refaz()->void:if minha():jogo.cr.mostra(janela_v(),self)
func janela_v()->Dictionary:
	var t={"ami":"Amigos","pf":"Perfil","rec":"Enquanto você estava fora"}.get(jan,"");if jan=="mor":t="Morar na ilha de %s?"%moj.p.n if moj.v else "Chamar %s para morar com você?"%moj.p.n
	return {"tela":"tu","t":t,"a":jan+amv+str(pf.get("n","")),"w":560.0 if jan!="ami" else 640.0}
func fechou()->void:
	campo.release_focus();campo.visible=false;REC=[];var v=de_ if jan=="pf" else "ami" if jan=="mor" and moj and not moj.v else "";de_="";moj=null;tec=0;if v!="":abre(amv)
var o:Oficio;var y:=0.0;var W:=0.0;var L:=[]
func alt(w:float)->float:o=jogo.cr;L=[];W=w-4;y=0;mede=true;_faz();mede=false;return y
var mede:=false
func monta(of:Oficio,q:Rect2)->void:o=of;L=of.rl;W=q.size.x-4;y=0;of.rol=q;_faz();of.rH=y
func _faz()->void:
	match jan:
		"ami":_ami()
		"pf":_pf()
		"mor":_mor()
		"rec":for t in REC:txt("• "+t,14.5,Color(TX,.95));y+=6
	if jan=="rec":y+=6;fila([["Continuar",3,["fecha"]]])
func txt(t:String,z:float,c:=Color(TX,.88))->void:y=o.tex(L,ui().fr,t,z,Vector2(2,y),W-4,c)
func tit(t:String)->void:y+=10;y=o.tex(L,ui().ft,t,18.0,Vector2(2,y),W,AR)+5
func fila(bs:Array)->void:
	var x=0.0;for b in bs:
		var w=minf(W,ui().larg(ui().fb,b[0],14.5)+30);if x+w>W and x>0:x=0;y+=46
		L.append({"tp":"bc","r":Rect2(x,y,w,39),"l":[b[0]],"cu":[],"nc":0,"e":b[1],"ac":b[2],"nao":""});x+=w+8
	y+=47
func du(k:String,t:String,t2:String,a:Array)->Array:return [t2 if cer==k else t,3 if cer==k else 2,["dois",k]+a]
func linha(n:String,s:String,bs:=[])->void:
	var u=ui();var wb=0.0;for b in bs:wb+=u.larg(u.fb,b[0],14)+34
	var baixo=wb>W*.52;var wt=W-20-(0.0 if baixo else wb);var i0=L.size();var Y=y;y=o.tex(L,u.fb,n,15.5,Vector2(12,y+7),wt,TX,1);y=o.tex(L,u.fr,s,12.5,Vector2(12,y),wt,Color(TX,.78),2)+7;var x=12.0;var hb=35.0;var yb=y if baixo else Y+(y-Y-hb)/2;if not baixo:
		if y-Y<47:y=Y+47;yb=Y+6
		x=W-wb+6
	for b in bs:var w=u.larg(u.fb,b[0],14)+28;L.append({"tp":"bc","r":Rect2(x,yb,w,hb),"l":[b[0]],"cu":[],"nc":0,"e":b[1],"ac":b[2],"nao":""});x+=w+6
	if baixo:y+=hb+8
	L.insert(i0,{"tp":"cx","r":Rect2(0,Y,W,y-Y),"c":Color(1,1,1,.08),"ra":12.0});y+=6
func estado(m:int)->String:return "neste mar" if m==jogo.marN else "em outro mar" if m else "fora do jogo"
func _ami()->void:
	var u=ui();var am=u.ch.am;var x=0.0;var hx=38.0
	for a in am+[{"id":"","n":"+ Adicionar"+(" (%d)"%PED.size() if PED.size() else ""),"m":-1}]:
		var w=u.larg(u.fb,a.n,14.5)+(24 if a.id=="" else 40);if x+w>W and x>0:x=0;y+=hx+7
		L.append({"tp":"am","r":Rect2(x,y,w,hx),"t":a.n,"on":amv==a.id,"ol":a.m,"ac":["am",a.id]});x+=w+7
	y+=hx+9;var A=null;for a in am:if a.id==amv:A=a
	var cv=A==null
	if A==null:
		for p in PED:linha(p.n,"chamou você para morar junto" if p.m else "chamou você para o grupo" if p.g else "quer ser seu amigo",[["Aceitar",3,["sim",p.id,p.g,p.m]],["Recusar",2,["nao",p.id,p.g,p.m]]])
		var pq=W<430;var wa=W if pq else W-124;if not mede:rA=Rect2(2,y,wa-2,42);estilo();campo.visible=true
		L.append({"tp":"cx","r":Rect2(2,y,wa-2,42),"c":Color(0,0,0,0),"ra":12.0,"ac":["campo"]});if pq:y+=49;L.append({"tp":"bc","r":Rect2(0,y,W/2-4,40),"l":["Adicionar"],"cu":[],"nc":0,"e":3,"ac":["add"],"nao":""});L.append({"tp":"bc","r":Rect2(W/2+4,y,W/2-4,40),"l":["Convidar amigo"],"cu":[],"nc":0,"e":2,"ac":["conv"],"nao":""});y+=48
		else:L.append({"tp":"bc","r":Rect2(W-116,y,116,42),"l":["Adicionar"],"cu":[],"nc":0,"e":3,"ac":["add"],"nao":""});y+=50;fila([["Convidar amigo",2,["conv"]]])
		txt("A pessoa recebe um pedido e precisa aceitar. O link de convite serve para quem ainda não joga.",13.0)
	else:
		if not mede:campo.visible=false
		txt("Está neste mar: siga a bolinha amarela no mapa." if A.m==jogo.marN else "Está em outro mar." if A.m else "Está fora do jogo.",14.0);y+=7;var B=[];var mr=jogo.J.get("mr");var I=null;for q in jogo.M.L:if q.d is Dictionary and q.d.get("n") and Rede.limpa(str(q.d.n))==A.n:I=q
		if A.m:B.append(["Conversar",3,["fala",A.id]])
		if A.m and A.m!=jogo.marN:B.append(["Ir para o mar dele",2,["mar",A.id]])
		elif A.m and I!=null and jogo.minha>=0 and not mr is Dictionary and Vector2(I.x-jogo.M.L[jogo.minha].x,I.z-jogo.M.L[jogo.minha].z).length()>300:B.append(["Levar minha ilha para perto dele",2,["mar",A.id]])
		if A.m==jogo.marN and not(mr is Dictionary and(mr.get("d") or mr.get("l",[]).any(func(e):return str(e[0])==A.id))):B.append(["Chamar para morar comigo",2,["mora",A.id,A.n]])
		B.append(["Ver perfil",2,["perfil",A.n]]);B.append(du("-"+A.id,"Desfazer amizade","Desfazer mesmo?",["desfaz",A.id]));fila(B)
	tit("Grupo");var g=GR().values();if g.is_empty():txt("Toque em uma pessoa e escolha “Chamar para o grupo”. Cabem até 4, e ninguém do grupo se machuca. Quem chama é o líder.",13.5)
	for a in g:linha(a.n+(" (líder)" if GH.get(a.id,{}).get("li") else ""),estado(a.m),[du("gx"+a.id,"Remover","Remover mesmo?",["gx",a.id])] if li else [])
	if g.size():fila([du("g-","Sair do grupo","Sair mesmo?",["g-"])])
	tit("Morar junto");var m=jogo.J.get("mr");if not m is Dictionary:txt("Com 2 camas ou mais, a sua ilha recebe moradores: até 4 pessoas, com tudo compartilhado. Toque em um amigo que esteja na sua ilha e escolha “Chamar para morar comigo”.",13.5)
	else:
		var eu=str(jogo.J.get("n",""));var l=m.get("l",[]);for i in l.size():
			var e=l[i];var me=str(e[1])==eu;linha(Rede.limpa(str(e[1]))+(" (você)" if me else ""),("dono da ilha" if i==0 else "mora aqui")+("" if me else ", jogando agora" if e.size()>2 and e[2] else ", fora do jogo"),[du("mj"+str(e[0]),"Pedir para sair","Pedir mesmo?",["mj-",str(e[0])])] if not m.get("d") and not me else [])
		if m.get("d"):fila([du("mj-","Sair desta ilha","Sair mesmo? A sua ilha volta ao mapa",["mj-",""])])
		else:var v=int(m.get("v",0) if m.get("v") else 0);txt("Cabe mais %s."%("uma pessoa" if v==1 else "%d pessoas"%v) if v else "A ilha está cheia." if l.size()>3 else "Para chamar mais alguém, faça outra cama.",13.5)
	var n=u.ch.mudos.size();if n:y+=8;fila([["Voltar a ouvir %d %s"%[n,"pessoa silenciada" if n==1 else "pessoas silenciadas"],2,["mudos"]]])
func _pf()->void:
	var u=ui();var d=pf;var am=d.get("id")!=null and str(d.id)!="";var on=int(d.get("on",0));var eu=int(d.get("eu",0) if d.get("eu") else 0);var s=[];if eu:s.append("Você")
	elif am:s.append("Amigo")
	if d.get("gr") and d.gr:s.append("No seu grupo")
	s.append("Jogando neste mar" if on==2 else "Jogando em outro mar" if on else "Fora do jogo");if d.get("ini") and d.ini:s.append("Iniciante")
	var k=74.0;L.append({"tp":"ret","r":Rect2(2,y+2,k,k),"fe":1 if d.get("fe") else 0,"vi":Pessoa.vis_ok(d.get("vi"),clampi(int(d.get("s",0)),0,3)),"s":clampi(int(d.get("s",0)),0,3)});var y0=y;y=o.tex(L,u.ft,d.n,25.0,Vector2(k+16,y+10),W-k-16,AR,1);y=o.tex(L,u.fb," · ".join(PackedStringArray(s)),13.5,Vector2(k+16,y+2),W-k-16,Color("8ff0b4") if on else Color(TX,.85));y=maxf(y,y0+k+4)+10
	var C=[["Nível",str(int(d.get("v",1)))],["Poder",str(int(d.get("po",0)))],["Saques",str(int(d.get("sq",0)))],["Derrotas",str(int(d.get("mo",0)))],["Construções","%d de 60"%int(d.get("ob",0))],["Peças da casa",str(int(d.get("cs",0)))]];var nc=6 if u.fmt=="deitado" and W>500 else 3;var w=(W-8*(nc-1))/nc
	for i in 6:var r=Rect2((i%nc)*(w+8),y+(i/nc)*56,w,49);L.append({"tp":"cx","r":r,"c":Color(1,1,1,.08),"ra":12.0});o.tex(L,u.fr,corta(u.fr,C[i][0],12.0,w-14),12.0,r.position+Vector2(9,6),w-12,Color(TX,.8),1);o.tex(L,u.ft,C[i][1],18.0,r.position+Vector2(9,22),w-12,AR,1)
	y+=ceili(6.0/nc)*56+2;var q=Time.get_datetime_dict_from_unix_time(int(float(d.get("em",0))/1000)-10800);txt("Joga desde %02d/%02d/%d."%[q.day,q.month,q.year],13.0);y+=9;if eu:return
	var B=[];if am and on:B.append(["Mandar mensagem",3,["fala",str(d.id)]])
	if not am:var pd=bool(d.pd) if d.get("pd") else false;B.append(["Pedido enviado",0,null] if pd else["Adicionar amigo",3,["pfadd"]])
	if not d.get("gr") and on and(d.get("i")!=null or am):B.append(["Convite enviado",0,null] if d.get("cv_") else["Chamar para o grupo",2,["pfgr"]])
	B.append(["Voltar a ouvir" if u.ch.mudos.has(d.n) else "Silenciar no chat",2,["pfmudo"]]);fila(B)
func _mor()->void:
	var u=ui();var n=moj.p.n;var i0=L.size();var Y=y;y=o.tex(L,u.fb,"Cuidado: só more com quem você confia",16.0,Vector2(16,y+11),W-28,Color("ffc2ae"));y=o.tex(L,u.fr,"Tudo na ilha é de todos: %s e quem mais morar lá usam o mesmo baú, a mesma casa e os mesmos animais."%n if moj.v else "%s vai poder pegar tudo do baú, mexer na casa e levar os animais. O que for levado não volta."%n,14.5,Vector2(16,y+3),W-28,TX)+11;L.insert(i0,{"tp":"cx","r":Rect2(5,Y,W-5,y-Y),"c":Color("43302f"),"ra":12.0});L.insert(i0,{"tp":"cx","r":Rect2(0,Y,30,y-Y),"c":Color("ff6b4a"),"ra":12.0});y+=10
	for t in(["A sua ilha sai do mapa e fica guardada, com tudo o que tem nela","Só vai com você o que está na mochila e no barco","Quando você sair de lá, a sua ilha volta, igual"] if moj.v else["Cada morador precisa de uma cama. A ilha cresce, e os limites dobram: plantação, animais e o resto","Quando alguém sai, os limites voltam, e o que passar deles vira material no baú","A pessoa precisa estar em pé na sua ilha","Você pode pedir para ela sair quando quiser"]):txt("• "+t,14.0);y+=4
	y+=9;fila([["Confio, quero morar lá" if moj.v else "Confio, chamar",3,["mjs"]],["Não quero" if moj.v else "Voltar",2,["mjn"]]])
func estilo()->void:
	var e=ui().esc;var k_=str(e);if est_==k_:return
	est_=k_;for k in["normal","focus"]:var s=StyleBoxFlat.new();s.bg_color=Color("00161f",.6);s.set_corner_radius_all(int(12*e));s.border_color=Color("4fd8d0") if k=="focus" else Color(1,1,1,.25);s.set_border_width_all(maxi(1,int(2*e)));s.content_margin_left=12*e;s.content_margin_right=12*e;campo.add_theme_stylebox_override(k,s)
	campo.add_theme_font_override("font",ui().fb);campo.add_theme_font_size_override("font_size",int(16*e));campo.add_theme_color_override("font_color",TX);campo.add_theme_color_override("caret_color",AR);campo.add_theme_color_override("font_placeholder_color",Color(TX,.5))
func adiciona_nome()->void:
	var n=Rede.limpa(campo.text);if n=="":jogo.som("erro");return
	jogo.rd.manda({"a":"+n","n":n});campo.text="";campo.release_focus();jogo.cr.fecha()
func pedido(a:Array):
	for p in PED:if p.id==a[1] and p.g==a[2] and p.m==a[3]:return p
	return null
func ac(a:Array)->void:
	var rd=jogo.rd;var ch=ui().ch;if a[0]!="campo" and a[0]!="fecha":jogo.som("clique")
	if a[0]!="campo" and campo.has_focus():campo.release_focus()
	match str(a[0]):
		"fecha":jogo.cr.fecha();return
		"dois":
			if cer!=a[1]:cer=a[1];tCer=5.0
			else:cer="";tCer=0;ac(a.slice(2));return
		"am":amv=a[1];campo.text=""
		"campo":
			if ui().toque and campo.has_focus():campo.unedit()
			campo.grab_focus();campo.edit();return
		"add":adiciona_nome();return
		"conv":DisplayServer.clipboard_set("%s/?mar=%s&c=%s"%[rd.site,str(jogo.J.get("n","")).uri_encode(),conv]);ui().avisa("Link copiado","Cole na conversa do seu amigo. O convite vale 7 dias.",3.0)
		"sim","nao":
			var p=pedido(a);if p!=null:responde(p,a[0]=="sim")
			if jan=="mor":return
		"fala":ch.canal="a";ch.parc=a[1];de_="";jogo.cr.fecha();ch.abre();ch.canal="a";ch.parc=a[1];ch.muda();return
		"mar":rd.manda({"a":"mm","id":a[1]});jogo.cr.fecha();return
		"mora":moj={"p":{"id":a[1],"n":a[2]},"v":false};mostra("mor");return
		"perfil":pede_perfil(a[1]);return
		"desfaz":rd.manda({"a":"-","id":a[1]});ch.am=ch.am.filter(func(q):return q.id!=a[1]);amv="" if ch.am.is_empty() else ch.am[0].id
		"gx":rd.manda({"a":"gx","c":a[1]})
		"g-":rd.manda({"a":"g-"})
		"mj-":rd.manda({"a":"mj-","id":a[1]} if a[1]!="" else {"a":"mj-"})
		"mudos":ch.mudos={};ch.grava();ch.muda()
		"mjs":
			var p=moj.p;if moj.v:PED.erase(p);rd.manda({"a":"mj=","id":p.id,"s":1})
			else:rd.manda({"a":"mj","id":p.id})
			moj=null;jogo.cr.fecha();return
		"mjn":jogo.cr.fecha();return
		"pfadd":rd.manda({"a":"+n","n":pf.n});pf.pd=1
		"pfgr":rd.manda({"a":"g+","o":int(pf.i)} if pf.get("i")!=null else {"a":"g+","c":str(pf.id)});pf.cv_=1
		"pfmudo":
			if ch.mudos.has(pf.n):ch.mudos.erase(pf.n)
			else:ch.mudos[pf.n]=1
			ch.grava();ch.muda()
	refaz()
