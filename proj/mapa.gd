class_name Mapa extends Control
# o mapinha no canto e o mapa grande do mar (mapa, pintaCarta e pintaInfo, em jogo.js), o destino marcado, o barco que vai sozinho (auCaminho e auLeme), a vigia do farol, os navios piratas, as ilhas de evento e onde estão os amigos e o grupo. O que cada ilha tem vem de g/mapa.json
const CC={"tropical":"7dc352","mata":"3f8f45","praia":"e2c36f","gelo":"f3f9fd","vulcao":"5c4a50"};const COR_D=["8be88f","ffd84f","ff9a3d","ff5a48"];const ALC=400.0;const Q=122.0;const QA=Q*.76;const NB=1475.0
const CURTO={"mata":"Mata","naufragio":"Naufrágio","gelo":"Gelada","vulcao":"Vulcão","meteoro":"Meteoro","fantasma":"Navio Fantasma","colosso":"Colosso","lua":"Meia-Lua","atol":"Atol","gemeas":"Gêmeas","canion":"Cânion","geleira":"Geleira","garra":"Garra","abismo":"Abismo"}
var jogo;var DD:Dictionary;var aro:=Control.new();var mini:=Control.new();var fun:=Control.new();var qd:=Control.new();var sv:=SubViewport.new();var rM:=Rect2();var ab:=false
var AM:={};var GR:={};var VG:={"em":-99999,"nv":0,"l":[],"b":[],"m":[]};var NPIR:=[];var EV=null;var DEST=null;var OLHA=null;var AU=null;var AUE=null;var AUt=null;var tM:=0.0;var tC:=0.0;var mu:="";var rC:=Rect2();var rI:=Rect2();var bts:=[];var ap:="";var ST:={};var STd:={};var cid:=0;var kA:="";var aR:=0
# DEST, OLHA: uma ilha, ou "navio". AU: a viagem do barco que vai sozinho {I, p (os pontos, o próximo no fim), px, pz, tc, re, la, n, fim}; AUE: escolhida antes de pegar o leme; AUt: o caminho está sendo procurado em outra linha
func _init()->void:
	mouse_filter=Control.MOUSE_FILTER_IGNORE;for c in[fun,aro,mini,qd]:c.mouse_filter=Control.MOUSE_FILTER_IGNORE;c.set_anchors_preset(Control.PRESET_FULL_RECT)
	# o mapinha é pintado em uma folha à parte, só quando algo muda; na tela vai uma figura só, em vez de uns cem desenhos por quadro
	sv.transparent_bg=true;sv.disable_3d=true;sv.render_target_update_mode=SubViewport.UPDATE_DISABLED;sv.gui_disable_input=true;sv.size=Vector2i(8,8);add_child(sv);sv.add_child(aro);sv.add_child(mini);add_child(qd);add_child(fun);var mt=CanvasItemMaterial.new();mt.blend_mode=CanvasItemMaterial.BLEND_MODE_PREMULT_ALPHA;qd.material=mt;qd.draw.connect(func():if sv.size.x>20:qd.draw_texture_rect(sv.get_texture(),rM,false))
	set_anchors_preset(Control.PRESET_FULL_RECT);aro.draw.connect(_aro);mini.draw.connect(_mini);fun.draw.connect(_carta);DD=JSON.parse_string(FileAccess.get_file_as_string("res://g/mapa.json"))
func ui()->Interface:return jogo.ui
func limpa()->void:VG={"em":-99999,"nv":0,"l":[],"b":[],"m":[]};NPIR=[];EV=null;DEST=null;OLHA=null;AU=null;AUE=null;AUt=null;ab=false;mu=""
# ───────── do servidor
func recebe(t:String,d:Dictionary)->void:
	match t:
		"vg":VG={"em":Time.get_ticks_msec(),"nv":int(d.nv),"l":d.get("l",[]) if d.get("l") else [],"b":d.get("b",[]) if d.get("b") else [],"m":d.get("m",[]) if d.get("m") else []}
		"nvp":NPIR=d.get("l",[])
		"amp":onde(d.get("l",[]))
		"ams":junta(AM,d.get("l",[]) if d.get("l") else [],int(jogo.marN))
		"gr":junta(GR,d.get("l",[]) if d.get("l") else [],0)
		"ev":evento(d,false)
	mu=""
func junta(m:Dictionary,l:Array,mar:int)->void:
	var era=m.duplicate();m.clear()
	for a in l:
		var id=str(a.id);var v=era.get(id,{"on":false,"x":0.0,"z":0.0,"tx":0.0,"tz":0.0});v.id=id;v.n=Rede.limpa(str(a.n));v.m=int(a.get("m",0) if a.get("m") else 0);if mar and v.m!=mar:v.on=false
		m[id]=v
func onde(l:Array)->void:
	var s={}
	for e in l:for m in[AM,GR]:
		var a=m.get(str(e[0]));if a==null:continue
		s[str(e[0])]=1;a.tx=float(e[1]);a.tz=float(e[2]);if not a.on:a.x=a.tx;a.z=a.tz;a.on=true
	for m in[AM,GR]:for i in m:if not s.has(i):m[i].on=false
func tem(m:Dictionary,n)->bool:
	for a in m.values():if a.n==n:return true
	return false
func conhecidos()->Array:
	var l=[]
	for m in[AM,GR]:for i in m:
		var a=m[i];if m==AM and GR.has(i) or not a.on:continue
		var P=null;for q in jogo.gt.l.values():if q.on and q.n==a.n:P=q
		if P:a.x=P.x;a.z=P.z
		else:a.x=lerpf(a.x,a.tx,.15);a.z=lerpf(a.z,a.tz,.15)
		l.append([a,m==GR])
	return l
func vigia():return VG if Time.get_ticks_msec()-VG.em<4200 else null
func inimigos()->Array:
	var v=vigia();if v==null:return []
	var h=casa();return v.l.map(func(e):
		var x=float(e[1]);var z=float(e[2]);var P=jogo.gt.l.get(int(e[0]));if P and P.on:x=P.x;z=P.z
		return {"id":int(e[0]),"x":x,"z":z,"n":Rede.limpa(str(e[3])) if e[3] else "","nv":int(e[4]) if e[4] else 0,"s":bool(e[5]) if e.size()>5 else false,"am":h!=null and Vector2(x-h.x,z-h.z).length()<h.m.r+75})
func casa():return jogo.M.L[jogo.minha] if jogo.minha>=0 and jogo.M.L[jogo.minha].m else null
const TXE={"f1":"","f2":""}
func evento(d:Dictionary,quieto:bool)->void:
	if d.get("x"):
		var n=nome_m(int(EV.k)) if EV else "";EV=null;if n!="" and not quieto and jogo.estado=="jogo":jogo.ui.avisa(n+" afundou","Outra ilha surge daqui a pouco.",3.2)
		return
	EV={"k":int(d.k),"i":int(d.i),"f":int(d.f),"em":Time.get_ticks_msec()+int(float(d.s)*1000)};if quieto and EV.f!=2:return
	var dz=func():
		if EV==null:return
		var I=jogo.M.L[EV.i];var x=I.x-jogo.pos.x;var z=I.z-jogo.pos.z;var o=Mercante.bussola(x,z);var D=roundi(Vector2(x,z).length()/10)*10;var n=nome_m(EV.k)
		if d.f==1:
			if str(mol(EV.k).id)=="meteoro":jogo.som("meteoro")
			elif D<420:jogo.br.tremor=maxf(jogo.br.tremor,.25)
			jogo.som("alerta");return
		if quieto:jogo.ui.avisa(n+" está no mar","A %d m, ao %s. Siga a estrela do mapa."%[D,o],5.2);return
		if d.f==2:jogo.sn.em("surge",I.x,I.z,800);jogo.ui.avisa(n+" surgiu!","A %d m, ao %s. Ela afunda em 10 minutos."%[D,o],6.5)
		else:var e=DD.EVT.get(str(mol(EV.k).id),["Uma ilha vai surgir",""]);jogo.ui.avisa(e[0],"%s. Em %s, ao %s."%[e[1],"1 minuto" if float(d.s)>50 else "%d segundos"%int(d.s),o],6.5)
		jogo.som("alerta")
	if quieto:jogo.nf.depois(14.0,dz)
	elif jogo.estado=="jogo":dz.call()
func lug_ev():return jogo.M.L[EV.i] if EV else null
func mol(k:int)->Dictionary:return DD.M[k%100 if k<100 else (k-100)/4]
func nome_m(k:int)->String:return str(mol(k).get("n","Ilha"))
func nome(I)->String:
	if I is String:return "Navio Mercante"
	if I.i==jogo.minha:return "Sua ilha"
	if I.d!=null and I.d.get("n"):
		var mo=I.d.get("mo");return "Ilha de "+Rede.limpa(str(I.d.n))+((" e mais %d"%mo.size() if mo.size()>1 else " e "+Rede.limpa(str(mo[0]))) if mo is Array and mo.size() else "")
	return nome_m(I.id)
func curto(I)->String:return "Sua ilha" if I.i==jogo.minha else Rede.limpa(str(I.d.n)) if I.d!=null and I.d.get("n") else str(CURTO.get(str(I.m.id),nome_m(I.id)))
func cor(I)->Color:
	if I.i==jogo.minha:return Color("ff6b4a")
	var n=Rede.limpa(str(I.d.get("n","")));return Color("ffe14d") if tem(AM,n) else Color("7cc4ff") if tem(GR,n) else Color("6fe09b") if I.d.get("o") else Color("b9c9cf")
func dona(I)->bool:return I.d is Dictionary and I.d.get("n")!=null
func dif_de(I)->int:
	if mol(I.id).ev or not mol(I.id).T:return -1
	return int(I.df) if I.df!=null else int(DD.D[I.i])
func pos_de(I)->Vector2:return Vector2.ZERO if I is String else Vector2(I.x,I.z)
func raio(I)->float:return 20.0 if I is String else float(I.m.r)
# ───────── o desenho de cada ilha, visto de cima: areia, chão e, à parte, o contorno, que leva a cor do dono. Sai do relevo, em outra linha
const TS=72
func carimbo(I)->Variant:
	if ST.has(I.id):return ST[I.id]
	if not STd.has(I.id):
		var id=I.id;var m=I.m;var r=float(m.r)*1.32;STd[id]=WorkerThreadPool.add_task(func():
			var J=Mundo.Ilha.new();J.m=m;var H=PackedFloat32Array();H.resize(TS*TS);for v in TS:for u in TS:H[v*TS+u]=J.altura((u+.5)/TS*2*r-r,(v+.5)/TS*2*r-r)
			var c=Image.create_empty(TS,TS,false,Image.FORMAT_RGBA8);var b=Image.create_empty(TS,TS,false,Image.FORMAT_RGBA8);var ch=Color(CC.get(str(m.b),"7dc352"));var ar=Color("f3dca0")
			for v in TS:for u in TS:
				var h=H[v*TS+u];if h>.15:c.set_pixel(u,v,ar.lerp(ch,clampf((h-1.3)/.5,0,1)));continue
				var q=0.0;for e in[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1],[2,0],[-2,0],[0,2],[0,-2]]:
					var x=u+e[0];var y=v+e[1];if x>=0 and y>=0 and x<TS and y<TS and H[y*TS+x]>.15:q=maxf(q,1.0 if absi(e[0])+absi(e[1])<3 and absi(e[0])<2 and absi(e[1])<2 else .55)
				c.set_pixel(u,v,Color(ar,0.0));b.set_pixel(u,v,Color(1,1,1,q))
			_pronto.call_deferred(id,c,b,r))
	return null
func _pronto(id:int,c:Image,b:Image,r:float)->void:WorkerThreadPool.wait_for_task_completion(STd[id]);STd.erase(id);ST[id]=[ImageTexture.create_from_image(c),ImageTexture.create_from_image(b),r];mu="";fun.queue_redraw()
# p: o meio, em pontos da tela; e: pontos por metro; g: o giro
func ilha(c:Control,I,p:Vector2,e:float,g:float)->void:
	var t=carimbo(I);if t==null:return
	var al=clampf(1-I.sink/8.0,.18,1);var R=t[2]*e;var q=Rect2(-R,-R,R*2,R*2);c.draw_set_transform(p,g,Vector2.ONE);c.draw_texture_rect(t[1],q,false,Color(cor(I) if dona(I) else Color("4fd8d0",.45),al*(1.0 if dona(I) else .45)));c.draw_texture_rect(t[0],q,false,Color(1,1,1,al));if str(I.m.b)=="vulcao":c.draw_circle(Vector2.ZERO,I.m.r*.2*e,Color("ff7a2e",al))
	c.draw_set_transform(Vector2.ZERO,0,Vector2.ONE)
# ───────── desenhos pequenos: k é quantos pontos da tela vale um ponto do desenho
static func poli(c:Control,l:Array,p:Vector2,k:float,cor_:Color,bo=null,lb:=2.5,g:=0.0)->void:
	var P=PackedVector2Array();for e in l:P.append(p+Vector2(e[0],e[1]).rotated(g)*k)
	c.draw_colored_polygon(P,cor_);if bo!=null:P.append(P[0]);c.draw_polyline(P,bo,maxf(1,lb*k),true)
static func casinha(c:Control,p:Vector2,k:float)->void:poli(c,[[0,-11],[10,0],[7,0],[7,9],[-7,9],[-7,0],[-10,0]],p,k,Color("ff6b4a"),Color.WHITE,1.8)
static func pino(c:Control,p:Vector2,k:float)->void:
	var l=[[0,0]];for i in 13:var a=PI*.82+i/12.0*PI*1.36;l.append([cos(a)*9.5,-17.5+sin(a)*9.5])
	poli(c,l,p,k,Color("ff4fa0"),Color.WHITE,2.5);c.draw_circle(p+Vector2(0,-17)*k,3.6*k,Color.WHITE)
static func seta(c:Control,p:Vector2,g:float,k:float,cor_:Color,bo:Color)->void:poli(c,[[14,0],[cos(2.4)*13,sin(2.4)*13],[cos(-2.4)*13,sin(-2.4)*13]],p,k,cor_,bo,2.5,g)
func estrela(c:Control,p:Vector2,r:float)->void:
	var l=[];var s=1+.14*sin(jogo.uT*5);for i in 10:var a=i*PI/5-PI/2;var R=(r*.45 if i&1 else r)*s;l.append([cos(a)*R,sin(a)*R])
	poli(c,l,p,1,Color("ffd23f"),Color("4a1d02"),r*.28)
func vela_preta(c:Control,p:Vector2,k:float,calma:bool)->void:
	if not calma:c.draw_arc(p,14*k,0,TAU,24,Color("ff3b30",.4+.6*absf(sin(jogo.uT*3))),3*k,true)
	poli(c,[[-1,-10],[8,4],[-1,4]],p,k,Color("17191c"),Color.WHITE,1.6);poli(c,[[-9,6],[9,6],[5,10],[-5,10]],p,k,Color("17191c"),Color.WHITE,1.6)
static func navio_ico(c:Control,p:Vector2,k:float)->void:
	for l in[[[-1,-15],[-1,2],[-11,2],[-7.5,-4],[-8,-13]],[[2,-15],[8,-9],[10,-3],[10,2],[2,2]]]:poli(c,l,p,k,Color("f6ecd6"),Color("2a1508"),1.8)
	poli(c,[[-15,4],[15,4],[12,10],[7,13],[-7,13],[-12,10]],p,k,Color("ffd23f"),Color("2a1508"),1.8)
static func barbatana(c:Control,p:Vector2,k:int,r:float)->void:
	if k>8:poli(c,[[-1,.7],[-.2,-.5],[.7,-1],[.45,0],[1,.7]],p,r,Color("cfe3ea"),Color("0b2c38"),.3)
	else:c.draw_circle(p,r,Color("ff7a5c"))
func pontos(c:Control,I,p:Vector2,r:float)->void:
	var n=dif_de(I)+1;var al=clampf(1-I.sink/8.0,.3,1);for i in n:var q=p+Vector2((i-(n-1)/2.0)*r*2.35,0);c.draw_circle(q,r*1.4,Color("2a180c",al));c.draw_circle(q,r,Color(Color(COR_D[n-1]),al))
# texto com contorno, no meio de p. s: tamanho em pontos da tela
func txt(c:Control,t:String,p:Vector2,s:float,cor_:Color)->float:
	var f=ui().fb;var n=maxi(6,int(s));var w=f.get_string_size(t,HORIZONTAL_ALIGNMENT_LEFT,-1,n).x;var q=Vector2(p.x-w/2,p.y+n*.35);c.draw_string_outline(f,q,t,HORIZONTAL_ALIGNMENT_LEFT,-1,n,maxi(2,int(n*.32)),Color("2a180c",.92));c.draw_string(f,q,t,HORIZONTAL_ALIGNMENT_LEFT,-1,n,cor_);return w
# ───────── o mapinha: até 400 m em escala; daí para fora, o mar inteiro é apertado na faixa da beirada
func mostra()->bool:return jogo.estado=="jogo" and jogo.ui.tl=="jogo" and not jogo.carr and jogo.vis==null and not jogo.mo.ab and not jogo.cr.ab and not ab and jogo.ui.E.has("mapaB") and jogo.ui.pn.modo==""
func quadro(dt:float)->void:
	var on=mostra()
	if qd.visible!=on:qd.visible=on;mu="";kA=""
	if on:
		var r:Rect2=ui().E.mapaB.r;var k=str(r,ui().esc);if k!=kA:kA=k;aR=3;var n=roundi(r.size.x*ui().esc);rM=Rect2((r.get_center()*ui().esc-Vector2(n,n)/2).round(),Vector2(n,n));sv.size=Vector2i(n,n);qd.queue_redraw()
		if aR>0:aR-=1;aro.queue_redraw();mu="";tM=0
	if fun.visible!=ab:fun.visible=ab
	dest();tM-=dt;tC-=dt
	if on and tM<=0:
		tM=.066;var p=jogo.pos;var m=str([roundi(p.x),roundi(p.z),roundi(jogo.cy*40),roundi(jogo.yaw*20),jogo.co.BOL.size(),ui().LW,ui().LH,DEST!=null]);cid+=1
		if m!=mu or cid%8==0:mu=m;mini.queue_redraw();sv.render_target_update_mode=SubViewport.UPDATE_ONCE
	if ab and tC<=0:tC=.25;fun.queue_redraw()
func dest():
	if DEST==null:return null
	if DEST is String:
		if jogo.nm.f==0 or jogo.nm.f==3 or Vector2(jogo.pos.x,jogo.pos.z).length()<19:DEST=null
	elif DEST.m==null or Vector2(DEST.x-jogo.pos.x,DEST.z-jogo.pos.z).length()<DEST.m.r*.95:DEST=null
	return DEST
func _aro()->void:
	if not jogo.ui.E.has("mapaB"):return
	var o=Vector2(sv.size)/2;var k=sv.size.x/300.0
	for e in[[149,"5a3619"],[145,"9a6534"],[139,"d19a5e"],[131,"a9713f"],[126,"6d4220"]]:aro.draw_circle(o,e[0]*k,Color(e[1]),true,-1,true)
	for i in 4:
		var a=PI/4+i*PI/2;for j in range(-2,3):var d=Vector2(cos(a),sin(a));var n=Vector2(-d.y,d.x);aro.draw_line(o+(d*121+n*(j*6-2))*k,o+(d*149+n*(j*6+2))*k,Color("3a2413"),8*k);aro.draw_line(o+(d*121+n*(j*6-2))*k,o+(d*149+n*(j*6+2))*k,Color("d9bb82"),5*k,true)
	for e in[123.5,148.5]:aro.draw_arc(o,e*k,0,TAU,64,Color("2a1508"),2.5*k,true)
	aro.draw_circle(o,Q*k,Color("0f6f86"),true,-1,true)
func _mini()->void:
	var u=ui();if not u.E.has("mapaB") or jogo.M==null:return
	# lá embaixo da caverna o mapinha é a planta dela (caverna.gd)
	if jogo.cvn.I:jogo.cvn.mapinha(mini,Vector2(sv.size)/2,sv.size.x/300.0,self);return
	var c=mini;var o:=Vector2(sv.size)/2;var k:=sv.size.x/300.0;var P:Vector3=jogo.pos;var e=QA/ALC;var C=cos(jogo.cy)*e;var S=sin(jogo.cy)*e;var uT:float=jogo.uT
	var pr=func(x,z):
		var dx=x-P.x;var dz=z-P.z;var q=Vector2(-dx*C+dz*S,-dx*S-dz*C);var d=sqrt(dx*dx+dz*dz);return q if d<=ALC else q*((QA+(Q-9-QA)*(1-exp((ALC-d)/480)))/(d*e))
	var be=func(x,z,m):var q=pr.call(x,z);var l=q.length();return [o+(q*((Q-m)/l) if l>Q-m else q)*k,Vector2(x-P.x,z-P.z).length()>ALC+20]
	for a in[100,200]:c.draw_arc(o,a*e*k,0,TAU,40,Color(1,1,1,.11),2*k,true)
	var cu=PackedVector2Array([o]);for i in 13:var a=-PI/2-.5+i/12.0;cu.append(o+Vector2(cos(a),sin(a))*Q*k)
	c.draw_colored_polygon(cu,Color(1,1,1,.12));c.draw_arc(o,QA*k,0,TAU,48,Color(1,1,1,.08),1.5*k,true);var h=casa()
	for I in jogo.M.L:
		if I.m==null:continue
		var d=Vector2(I.x-P.x,I.z-P.z).length();if d<ALC:var q=o+pr.call(I.x,I.z)*k;ilha(c,I,q,e*k,jogo.cy+PI);pontos(c,I,q,4*k)
		elif dona(I) and I!=h:var q=o+pr.call(I.x,I.z)*k;c.draw_circle(q,7.2*k,Color("0b2c38"));c.draw_circle(q,5.4*k,cor(I))
	for t in[["N",0,-1],["L",1,0],["S",0,1],["O",-1,0]]:
		var a=o+Vector2(-t[1]*cos(jogo.cy)+t[2]*sin(jogo.cy),-t[1]*sin(jogo.cy)-t[2]*cos(jogo.cy))*132*k;var n=t[0]=="N";c.draw_circle(a,17.5*k,Color("ffcf6b") if n else Color("a9713f"));c.draw_circle(a,14.8*k,Color("22130a"));var z=maxi(6,int(23*k));var w=u.fb.get_string_size(t[0],HORIZONTAL_ALIGNMENT_LEFT,-1,z).x;c.draw_string(u.fb,a+Vector2(-w/2,z*.36),t[0],HORIZONTAL_ALIGNMENT_LEFT,-1,z,Color("ffcf6b") if n else Color("ffe3ae"))
	if h:var q=be.call(h.x,h.z,14);if q[1] or jogo.br.bordo or jogo.area!=h:casinha(c,q[0],k)
	for l in[jogo.fr.l,jogo.pi.l]:for a in l.values():if not a.cai and Vector2(a.x-P.x,a.z-P.z).length()<34:c.draw_circle(o+pr.call(a.x,a.z)*k,4.5*k,Color("ff4a30"))
	for b in jogo.co.BOL.values():
		var d=Vector2(b.x-P.x,b.z-P.z).length();if b.it and d>(260 if b.cx else 60):continue
		var q=be.call(b.x,b.z,14);if q[1]:continue
		poli(c,[[-6,-6],[6,-6],[6,6],[-6,6]],q[0],k,Color("ff9f43") if b.cx else Color("ffd35c"),Color("2a180c"),2.5)
	var ini=inimigos();var dele={};for E in ini:dele[E.id]=1
	var vb=vigia();if vb:for b in vb.b:
		var d=Vector2(b[1]-P.x,b[2]-P.z).length();if d>ALC-8 or b[0]<9 and d<34:continue
		barbatana(c,o+pr.call(b[1],b[2])*k,int(b[0]),(6.0 if b[0]>8 else 3.2)*k)
	for p in jogo.gt.l.values():
		if not p.on or tem(AM,p.n) or tem(GR,p.n) or dele.has(p.id) or p.fu:continue
		var q=be.call(p.x,p.z,13);c.draw_circle(q[0],9.3*k,Color.WHITE);c.draw_circle(q[0],7*k,Color(Interface.CORES[p.slot%4]))
	for E in ini:
		var q=be.call(E.x,E.z,13);if q[1] and not E.am and not jogo.gt.l.has(E.id):continue
		if E.am:c.draw_arc(q[0],13*k,0,TAU,24,Color("ff3b30",.35+.65*absf(sin(uT*3))),3*k,true)
		c.draw_circle(q[0],9.3*k,Color.WHITE);c.draw_circle(q[0],7*k,Color("ff3b30"))
	for N in jogo.pi.nav.values():
		var d=Vector2(N.b.x-P.x,N.b.z-P.z).length()
		if N.so:
			if d<260:poli(c,[[-7,-7],[7,-7],[7,7],[-7,7]],be.call(N.b.x,N.b.z,12)[0],k,Color("b07a45"),Color("fff1d2"),2.5)
			continue
		if N.f==5 or(d>400 if N.co else d>120 and not(h and int(N.i)==h.i and not(N.f==1 and N.s<0))):continue
		vela_preta(c,be.call(N.b.x,N.b.z,14)[0],k,N.f==7)
	for e_ in NPIR:
		var N=jogo.pi.nav.get(-int(e_[0]));if N and Vector2(N.b.x-P.x,N.b.z-P.z).length()<=400:continue
		vela_preta(c,be.call(e_[1],e_[2],15)[0],.9*k,not e_[3])
	for a in conhecidos():
		var q=be.call(a[0].x,a[0].z,16);var co=Color("7cc4ff") if a[1] else Color("ffe14d")
		if q[1]:seta(c,q[0],(q[0]-o).angle(),k,co,Color("2a180c"));txt(c,a[0].n,o+(q[0]-o)*.72,maxf(8*u.esc,22*k),co)
		else:c.draw_circle(q[0],10.3*k,Color("2a180c"));c.draw_circle(q[0],8*k,co);txt(c,a[0].n,q[0]-Vector2(0,22*k),maxf(8*u.esc,22*k),co)
	if jogo.br.pronto() and jogo.br.meu.on and not jogo.br.bordo:poli(c,[[-6,-6],[6,-6],[6,6],[-6,6]],be.call(jogo.br.meu.x,jogo.br.meu.z,14)[0],k,Color("ff6b4a"),Color.WHITE,2)
	var L=lug_ev();if L and not(EV.f==2 and L.m and Vector2(L.x-P.x,L.z-P.z).length()<L.m.r*1.2):estrela(c,be.call(L.x,L.z,15)[0],13*k)
	if jogo.nm.f:var v=Mercante.fora(0,jogo.nm.dist());if Vector2(v.x-P.x,v.y-P.z).length()>26:navio_ico(c,be.call(v.x,v.y,17)[0],k)
	if DEST!=null:
		var v=pos_de(DEST);var q=be.call(v.x,v.y,15);if q[1]:seta(c,q[0],(q[0]-o).angle(),k,Color("ff4fa0"),Color.WHITE)
		else:pino(c,q[0],k)
	poli(c,[[0,-14],[10,11],[0,5],[-10,11]],o,k,Color.WHITE,Color("2a180c"),2.5,-wrapf(jogo.yaw-jogo.cy,-PI,PI))
	if jogo.br.feitos().get("vela"):var a=-wrapf(jogo.br.vento-jogo.cy,-PI,PI);poli(c,[[0,-13],[10,9],[-10,9]],o+Vector2(sin(a),-cos(a))*(Q-14)*k,k,Color("4fd8d0"),null,1,a)
# ───────── o mapa grande: o mar inteiro, com o norte para cima
func abre()->void:
	if jogo.estado!="jogo" or jogo.carr or ab:return
	if jogo.cvn.I:jogo.ui.avisa("Aqui embaixo só o mapinha funciona","As salas claras ficam perto da saída. As escuras, no fundo.",3.2);return
	ab=true;OLHA=DEST;jogo.ui.joy=Vector2.ZERO;jogo.som("abreJ");tC=0;jogo.ui.pai.queue_redraw();jogo.ui.med.queue_redraw();fun.visible=true;fun.queue_redraw()
func fecha()->void:
	if not ab:return
	ab=false;fun.visible=false;jogo.som("fechaJ");jogo.ui.pai.queue_redraw();jogo.ui.med.queue_redraw()
static func rel(s:float)->String:var t=maxi(0,ceili(s));return "%d:%02d"%[t/60,t%60]
func mare(I)->String:return rel(float(mol(I.id).T)-float(I.t))
func _carta()->void:
	if not ab:return
	var u=ui();var c=fun;var W=u.LW;var H=u.LH;c.draw_rect(Rect2(0,0,W*u.esc,H*u.esc),Color("00141c",.55));var pe=W<H*1.05;var w=minf(W-16,1000.0 if not pe else 560.0);var h=minf(H-16,minf(760.0,w+290) if pe else 760.0);var J=Rect2((W-w)/2,(H-h)/2,w,h);u.caixa(c,J,Color("0a3442",.97),20,Color(1,1,1,.14))
	var lado=minf(w-20,h-196) if pe else minf(h-20,w*.62);rC=Rect2(J.position.x+(w-lado)/2 if pe else J.position.x+10,J.position.y+(48.0 if pe else (h-lado)/2),lado,lado);rI=Rect2(J.position.x+14,rC.end.y+10,w-28,J.end.y-rC.end.y-20) if pe else Rect2(rC.end.x+14,J.position.y+54,J.end.x-rC.end.x-28,h-66);bts=[]
	u.texto(c,u.ft,Vector2(J.position.x+16 if pe else rI.position.x,J.position.y+34),"Mapa do mar",22 if rI.size.x>200 else 18,Color("ffe3ae"));var bx=Rect2(J.end.x-50,J.position.y+10,38,38);u.caixa(c,bx,Color(1,1,1,.14),11);u.poe_ico(c,"fechar",Rect2(bx.get_center()-Vector2(9.5,9.5),Vector2(19,19)));bts.append(["x",bx])
	var k=u.esc;var o=rC.get_center()*k;var R=lado/2*k;var e=R/(NB+34);var uT:float=jogo.uT;var P:Vector3=jogo.pos;
	var pr=func(x,z):return o+Vector2(x,z)*e
	var me=pr.call(P.x,P.z)
	c.draw_circle(o,R,Color("dfeef1"),true,-1,true);c.draw_circle(o,NB*e,Color("0f6379"),true,-1,true);for i in 8:c.draw_circle(o,NB*e*(1-(i+1)/9.0),Color("17849b",.16),true,-1,true)
	for n in[1,2,3]:c.draw_arc(o,n*NB/4*e,0,TAU,64,Color(1,1,1,.08),k,true)
	c.draw_line(o-Vector2(NB*e,0),o+Vector2(NB*e,0),Color(1,1,1,.08),k);c.draw_line(o-Vector2(0,NB*e),o+Vector2(0,NB*e),Color(1,1,1,.08),k)
	if DEST!=null:
		var l=[me];if AU and same(AU.I,DEST):for i in range(AU.p.size()-1,-1,-1):l.append(pr.call(AU.p[i].x,AU.p[i].y))
		else:l.append(o+pos_de(DEST)*e)
		for i in l.size()-1:c.draw_dashed_line(l[i],l[i+1],Color("ff8cc4"),2.5*k,7*k)
	var L=jogo.M.L.filter(func(I):return I.m!=null and not I.m.get("cava",false))      # as cavernas não são ilhas do mar
	for I in L:
		var p=pr.call(I.x,I.z);if same(I,OLHA):var q=I.m.r*1.5*e+5*k;c.draw_circle(p,q,Color(1,1,1,.19));c.draw_arc(p,q,0,TAU,40,Color.WHITE,2*k,true)
		ilha(c,I,p,e,0)
	var h_=casa();var vb=vigia();var ini=inimigos();var dele={};for E in ini:dele[E.id]=1
	if vb and h_:
		var a=pr.call(h_.x,h_.z);if vb.nv<5:c.draw_arc(a,minf(float(DD.F[vb.nv]),3000)*e,0,TAU,64,Color("ffd35c",.7),1.5*k,true)
		for b in vb.b:barbatana(c,pr.call(b[1],b[2]),int(b[0]),(4.5 if b[0]>8 else 1.7)*k)
	var nm=[];for I in L:
		var p=pr.call(I.x,I.z);pontos(c,I,p,2.6*k);if I==h_:casinha(c,p,.8*k)
		var n=Rede.limpa(str(I.d.n)) if dona(I) else "";nm.append([0 if I==h_ else 1 if same(I,OLHA) or same(I,DEST) or mol(I.id).ev else 2 if n!="" and(tem(AM,n) or tem(GR,n)) else 3 if I.est else 4 if n!="" and I.d.get("o") else 5 if n!="" else 6,I,p+Vector2(0,I.m.r*1.12*e+9*k)])
	# os nomes mais importantes vêm primeiro, e o que ficaria em cima de outro não aparece
	nm.sort_custom(func(a,b):return a[0]<b[0]);var r=[];var pq=lado<430;var z=10.5 if pq else 12.0
	for n in nm:
		if pq and n[0]>5:continue
		var I=n[1];var t=curto(I);var wt=u.larg(u.fb,t,z)*k/2+4*k;var y=n[2].y;var lim=maxf(0,sqrt(maxf(0,R*R-pow(y-o.y,2)))-wt-2*k);var x=clampf(n[2].x,o.x-lim,o.x+lim);var ht=(19.0 if I.est else 7.0)*k;if n[0]>1 and r.any(func(q):return absf(q[0]-x)<q[1]+wt and y-7*k<q[3] and y+ht>q[2]):continue
		r.append([x,wt,y-7*k,y+ht]);txt(c,t,Vector2(x,y),z*k,cor(I) if dona(I) else Color("fdf6e6"));if I.est:txt(c,"submersa" if I.sink>2.9 or I.est==2 else("afunda " if mol(I.id).ev else "maré ")+mare(I),Vector2(x,y+12*k),10.5*k,Color("ffc2b3"))
	for b in jogo.co.BOL.values():if not b.it:var p=pr.call(b.x,b.z);c.draw_rect(Rect2(p-Vector2(3.5,3.5)*k,Vector2(7,7)*k),Color("ffd35c"))
	for E in ini:
		var p=pr.call(E.x,E.z);if E.am:c.draw_circle(p,8*k,Color("ff3b30",.5))
		c.draw_circle(p,6*k,Color.WHITE);c.draw_circle(p,4.6*k,Color("ff3b30"));if E.s:c.draw_circle(p+Vector2(5,-5)*k,3*k,Color("ffd35c"))
		if E.n!="":txt(c,"%s %d"%[E.n,E.nv],p-Vector2(0,12*k),11*k,Color("ffc2b3"))
	for p in jogo.gt.l.values():
		if not p.on or tem(AM,p.n) or tem(GR,p.n) or dele.has(p.id) or p.fu:continue
		var a=pr.call(p.x,p.z);c.draw_circle(a,5.4*k,Color.WHITE);c.draw_circle(a,4*k,Color(Interface.CORES[p.slot%4]))
	for q in NPIR:var N=jogo.pi.nav.get(-int(q[0]));var p=pr.call(N.b.x if N else q[1],N.b.z if N else q[2]);vela_preta(c,p,.85*k,not q[3]);txt(c,"Pirata!" if q[3] else "Pirata",p+Vector2(0,16*k),10*k,Color("ff9c8a") if q[3] else Color("e8e2d6"))
	for N in jogo.pi.nav.values():if not N.co and not N.so and N.f<5 and h_ and int(N.i)==h_.i and not(N.f==1 and N.s<0):vela_preta(c,pr.call(N.b.x,N.b.z),.7*k,false)
	for a in conhecidos():var p=pr.call(a[0].x,a[0].z);var co=Color("7cc4ff") if a[1] else Color("ffe14d");c.draw_circle(p,6.4*k,Color("2a180c"));c.draw_circle(p,4.9*k,co);txt(c,a[0].n,p-Vector2(0,12*k),12*k,co)
	if jogo.br.pronto() and jogo.br.meu.on and not jogo.br.bordo:poli(c,[[-3.5,-3.5],[3.5,-3.5],[3.5,3.5],[-3.5,3.5]],pr.call(jogo.br.meu.x,jogo.br.meu.z),k,Color("ff6b4a"),Color.WHITE,1.5)
	var le_=lug_ev();if le_:var p=pr.call(le_.x,le_.z);estrela(c,p-Vector2(0,16*k if EV.f==2 else 0.0),9*k);if EV.f<2:txt(c,"%s em %d s"%[nome_m(EV.k),maxi(0,ceili((EV.em-Time.get_ticks_msec())/1000.0))],p+Vector2(0,17*k),11.5*k,Color("ffe08a"))
	var mn=jogo.nm;if mn.f:
		var v=Mercante.fora(0,mn.dist());var p=pr.call(v.x,v.y);if mn.f==2:c.draw_arc(p,70*e,0,TAU,32,Color("8fe6a5"),1.5*k,true)
		navio_ico(c,p,.8*k);txt(c,"Navio Mercante",p+Vector2(0,18*k),11.5*k,Color("ffe08a"));txt(c,"ancora em "+rel(mn.resta()) if mn.f==1 else "parte em "+rel(mn.resta()) if mn.f==2 else "indo embora",p+Vector2(0,30*k),10.5*k,Color("8fe6a5"))
	if DEST!=null:pino(c,o+pos_de(DEST)*e,.9*k)
	poli(c,[[0,-14],[10,11],[0,5],[-10,11]],me,.75*k,Color.WHITE,Color("2a180c"),3,PI-jogo.yaw);txt(c,"N",o-Vector2(0,R-9*k),14*k,Color("ffe3ae"));info(c)
static func same(a,b)->bool:return a!=null and b!=null and typeof(a)==typeof(b) and a==b
func info(c:Control)->void:
	var u=ui();var I=OLHA;var vb=vigia();var P:Vector3=jogo.pos;var t="Escolha uma ilha";var p="Toque em uma ilha do mapa para ver o que tem nela e marcar o destino.";var l=[];var br=jogo.br
	var gente=func(n,q):return "1 "+q if n==1 else "%d %ss"%[n,q]
	if I==null and vb:
		var n=vb.l.size();var q=inimigos().filter(func(e):return e.am).size();t="Vigia do farol";p=(gente.call(n,"inimigo")+" à vista"+(", %d perto da sua ilha"%q if q else "")+". " if n else "Nenhum inimigo à vista. ")+("O círculo mostra até onde ele alcança." if vb.nv<5 else "Ele vê o mar inteiro.");for m in vb.m.slice(0,6):l.append(["","Mar %d: %d jogando, o mais forte é %s (nível %d)"%[int(m[0]),int(m[1]),Rede.limpa(str(m[2])),int(m[3])]])
	var v=pos_de(I) if I!=null else Vector2.ZERO;var d=Vector2(v.x-P.x,v.y-P.z).length();if I!=null and(I is String or I.m!=null):
		t=nome(I);p="Você está aqui." if d<raio(I)*1.15 else "A %d m, para o %s. "%[roundi(d),Mercante.bussola(v.x-P.x,v.y-P.z)]
		if I is String:p+=("Ele ancora em %s. "%rel(jogo.nm.resta()) if jogo.nm.f==1 else "Parte em %s. "%rel(jogo.nm.resta()))+"Tem loja, comida e gente para conversar. Em volta dele ninguém ataca ninguém."
		elif dona(I):
			if I.i!=jogo.minha:p+="Nível %d. "%int(I.d.get("v",1))+("Iniciante: ilha protegida." if I.d.get("c") else "Protegida por escudo." if float(I.d.get("s",0))>0 else "O dono está jogando agora." if I.d.get("o") else "O dono está fora.")
		else:
			var m=mol(I.id);var df=dif_de(I);p+=(str(m.per) if m.ev else "Ilha "+("de dificuldade média" if df==1 else str(DD.N[maxi(0,df)])))+". "+("" if I.est or m.ev else "Quanto mais gente junto, mais monstros. ")
			p+="Surgiu agora e não volta. Afunda em %s."%mare(I) if m.ev else "Está debaixo d’água. Quando todos saírem de perto, outra ilha surge aqui." if I.est==2 or I.sink>2.9 else "A maré cobre tudo em %s."%mare(I) if I.est==1 else "%d caixas, %d min %saté a maré cobrir."%[int(m.cx),int(m.T)/60,"%d s "%(int(m.T)%60) if int(m.T)%60 else ""]
			if vb and vb.nv>2:
				var n=vb.b.filter(func(q):return q[0]<9 and Vector2(q[1]-I.x,q[2]-I.z).length()<I.m.r*1.3).size();var g=inimigos().filter(func(e):return Vector2(e.x-I.x,e.z-I.z).length()<I.m.r*1.6).size();if n:p+=" O farol vê %s nela."%gente.call(n,"bicho")
				if g:p+=" Tem %s lá agora!"%gente.call(g,"inimigo")
			for k in m.loot:var no=Coleta.nome(k,2).substr(2);l.append([k,no[0].to_upper()+no.substr(1)])
	else:I=null
	var x=rI.position.x;var y=rI.position.y;var w=rI.size.x;var zt=19.0;while u.larg(u.ft,t,zt)>w and zt>12:zt-=1
	u.texto(c,u.ft,Vector2(x,y+18),t,zt,Color("ffe3ae"));y+=26;var va=I!=null and d>raio(I)*1.3 and(br.pronto() or br.pil!=null);var pa=AU!=null and same(AU.I,I) or AUE!=null and same(AUE,I) or AUt!=null and same(AUt,I);var hb=44.0;var fim=rI.end.y-(hb+6 if I!=null else 0.0)
	for q in u.quebra(u.fr,p,13.5,w):
		if y+17>fim:break
		u.texto(c,u.fr,Vector2(x,y+13),q,13.5,Color("fdf3e0"));y+=18
	y+=5;var X=x;for e in l:
		if e[0]=="":
			for q in u.quebra(u.fr,e[1],12.5,w):if y+16<fim:u.texto(c,u.fr,Vector2(x,y+12),q,12.5,Color("fdf3e0",.9));y+=16
			continue
		var wl=u.larg(u.fb,e[1],12.5)+38;if X+wl>x+w and X>x:X=x;y+=32
		if y+28>fim:break
		u.caixa(c,Rect2(X,y,wl,28),Color(1,1,1,.1),9);u.poe_ico(c,e[0],Rect2(X+6,y+4,20,20));u.texto(c,u.fb,Vector2(X+30,y+18.5),e[1],12.5,Color("fdf3e0"));X+=wl+6
	if I==null:return
	var B=[];if va:B.append(["a","Parar" if pa else "Ir sozinho",true])
	B.append(["b","Tirar o destino" if same(DEST,I) else "Só marcar" if va else "Marcar como destino",not va and not same(DEST,I)]);var wb=(w-8*(B.size()-1))/B.size()
	for i in B.size():
		var q=Rect2(x+i*(wb+8),rI.end.y-hb,wb,hb);u.caixa(c,q,Color("f4744a") if B[i][2] else Color(1,1,1,.16),13);var z=15.0;while u.larg(u.fb,B[i][1],z)>wb-10 and z>9:z-=.5
		u.texto(c,u.fb,Vector2(q.get_center().x-u.larg(u.fb,B[i][1],z)/2,q.get_center().y+z*.36),B[i][1],z,Color("2a0a02") if B[i][2] else Color("fdf3e0"));bts.append([B[i][0],q])
func toca(p:Vector2)->void:
	for b in bts:if b[1].grow(4).has_point(p):
		jogo.som("clique")
		match b[0]:
			"x":fecha()
			"a":
				if AU!=null and same(AU.I,OLHA) or AUE!=null and same(AUE,OLHA) or AUt!=null and same(AUt,OLHA):AU=null;AUE=null;AUt=null;DEST=null
				else:fecha();vai_so(OLHA)
			"b":
				if same(DEST,OLHA):DEST=null;AU=null;AUE=null;AUt=null
				else:DEST=OLHA;fecha()
		fun.queue_redraw();return
	if not rC.has_point(p):
		if not rI.grow(30).has_point(p) and not rC.grow(60).has_point(p):fecha()
		return
	var q=(p-rC.get_center())/(rC.size.x/2)*(NB+34);var m=null;var md=maxf(75,34/rC.size.x*2*(NB+34));if jogo.nm.f in[1,2] and q.length()<md:md=q.length();m="navio"
	for I in jogo.M.L:
		if I.m==null or I.m.get("cava",false):continue
		var d=Vector2(I.x-q.x,I.z-q.y).length()-I.m.r*.4;if d<md:md=d;m=I
	OLHA=m;jogo.som("clique");fun.queue_redraw()
# ───────── o barco vai sozinho: o caminho mais curto em uma grade de 14 m, longe da terra, dos píeres e do Navio Mercante. Procurado em outra linha
const AUC=14.0;const AUL=NB-24
class Rota extends RefCounted:
	var ilhas:=[];var na:=false;var m:={};var m2:={};var al=null
	# 0 livre, 1 fechada, 2 fechada pela própria ilha de destino. fo: a folga; menor que 5 é a conta apertada
	func livre(g:Dictionary,i:int,j:int,fo:float)->int:
		var k=i*4096+j;var v=g.get(k);if v!=null:return v
		v=0;var x=i*AUC;var z=j*AUC;if sqrt(x*x+z*z)>AUL:v=1
		elif na and((absf(x)<60 and absf(z)<60 and jogo_casco(x,z,fo)) if fo<5 else sqrt(x*x+z*z)<44+fo):v=2 if al is String else 1
		else:for e in ilhas:
			var X=x-e[0];var Z=z-e[1];var d=sqrt(X*X+Z*Z);var r:float=e[2];if d>r*2.7+fo:continue
			var q=2 if e[4]!=null and al is Mundo.Ilha and al==e[4] else 1;if e[3]!=null and absf(X)<e[3][0]+fo and Z>e[3][1]-fo and Z<e[3][2]:v=1;break
			if d<r*1.76+fo:
				if d<r*.9:v=q;break
				for a in 9:var s=a*PI/4;var R=fo if a<8 else 0.0;if e[4].altura(x+sin(s)*R,z+cos(s)*R)>-.95:v=q;break
				if v:break
		g[k]=v;return v
	static func jogo_casco(x:float,z:float,q:float)->bool:return Mercante.EU.casco_em(x,z,q)
	func acha(o:Vector2,co:float,la:float,I,G)->Array:
		al=I;var fo=co+3.5;var fm=minf(4.9,la+1.2);var de0=I_pos(I);var si=roundi(o.x/AUC);var sj=roundi(o.y/AUC);var gi=roundi((G.x if G!=null else de0.x)/AUC);var gj=roundi((G.y if G!=null else de0.y)/AUC);var H=func(i,j):return sqrt(float((i-gi)*(i-gi)+(j-gj)*(j-gj)))
		var g={si*4096+sj:0.0};var de={};var fe={};var h=[[H.call(si,sj),si,sj]];var ach=null;var me=null;var mh=H.call(si,sj)-3
		for n in 24000:
			if h.is_empty():break
			var r=h[0];var ul=h.pop_back();if h.size():
				h[0]=ul;var i=0;while true:
					var a=2*i+1;if a>=h.size():break
					if a+1<h.size() and h[a+1][0]<h[a][0]:a+=1
					if h[i][0]<=h[a][0]:break
					var t=h[a];h[a]=h[i];h[i]=t;i=a
			var i:int=r[1];var j:int=r[2];var k=i*4096+j;if fe.has(k):continue
			fe[k]=1;var q0=H.call(i,j);if q0<mh:mh=q0;me=[i,j]
			if G!=null and i==gi and j==gj:ach=[i,j];break
			var g0:float=g[k];for a in range(-1,2):
				for b in range(-1,2):
					if a==0 and b==0:continue
					var x=i+a;var z=j+b;var w=x*4096+z;if fe.has(w):continue
					var v=livre(m,x,z,fo);var cu=1.0;if v:
						if v==2 and G==null:ach=[i,j];break
						if livre(m2,x,z,fm) and not(v==1 and g0<3):continue
						cu=4.0
					var q=g0+(1.41421 if a and b else 1.0)*cu;if q<g.get(w,1e9):
						g[w]=q;de[w]=[i,j];h.append([q+H.call(x,z),x,z]);var c=h.size()-1;while c:
							var p=(c-1)>>1;if h[p][0]<=h[c][0]:break
							var t=h[p];h[p]=h[c];h[c]=t;c=p
				if ach!=null:break
			if ach!=null:break
		var falta=ach==null;if falta:
			ach=me;if ach==null:return []
		var l=[ach];var e=de.get(ach[0]*4096+ach[1]);while e!=null:l.append(e);e=de.get(e[0]*4096+e[1])
		# endireita: pula os pontos que dá para ver direto
		var ve=func(a,b):
			var n=ceili(Vector2(a[0]-b[0],a[1]-b[1]).length()*2);for i in range(1,n):if livre(m,roundi(lerpf(a[0],b[0],i/float(n))),roundi(lerpf(a[1],b[1],i/float(n))),fo):return false
			return true
		var s=[l[0]];var i=0;while i<l.size()-1:
			var j=l.size()-1;while j>i+1 and not ve.call(l[i],l[j]):j-=1
			s.append(l[j]);i=j
		var p=s.map(func(e_):return Vector2(e_[0],e_[1])*AUC);p.pop_back();if falta:return p
		if G!=null:
			if p.size():p[0]=G
			else:p.append(G)
		else:p.push_front(de0)
		return p
	static func I_pos(I)->Vector2:return Vector2.ZERO if I is String else Vector2(I.x,I.z)
func au_barco():return jogo.br.pil.b if jogo.br.pil else jogo.br.meu
func nome_au(I)->String:return "sua ilha" if not I is String and I.i==jogo.minha else nome(I)
func rota(I,volta:Callable)->void:
	var b=au_barco();var K=b.K;var R=Rota.new();R.na=jogo.nm.f>0
	for q in jogo.M.L:
		if q.m==null:continue
		var pi=null;if q.m.pier!=null:
			var n=Barcos.bracos(q);var z0=float(q.m.pier.z0);if q.deq:for e in q.deq:z0=minf(z0,e[2])
			pi=[10.2 if n else 5.0,z0,float(q.m.pier.z1)]
		R.ilhas.append([q.x,q.z,float(q.m.r),pi,q])
	var c=K.c if K.nau else 2.5;var G=null;if not I is String:
		var va=jogo.br.vaga;if I.i==jogo.minha and va!=null and jogo.br.pil==null:var s=signf(va.x-I.x) if absf(va.x-I.x)>3 else 0.0;var f=c+3.5+K.c+5;G=Vector2(va.x+s*f,va.y) if s else Vector2(va.x,va.y-f)
		elif I.m.pier!=null:
			var z0=float(I.m.pier.z0);if I.deq:for e in I.deq:z0=minf(z0,e[2])
			G=Vector2(I.x,I.z+z0-c-10.5)
	var o=Vector2(b.x,b.z);var id=cid;var t=[0];t[0]=WorkerThreadPool.add_task(func():var p=R.acha(o,c,K.l if K.nau else 2.0,I,G);(func():WorkerThreadPool.wait_for_task_completion(t[0]);volta.call(p)).call_deferred())
func vai_so(I)->void:
	DEST=I;if jogo.br.bordo or jogo.br.pil:AUE=null;comeca(I)
	else:AUE=I;jogo.ui.avisa("Pegue o leme","O barco vai sozinho até %s."%nome_au(I),3.2)
func comeca(I)->void:
	AUt=I;rota(I,func(p):
		if not same(AUt,I):return
		AUt=null;if p.is_empty():AU=null;jogo.som("erro");jogo.ui.avisa("Não achei um caminho","Leve o barco um pouco para longe da terra e tente de novo.",3.0);return
		var o=au_barco();AU={"I":I,"p":p,"px":o.x,"pz":o.z,"tc":0.0,"re":0.0,"la":0.0,"n":0,"fim":false};jogo.ui.avisa("Navegando sozinho","Para %s. Mexa no controle para assumir o leme."%nome_au(I),3.6);jogo.som("madeira"))
func para(a:String,b:="",s:=2.4)->Array:AU=null;jogo.ui.avisa(a,b,s);return [0.0,0.0]
# o que o leme automático faz neste passo: [frente, lado]
func leme(dt:float,f:float,s:float)->Array:
	if AUE!=null:var I=AUE;AUE=null;if same(DEST,I):comeca(I)
	if AU==null:return [f,s]
	var A=AU;var I=A.I;var o=au_barco();var K=o.K;var v=absf(o.v);var c=K.c if K.nau else 2.5;if Vector2(f,s).length()>.35:para("O leme é seu");return [f,s]
	if A.fim:
		if o.v>.7:return [-.6,0.0]
		jogo.som("pega");return para("Chegamos","Encoste no cais e suba." if I is String else "Encoste na sua vaga." if I.i==jogo.minha else "Desça com cuidado.")
	if I is String and(jogo.nm.f==0 or jogo.nm.f==3) or not I is String and I.m==null:return para("A viagem acabou","O navio foi embora." if I is String else "Essa ilha não está mais aqui.")
	if A.re>0:
		A.re-=dt;if A.re<=0:rota(I,func(p):if AU==A and p.size():A.p=p)
		return [-1.0,A.la]
	A.tc+=dt;if A.tc>3:
		var an=Vector2(o.x-A.px,o.z-A.pz).length();A.px=o.x;A.pz=o.z;A.tc=0.0;if an<2:
			A.n+=1;if A.n>4:return para("O caminho está fechado","Leve o barco você mesmo.",3.0)
			A.re=2.4;A.la=.7 if A.n%2 else -.7;return [-1.0,A.la]
	var P=Vector2(o.x,o.z);var q=A.p[-1];var D=q.distance_to(P);while A.p.size()>1 and D<maxf(9,c*1.5+v*.9):A.p.pop_back();q=A.p[-1];D=q.distance_to(P)
	var e=wrapf(atan2(q.x-o.x,q.y-o.z)-o.yaw,-PI,PI);var r=.4 if absf(e)>1.3 else .65 if absf(e)>.7 else 1.0
	if A.p.size()==1:
		if not I is String and I.m.pier!=null:
			r=minf(r,clampf(D/26,.3,1));if D<4+v:A.fim=true
		else:
			var lo=D-(44.0 if I is String else I.m.r*1.3);if lo<45:r=minf(r,.35 if lo<16 else .6)
			var a=c+2.5+v*1.4;var x=o.x+sin(o.yaw)*a;var z=o.z+cos(o.yaw)*a;if jogo.M.alt(x,z)>-1 or jogo.nm.casco_em(x,z,2.5):A.fim=true
	return [r,clampf(-e*2.2,-1,1)]
