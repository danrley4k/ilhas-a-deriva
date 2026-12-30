class_name Mercante extends Node3D
# o Navio Mercante: chega, ancora no meio do mar com loja e tripulação, e vai embora (nvoAnda, navio e nvoGente, em jogo.js). As fases vêm do servidor (nv); as medidas e quem trabalha nele, de g/navio.json; o desenho, do código do navegador (app_mercante, em js/app.js). As janelas da loja e da bigorna são de js/regras.js
const LOJAS=["mat","sem","com","rar","ven"]
var jogo;var N:={};var f:=0;var fim:=0;var T:=1.0;var g:Node3D=null;var bo:MeshInstance3D=null;var luz:MeshInstance3D=null;var gente:=[];var perto_:=[];var longe:=[];var sg:="";var zona_:=false;var av:=9;var tA:=0.0;var vq:=0;var mw:=0.0
var melP:=0;var melD=null
static var EU=null;static var sY:=0.0;static var cY:=1.0
class Tri extends RefCounted:
	var o:Dictionary;var u:=0.0;var w:=0.0;var yw:=0.0;var vs:=0.0;var t:=0.0;var passo:=0.0;var k:=0.0;var C:=0.0;var L:=[];var mt:=-1.0;var x:=0.0;var y:=0.0;var z:=0.0;var p:Pessoa=null;var dc:=1e9;var ac:=9.0;var fi:=0;var dp:=0.0;var on:=false
func _ready()->void:
	var d=JSON.parse_string(FileAccess.get_file_as_string("res://g/navio.json"));N=d.N;EU=self;sY=sin(float(N.yaw));cY=cos(float(N.yaw))
	for o in d.gente:
		var e=Tri.new();e.o=o;e.u=float(o.get("u",0));e.w=float(o.get("w",0));e.yw=float(o.get("yaw",0));e.t=randf()*20;e.passo=randf()*9;e.fi=randi()%9;o.v=o.v.map(func(v):return int(v))
		if o.has("anda"):
			var s=0.0;var n=o.anda.size();for i in n:var a=o.anda[i];var b=o.anda[(i+1)%n];var l=Vector2(b[0]-a[0],b[1]-a[1]).length();e.L.append([s,s+l,Vector2(a[0],a[1]),Vector2(b[0],b[1])]);s+=l
			e.C=s;e.k=randf()*s
		gente.append(e)
func limpa()->void:
	f=0;zona_=false;av=9;melP=0;melD=null;some()
func some()->void:
	if g:g.queue_free();g=null;luz=null
	if bo:bo.queue_free();bo=null
	perto_=[];longe=[];sg="";for e in gente:tira(e)
func tira(e:Tri)->void:
	if e.p:e.p.queue_free();e.p=null
	e.on=false
# ───────── o lugar: u para o lado, w para a proa, em metros
static func dentro(x:float,z:float)->Vector2:var dx=x-float(EU.N.x);var dz=z-float(EU.N.z);return Vector2(dx*cY-dz*sY,dx*sY+dz*cY)
static func fora(u:float,w:float)->Vector2:return Vector2(float(EU.N.x)+u*cY+w*sY,float(EU.N.z)-u*sY+w*cY)
static func meia(w:float)->float:return 7.5*sqrt(maxf(0,1-pow((w-10)/24,2))) if w>10 else 7.5-1.4*pow((-22-w)/10,2) if w<-22 else 7.5
# o que se pisa naquele ponto; -99 no mar (pisoNavio, em public/mundo.js)
func no_navio(u:float,w:float)->float:
	var a=absf(u);var b=meia(w) if w>N.w0 and w<N.w1 else 0.0
	if a<b:
		var escP=a>3.2 and a<5.4;var escF=a<1.5;var y:float=N.D
		if w<-20:y=N.POPA
		elif w<-15.6 and escP:y=lerpf(N.POPA,N.D,(w+20)/4.4)
		elif w>21:y=N.PROA
		elif w>17.6 and escF:y=lerpf(N.D,N.PROA,(w-17.6)/3.4)
		if a>b-.35 or w<N.w0+.35:
			if not(w>0 and w<2.5):y+=1
		elif w<-20 and w>-20.35 and not escP or w>21 and w<21.35 and not escF:y+=.95
		return y
	if a<12.6 and absf(w)<16:return (lerpf(N.CAIS_N,N.D,(w+10)/10) if w<0 else float(N.D))+(1.0 if a>9.45 or w>2.2 else 0.0) if a<9.7 and w>-10 and w<2.5 else float(N.CAIS_N)
	return -99.0
# o piso dele em (x, z), só com ele ancorado; -99 fora
static func piso(x:float,z:float)->float:
	if EU==null or EU.f!=2 or absf(x)>40 or absf(z)>40:return -99.0
	var q=dentro(x,z);return EU.no_navio(q.x,q.y)
static func no_cais(x:float,z:float)->bool:return EU!=null and EU.f==2 and absf(piso(x,z)-float(EU.N.CAIS_N))<.01
func a_bordo()->bool:return f==2 and jogo.estado=="jogo" and not jogo.br.bordo and jogo.br.pil==null and not jogo.nada and piso(jogo.pos.x,jogo.pos.z)>-50
func na_zona()->bool:return f>0 and Vector2(jogo.pos.x-N.x,jogo.pos.z-N.z).length()<N.zona
# quanto falta (ou passou) para o lugar, em metros, no rumo dele
func dist()->float:
	var k=clampf(1-(fim-Time.get_ticks_msec())/1000.0/T,0,1);return -float(N.V)*pow(1-k,1.7) if f==1 else float(N.V)*pow(k,1.8) if f==3 else 0.0
func resta()->float:return maxf(0,(fim-Time.get_ticks_msec())/1000.0)
func casco_em(x:float,z:float,q:float)->bool:
	if f==0:return false
	var e=dentro(x,z);var w=e.y-dist();var a=absf(e.x);return w>N.w0-q and w<N.w1+q and a<meia(clampf(w,-31.9,33))+q or f==2 and a<12.6+q and absf(w)<16+q
# quem está no caminho, ou no lugar onde ele ancora, é empurrado para o lado
func empurra(b,dt:float)->void:
	if f==0 or b==null or not casco_em(b.x,b.z,(b.K.l if b.K.nau else 2.05*b.K.e)-.12):return
	var s=-1.0 if dentro(b.x,b.z).x<0 else 1.0;var v=6.0 if f==2 else 15.0;b.x+=cY*s*v*dt;b.z-=sY*s*v*dt;if f!=2:b.v=0
func anda(p:Vector3,nada:bool,dt:float)->Vector3:
	if f==0:return p
	if f!=2:
		if nada and casco_em(p.x,p.z,.6):var s=-1.0 if dentro(p.x,p.z).x<0 else 1.0;p.x+=cY*s*12*dt;p.z-=sY*s*12*dt
		return p
	if p.y<3 or absf(p.x)>40 or absf(p.z)>40:return p
	var q=dentro(p.x,p.z);var m=false
	for o in N.obst:
		var d=q-Vector2(o[0],o[1]);var l=d.length();var R=float(o[2])+.38;if l<R and l>.001:q=Vector2(o[0],o[1])+d/l*R;m=true
	for e in gente:
		if not e.on or absf(e.y-p.y)>1.5:continue
		var d=q-Vector2(e.u,e.w);var l=d.length();if l<.64 and l>.001:q=Vector2(e.u,e.w)+d/l*.64;m=true
	if m:var r=fora(q.x,q.y);p.x=r.x;p.z=r.y
	return p
# ───────── do servidor
const LADOS=["norte","nordeste","leste","sudeste","sul","sudoeste","oeste","noroeste"]
static func bussola(x:float,z:float)->String:return LADOS[(roundi(atan2(x,-z)/(PI/4))+8)%8]
func onde_esta()->Array:var x=N.x-jogo.pos.x;var z=N.z-jogo.pos.z;return [roundi(Vector2(x,z).length()/10)*10,bussola(x,z)]
func chega(d:Dictionary,quieto:=false)->void:
	var era=f;f=int(d.f);fim=Time.get_ticks_msec()+int(float(d.r)*1000);T=maxf(.1,float(d.T));av=9
	if f==0 or f==3:
		if jogo.cr.ab and str(jogo.cr.v.get("a","")).begins_with("lj"):jogo.cr.fecha()
	jogo.rg.mudou();if quieto:
		if f==2:jogo.nf.depois(8.0,func():
			var v=onde_esta();if f==2 and v[0]>90:jogo.ui.avisa("O Navio Mercante está no mar","Loja e área segura a %d m, ao %s."%v,5.2))
		return
	if jogo.estado!="jogo" or f==0:return
	var v=onde_esta();var D=v[0];var o=v[1];var mi=func(n):return "%d minutos"%roundi(n/60) if n>90 else "1 minuto" if n>50 else "%d segundos"%roundi(n)
	if f==1 and era!=1:jogo.ui.avisa("Navio Mercante à vista!","Ele ancora no meio do mar em %s. A %d m, ao %s."%[mi.call(float(d.r)),D,o],6.0);jogo.som("sino")
	elif f==2:jogo.ui.avisa("O Navio Mercante ancorou","Loja e área segura a %d m, ao %s. Fica %s."%[D,o,mi.call(float(d.r))],6.0);jogo.som("sino")
	elif f==3:jogo.ui.avisa("O Navio Mercante partiu","Ele volta daqui a pouco.",3.6);jogo.som("sino")
func recebe(t:String,d:Dictionary)->void:
	match t:
		"nv":chega(d)
		"lj":jogo.som("moeda");jogo.rg.faz(["lojou",d])
		"bg":jogo.som("bigorna");jogo.rg.faz(["bigou",d])
		"mel":melD=d
		"esp":jogo.som("vence");efeito({"ok":1,"n":5});jogo.rg.faz(["espou",d])
# a bigorna do Mestre: a resposta espera o martelo bater três vezes
func martela(esp:bool)->void:
	if esp:melP=Time.get_ticks_msec()+1300;melD=null
	for e in gente:if e.o.get("bg"):e.mt=0.0
	for i in 3:jogo.nf.depois(i*.4,func():jogo.som("bigorna"))
func bate_big(dc:float)->void:
	var q=fora(-4.9,12.2);var y=float(N.D)+.90;var ag=jogo.br.ag;ag.solta(q.x,y,q.y,Color("ffc861"),7 if jogo.cfg.q else 4,{"e":.05,"f":2.3,"vy":1.6,"g":-9,"s":.024,"v":.42});if dc<14:ag.solta(q.x,y+.02,q.y,Color("ffe2a0"),1,{"e":.01,"f":0,"vy":.1,"g":0,"s":.16,"v":.12,"c":.2})
func efeito(d:Dictionary)->void:
	if g==null or f!=2:return
	var q=fora(-4.9,12.2);var x=q.x;var z=q.y;var y=float(N.D)+.90;if Vector2(x-jogo.cam.position.x,z-jogo.cam.position.z).length()>70:return
	var n=clampi(int(d.get("n",0)),1,5);var m=1.0 if jogo.cfg.q else .55;var ag=jogo.br.ag
	if d.get("ok"):
		var c=Color(["","ffe6ae","ffe6ae","7cc4ff","c98bff","ffc93c"][n])
		jogo.efx.coluna(Vector3(x,y-.02,z),1.5+.32*n,.34+.05*n,0 if n<3 else n-2,1.5+.12*n)
		ag.solta(x,y,z,Color("ffd36a"),roundi((26+n*7)*m),{"e":.07,"f":2.6,"vy":4.6,"g":-8.5,"s":.030,"v":1.1});ag.solta(x,y+.05,z,c,roundi((14+n*4)*m),{"e":.30,"f":.55,"vy":1.7,"g":.2,"s":.030,"v":1.5,"k":2});ag.solta(x,y,z,c,roundi(16*m),{"e":.05,"f":4.2,"vy":.5,"g":-1.5,"s":.026,"v":.45,"k":2})
	else:
		ag.solta(x,y+.06,z,Color("6a625c"),roundi(8*m)+2,{"e":.42,"f":1.1,"vy":.9,"g":.15,"s":.085,"v":1.6,"c":1.2});ag.solta(x,y+.10,z,Color("3d3734"),roundi(9*m)+1,{"e":.30,"f":.7,"vy":1.7,"g":-.35,"s":.075,"v":1.9,"c":1.3});ag.solta(x,y,z,Color("ff6a2a"),roundi(9*m),{"e":.05,"f":1.6,"vy":1.9,"g":-8,"s":.022,"v":.6});ag.solta(x,y,z,Color("5b636a"),roundi(6*m),{"e":.06,"f":1.8,"vy":2.2,"g":-10,"s":.030,"v":.9})
# ───────── o que dá para fazer a bordo
func acoes(L:Array)->void:
	if f!=2 or absf(jogo.pos.x)>40 or absf(jogo.pos.z)>40:return
	var p:Vector3=jogo.pos
	for e in gente:
		if not e.on or absf(e.y-p.y)>=2:continue
		var d=Vector2(e.x-p.x,e.z-p.z).length();var lj=e.o.has("lj");var bg=e.o.has("bg");if d>4.2:continue
		var q=d-(1.6 if lj else 1.2 if bg else 0.0);if q>(2.4 if lj else 2.5):continue
		L.append({"q":q,"r":"Loja" if lj else "Bigorna" if bg else "Falar","i":"moeda" if lj else "bigorna" if bg else "conversa","a":4.2,"p":func():return Vector2(e.x,e.z),"f":(func():jogo.cr.abre("loja:"+str(e.o.lj))) if lj else (func():jogo.cr.abre("big")) if bg else fala.bind(e)})
func fala(e:Tri)->void:
	var l=e.o.fala;e.fi=(e.fi+1)%l.size();jogo.ui.avisa(str(e.o.n),str(l[e.fi]),4.6);if jogo.co.ace<0:jogo.co.ace=0.0
	if not e.o.has("mart"):e.ac=-.35
# ───────── o modelo. Perto, em fatias da popa à proa; longe, o da Leve, inteiro
static func arg(q:int)->Dictionary:return {"q":q}
func pede(q:int):return jogo.br.modelo_("mer%d"%q,"app_mercante",arg(q),1.0)
func monta()->void:
	var Q=int(jogo.cfg.q);var a=pede(0);if a==null:return
	var c=pede(Q) if Q else a;var s="%d%s%s"%[Q,c!=null,jogo.ultra()];if s==sg and g:return
	sg=s;if g:g.queue_free();bo.queue_free()
	g=Node3D.new();add_child(g);perto_=[];longe=[];var D=(120.0 if Q>1 else 85.0)*jogo.br.kd();var mi=jogo.br.mi;var M0=Casas.mt(mini(Q,1));var p=c!=null and Q>0
	if p:for k in c:if k[0]=="m" or k[0]=="p":perto_.append(mi.call(g,c[k],Casas.mt(Q) if k[0]=="m" else Barcos.bm(Q),0,0))
	longe=[mi.call(g,a.m,M0,0,0),mi.call(g,a.p,Barcos.bm(0),0,0)];g.set_meta("D",D if p else 0.0)
	if Q==2:mi.call(g,a.m,M0,0,0,2);mi.call(g,a.p,Barcos.bm(0),0,0,2)
	mi.call(g,a.mS,Obras.sombra(),0,130,1,1);mi.call(g,a.pS,Obras.sombra(),0,130,1,1);luz=mi.call(g,a.luz,Obras.claro(),0,330);luz.visible=false
	bo=mi.call(self,(c if p else a).b,Casas.mt(Q),0,330);bo.position=Vector3(N.x,0,N.z)
func quadro(dt:float)->void:
	var mw_=clampf(mw+(dt if f else -dt)*.72,0,1);if mw_!=mw:
		mw=mw_;Mundo.calmo=mw;for m in jogo.aguas():m.set_shader_parameter("uMa",Vector4(jogo.M.uma,0,0,mw))
	if melD!=null and Time.get_ticks_msec()>=melP:var d=melD;melD=null;melP=0;efeito(d);jogo.som("vence" if d.get("ok") else "quebrou");jogo.rg.faz(["melou",d])
	elif melP and Time.get_ticks_msec()>melP+2900:melP=0;jogo.rg.faz(["melou",null])
	if f==0:
		if g:some()
		return
	vq+=1;if g==null or vq%40==0:monta()
	var d=dist();var c=fora(0,d);var t:float=jogo.uT;var an=f==2;var cam=jogo.cam.position;var D=Vector2(c.x-cam.x,c.y-cam.z).length()
	if g:
		g.position=Vector3(c.x,0.0 if an else .14*sin(t*.9),c.y);g.basis=Basis.from_euler(Vector3(0.0 if an else .012*sin(t*.7),N.yaw,0.0 if an else .02*sin(t*.8)),EULER_ORDER_YXZ);g.visible=D<620;var pe=D<g.get_meta("D");for n in perto_:n.visible=pe
		for n in longe:n.visible=not pe
		luz.visible=jogo.dia.aceso
	# espuma na proa
	if not an and D<230 and randf()<dt*26:
		var v=clampf(-d/60,0,1) if f==1 else clampf(d/40,0,1);if v>.1:for s in[-1.0,1.0]:var q=fora(s*(1+randf()*3),d+31-randf()*5);jogo.br.ag.solta(q.x,.3,q.y,Color("f2fffd"),2,{"e":1.6,"f":2.4,"vy":2.6,"g":-7,"s":.12,"v":.8})
	povo(dt,d,D);tA-=dt;if tA>0 or jogo.estado!="jogo":return
	tA=.4;var p=Vector2(jogo.pos.x-N.x,jogo.pos.z-N.z).length();var zo=p<N.zona;var r=resta()
	if zo!=zona_:
		zona_=zo;if an:jogo.ui.avisa("Área segura" if zo else "Você saiu da área segura","Aqui ninguém ataca ninguém. Encoste no cais e suba pela prancha." if zo else "",3.8 if zo else 1.8)
	if an and zo:for e in[[120,2,"O navio parte em 2 minutos"],[30,1,"O navio parte em 30 segundos!"]]:if r<e[0] and r>e[0]-15 and av>e[1]:av=e[1];jogo.ui.avisa(e[2],"Volte para a sua jangada.",4.2);jogo.som("sino")
static func dif(a:float,b:float)->float:return wrapf(b-a,-PI,PI)
static func firme(k:float,dt:float)->float:return k*dt/(1.0+k*dt)
# ───────── a tripulação
func povo(dt:float,d:float,D:float)->void:
	if D>150 or g==null:
		for e in gente:if e.p or e.on:tira(e)
		return
	var pp:Vector3=jogo.pos;var Q=int(jogo.cfg.q);var lim=75.0 if jogo.cel else 120.0;var troca=false;var yaw:float=N.yaw
	for i in gente.size():
		var e=gente[i];var o=e.o;if Q==0 and jogo.cel and not o.get("leve"):continue
		var vel=0.0;var pd=Vector2(pp.x-e.x,pp.z-e.z).length() if e.on else 1e9;var al=atan2(pp.x-e.x,pp.z-e.z)-yaw
		if e.L.size():
			var q=pd<1.9 and absf(pp.y-e.y)<1.6 or sin(e.t*.21+i)>.86;if not q:vel=float(o.vel)
			e.k=fmod(e.k+vel*dt,e.C);var l=e.L[0];for a in e.L:if e.k<a[1]:l=a;break
			var h=(e.k-l[0])/(l[1]-l[0]);var c=l[2].lerp(l[3],h);e.u=c.x;e.w=c.y;if not q:e.yw+=dif(e.yw,atan2(l[3].x-l[2].x,l[3].y-l[2].y))*firme(5,dt)
			elif pd<2.4:e.yw+=dif(e.yw,al)*firme(6,dt)
		else:
			var a=float(o.yaw);if e.on and not o.has("mart") and pd<5.5:a+=clampf(dif(a,al),-1.1,1.1)
			e.yw+=dif(e.yw,a)*firme(4,dt)
		e.t+=dt;e.vs=lerpf(e.vs,vel,firme(7,dt));e.passo+=dt*Pessoa.cadencia(e.vs);var q=fora(e.u,e.w+d);e.x=q.x;e.z=q.y;var y=no_navio(e.u,e.w);e.y=y if y>-50 else float(N.D);e.dc=Vector2(e.x-jogo.cam.position.x,e.z-jogo.cam.position.z).length()
		var v=e.dc<lim and(f==2 or absf(e.u)<8);if not v:
			if e.p:e.p.visible=false
			e.on=false;continue
		var lg=e.dc>jogo.gente_d();if e.p==null:
			if troca or not vestir(e,Q,lg):continue
			troca=true
		elif(vq+i)%12==0:vestir(e,Q,lg)
		e.on=true;e.p.visible=true;e.p.position=Vector3(e.x,e.y+g.position.y,e.z);e.p.basis=Basis(Vector3.UP,yaw+e.yw)*Basis.from_scale(Vector3(o.esc[0],o.esc[1],o.esc[2]) if o.has("esc") else Vector3.ONE);e.p.sombra(jogo.sombra and e.dc<20)
		if o.has("mart"):
			var mp=o.has("bg") and melP>0;if e.mt>=0:
				var a=e.mt;e.mt+=dt/(1.3 if mp else 1.1);if o.has("bg") and e.dc<34:for b in[.25,.55,.85]:if a<b and e.mt>=b:bate_big(e.dc)
				if e.mt>=1:e.mt=-1.0
			elif mp or sin(e.t*.8)>-.2:e.mt=0.0
		e.dp+=dt;if e.ac<9:e.ac+=dt/1.55 if e.ac>=0 else dt;if e.ac>1:e.ac=9.0
		var vis=jogo.cam.is_position_in_frustum(Vector3(e.x,e.y+1,e.z)) or e.dc<10;if(not vis or e.dc>14) and(vq+i)%(4 if not vis or e.dc>40 else 2):continue
		e.p.passada(e.vs,e.passo,e.t,0,false);if e.mt>=0:e.p.gesto("martelo",clampf(e.mt,0,1),0)
		elif e.ac>=0 and e.ac<1:e.p.mistura("acenoE" if o.has("mao") else "aceno",e.ac,1.0,false)
		e.p.poe(firme(40,e.dp));e.dp=0
func vestir(e:Tri,Q:int,lg:bool)->bool:
	var o=e.o;var q="L" if lg else str(Q);var tr=str(o.get("tr",""));var fe=int(o.f);var k=int(o.v[2])
	if not Pessoa.tem_tr("L",fe,k,tr) or not Pessoa.tem_tr(q if Q or lg else "L",fe,k,tr):return false
	if e.p==null:e.p=Pessoa.new();add_child(e.p);e.p.mao({"fH":"martelo","fL":"lanca"}.get(str(o.get("mao","")),""))
	e.p.veste_tr(fe,o.v,int(o.s),Q,lg,tr);return true
# os nomes em cima deles: os da loja se leem de longe
func nomes(c:Interface,h:float)->void:
	if f!=2:return
	for e in gente:
		if not e.on or e.p==null:continue
		var lj=e.o.has("lj");var fa=e.o.get("fala",[]).size()>2;if e.dc>42 if lj else(Vector2(e.x-jogo.pos.x,e.z-jogo.pos.z).length()>(16 if fa else 6) or absf(e.y-jogo.pos.y)>2.5):continue
		c.placa_npc(str(e.o.n),e.p.position+Vector3(0,2.32,0),h,Color("ffd23f") if lj else Color("f4e6c8"))
