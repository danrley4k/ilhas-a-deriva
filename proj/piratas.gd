class_name Piratas extends Node3D
# piratas (na ilha, no mar e pulando para o barco de alguém) e fantasmas: o corpo é o das pessoas, com a roupa deles (Pessoa.veste_pi), e os barcos em que eles vêm. O servidor manda onde estão e o que fazem; as contas de desenho são as de pirata() e navios(), em jogo.js
const COD=5|1<<5;const BAQ=[1.05,.62,.84];const PULA=.62;const CABECA=.885
var jogo;var l:={};var nav:={};var vq:=0;var solt:=[]
class Pi extends RefCounted:
	var efe=null;var id:=0;var i:=0;var k:=0;var n:=0;var pi:=1;var F:Dictionary;var x:=0.0;var y:=1e9;var z:=0.0;var yaw:=0.0;var tx:=0.0;var tz:=0.0;var ty:=0.0;var v:=0.0;var vs:=0.0;var hp:=100.0;var golpe:=-1.0;var dor:=0.0;var passo:=0.0;var cai:=0.0;var fl:=0;var ay:=0.0;var nb:=0;var nu:=0.0;var nw:=0.0
	var lu=null;var lw:=0.0;var gh=null;var pu:=1.0;var pa:=Vector3.ZERO;var fan:=false;var p:Pessoa=null;var D:=0.0;var im:=false;var cb:=0;var sc:MeshInstance3D=null;var pt:MeshInstance3D=null;var ch:MeshInstance3D=null;var avT:=0.0;var avM:=1.0;var bv:=false;var bp:=Vector3.ZERO;var bw:=.95;var acum:=0.0;var nv:=0
class Nav extends RefCounted:
	var i;var co:=false;var so:=false;var b;var f:=0;var n:=0;var n0:=0;var sq:=0;var ab:=0.0;var s:=0.0;var pg=null;var tx:=0.0;var tz:=0.0;var ty:=0.0;var sub:=0.0;var na:=0;var af:=false
func limpa()->void:
	for id in l.keys():tira(l[id])
	for i in nav.keys():tira_nav(i)
	solt=[]
func tira(e:Pi)->void:
	if e.p:e.p.queue_free()
	l.erase(e.id)
func tira_nav(i)->void:jogo.br.tira(nav[i].b);nav.erase(i)
func barcos()->Array:return nav.values().map(func(N):return N.b)
static func num(v,k:int,p:=0.0)->float:return float(v[k]) if v.size()>k and v[k]!=null else p
# ───────── do servidor: [id, qual, x, z, rumo, vida %, golpe, velocidade, altura dos pés, estado, barco, u, w]
func chega(L:Array,N:Array)->void:
	var vi={}
	for g in L:
		for v in g[1]:chega1(g[0],v,vi)
	for id in l.keys():if not vi.has(id) and l[id].cai==0:tira(l[id])
	chega_nav(N);quadro_pir()
func chega1(i,v,vi:Dictionary)->void:
		var id=int(v[0]);vi[id]=1;var e=l.get(id)
		if e==null:
			e=Pi.new();e.id=id;e.i=int(i);e.k=int(v[1]);e.F=Feras.B[e.k];e.n=id&3;e.pi=5 if e.k in[5,13] else e.n+1;e.fan=e.F.get("gen")!=null;e.x=float(v[2]);e.z=float(v[3]);e.yaw=float(v[4]);e.passo=randf()*9;e.cb=randi()%3;l[id]=e
		if e.cai>0:return
		var hp=float(v[5]);if hp<e.hp and e.hp-hp>.5:e.dor=1.0
		var nb=int(num(v,10));if nb!=e.nb:
			e.nb=nb;e.lu=null;if e.y<1e8:e.pu=0.0;e.pa=Vector3(e.x,e.y,e.z)
		e.nu=num(v,11);e.nw=num(v,12);e.ay=num(v,8);e.fl=int(num(v,9));e.tx=float(v[2]);e.tz=float(v[3]);e.ty=float(v[4]);e.hp=hp;e.v=num(v,7);var go=num(v,6,-1.0);if go>=0 and e.golpe<0:e.golpe=go;e.cb=(e.cb+1)%3
func chega_nav(N:Array)->void:
	var vn={}
	for q in N:
		var i=int(q[0]);vn[i]=1;var cod=int(num(q,11,COD)) if i<0 else COD;var o=nav.get(i);if o==null:
			o=novo(i,float(q[1]),float(q[2]),float(q[3]));o.co=i<0;o.na=cod
		var f=int(q[4]);if f==1 and o.f!=1:jogo.sn.em("corneta",q[1],q[2],420)
		if Vector2(o.b.x-q[1],o.b.z-q[2]).length()>30:o.b.x=q[1];o.b.z=q[2]
		o.tx=q[1];o.tz=q[2];o.ty=q[3];o.f=f;o.n=int(num(q,5));o.n0=int(num(q,6));o.sq=int(num(q,7));o.ab=num(q,8);o.s=num(q,9);o.pg=q[10] if q.size()>10 else null
	for i in nav.keys():if not nav[i].so and not vn.has(i):tira_nav(i)
func novo(i,x:float,z:float,yaw:float)->Nav:
	var o=Nav.new();o.i=i;var b=Barcos.Barco.new();jogo.br.nasce(b);b.x=x;b.z=z;b.yaw=yaw;b.on=true;o.b=b;o.tx=x;o.tz=z;o.ty=yaw;nav[i]=o;return o
# jangadas montadas na praia, de quem pegar o leme: [id, x, z, rumo, cor]
func soltas(L:Array)->void:
	var vi={}
	for q in L:
		var i=str(q[0]);vi[i]=1;var o=nav.get(i);if o==null:o=novo(i,q[1],q[2],q[3]);o.so=true;o.na=int(num(q,4))
		o.b.x=q[1];o.b.z=q[2];o.b.yaw=q[3];o.tx=q[1];o.tz=q[2];o.ty=q[3];o.f=6
	for i in nav.keys():if nav[i].so and not vi.has(i):tira_nav(i)
func morre(e:Pi,d:Dictionary)->void:
	var pe=Vector2(jogo.pos.x-e.x,jogo.pos.z-e.z).length()<60
	if d.get("a"):
		if pe:jogo.br.ag.solta(e.x,0,e.z,Color("eafffb"),14,{"e":1})
		tira(e);return
	e.cai=.001;e.golpe=-1;e.bv=false;if pe:jogo.fr.som("morreu",e.x,e.z,65,"chefe" if e.k==13 else "fantasma" if e.fan else "pirata")
var avPr:=-9e9
func avisa(e:Pi,d:Dictionary)->void:
	if d.k=="calma":e.avT=0;return
	if d.k!="avisa":return
	e.avM=maxf(.2,d.T);e.avT=e.avM;jogo.sn.em("urra",e.x,e.z,48);var t=Time.get_ticks_msec();if int(d.get("j",0))==jogo.rd.eu and t-avPr>9000:avPr=t;jogo.ui.avisa("Um fantasma viu você" if e.k==12 else "O almirante viu você" if e.k==13 else "Um pirata viu você","Recue agora para escapar.",1.8)
func barco_de(e:Pi):
	if e.nb==0:return null
	if e.nb==jogo.rd.eu:return jogo.br.meu
	var P=jogo.gt.l.get(e.nb);return P.bar if P else null
static func firme(k:float,dt:float)->float:return k*dt/(1.0+k*dt)
# ───────── cada quadro
func quadro(dt:float)->void:
	vq+=1;if nav.size():navios(dt)
	if l.is_empty():return
	var q=1-exp(-dt*9);for e in l.values():pirata(e,dt,q)
func navios(dt:float)->void:
	var br=jogo.br;var M:Mundo=jogo.M;var q=firme(6,dt);var pos:Vector3=jogo.pos;var cp=jogo.cam.position
	for N in nav.values():
		var b=N.b;b.D=Vector2(b.x-pos.x,b.z-pos.z).length();b.soq-=1;if b.soq<=0 or b.mod==null and b.soq%6==0:
			b.soq=30;if N.so:br.veste(b,0,0,N.na%5)
			else:br.veste(b,N.na,0,4)
		var K=b.K;var lv=null;if N.f!=5 and not br.bordo and not jogo.nada and br.car==null and br.sb==null and jogo.chao and absf(pos.y-b.y-K.a)<.7 and b.D<K.raio:
			var u=b.u(pos.x,pos.z);if K.dentro(u.x,u.y):lv=u
		var y0=b.yaw;b.x=lerpf(b.x,N.tx,q);b.z=lerpf(b.z,N.tz,q);b.yaw+=wrapf(N.ty-b.yaw,-PI,PI)*q;b.v=0.0;N.sub=N.sub+dt*.5 if N.f==5 else 0.0
		br.boia(b,dt,b.D<60);b.rx=b.fp+b.ap+N.sub*.12;b.rz=b.fr+b.ar+N.sub*.2;b.y=maxf(b.y,M.alt(b.x,b.z)+.3)-N.sub
		if N.f==5 and not N.af:
			N.af=true;if b.D<160:jogo.sn.em("quebrou",b.x,b.z,150);jogo.sn.em("agua",b.x,b.z,90);jogo.lt.impacto(b.x,.6,b.z,3.0,1);br.ag.solta(b.x,b.y+.6,b.z,Color("a8713f"),24,{"e":K.c,"f":3.4,"vy":4,"g":-9.0,"s":.10,"v":1.1});br.ag.cai_agua(b.x,b.z,1.0)
		br.poe(b);b.raiz.visible=N.sub<4 and Vector2(b.x-cp.x,b.z-cp.z).length()<570
		# quem está em cima vai junto
		if lv!=null:var p=b.ponto(lv.x,lv.y);var d=Vector3(p.x-pos.x,0,p.y-pos.z);if d.length()<2:jogo.pos+=d;jogo.alv+=d;jogo.yaw+=wrapf(b.yaw-y0,-PI,PI);pos=jogo.pos
		if(N.f in[1,4] or N.f==6 and Vector2(N.tx-b.x,N.tz-b.z).length()>.25) and randf()<dt*5 and b.D<90:
			var s=sin(b.yaw);var c=cos(b.yaw);var g=-1.0 if N.f==4 else 1.0;for k in[-2.0,2.0]:br.ag.solta(b.x+s*3*g+c*k,.2,b.z+c*3*g-s*k,Color("f2fffd"),1,{"f":.8,"vy":1.6,"g":-8,"s":.05,"v":.55,"e":.5})
func alt_no(e:Pi,b)->float:return b.y+float(e.gh if e.gh!=null else e.ay)-e.lw*sin(b.rx)+e.lu*sin(b.rz)
func pirata(e:Pi,dt:float,q:float)->void:
	var M:Mundo=jogo.M;var t=jogo.uT;var cp=jogo.cam.position;var I=M.L[e.i] if e.i<M.L.size() else null;var N=nav.get(int(e.ay) if I==null else e.i);var bo=e.fl&1 and N!=null;var R=barco_de(e)
	if e.cai>0:cai(e,dt,N if I==null or bo else null,R);return
	if Vector2(e.tx-e.x,e.tz-e.z).length()>9:e.x=e.tx;e.z=e.tz
	else:e.x+=(e.tx-e.x)*q;e.z+=(e.tz-e.z)*q
	e.yaw+=wrapf(e.ty-e.yaw,-PI,PI)*q;e.dor=maxf(0,e.dor-dt*1.8);e.vs=lerpf(e.vs,e.v,1-exp(-dt*10));e.passo+=dt*Pessoa.cadencia(e.vs);if e.golpe>=0:
		e.golpe+=dt;if e.golpe>.85:e.golpe=-1.0
	if e.avT>0:e.avT-=dt
	var y=e.ay
	if bo:
		if N.co:
			var u=Casco.em(N.tx,N.tz,N.ty,e.tx,e.tz);if e.lu==null:e.lu=u.x;e.lw=u.y
			else:e.lu=lerpf(e.lu,u.x,q);e.lw=lerpf(e.lw,u.y,q)
			var p=N.b.ponto(e.lu,e.lw);e.x=p.x;e.z=p.y
		y=N.b.y+N.b.K.a
	elif e.fan and I:y=maxf(I.altura(e.x,e.z)-I.sink,M.onda(e.x,e.z,t)-.12)
	if R:
		if e.lu==null:e.lu=e.nu;e.lw=e.nw;e.gh=e.ay
		else:e.lu=lerpf(e.lu,e.nu,q);e.lw=lerpf(e.lw,e.nw,q);e.gh=lerpf(e.gh if e.gh!=null else e.ay,e.ay,q)
		var p=R.ponto(e.lu,e.lw);e.x=p.x;e.z=p.y;y=alt_no(e,R)
	e.y=y if e.y>1e8 or bo or R else lerpf(e.y,y,1-exp(-dt*12))
	if e.pu<1:
		e.pu+=dt/PULA;var k=minf(1,e.pu);var s=Mundo.ss(0,1,k);if Vector2(e.pa.x-e.x,e.pa.z-e.z).length()<9:e.x=lerpf(e.pa.x,e.x,s);e.z=lerpf(e.pa.z,e.z,s);e.y=lerpf(e.pa.y,e.y,s)+sin(PI*k)*1.1
		if k>=1:jogo.sn.em("madeira",e.x,e.z,30);jogo.br.ag.solta(e.x,e.y+.1,e.z,Color("cbb690"),6,{"e":.6,"f":1.2,"vy":1,"g":-4,"s":.07,"c":.6})
	e.D=Vector2(e.x-cp.x,e.z-cp.z).length();e.acum+=dt;var v=e.D<150 and corpo(e);if e.p:e.p.visible=v
	if not v:e.bv=false;return
	e.p.position=Vector3(e.x,e.y,e.z);e.p.basis=Basis(Vector3.UP,e.yaw).scaled(Vector3.ONE*float(e.F.e));var at=e.fl&16>0;var mao="machado" if e.fl&8 else "" if e.fl&20 else "cutelo" if e.pi==5 else "facao";e.p.mao(mao if e.D<70 else "")
	# de longe, ou fora da tela, a pose é refeita menos vezes
	var pula=1 if e.D<30 else 2 if e.D<60 else 4;if e.D>8 and not jogo.cam.is_position_in_frustum(e.p.position+Vector3(0,1,0)):pula=4
	if(vq+e.id)%pula==0:
		var k=firme(40.0,e.acum);e.acum=0;e.p.passada(e.vs,e.passo,t,3.4*(1-2*e.pu),e.pu<1);if e.fl&4:e.p.gesto("bau",fposmod(t*1.4,1.0),0.0)
		elif e.golpe>=0:e.p.gesto("lenha" if e.fl&8 else "pistola" if at else "lutaP%d"%e.cb,minf(.99,e.golpe/.85),e.vs)
		e.p.poe(k)
	leva(e,at)
	if e.dor<=.05:e.im=false
	elif not e.im:
		e.im=true;if e.D<60:jogo.lt.impacto(e.x,e.y+1.2,e.z,.75,1);jogo.br.ag.solta(e.x,e.y+1.2,e.z,Color("fff3c4"),6,{"f":4,"vy":2.4,"g":-10,"s":.035,"v":.35})
	e.bv=e.hp<100 or Vector2(jogo.pos.x-e.x,jogo.pos.z-e.z).length()<8;e.bp=Vector3(e.x,e.y+2.25*float(e.F.e),e.z);e.bw=2.2 if e.k==13 else 1.35 if e.k==5 else .95
# o corpo: o de perto só quando já foi lido do disco, para nada parar
func corpo(e:Pi)->bool:
	var Q=int(jogo.cfg.q);var nv=Q if Q and e.D<(28.0 if jogo.ultra() else jogo.gente_d())+(1.0 if e.nv else 0.0) else 0;var pi=6 if e.fl&16 and e.pi<5 else e.pi
	if e.p==null and not Pessoa.tem_pi(pi,0):return false
	if e.p==null:e.p=Pessoa.new();add_child(e.p);nv=0
	elif nv and not Pessoa.tem_pi(pi,nv):nv=0
	e.nv=nv;e.p.veste_pi(pi,Q,nv==0,e.fan);e.p.sombra(jogo.sombra and not e.fan and e.D<42);return true
func peca(e:Pi,n:MeshInstance3D,k:String,pai:Node)->MeshInstance3D:
	var Q=int(jogo.cfg.q) if e.D<34 else 0;var g=jogo.cs.ob_.item(k,Q);if g==null and Q:Q=0;g=jogo.cs.ob_.item(k,0)
	if g==null:return n
	if n==null:n=MeshInstance3D.new();n.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;pai.add_child(n)
	if n.mesh!=g:n.mesh=g;n.material_override=Casas.mt(Q)
	return n
# o saco do roubo nas costas, e o chapéu e a pistola de quem atira
func leva(e:Pi,at:bool)->void:
	if e.fl&2:e.sc=peca(e,e.sc,"pi:2",e.p);if e.sc:e.sc.position=Vector3(.10,1.24,-.43);e.sc.rotation=Vector3(-.16,.25,-.12);e.sc.visible=true
	elif e.sc:e.sc.visible=false
	if not at:
		if e.ch:e.ch.visible=false
		if e.pt:e.pt.visible=false
		return
	var sk=e.p.sk;e.ch=peca(e,e.ch,"pi:1",e.p);if e.ch:e.ch.transform=sk.get_bone_global_pose(2)*Transform3D(Basis.from_scale(Vector3.ONE*CABECA),Vector3(0,-1.46*CABECA,0));e.ch.visible=true
	var v=not e.fl&12;if v:e.pt=peca(e,e.pt,"pi:0",e.p)
	if e.pt:
		e.pt.visible=v;if not v:return
		var h=sk.get_bone_global_pose(int(Pessoa.D.fer.maos[1])).origin;var c=sk.get_bone_global_pose(6).origin;var t=e.golpe;var ss=Mundo.ss;var m=ss.call(.04,.24,t)*(1-ss.call(.66,.85,t)) if t>=0 else 0.0;var f=atan2(c.y-h.y,h.z-c.z)
		e.pt.position=h;e.pt.rotation=Vector3(lerpf(clampf(f-.62,-.2,1.25),0.0,m)-(.62*ss.call(.5,.53,t)*(1-ss.call(.56,.80,t)) if t>.5 else 0.0),0,0);e.pt.scale=Vector3.ONE*1.04
# caiu: de bruços, de costas ou de lado, e some no chão
func cai(e:Pi,dt:float,N,R)->void:
	var t0=e.cai;e.cai+=dt;var t=e.cai;var k=e.id%3 if e.id>0 else 0;var b=R if R else N.b if N else null
	if b and e.lu!=null:var p=b.ponto(e.lu,e.lw);e.x=p.x;e.z=p.y;e.y=alt_no(e,b) if R else b.y+b.K.a
	if t>2.6 or e.p==null:tira(e);return
	var cl="queda0" if k==0 else "queda1" if k==1 else "queda2d" if(e.id>>1)&1 else "queda2e";e.p.position=Vector3(e.x,e.y-maxf(0,t-1.7)*.7,e.z);e.p.amostra(cl,minf(.9999,t*1.15/float(Pessoa.C[cl].per)),false);e.p.poe(1.0)
	if e.pt:e.pt.visible=false
	if e.ch and e.ch.visible:e.ch.transform=e.p.sk.get_bone_global_pose(2)*Transform3D(Basis.from_scale(Vector3.ONE*CABECA),Vector3(0,-1.46*CABECA,0))
	if e.sc and e.sc.visible:var u=minf(1,t/.45);e.sc.position=Vector3(.10+.50*u,lerpf(1.24,.17,u*u),-.43-.12*u);e.sc.rotation.z=-.12-1.1*u
	if t0*1.15<BAQ[k] and t*1.15>=BAQ[k] and Vector2(jogo.pos.x-e.x,jogo.pos.z-e.z).length()<60:jogo.br.ag.solta(e.x,e.y+.1,e.z,Color("d9c49a"),7,{"e":.9,"f":1.6,"vy":1.3,"g":-5,"s":.08,"c":.7})
# ───────── o quadro no alto da tela: quem vem, quantos faltam, o baú sendo aberto
var pir=null
func quadro_pir()->void:
	var M:Mundo=jogo.M;var pos=jogo.pos;var N=null;var co=null;var dc=360.0;var mi=jogo.minha
	for q in nav.values():
		if q.so:continue
		if q.co:
			var d=Vector2(q.tx-pos.x,q.tz-pos.z).length();if q.f==1 and d<dc:dc=d;co=q
		elif int(q.i)<M.L.size():
			var I=M.L[int(q.i)];if int(q.i)==mi or Vector2(I.x-pos.x,I.z-pos.z).length()<70:
				if N==null or int(q.i)==mi:N=q
	var era=str(pir);pir=null
	if co and not(N and int(N.i)==mi and N.f<4):
		var ab=0;for e in l.values():if e.nb==jogo.rd.eu and e.cai==0:ab+=1
		var D=roundi(dc/5)*5;pir=["Navio pirata",("%d no seu barco"%ab if ab else "Encostado em você" if D<10 else "A %d m"%D)+". "+("Resta 1 a bordo" if co.n==1 else "Restam %d de %d"%[co.n,co.n0]),D<45,0.0]
	elif N and N.f<=3 and not(N.f==1 and N.s<0):
		var meu=int(N.i)==mi;pir=["Piratas chegando" if N.f==1 else("Estão levando o saque!" if N.sq else "Piratas fugindo") if N.f==3 else "Abrindo "+("o seu" if meu else "o")+" baú!" if N.ab>0 else "Piratas na ilha","Na praia em %d s"%int(N.s) if N.f==1 else "Derrube quem está com o saco" if N.f==3 and N.sq else "Restam %d de %d"%[N.n,N.n0],N.ab>0 or N.f==3 and N.sq>0,N.ab]
	if str(pir)!=era:jogo.ui.pai.queue_redraw()
# a pancada deles em uma peça da casa: lascas, barulho e, se ela mudou de estágio, a parede redesenhada
static func estagio(dn:Dictionary)->String:
	var r=[]
	for k in dn:
		var h=float(dn[k]);if h<67:r.append(str(k)+("b" if h<34 else "a"))
	r.sort();return ",".join(r)
func racha(d:Dictionary)->void:
	var I=jogo.M.L[int(d.i)];if I.lar==null:return
	var k=str(d.k);var h=float(d.h);var p=null;for e in I.lar.l:if Lar.txt(e)==k:p=e;break
	if p==null:return
	var x=I.x+p[1]*3+(0.0 if p[3] else 1.5);var y=float(p[4])-I.sink;var z=I.z+p[2]*3+(1.5 if p[3] else 0.0);var D=Vector2(x-jogo.pos.x,z-jogo.pos.z).length();var era=estagio(I.lar.dn);var dn=I.lar.dn.duplicate()
	if h>0:dn[k]=h
	else:dn.erase(k);if D<55 and jogo.estado!="inicio":jogo.dsb.cai(I,p)
	if D<55:
		var ag=jogo.br.ag;var n=(5 if jogo.cfg.q else 3)*(1 if h>0 else 4);for c in["a8713f","e0b075"]:ag.solta(x,y+1.2,z,Color(c),n,{"e":.7 if h>0 else 2.0,"f":2.6,"vy":2.4,"g":-10,"s":.06,"v":.9})
		if h<=0:ag.solta(x,y+.5,z,Color("cbb690"),12,{"e":2.2,"f":1.6,"vy":1,"g":-1.5,"s":.12,"c":1.2})
		jogo.sn.em("madeira" if h>0 else "quebra",x,z,60);if D<14:jogo.br.tremor=maxf(jogo.br.tremor,.07 if h>0 else .3)
	if h>0:
		if estagio(dn)!=era:jogo.cs.pecas(I,I.lar.l,dn)
		else:I.lar.dn[k]=h
# ───────── o que dá para fazer: pegar uma jangada solta ou a balsa de piratas vencidos
func acoes(L:Array)->void:
	var p:Vector3=jogo.pos
	for N in nav.values():
		var d=Vector2(N.b.x-p.x,N.b.z-p.z).length();var b=N.b;var lu=func():return Vector2(b.x,b.z)
		if N.so:
			if d<6.4:L.append({"q":d*.15,"r":"Remar","i":"vela","a":b.K.raio+1.2,"p":lu,"f":func():jogo.rd.manda({"a":"js","id":N.i});jogo.som("madeira")})
		elif N.f==6 and d<7.4:var pe=toma();L.append({"q":d*.12,"r":"Leme" if pe else "Desmontar","i":"vela" if pe else "martelo","a":b.K.raio+1.2,"p":lu,"f":func():jogo.rd.manda({"a":"jt"});jogo.som("madeira")})
# a balsa cabe em algum lugar meu? (tomaEm, em mundo.js)
func toma()->bool:
	var B=jogo.J.get("bc");var c=0;if jogo.minha>=0 and jogo.M.L[jogo.minha].m:c=Barcos.nv_cais(jogo.M.L[jogo.minha])
	if not B is Array:return true
	for i in 2:
		var b=B[i] if i<B.size() else null;if b==null or not b is Dictionary or(float(b.get("n",0) if b.get("n") else 0)<1 and not b.get("q")):return true
	for b in B:if b is Dictionary and float(b.get("n",9) if b.get("n") else 0)<5:return true
	return false
