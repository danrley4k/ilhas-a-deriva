class_name Canhao extends Node3D
# os canhões dos navios: mirar, atirar, o coice, o clarão e a fumaça, os meus, os dos outros e os dos piratas (canhoes, recua, disparo e poseArt, em jogo.js). Quem confere a munição e onde a bala cai é o servidor; a bala no ar vem com as dos inimigos (pj, em feras.gd)
const YC=Barcos.YCAN;const MINI=5.0;const MAXI=110.0;const GIRO=1.13;const CANO=.52;const RAIO=2.6;const NTI=30
const FUM=["f6f2ea","e6e1d7","d5cfc4"]
var jogo;var M=null;var rc:={};var rec:=[];var fla:=[];var mm:=MultiMeshInstance3D.new();var av:=-600000;var arts:={}
# M: o canhão em uso {i qual, id de quem é o navio, X, Z onde a bala cai, t, cD, po se é o do porão}. rc: quando cada um fica pronto. rec: os que estão no coice. arts: quem está atirando {t, w}
func _ready()->void:
	var m=MultiMesh.new();m.transform_format=MultiMesh.TRANSFORM_3D;m.use_custom_data=true;m.mesh=Agua.malha([Vector3(0,-1,0),Vector3(1,-1,0),Vector3(1,1,0),Vector3(0,1,0)],PackedInt32Array([0,1,2,0,2,3]));m.instance_count=NTI;m.visible_instance_count=0;mm.multimesh=m;mm.material_override=load("res://g/tiro.tres");mm.custom_aabb=Agua.LONGE;mm.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;mm.visible=false;add_child(mm)
func aquece(on:bool)->void:
	mm.visible=on;mm.multimesh.visible_instance_count=1 if on else 0
	if on:mm.multimesh.set_instance_transform(0,Transform3D(Basis(Vector3(0,0,1),Vector3(1,.5,0),Vector3.ZERO),jogo.cam.position+Vector3(0,-1,0)));mm.multimesh.set_instance_custom_data(0,Color(.2,.5,1,0))
func limpa()->void:larga();rec=[];fla=[];arts={};rc={};mm.visible=false
# o navio em que estou em pé: {id, b, nc}, ou nada
func nau():
	var br=jogo.br;var b=br.aqui();if b==null or b.K.nau==0 or br.bordo or br.pil:return null
	return {"id":jogo.rd.eu if b.meu else int(br.car.id),"b":b,"nc":b.code>>5&7}
func acoes(L:Array)->void:
	if M:return
	var N=nau();if N==null:return
	var b=N.b;var K=b.K;var p:Vector3=jogo.pos;var y=p.y-b.y;var pb=K.por!=null and y<K.a-.7;if K.esc!=null and y>K.a+1.2:return
	for i in N.nc:
		var po=K.no_porao(i);if po!=pb:continue
		var q=b.ponto(K.can[i][0],K.can[i][1]);var d=Vector2(q.x-p.x,q.y-p.z).length();if d>(2.5 if po else 1.45):continue
		L.append({"q":d*.22 if po else d,"r":"Canhão","i":"canhao","a":1.3,"p":func():return Vector2.INF if nau()==null else b.ponto(K.can[i][0],K.can[i][1]),"f":pega.bind(i,N.id)})
func pega(i:int,id:int)->void:
	var N=nau();if N==null:return
	var po=N.b.K.no_porao(i);M={"i":i,"id":id,"X":0.0,"Z":0.0,"t":0.0,"cD":jogo.cDz,"po":po,"ma":0,"b":null,"pt":PackedVector3Array(),"ok":true};if po:jogo.cy=N.b.yaw+YC[i]
	jogo.vel=0;jogo.br.ir=null;jogo.arq.fecha();jogo.som("madeira");jogo.cp=clampf(jogo.cp,.10,.42);jogo.ui.pai.queue_redraw();if Time.get_ticks_msec()-av>600000:av=Time.get_ticks_msec();jogo.ui.avisa("No canhão","Arraste a tela para mirar e toque em Atirar. Ande para sair." if jogo.ui.toque else "Arraste para mirar e clique para atirar. Ande para sair.",4.2)
func velas(b,on:bool)->void:
	if b:for v in b.velas:if is_instance_valid(v[0]):v[0].visible=on
func larga()->void:
	if M==null:return
	velas(M.b,true);jogo.cDz=M.cD;M=null;arts.erase(0);jogo.ui.pai.queue_redraw()
func atira()->void:
	if M==null or M.X==0:return
	var ag=Time.get_ticks_msec();if rc.get("%d.%d"%[M.id,M.i],0)>ag:jogo.som("erro");return
	if M.ma>ag:return
	M.ma=ag+400;var a=arts.get(0);if a and a.t<0:a.ac=true
	jogo.rd.manda({"a":"ca","k":M.i,"x":Rede.r2(M.X),"z":Rede.r2(M.Z)})
static func cano_p(i:int,rel:float)->float:return YC[i]+clampf(Gente.dif(YC[i],rel),-CANO,CANO)
# segura a pessoa atrás do canhão e mira. Chamado no lugar de andar; devolve falso quando ela sai
func anda(dt:float,f:float,s:float)->bool:
	var N=nau();if N==null or N.id!=M.id or M.i>=N.nc or jogo.estado!="jogo":larga();return false
	M.t+=dt;if M.t>.35 and(Vector2(f,s).length()>.45 or jogo.ui.pula or Input.is_physical_key_pressed(KEY_SPACE) and not jogo.ui.ch.escreve()):jogo.ui.pula=false;larga();return false
	jogo.olhou=2.0;var b=N.b;var K=b.K;var c=K.can[M.i];var q=b.ponto(c[0],c[1]);var bs=b.yaw+YC[M.i];if M.po:jogo.cy=bs+clampf(Gente.dif(bs,jogo.cy),-GIRO,GIRO)
	var rel=Gente.dif(b.yaw,jogo.cy);if M.b!=b:velas(M.b,true);M.b=b
	velas(b,M.po);var u=c[0];var w=c[1];for R in[1.12,.95,.78]:
		u=c[0]-sin(rel)*R;w=c[1]-cos(rel)*R;if K.dentro(u,w,-.28):break
	var p=b.ponto(u,w);jogo.pos.x=p.x;jogo.pos.z=p.y;var h=jogo.br.conves(p.x,p.y,jogo.pos.y+.3);if h>-50:jogo.pos.y=h
	jogo.yaw=jogo.cy;jogo.vy=0;jogo.vel=0;jogo.chao=true;jogo.nada=false;if not arts.has(0):arts[0]={"t":-.3,"w":0.0,"ac":false}
	if jogo.br.car:jogo.br.cu=u;jogo.br.cw=w
	if M.i<b.can.size():var g=b.can[M.i];g.rotation.y+=Gente.dif(g.rotation.y,cano_p(M.i,rel) if M.po else rel)*Gente.firme(16,dt)
	var D=lerpf(MAXI,MINI+1,pow(clampf((jogo.cp+.04)/.72,0,1),.62));var X=q.x+sin(jogo.cy)*D;var Z=q.y+cos(jogo.cy)*D;M.X=X;M.Z=Z;var W:Mundo=jogo.M;var ch=W.chao(X,Z);var y0=b.y+(c[2]+.55 if M.po else K.a+.8);var y1=maxf(.4,ch+.2);var al=2+D*.13
	M.ok=rc.get("%d.%d"%[M.id,M.i],0)<=Time.get_ticks_msec();M.C=Vector3(X,maxf(.35,maxf(W.onda(X,Z,jogo.uT)+.2,ch+.3)),Z);M.pt=PackedVector3Array();for i in 18:var e=(i+1.4)/19.4;M.pt.append(Vector3(lerpf(q.x,X,e),lerpf(y0,y1,e)+al*4*e*(1-e),lerpf(q.y,Z,e)))
	return true
# o anel de onde a bala cai e os pontos do caminho, por cima de tudo
func pinta(c:Control,esc:float)->void:
	if M==null or not M.has("C"):return
	var cam:Camera3D=jogo.cam;var cor=Color("ff3b22") if M.ok else Color("ffb347");var R=RAIO*(1+.03*sin(jogo.uT*6));var l=PackedVector2Array();var o:Vector3=M.C;var tras=false
	for i in 45:
		var a=i/44.0*TAU;var p=o+Vector3(cos(a)*R,0,sin(a)*R);if cam.is_position_behind(p):tras=true;break
		l.append(cam.unproject_position(p))
	if not tras:
		var ar=0.0;for i in 44:ar+=l[i].cross(l[i+1])
		if absf(ar)>8:c.draw_colored_polygon(l.slice(0,44),Color(cor,.16))
		c.draw_polyline(l,Color(cor,.85),maxf(2.0,2.6*esc),true)
	for p in M.pt:
		if cam.is_position_behind(p):continue
		var q=cam.unproject_position(p);var r=clampf(cam.unproject_position(p+cam.basis.x*.13).distance_to(q),1.5*esc,9*esc);c.draw_colored_polygon(PackedVector2Array([q+Vector2(0,-r),q+Vector2(r,0),q+Vector2(0,r),q+Vector2(-r,0)]),Color(Color("fff8e6"),.9 if M.ok else .35))
# ───────── alguém atirou
func recebe(t:String,d:Dictionary)->void:
	var x=float(d.x);var z=float(d.z);var k=int(Coleta.n1(d.get("k",0)));var b=null
	if t=="cp":
		var N=jogo.pi.nav.get(int(d.i));if N==null:return
		b=N.b;if k>=b.can.size() or k>=b.K.can.size():return
		var q=b.ponto(b.K.can[k][0],b.K.can[k][1]);b.can[k].rotation.y=atan2(x-q.x,z-q.y)-b.yaw;recua(b,k);return
	var eu=int(d.q)==jogo.rd.eu;var id=int(d.id);if id==jogo.rd.eu:b=jogo.br.meu
	elif jogo.gt.l.has(id):b=jogo.gt.l[id].bar
	if eu:rc["%d.%d"%[id,k]]=Time.get_ticks_msec()+int((4.5 if b and b.K.n>=15 else 6.5)*1000)
	var q_=0 if eu else int(d.q);if not eu or M:arts[q_]={"t":0.0,"w":arts[q_].w if arts.has(q_) else 0.0,"ac":false}
	if b==null or b.K.nau==0 or k>=b.can.size():return
	var q=b.ponto(b.K.can[k][0],b.K.can[k][1]);var a=Gente.dif(b.yaw,atan2(x-q.x,z-q.y));b.can[k].rotation.y=cano_p(k,a) if b.K.no_porao(k) else a;recua(b,k)
	var p=clampf((b.K.n-5)/15.0,0,1);var e=1.0 if eu else maxf(0,1-Vector2(q.x-jogo.pos.x,q.y-jogo.pos.z).length()/22)*.7;if e>.1:jogo.br.tremor=maxf(jogo.br.tremor,lerpf(.16,.32,p)*e)
# o coice: o canhão pula para trás de uma vez, o cano levanta e treme, e ele volta devagar
func recua(b,k:int)->void:
	var g:Node3D=b.can[k];var K=b.K;var po=K.no_porao(k);var p=clampf((K.n-5)/15.0,0,1);var o=null;for e in rec:if e.g==g:o=e
	if o:o.t=0.0
	else:o={"g":g,"t":0.0,"f":0.0,"x":K.can[k][0],"z":K.can[k][1],"y":g.position.y};rec.append(o)
	o.R=.34 if po else lerpf(.30,.52,p);o.T=lerpf(1.15,1.55,p);o.p=p;g.position=Vector3(o.x,o.y,o.z);g.rotation.x=0;var X:Transform3D=b.raiz.global_transform*g.transform;var M_=X*Vector3(0,.771,1.12);var D=(X.basis*Vector3(0,.13,.9915)).normalized();disparo(M_,D,K.n,X*Vector3(0,.88,-.33),o.R)
func tufo(p:Vector3,v:Vector3,s:float,c:float,vi:float,cor:String,g:=.35,k:=0)->void:
	var A:Agua=jogo.br.ag;var L=Color(cor).srgb_to_linear();var B=.92+randf()*.14;A.P[A.iP]={"p":p,"d":v,"g":g,"s":s,"c":c,"a":1.0,"v":vi*.94,"t":vi,"k":k,"w":randf()*6,"wv":(randf()-.5)*2.4,"r":randf(),"q":null};A.vivas[A.iP]=1;A.pt.multimesh.set_instance_color(A.iP,Color(L.r*B,L.g*B,L.b*B));A.iP=(A.iP+1)%Agua.NP
# o clarão, a fumaça e as faíscas. O: a boca; D: o rumo do cano; n: o nível do navio; Bo: o ouvido, por onde o fogo entra
func disparo(O:Vector3,D:Vector3,n:int,Bo:Vector3,R:float)->void:
	var cam=jogo.cam.position;var dc=Vector2(O.x-cam.x,O.z-cam.z).length();if dc>150:return
	var p=clampf((n-5)/15.0,0,1);var v=3 if n>=19 else 2 if n>=15 else 1 if n>=10 else 0;var q=int(jogo.cfg.q);var L=1.5+1.25*p;var T=.17+.06*p;var X=Vector3(D.z,0,-D.x).normalized();var Y=D.cross(X);var r3=func():return randf()-.5
	var fl=func(tp,l,w,d,f):
		if fla.size()<NTI:fla.append({"tp":tp,"p":O,"d":d,"L":l,"W":w,"t":0.0,"T":T*f,"s":randf()*5,"f":.6+.4*p,"R":R})
	fl.call(0,L,.42+.24*p,D,1.0);fl.call(1,L,.62+.42*p,D,1.0);if v>0:for s in[-1.0,1.0]:fl.call(0,L*.52,.20+.10*p,(D*.52+X*s).normalized(),.8)
	if v>2:fl.call(0,L*1.55,.34,(D-Y*.10).normalized(),1.25)
	# o jato de fumaça: a parte da frente vai longe, a de trás fica perto da boca
	var nf=roundi([9,17,28][q]*(.70+.85*p)*(.55 if dc>65 else 1.0));var vi=[.72,.9,1.0][q];var vm=9.5+5*p
	for i in nf:var k=(i+randf())/nf;var sp=lerpf(.9,vm,pow(k,.85));var la=.22+.10*sp;tufo(O+D*.12-Vector3(0,.10,0),D*sp+Vector3(r3.call(),r3.call(),r3.call())*la,lerpf(.09,.21,k)*(.86+.62*p)*(.75+randf()*.5),2.0+1.5*randf(),lerpf(1.3,2.9,randf())*vi,FUM[randi()%3])
	for i in[1,3,5][q]:tufo(O-Vector3(0,.05,0),D*(2+randf()*4)+Vector3(r3.call(),r3.call(),r3.call())*.8,.12+.08*p,1.8,.32+randf()*.22,"ff9a3c",.6,3)
	if v>1:
		var na=[0,11,18][q];for i in na:var a=i/float(na)*TAU;var e=X*cos(a)+Y*sin(a);tufo(O+D*.3+e*.26-Vector3(0,.10,0),D*(19+randf()*1.2)+e*(1.9+randf()*.25),.105,1.5,1.35+randf()*.2,"f4f0e8",.05)
	var A:Agua=jogo.br.ag;A.solta(O.x+D.x*.2,O.y,O.z+D.z*.2,Color("ffcf6a"),roundi([5,9,13][q]*(.7+.8*p)),{"e":.12,"f":2.4,"vy":1.3,"vx":D.x*10,"vz":D.z*10,"g":-6,"s":.026,"v":.36});if v>2:A.solta(O.x+D.x*.8,O.y+.05,O.z+D.z*.8,Color("ff8a2a"),[3,6,10][q],{"e":.4,"f":2.6,"vy":2.6,"vx":D.x*5,"vz":D.z*5,"g":-7,"s":.034,"v":.95})
	for i in[2,4,6][q]:tufo(Bo-Vector3(0,.04,0),Vector3(r3.call()*.7,1.6+randf()*2.6,r3.call()*.7),.045+randf()*.03,2.6,.6+randf()*.5,FUM[1])
	A.solta(Bo.x,Bo.y,Bo.z,Color("ffd98a"),1+q,{"e":.05,"f":1.6,"vy":3.6,"g":-9,"s":.012,"v":.24})
	# o sopro na água
	var W:Mundo=jogo.M;if v>1 and q:for d in([2.6,4.0,5.6] if v>2 else[2.6,4.2]):
		var x=O.x+D.x*d;var z=O.z+D.z*d;var y=W.onda(x,z,jogo.uT);if W.alt(x,z)>-.5 or O.y-y>3.4:continue
		for i in q+1:A.solta(x,y+.06,z,Color("f2fffd"),7,{"e":1.7,"f":1.9,"vy":1.7+.7*p,"vx":D.x*2.4,"vz":D.z*2.4,"g":-9,"s":.034,"v":.55,"k":1})
func quadro(dt:float)->void:
	for i in range(rec.size()-1,-1,-1):
		var o=rec[i];if not is_instance_valid(o.g):rec.remove_at(i);continue
		var g:Node3D=o.g;o.t+=dt;var t=o.t;var a=g.rotation.y;var k=t/.055 if t<.055 else 1-Mundo.ss(.20,o.T,t);g.position=Vector3(o.x-sin(a)*o.R*k,o.y,o.z-cos(a)*o.R*k);g.rotation.x=-(.030+.034*o.p)*exp(-t*6.5)*cos(t*27)*Mundo.ss(0,.05,t)
		# um fio de fumaça sai da boca enquanto isso
		if jogo.cfg.q and t>.22 and t<o.T:
			o.f-=dt;if o.f<0:o.f=.085 if jogo.cfg.q>1 else .17;var P=g.global_transform*Vector3(0,.75,1.13);if P.distance_to(jogo.cam.position)<45:tufo(P,Vector3((randf()-.5)*.25,.55+randf()*.35,(randf()-.5)*.25),.045,3.2,.9+randf()*.5,FUM[1],.5)
		if t>o.T:g.rotation.x=0;g.position=Vector3(o.x,o.y,o.z);rec.remove_at(i)
	var n=0;for i in range(fla.size()-1,-1,-1):
		var o=fla[i];var k=o.t/o.T;var e=o.R*minf(1,o.t/.055);o.t+=dt;if k>=1:fla.remove_at(i);continue
		mm.multimesh.set_instance_transform(n,Transform3D(Basis(o.d,Vector3(o.L,o.W,o.tp),Vector3.ZERO),o.p-Vector3(o.d.x,0,o.d.z)*e));mm.multimesh.set_instance_custom_data(n,Color(k,o.s,o.f,0));n+=1
	mm.visible=n>0;if n:mm.multimesh.visible_instance_count=n
	# quem está atirando: acende o pavio, sai da frente do coice, empurra o canhão de volta, põe a bala nova e fica na mira
	for id in arts.keys():
		var a=arts[id];a.w=minf(1,a.w+dt*5)
		if a.t<-.12 and a.ac:a.t=minf(-.12,a.t+dt)
		elif a.t>=0:
			a.t+=dt;if a.t>=3.5:
				a.t=-.3;a.ac=false;if id:arts.erase(id)
# a pose de quem atira, por cima da de parado. Devolve quanto o corpo sai do lugar (para o lado, para a frente)
func pose(P:Pessoa,id:int)->Vector2:
	var a=arts.get(id);if a==null:
		if P.has_meta("art"):P.remove_meta("art");P.larga_boca()
		return Vector2.ZERO
	var f=(a.t+.3)/3.8;P.mistura("art",f,a.w,false);var c=Pessoa.C.art.mv;var t=clampf(f,0,.9999)*(c.size()-1);var m=c[int(t)];var n=c[mini(int(t)+1,c.size()-1)];P.set_meta("art",1);return Vector2(lerpf(m[0],n[0],t-int(t)),lerpf(m[1],n[1],t-int(t)))*a.w
# o que ele tem na mão: a vara com o pavio aceso, e a bala nova. Chamado com os ossos já prontos
func mao(P:Pessoa,id:int)->void:
	var a=arts.get(id);if a==null:return
	var t=a.t;var Q=int(jogo.cfg.q);var v=1.0 if t<.62 else Mundo.ss(3.0,3.3,t) if t>3.0 else 1-Mundo.ss(.62,.76,t);var G=P.sk.get_bone_global_pose(6);var B=P.sk.get_bone_global_pose(1).basis.orthonormalized();var k="botafogo";var X:Transform3D;if t>2.02 and t<2.98:k="balau"
	var g=jogo.cs.ob_.item(k,Q)
	if P.itm==null:P.itm=MeshInstance3D.new();P.itm.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;P.add_child(P.itm)
	P.itm.visible=g!=null and(k=="balau" or v>.02);if not P.itm.visible:return
	P.itm.mesh=g;P.itm.material_override=Casas.mt(Q)
	if k=="balau":P.itm.transform=Transform3D(B*Basis.from_scale(Vector3.ONE*(1-Mundo.ss(2.86,2.98,t))),(G*Vector3(0,-.33,.02)).lerp(P.sk.get_bone_global_pose(4)*Vector3(0,-.33,.02),.5))
	else:
		P.itm.transform=Transform3D(B*Basis.from_euler(Vector3(.62 if t>-.14 and t<.05 else .10,-.06,0),EULER_ORDER_YXZ)*Basis.from_scale(Vector3.ONE*v),G*Vector3(0,-.300,.012));if randf()<(.30 if Q else .12):var p=P.itm.global_transform*Vector3(0,.012,.46);jogo.br.ag.solta(p.x,p.y,p.z,Color("ffb347") if randf()<.6 else Color("ffd98a"),1,{"e":.02,"f":.16,"vy":.35,"g":.3,"s":.011,"v":.4})
