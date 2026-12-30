class_name Arco extends Node3D
# o arco: o toque rápido no botão, a mira de quem segura e as flechas no ar. As contas são do navegador (miraArco, comecaMira, miraViva, chegaFlecha e flechas, em jogo.js); quem decide se acertou é o servidor
const ALC=30.0;const LIVRE=60.0;const G=12.0;const V=34.0;const NPT=24;const OLHO=1.57;const LADO=.62
var jogo;var M=null;var seg:=false;var w:=0.0;var cpV=null;var fim:=-9.0;var fl:=[];var tS:=-9.0;var nErro:=0;var semP:=-9.0;var pri:=false
# M: a mira aberta {cp0, c (onde a flecha vai cair), v (o rumo, no tiro para longe), vai (o giro até o alvo)}. w: quanto a câmera já está no olho
func n_fl()->int:return int(Coleta.n1(jogo.J.get("fl",0)))
func tem()->bool:return jogo.co.esp=="arco"
func limpa()->void:
	fecha();for f in fl:f.on=false;f.m.visible=false
	w=0.0;fim=-9.0
func fecha()->void:
	if M:cpV=M.cp0;prende(false)
	M=null;seg=false
func sem()->void:
	if jogo.uT-tS>1.5 or jogo.uT<tS:tS=jogo.uT;jogo.ui.avisa("Sem flechas","Faça mais em Criar.",2.2);jogo.som("erro")
# ───────── o alvo do toque rápido: o inimigo mais no rumo da câmera, ou um animal solto
func perto_():
	var p:Vector3=jogo.pos;var fx=sin(jogo.cy);var fz=cos(jogo.cy);var m=null;var md=1e9;var S=jogo.tu.alvo(ALC);if S!=null:return {"m":{"a":"ar","v":S.id},"o":S,"h":S.y+1.05}
	for L in[jogo.fr.l,jogo.pi.l]:
		var pi=L==jogo.pi.l
		for e in L.values():
			if pi and e.cai>0 or not pi and(e.cai or e.esc or not e.tem or not jogo.cvn.ve_em(e.x,e.z)):continue
			var dx=e.x-p.x;var dz=e.z-p.z;var d=sqrt(dx*dx+dz*dz);if d>ALC:continue
			var f=(dx*fx+dz*fz)/maxf(d,.01);if f<.72 and d>4:continue
			var q=d*(2.2-f*1.2);if q<md:md=q;m={"m":{"a":"ar","i":e.i,"e":e.id},"o":e,"h":e.y+(1.05 if pi else float(e.F.ht)*.55 if e.F.get("ht") else .5*float(e.F.get("e",1.0)))}
	if m:return m
	for a in jogo.gd.l.values():
		if a.m>0 or a.jp==jogo.rd.eu or a.mas or a.dn==1:continue
		var dx=a.x-p.x;var dz=a.z-p.z;var d=sqrt(dx*dx+dz*dz);if d>ALC:continue
		var f=(dx*fx+dz*fz)/maxf(d,.01);if f<.94 and d>3:continue
		var q=d*(3-f*2);if q<md:md=q;m={"m":{"a":"ar","g":a.id},"o":a,"h":a.y+.5}
	return m
func recarga()->float:return 1.02/(1.0+Coleta.bn_v(jogo.co.F(),"arco","a")/100.0)
func puxa(alvo:Dictionary,yaw:float,cd:float)->void:
	var co=jogo.co;jogo.golpe=0.0;jogo.pega=-1.0;co.gn="arco";co.gT=.8;co.ferG="arco";co.guard=2.2;co.mart=-1.0;co.bateu=false;co.soou=true;co.cd=cd;co.alvo=alvo;jogo.yaw=yaw;jogo.som("puxa")
# o toque rápido: atira sozinho em quem está na frente, ou reto para onde a câmera olha
func toque()->void:
	if n_fl()<=0:sem();jogo.co.cd=.4;return
	var a=perto_();if a:puxa({"arq":a.m,"o":a.o},atan2(a.o.x-jogo.pos.x,a.o.z-jogo.pos.z),recarga());return
	puxa({"arq":{"a":"at","v":[sin(jogo.cy)*.998,.06,cos(jogo.cy)*.998],"ra":1}},jogo.cy,recarga())
# a corda soltou: pede ao servidor
func atira(a:Dictionary)->void:
	var o=a.get("o");if o!=null:
		if o is Gado.Bicho and jogo.gd.l.get(o.id)!=o or o is Feras.Fera and o.cai or o is Piratas.Pi and o.cai>0:return
	jogo.rd.manda(a.arq)
# ───────── a mira
func pode()->bool:var b=jogo.br;return jogo.estado=="jogo" and tem() and not b.bordo and b.pil==null and b.sb==null and not jogo.nada and not jogo.ct.on() and not jogo.ui.janela()
func comeca()->void:
	if n_fl()<=0:seg=false;sem();return
	M={"cp0":cpV if cpV!=null else jogo.cp,"c":null,"v":null,"vai":[jogo.cy,.04,.3]};cpV=null;jogo.br.ir=null;prende(true);puxa({"mira":1},jogo.yaw,0.0)
	# já começa apontada para o bicho da frente
	var a=perto_();if a:
		var d=Vector2(a.o.x-jogo.pos.x,a.o.z-jogo.pos.z).length();if d>1.5 and d<ALC:M.vai[0]=atan2(a.o.x-jogo.pos.x,a.o.z-jogo.pos.z);M.vai[1]=clampf(atan2(jogo.pos.y+OLHO-a.h,d),-1.2,1.2)
func cancela()->void:
	if M==null:seg=false;return
	fecha();jogo.golpe=-1.0;jogo.co.alvo=null
func larga(desiste:=false)->void:
	var s_=seg;seg=false;if M==null:
		# soltou antes de a mira abrir (aparelho lento): vale como toque rápido
		if s_ and not desiste:jogo.bate()
		return
	if desiste or M.c==null:cancela();return
	var c=M.c;var v=M.v;fecha();fim=jogo.uT+.42;var co=jogo.co;co.alvo={"arq":{"a":"at","v":[v.x,v.y,v.z].map(func(q):return snappedf(q,.0001))} if v!=null else {"a":"at","c":[Rede.r2(c.x),Rede.r2(c.y),Rede.r2(c.z)]}};co.bateu=false;jogo.golpe=clampf(jogo.golpe,.2,.5);co.cd=.75
# no computador, quem segura o ataque vira a mira com o mouse, sem ele parar na borda da tela
func prende(on:bool)->void:
	if jogo.cel or jogo.ui.toque:return
	if on and(Input.is_mouse_button_pressed(MOUSE_BUTTON_LEFT) or Input.is_physical_key_pressed(KEY_F)):Input.mouse_mode=Input.MOUSE_MODE_CAPTURED
	elif not on and Input.mouse_mode==Input.MOUSE_MODE_CAPTURED:Input.mouse_mode=Input.MOUSE_MODE_VISIBLE
# pular desiste do tiro (chamado antes de andar)
func antes()->void:
	if M and(jogo.ui.pula or Input.is_physical_key_pressed(KEY_SPACE) and not jogo.ui.ch.escreve()):cancela();semP=jogo.uT+.35
	if jogo.uT<semP:jogo.ui.pula=false
static func voo(a:Vector3,b:Vector3,k:float,h:float)->Vector3:var p=a.lerp(b,k);p.y+=h*4*k*(1-k);return p
static func arcoh(a:Vector3,b:Vector3)->float:return Vector2(b.x-a.x,b.z-a.z).length()*.035
func baixo(q:Vector3)->bool:
	var W:Mundo=jogo.M;var h=W.chao_de(q.x,q.z,q.y);return q.y<h or q.y<1.6 and q.y<W.onda(q.x,q.z,jogo.uT)
# o tiro para o céu: a flecha sobe, perde força e cai (lancaF, em mundo.js). Devolve [onde cai, quanto sobe]
func lanca(a:Vector3,d:Vector3)->Array:
	var W:Mundo=jogo.M
	var em=func(t):return Vector3(a.x+d.x*V*t,a.y+d.y*V*t-G*t*t/2,a.z+d.z*V*t)
	var cai=func(t):
		var q=em.call(t);return q.y<maxf(0,W.alt(q.x,q.z))-.05
	var t=.06;while t<6 and not cai.call(t):t+=.08
	var x=maxf(0,t-.08);var y=t;for i in 6:
		var m=(x+y)/2;if cai.call(m):y=m
		else:x=m
	return [em.call(y),G*y*y/8]
# até onde ela chega antes do chão ou de uma parede: de 0 a 1 (paraVoo)
func para(a:Vector3,b:Vector3,h:float)->float:
	var W:Mundo=jogo.M;var u=a;var cs=[];for I in W.viz:if I.lar and Vector2(a.x-I.x,a.z-I.z).length()<80:cs.append(I)
	for i in range(1,31):
		var k=i/30.0;var q=voo(a,b,k,h);if i>1 and i<30 and W.alt(q.x,q.z)>q.y+.12:return k
		for I in cs:if I.lar.cruza(u.x-I.x,u.z-I.z,q.x-I.x,q.z-I.z,(u.y+q.y)/2+I.sink)<=1:return (i-.5)/30
		u=q
	return 1.0
# chamado depois da câmera do quadro anterior e antes da nova
func mira(dt:float)->void:
	var co=jogo.co
	if M and(not pode() or jogo.golpe<0):cancela()
	if seg and M==null and pode() and co.cd<=0 and jogo.golpe<0:comeca()
	var olho=M!=null or jogo.uT<fim and fim-jogo.uT<1;w=lerpf(w,1.0 if olho else 0.0,Gente.firme(11,dt));if w<.004:w=0.0
	if M and M.vai:
		var m=M.vai;var k=Gente.firme(14,dt);jogo.cy+=Gente.dif(jogo.cy,m[0])*k;jogo.cp=lerpf(jogo.cp,m[1],k);m[2]-=dt;if m[2]<=0:M.vai=null
	elif not olho and cpV!=null:
		jogo.cp=lerpf(jogo.cp,cpV,Gente.firme(7,dt));if absf(jogo.cp-cpV)<.01:cpV=null
	if M==null:return
	jogo.golpe=minf(jogo.golpe,.46);co.guard=2.2;jogo.yaw+=Gente.dif(jogo.yaw,jogo.cy)*Gente.firme(16,dt)
	var O:Vector3=jogo.cam.position;var d=-jogo.cam.basis.z;var p:Vector3=jogo.pos;var t0=Vector2(O.x-p.x,O.z-p.z).length()+.4;var t=t0;var fi=0.0
	while t<LIVRE:
		if baixo(O+d*t):
			var a=maxf(t0,t-(.5+t*.025));var b=t
			for i in 6:
				var m=(a+b)/2;if baixo(O+d*m):b=m
				else:a=m
			fi=b;break
		t+=.5+t*.025
	# gente ou bicho na frente do centro da tela
	var al=null;var ta=fi if fi>0 else LIVRE;var L=maxf(1e-6,d.x*d.x+d.z*d.z);var ali=[]
	for P in jogo.gt.l.values():if P.on and P.p and P.p.visible:ali.append([P,P.p.position.y,.6,1.95])
	for e in jogo.fr.l.values():if not e.cai and e.tem:ali.append([e,e.y,float(e.F.r)*e.tam+.25,(float(e.F.ht) if e.F.get("ht") else 1.1*float(e.F.get("e",1.0)))+.3])
	for e in jogo.pi.l.values():if e.cai<=0 and e.p:ali.append([e,e.y,float(e.F.r)+.25,2.1])
	for a in jogo.gd.l.values():if a.no and a.no.visible and a.m<=0 and a.jp!=jogo.rd.eu and not a.mas:ali.append([a,a.y,.62,.95])
	for e in ali:
		var o=e[0];var k=((o.x-O.x)*d.x+(o.z-O.z)*d.z)/L;if k<t0 or k>ta:continue
		var q=O+d*k;if Vector2(q.x-o.x,q.z-o.z).length()<e[2] and q.y>e[1]-.1 and q.y<e[1]+e[3]:ta=k;al=o
	# apontando para alguém ou para o chão, a flecha vai até lá; para o céu ou longe demais, sai no rumo da mira, sobe e cai
	var s=p+Vector3(0,1.35,0);var c=O+d*ta;var rumo=al==null and fi<=0;M.v=d if rumo else null;var h
	if rumo:var f=lanca(s,d);c=f[0];h=f[1]
	else:
		var D=Vector2(c.x-p.x,c.z-p.z).length();h=D*D*.00117 if D>ALC else D*.035
		if D<1:c=Vector3(p.x+sin(jogo.cy)*1.2,0,p.z+cos(jogo.cy)*1.2);c.y=jogo.M.chao_de(c.x,c.z,p.y);h=arcoh(s,c)
	M.c=c;var kf=para(s,c,h);var pt=PackedVector3Array();for i in NPT:pt.append(voo(s,c,kf*(.16+.84*i/float(NPT)),h))
	var ok=al!=null and kf>.97;var am=ok and al is Gente.Par and(al.n in jogo.grupo);var fi_=voo(s,c,kf,h)
	M.pt=pt;M.ok=ok;M.kf=kf;M.cor=Color("7cc4ff") if am else Color("ff4a30") if ok else Color("c9c2b4") if kf<.97 else Color("fff3cf");M.al=ok and not am;M.fim=fi_;var De=Vector2(fi_.x-O.x,fi_.z-O.z).length();M.es=maxf(minf(1,De/4.5),De/11);M.ve=not rumo or d.y<.35
# a câmera no olho (primeira, em jogo.js). Devolve a posição nova; o giro é posto aqui
func olho_(p:Vector3)->void:
	var cam:Camera3D=jogo.cam;var k=Mundo.ss(.10,.9,w);var P:Pessoa=jogo.P;var on=k>.5
	if on!=pri:pri=on;P.sk.set_bone_pose_scale(2,Vector3.ONE*(.0001 if on else 1.0))
	if k<=0:return
	var e=Vector3(jogo.alv.x+sin(jogo.cy)*.06,jogo.alv.y+OLHO-1.45,jogo.alv.z+cos(jogo.cy)*.06);cam.position=p.lerp(e,k);cam.quaternion=cam.quaternion.slerp(Basis.from_euler(Vector3(-jogo.cp,jogo.cy+PI,0),EULER_ORDER_YXZ).get_rotation_quaternion(),k)
	if on:cam.near=.09;P.visible=true;P.basis=Basis.from_euler(Vector3(jogo.cp,jogo.cy,0),EULER_ORDER_YXZ);P.position=cam.position-P.basis*Vector3(0,OLHO,.06)
# ───────── o desenho da mira, por cima de tudo: os pontos do caminho, o alvo onde ela cai e a cruz no centro
func pinta(c:Control,esc:float,LW:float,LH:float)->void:
	if M==null or M.c==null:return
	var cam:Camera3D=jogo.cam;var t=jogo.uT;var cor:Color=M.cor;var esq=Color("180c05")
	if M.ve:
		var s=clampf(3.2+LH/300,4,7)*.5*esc;var L=[]
		for i in NPT:
			var p:Vector3=M.pt[i];if cam.is_position_behind(p):continue
			var o=i/float(NPT-1);var b=Mundo.ss(.72,1,1-absf(fposmod(o-t*.95,1.0)-.5)*2);L.append([cam.unproject_position(p),s*(1.75-o*.75)*(1+b*.5),cor.lerp(Color.WHITE,b*.6)])
		for q in L:c.draw_circle(q[0],q[1]+1.6*esc,Color(esq,.62))
		for q in L:c.draw_circle(q[0],q[1],q[2])
		var f:Vector3=M.fim+Vector3(0,0.0 if M.ok else .07,0);if not cam.is_position_behind(f):
			var de=M.ok or M.kf<.97;var X=cam.basis.x if de else Vector3.RIGHT;var Y=cam.basis.y if de else Vector3.FORWARD;var e=M.es*(1.7 if M.ok else 1.15)*.48*(1.05+.05*sin(t*5));var g=t*.5
			var P_=func(r:float,a:float)->Vector2:return cam.unproject_position(f+(X*cos(a+g)+Y*sin(a+g))*r*e)
			var u=cam.unproject_position(f+cam.basis.x*e).distance_to(cam.unproject_position(f));var arcos=[];var set=[]
			for i in 4:
				var a=i*PI/2;var l=PackedVector2Array();for j in 9:l.append(P_.call(.62,a+.26+(PI/2-.52)*j/8.0))
				arcos.append(l);set.append(PackedVector2Array([P_.call(.42,a),P_.call(.80,a-.165),P_.call(.80,a+.165)]))
			for l in arcos:c.draw_polyline(l,Color(esq,.85),maxf(1.5,.19*u),true)
			for q in set:var z=q.duplicate();z.append(q[0]);c.draw_polyline(z,Color(esq,.85),maxf(1,.09*u),true)
			for l in arcos:c.draw_polyline(l,cor,maxf(1,.10*u),true)
			for q in set:if absf((q[1]-q[0]).cross(q[2]-q[0]))>.5:c.draw_colored_polygon(q,cor)
			var m=cam.unproject_position(f);c.draw_circle(m,maxf(1.5,.13*u),Color(esq,.85));c.draw_circle(m,maxf(1,.08*u),cor)
			if not de:
				var z=cam.unproject_position(f+Vector3(0,(.42+.07*sin(t*5))*M.es*1.15,0));var k=.21*u/.48;var S=PackedVector2Array();for q in[[0,.72],[-.58,-.08],[-.22,-.08],[-.22,-.7],[.22,-.7],[.22,-.08],[.58,-.08]]:S.append(z+Vector2(q[0],q[1])*k)
				var F=S.duplicate();F.append(S[0]);c.draw_polyline(F,Color(esq,.9),maxf(1.5,.24*k),true);c.draw_colored_polygon(S,cor)
	# a cruz
	var m=Vector2(LW,LH)*esc/2;var co=Color("ff4a30") if M.al else Color("fff3cf");var k=(.82 if M.al else 1.0)*esc;var g=PI/4 if M.al else 0.0
	for f in 2:
		var q=esq if f==0 else co;var l=(4.5 if f==0 else 2.5)*k;for i in 4:var d=Vector2.from_angle(g+i*PI/2);c.draw_line(m+d*12*k,m+d*23*k,q,l)
		c.draw_arc(m,14.4*k,0,TAU,40,q,(3.6 if f==0 else 1.7)*k,true);c.draw_circle(m,(3.5 if f==0 else 2.5)*k,q)
# ───────── as flechas no ar: saem do arco, fazem uma curva leve e, se erram, ficam espetadas um pouco
static var gR:ArrayMesh=null
static func risco()->ArrayMesh:
	if gR:return gR
	var a=[];a.resize(Mesh.ARRAY_MAX);a[Mesh.ARRAY_VERTEX]=PackedVector3Array([Vector3(-.03,0,-.3),Vector3(.03,0,-.3),Vector3(0,0,-3),Vector3(.03,0,-.3),Vector3(-.03,0,-.3),Vector3(0,0,-3),Vector3(0,-.03,-.3),Vector3(0,.03,-.3),Vector3(0,0,-3),Vector3(0,.03,-.3),Vector3(0,-.03,-.3),Vector3(0,0,-3)])
	var n=PackedVector3Array();var u=PackedVector2Array();for i in 12:n.append(Vector3.UP);u.append(Vector2(3,1.0 if i%3==2 else .4))
	a[Mesh.ARRAY_NORMAL]=n;a[Mesh.ARRAY_TEX_UV]=u;gR=ArrayMesh.new();gR.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,a);return gR
class Flecha extends RefCounted:
	var on:=false;var m:MeshInstance3D;var r:MeshInstance3D;var a:=Vector3.ZERO;var b:=Vector3.ZERO;var t:=0.0;var T:=1.0;var h:=0.0;var v=null;var e=null;var er:=false;var fim:=0.0;var kf:=1.0;var n=null
static func v3(l)->Vector3:return Vector3(float(l[0]),float(l[1]),float(l[2]))
func recebe(t:String,d:Dictionary)->void:
	if t=="fh":
		var c=v3(d.c);for f in fl:if f.on and f.n!=null and f.n==d.n:f.on=false;f.m.visible=false;break
		jogo.br.ag.solta(c.x,c.y,c.z,Color("fff1c9"),10,{"f":2.4,"s":.055});jogo.sn.em("crava",c.x,c.z,45);return
	var P=jogo.gt.l.get(int(d.q));if P and P.on:P.golpe=.36;P.gn="arco";P.gT=.8;P.no=null;P.gf="arco";P.gu=2.2
	var a=v3(d.d);var b=v3(d.p);jogo.sn.em("solta",a.x,a.z,50);var f=null;for q in fl:if not q.on:f=q;break
	if f==null:
		if fl.size()>23:return
		f=Flecha.new();f.m=MeshInstance3D.new();f.m.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;f.r=MeshInstance3D.new();f.r.mesh=risco();f.r.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;f.m.add_child(f.r);add_child(f.m);fl.append(f)
	var Q=int(jogo.cfg.q);f.m.mesh=jogo.cs.ob_.item("flecha",Q);f.m.material_override=Casas.mt(Q);f.r.material_override=Feras.vt(Q)
	f.on=true;f.a=a;f.b=b;f.t=0.0;f.T=maxf(.06,float(d.ms)/1000);f.h=float(d.h) if d.get("h")!=null else arcoh(a,b);f.v=int(d.v) if d.get("v")!=null else null;f.e=int(d.e) if d.get("e")!=null else null;f.er=d.get("er")!=null and int(d.q)==jogo.rd.eu;f.fim=0.0;f.kf=float(d.k) if d.get("k") else 1.0;f.n=d.get("n");f.m.position=a;f.m.visible=true;f.r.visible=true
func espeta(f:Flecha,p:Vector3)->void:
	var W:Mundo=jogo.M;var y=maxf(W.chao_de(p.x,p.z,p.y+.4),W.onda(p.x,p.z,jogo.uT)-.2);f.m.position=Vector3(p.x,p.y if p.y>y+.5 and f.n!=null else minf(p.y,y+.25),p.z);f.fim=2.6;f.r.visible=false;jogo.br.ag.solta(p.x,f.m.position.y+.05,p.z,Color("d8c79a"),5,{"f":1.4,"s":.06})
func quadro(dt:float)->void:
	for f in fl:
		if not f.on:continue
		if f.fim>0:
			f.fim-=dt;if f.fim<=0:f.on=false;f.m.visible=false
			continue
		f.t+=dt;var k=minf(f.kf,f.t/f.T);var p=voo(f.a,f.b,k,f.h);var q=voo(f.a,f.b,k+.03,f.h);f.m.position=p;var D=q-p;if D.length()>1e-4:f.m.basis=Basis.looking_at(-D.normalized(),Vector3.RIGHT if absf(D.normalized().y)>.98 else Vector3.UP)
		f.r.scale=Vector3(1,1,minf(1,.1+k*Vector2(f.b.x-f.a.x,f.b.z-f.a.z).length()/3.4));if k<f.kf:continue
		if f.n!=null:espeta(f,p);continue
		var o=null;var eu=f.v!=null and f.v==jogo.rd.eu;if f.v!=null:o=jogo.gt.l.get(f.v)
		elif f.e!=null:o=jogo.fr.l.get(f.e);if o==null:o=jogo.pi.l.get(f.e)
		if eu or o and Vector2(o.x-f.b.x,o.z-f.b.z).length()<(3.2 if f.v!=null else 2.2):
			f.on=false;f.m.visible=false;jogo.br.ag.solta(f.b.x,f.b.y,f.b.z,Color("fff1c9"),8,{"f":2.2,"s":.05});jogo.sn.em("crava",f.b.x,f.b.z,40);if o is Piratas.Pi:o.dor=maxf(o.dor,.22)
		else:
			# o toque rápido errou: avisa, e nas primeiras vezes ensina a mirar
			if f.er:nErro+=1;jogo.ui.ganha("arco","Errou! Segure para mirar" if nErro<5 else "Errou!")
			espeta(f,f.b)
