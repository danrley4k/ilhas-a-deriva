class_name Robo extends Node
# o botão Auto: luta, coleta, bebe e come sozinho, pelas mesmas funções dos botões; o servidor confere tudo igual (roboL e robo, no navegador).
# Andar com o direcional pausa um instante. Nunca ataca gente nem corta nada na ilha de outro. Desliga ao cair, no barco e quando a maré vai cobrir a ilha.
# Diferente do navegador: não vai atrás do que a muralha, a cerca ou a parede separam de quem anda
var jogo
var on:=false
var t:=0.0;var pausa:=0.0;var proxC:=0.0;var proxA:=0.0;var proxN:=0.0
var lg:=false;var nd:=false;var lotou:=false
var ig:={}        # o que não deu certo e só tenta de novo depois: nome → hora em que volta a valer
var al:={}        # o que está fazendo agora: o bicho, ou a árvore ou pedra
var ir=null       # o andar que ele mesmo pediu
var ult:="";var vz:=0
static func hora()->float:return Time.get_ticks_msec()/1000.0
func liga(v:bool,tit:="Auto desligado",sub:="")->void:
	if v==on:return
	if v:
		if jogo.estado!="jogo" or jogo.so.caido():return
		var b=jogo.br
		if b.bordo or b.pil!=null or jogo.cn.M:jogo.ui.avisa("Auto é para usar em terra","Largue o leme primeiro.",2.2);return
		on=true;t=0.0;pausa=0.0;proxC=0.0;proxA=0.0;proxN=0.0;lg=false;nd=false;lotou=false;ig={};al={};ir=null;ult="";vz=0
		jogo.ui.avisa("Auto ligado","Luta, coleta, bebe e come sozinho. Andar com o direcional pausa.",3.2)
	else:
		para();on=false;al={}
		if tit!="":jogo.ui.avisa(tit,sub,3.4 if sub!="" else 1.4)
	jogo.som("clique");jogo.ui.pai.queue_redraw()
# com uma janela aberta, segue coletando: menos nas que pedem ficar perto de alguma coisa (baú, bancada, loja, forja, um recado) e em Criar dentro da própria ilha.
# Caixa e mochila caída esperam a janela fechar: abri-las trocaria a janela da pessoa
var jan:=false
func segue(I)->bool:
	if jogo.ui.pn.modo!="" and not jogo.ui.pn.modo in["cfg","rank","res","atz"]:return false
	if jogo.mo.ab and not jogo.mo.so():return false
	if jogo.cr.ab and jogo.cr.dono==null:      # com dono: amigos, perfil e missões (turma.gd)
		var tela:=str(jogo.cr.v.get("tela",""));if tela!="aj" and(tela!="livro" or I!=null and I.i==jogo.minha):return false
	return true
func para()->void:
	if ir!=null and is_same(jogo.br.ir,ir):jogo.br.ir=null
	ir=null
# anda até o lugar e faz (o mesmo que tocar no botão da ação)
func usa(onde:Callable,a:float,f:Callable)->void:
	jogo.br.usa({"p":onde,"a":a,"f":f});ir=jogo.br.ir
func vai(onde:Callable,a:float)->void:usa(onde,a,func():pass)
# o servidor avisou que esta pessoa acertou a planta ou a pedra: está andando
func acertou(I,k:int)->void:
	if al.has("n") and al.n.I==I and al.n.k==k:al.t=hora()
func _tecla()->bool:
	if jogo.ui.ch.escreve():return false
	for c in[KEY_W,KEY_A,KEY_S,KEY_D,KEY_UP,KEY_DOWN,KEY_LEFT,KEY_RIGHT]:
		if Input.is_physical_key_pressed(c):return true
	return false
func _process(dt:float)->void:
	if not on:return
	var b=jogo.br
	if jogo.estado=="ini":liga(false,"");return
	if jogo.so.caido() or b.bordo or b.pil!=null or jogo.cn.M:liga(false);return
	if jogo.estado!="jogo" or jogo.J.is_empty() or jogo.carr:return
	var ag:=hora()
	if jogo.ui.joy.length()>.1 or _tecla():pausa=ag+1.4;ir=null;al={};return
	t-=dt
	if t>0 or ag<pausa or jogo.ct.on() or jogo.arq.M!=null or b.sb!=null or jogo.psc.c!=null or jogo.exa!=null:return
	t=.16;jan=jogo.ui.janela()
	if b.ir!=null and not is_same(b.ir,ir):return      # o que a pessoa tocou vem primeiro
	var co=jogo.co;var p:Vector3=jogo.pos;var I=jogo.M.ilha(p.x,p.z,1.6)
	if I and I.est==1 and I.id>=0:
		var T_=float(jogo.mp.mol(I.id).get("T",0))
		if T_>0 and T_-I.t<45:jogo.som("alerta");liga(false,"A maré está cobrindo a ilha","O Auto parou: volte para o barco.");return
	# 1. beber e comer
	if ag>proxC:
		if jogo.sede<55 and co.F().get("cantil") and co.conta("cantil")>0:co.bebe();proxC=ag+2.6
		else:
			var k:=comida()
			if k!="":co.come(k);proxC=ag+(1.3 if jogo.hp<co.vida_max()*.6 else 2.6)
			elif (jogo.sede<20 or jogo.fome<20 or jogo.hp<co.vida_max()*.3) and ag>proxA:
				proxA=ag+25.0;jogo.som("alerta")
				jogo.ui.avisa("Vida baixa!" if jogo.hp<co.vida_max()*.3 else "Você está com sede" if jogo.sede<20 else "Você está com fome","O Auto não achou "+("água" if jogo.sede<20 else "comida")+" na mochila.",2.8)
	# caiu na água: volta para a areia
	if jogo.nada:
		if I and b.ir==null:
			var k_:=minf(1,I.m.r*.6/maxf(1.0,Vector2(p.x-I.x,p.z-I.z).length()))
			var q:=Vector2(I.x+(p.x-I.x)*k_,I.z+(p.z-I.z)*k_);vai(func():return q,1.5)
		return
	# 2. o bicho ou pirata mais perto; quem atira conta de mais longe
	if _luta(ag):return
	if al.has("m"):al={};para()
	# 3. coletar
	if co.usados()>=co.cabe():
		if not lotou:lotou=true;para();al={};jogo.ui.avisa("Mochila cheia","O Auto agora só luta. Guarde as coisas no baú.",3.2)
		return
	lotou=false
	if jan and not segue(I) or b.ir!=null or co.cd>0 or jogo.golpe>=0 or jogo.pega>=0:return
	if al.has("n"):
		var n=al.n
		if n.k>=n.I.vivo.size() or not n.I.vivo[n.k]:al={}
		elif ag-al.t>7:ig[al.nome]=ag+60;al={}
		else:_corta(n);return
	_escolhe_coisa(ag,I)
func _luta(ag:float)->bool:
	var p:Vector3=jogo.pos;var co=jogo.co;var m=null;var md:=1e9;var nome:="";var pirata:=false;var raio:=.4
	for pi_ in[false,true]:
		var L:Dictionary=jogo.pi.l if pi_ else jogo.fr.l
		for e in L.values():
			if pi_:
				if e.cai>0 or e.y>1e8:continue
			elif e.cai or e.esc or not e.tem or e.F.get("mol"):continue
			var r:float=float(e.F.r)*(1.0 if pi_ else float(e.tam));var n_:String=("P%d" if pi_ else "F%d")%e.id
			if float(ig.get(n_,0.0))>ag or absf(e.y-p.y)>3.2:continue
			var d:float=Vector2(e.x-p.x,e.z-p.z).length()-r
			if d<(15.0 if e.F.get("longe") else 9.0) and d<md and jogo.M.alt(e.x,e.z)>-.8 and jogo.cvn.ve_em(e.x,e.z) and not parede(e.x,e.z):md=d;m=e;nome=n_;pirata=pi_;raio=r
	if m==null:return false
	if al.get("nome","")!=nome:al={"nome":nome,"m":true,"hp":m.hp,"t":ag};para();mao()
	if al.hp!=m.hp:al.hp=m.hp;al.t=ag
	if ag-al.t>12:ig[nome]=ag+9;para();al={};return true
	var D:=Vector2(m.x-p.x,m.z-p.z).length();var arco:bool=co.esp=="arco"
	var alc:float=Arco.ALC*.7 if arco else raio+1.3
	if D<=alc:
		para()
		if co.cd<=0 and jogo.golpe<0:
			if arco:jogo.arq.puxa({"arq":{"a":"ar","i":m.i,"e":m.id},"o":m},atan2(m.x-p.x,m.z-p.z),1.02)
			else:co.bate(null,null,{"e":m,"pi":pirata,"x":m.x,"z":m.z,"r":raio})
	elif jogo.br.ir==null:
		var L:Dictionary=jogo.pi.l if pirata else jogo.fr.l;var id=m.id;var o=m
		vai(func():return Vector2(o.x,o.z) if is_same(L.get(id),o) and not o.cai else Vector2.INF,maxf(.6,alc-.3))
	return true
# com a vara, a enxada ou a pá na mão (ou o arco sem flecha), volta para a melhor arma
func mao()->void:
	var co=jogo.co
	if co.esp=="vara" or co.esp=="arco" and jogo.arq.n_fl()<=0 or co.arma() in["enxada","pa"]:co.esp="";co.MAO="";co.guarda();co.arruma()
func comida()->String:
	var co=jogo.co;var C:Dictionary=co.T.COME;var l:=[]
	for k in C:if co.inv(k)>0:l.append(k)
	if l.is_empty():return ""
	var mx:float=co.vida_max()
	if jogo.sede<45:
		var k:=_melhor(l,func(x):return float(C[x].s));if float(C[k].s)>=20:return k
	if jogo.hp<mx*.6:
		var k:=_melhor(l,func(x):return float(C[x].v));if float(C[k].v)>=float(co.T.CURA):return k
	if jogo.fome<50:return _melhor(l,func(x):return -absf(100.0-jogo.fome-float(C[x].f)))
	return ""
static func _melhor(l:Array,f:Callable)->String:
	var m:String=str(l[0])
	for k in l:if f.call(k)>f.call(m):m=str(k)
	return m
func _corta(n:Dictionary)->void:
	var co=jogo.co;var o=co.de(n.I,n.k)
	usa(co.lugar(o.x,o.z),1.0 if o.t=="arbusto" else o.r*.85+.75,co.bate.bind(o))
# o que há para pegar, abrir, colher, cortar ou minerar: primeiro até 24 m, depois até 70 m
func _escolhe_coisa(ag:float,I)->void:
	if ag<proxN:return
	var co=jogo.co;var p:Vector3=jogo.pos;var longe:=70.0 if lg else 24.0
	var dele:bool=I!=null and I.d is Dictionary and I.d.get("n")!=null and not co.nossa(I)
	var c:=[]      # [custo, nome, x, z, tipo, dado]
	for o in([] if jan else co.BOL.values()):
		# o que a própria pessoa largou e as mochilas com equipamento (menos um equipamento solto) ficam
		if o.get("eu",false) or o.eq.size() and not(o.eq.size()==1 and o.l.is_empty()):continue
		var q:=Vector2(o.x-p.x,o.z-p.z).length();if q<longe and absf(o.y-p.y)<2.6:c.append([q-(6.0 if o.cx else 3.0),"b%d"%o.id,o.x,o.z,"b",o])
	if I and I.m and not dele:
		if not jan and(I.sink<1.2 or I.m.get("cava",false)):
			for o in I.cxs:
				if o.ab or o.get("tr",false) and jogo.cvn.guardiao() or I.altura(I.x+o.x,I.z+o.z)-I.sink<-1.2:continue
				var x:float=I.x+o.x;var z:float=I.z+o.z;var q:=Vector2(x-p.x,z-p.z).length();if q<longe:c.append([q-6.0,"c%d_%d"%[I.i,o.i],x,z,"c",o])
		var minha:bool=I.i==jogo.minha
		if minha or I.d is Dictionary and I.d.get("n") and jogo.br.perto_grupo(Rede.limpa(str(I.d.n))):
			for o in I.co:
				if o[1]!="arado":continue
				var x:float=I.x+float(o[2]);var z:float=I.z+float(o[3]);var q:=Vector2(x-p.x,z-p.z).length()
				if q<longe and co.fase_c(I,o)[0]>=1:c.append([q-3.0,"h%d_%d"%[I.i,int(o[0])],x,z,"h",int(o[0])])
		var X:float=p.x-I.x;var Z:float=p.z-I.z;var P=I.m.pl
		for k in P.size():
			var v=P[k];var dx:float=v[1]-X;if dx>longe or dx<-longe:continue
			var dz:float=v[3]-Z;if dz>longe or dz<-longe or not I.vivo[k]:continue
			var q:=sqrt(dx*dx+dz*dz);if q>=longe:continue
			var solto:bool=co.T.TIPOS[v[0]].get("mao")!=null
			if not solto:
				if v.size()>7 and v[7] is Dictionary and v[7].get("jov") or co.falta(str(v[0]))!="":continue
				q+=1.0 if v[0]=="arbusto" else 4.0
			c.append([q,"n%d_%d"%[I.i,k],I.x+v[1],I.z+v[3],"s" if solto else "n",k])
	c=c.filter(func(e):return float(ig.get(e[1],0.0))<=ag)
	c.sort_custom(func(a,b):return a[0]<b[0])
	var e=null;var tent:=0;var vistos:=0
	for x_ in c:
		vistos+=1;if vistos>80:break
		if parede(x_[2],x_[3]):continue
		if passa(x_[2],x_[3],I):e=x_;break
		tent+=1;if tent>=14:break
	if e==null:
		if not lg:lg=true
		else:
			lg=false;proxN=ag+2.5
			if not nd and not jan:nd=true;jogo.ui.avisa("Nada mais por perto","Saia de casa para o Auto achar mais coisas." if jogo.naCasa!=null else "Ande um pouco para o Auto achar mais coisas.",2.6)
		return
	lg=false;nd=false
	var nome:String=e[1]
	if ult==nome:
		vz+=1
		if vz>2:ig[nome]=ag+45;vz=0;return
	else:ult=nome;vz=0
	var x:float=e[2];var z:float=e[3];var d=e[5]
	match e[4]:
		"n":
			mao();al={"nome":nome,"n":{"I":I,"k":d},"t":ag+Vector2(x-p.x,z-p.z).length()*.35};_corta(al.n)
		"s":usa(co.lugar(x,z),1.0,func():
			ig[nome]=hora()+1.5
			if I.vivo[d]:co.pega(x,z);jogo.rd.manda({"a":"b","i":I.i,"n":d});jogo.som("pega"))
		"b":usa(co.lugar(x,z),1.2 if d.cx else 1.0,func():
			ig[nome]=hora()+1.5
			if not co.BOL.has(d.id):return
			if not d.cx:co.pega(x,z)
			else:jogo.som("abre")
			jogo.rd.manda({"a":"m","id":d.id}))
		"c":usa(co.lugar(x,z),1.2,func():
			ig[nome]=hora()+1.5;jogo.rd.manda({"a":"c","i":I.i,"c":d.i});jogo.som("abre");jogo.br.ag.solta(x,I.altura(x,z)-I.sink+.9,z,Color("ffd35c"),14,{"vy":4}))
		"h":usa(co.lugar(x,z),2.0,func():
			ig[nome]=hora()+1.5;co.pega(x,z);jogo.rd.manda({"a":"hc","id":d});jogo.som("fibra"))
# dá para ir em linha reta? sem água funda, degrau alto nem lava (passaR, no navegador)
func passa(x:float,z:float,I)->bool:
	var p:Vector3=jogo.pos;var n:=ceili(Vector2(x-p.x,z-p.z).length()/1.2);var y:float=p.y
	for i in range(1,n+1):
		var X:=lerpf(p.x,x,float(i)/n);var Z:=lerpf(p.z,z,float(i)/n);var h:float=jogo.M.chao_de(X,Z,y,y)
		if h<-.5 or h-y>1.7 or y-h>2.4 or not jogo.cvn.livre(X,Z):return false
		if I and I.m and I.m.get("b")=="vulcao" and jogo.M.has_method("lava_em") and jogo.M.lava_em(I,X,Z):return false
		y=h
	return true
# há muralha, cerca, grade do píer ou parede entre a pessoa e o lugar? É o que o navegador não confere, e o Auto de lá fica correndo contra o muro
func parede(x:float,z:float)->bool:
	var p:Vector3=jogo.pos
	for I in jogo.M.viz:
		if I.m==null:continue
		var A:=Vector2(p.x-I.x,p.z-I.z);var B:=Vector2(x-I.x,z-I.z);var R:float=I.m.r*1.9
		if minf(A.x,B.x)>R or maxf(A.x,B.x)<-R or minf(A.y,B.y)>R or maxf(A.y,B.y)<-R:continue
		var y:float=p.y+I.sink
		# a casa: porta aberta (ou que abre sozinha para quem chega) passa
		if I.lar and not I.lar.W.is_empty():
			var abre:bool=jogo.cs.abre(I,p)
			for q in I.lar.W.values():
				var h:float=q[4];if y<h-.3 or y>h+Lar.ALTURA or y>h+2 and y>h+q[7]:continue
				var a:float=q[1]*3.0;var b:float=q[2]*3.0;var v:float=(A.x-a) if q[3] else (A.y-b);var w:float=(B.x-a) if q[3] else (B.y-b)
				if v*w>0 or v==w:continue
				var k:=v/(v-w);var u:float=(A.y+(B.y-A.y)*k-b) if q[3] else (A.x+(B.x-A.x)*k-a)
				if u>=0 and u<=Lar.LADO and not(q[0]=="d" and u>.87 and u<2.13 and(q[8] or abre)):return true
		var alto:float=y-I.altura(p.x,p.z)
		if alto<3.6:
			for t_ in I.mur:
				var g=t_.t;var a:=Vector2(g[0],g[1]);var c:=Vector2(g[2],g[3]);var h=Geometry2D.segment_intersects_segment(A,B,a,c)
				if h==null:continue
				# o portão deixa passar pelo vão, para quem pode abrir
				if int(t_.g) and(I.mua.has(int(t_.s)) or jogo.cs.dono(I) or A.length()<Vector2(t_.x,t_.z).length()) and absf(h.distance_to(a)-a.distance_to(c)/2)<Obras.vao(a.distance_to(c))-.15:continue
				return true
		if alto<=.95:
			for g in I.seg:
				var a:=Vector2(g[0],g[1]);var c:=Vector2(g[2],g[3]);var h=Geometry2D.segment_intersects_segment(A,B,a,c)
				if h==null:continue
				var k:float=h.distance_to(a);if int(g[4]) and k>.42 and k<a.distance_to(c)-.42:continue
				return true
		for g in I.gr:
			if y<=g[4]-.3 or y>=g[4]+.5:continue
			if Geometry2D.segment_intersects_segment(A,B,Vector2(g[0],g[1]),Vector2(g[2],g[3]))!=null:return true
	return false
