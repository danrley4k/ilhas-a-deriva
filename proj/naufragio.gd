class_name Naufragio extends Node3D
# o barco que perde vida e o barco que afunda (fereB, afundaBarco e destrocos, em jogo.js). É só cena: quem decide quando ele afunda e onde a pessoa cai é o servidor. Os pedaços vêm do código do navegador (app_fere, em js/app.js)
const ND=[[26,6],[44,8],[72,12]]
var jogo;var l:=[];var des:=[];var mm:=[];var fr:=0.0;var fy:=0.0;var esp:=[];var tF:=0.0
# l: os que estão afundando. des: tábuas e barris boiando. fr, fy: quanto o meu barco aderna e fica mais fundo
func limpa()->void:
	for W in l:W.g.queue_free()
	l=[];des=[];esp=[];fr=0;fy=0;for m in mm:m.visible=false
func depois(t:float,f:Callable)->void:esp.append([t,f])
static func arg(t:String,b,q:int,st:int)->Dictionary:return {"t":t,"code":b.code,"s":b.cr,"v":0 if b.code else b.ve,"q":q,"st":st}
# ───────── machucado: 1 abaixo de 70% da vida, 2 de 45%, 3 de 22%. Só o meu barco e o que eu estiver conduzindo: são os que têm a vida aqui
static func est(f:float)->int:return 3 if f<.22 else 2 if f<.45 else 1 if f<.70 else 0
func desfaz(b)->void:
	var f=b.fe;b.fe=null;if f==null:return
	if f.mod==b.mod:
		for i in b.px.size():if is_instance_valid(b.px[i]):b.px[i].mesh=f.era[i]
		for n in f.nos:
			for v in b.velas.duplicate():if v[0]==n:b.velas.erase(v)
			if is_instance_valid(n):n.queue_free()
	jogo.br.esquece(f.a)
func fere(b,st:int)->void:
	var f=b.fe;if st==0:
		if f:desfaz(b)
		return
	if b.mod==null or b.px.is_empty():return
	if f and f.st==st and f.mod==b.mod:return
	var Q=int(jogo.cfg.q);var a=arg("fe",b,Q,st);var R=jogo.br.modelo(a,0.0);if R==null:return
	if f:desfaz(b)
	var o={"st":st,"mod":b.mod,"era":b.px.map(func(n):return n.mesh),"nos":[],"a":a,"fo":0.0};b.fe=o
	b.px[0].mesh=R.casco;if b.px.size()>1 and R.has("vela"):b.px[1].mesh=R.vela
	if R.has("fe"):o.nos.append(jogo.br.mi(b.mod,R.fe,Casas.mt(Q),0,b.pD))
	if R.has("pn"):
		var mt=Barcos.bm(Q,b.meu and b.code==0);var n=jogo.br.mi(b.mod,R.pn,mt,0,b.pD);o.nos.append(n);if b.code:n.visible=b.velas.is_empty() or b.velas[0][0].visible;b.velas.append([n,mt])
func feridas(dt:float)->void:
	var br=jogo.br;tF-=dt;var ve=[];if br.pronto() and br.meu.on:ve.append([br.meu,br.vida()/maxf(1,Barcos.vida_max(br.feitos()))])
	if br.pil and br.pil.P.bar:ve.append([br.pil.P.bar,br.pil.jv/maxf(1,br.pil.mx)])
	if tF<0:
		tF=.3;for b in br.todos():
			var t=false;for e in ve:if e[0]==b:t=true;fere(b,est(e[1]))
			if not t and b.fe:desfaz(b)
		# perto de afundar, os pedaços já ficam prontos
		for e in ve:if est(e[1])>1 and e[0].mod:br.modelo(arg("af",e[0],int(jogo.cfg.q),3),1.0)
	var st=br.meu.fe.st if br.meu.fe else 0;var k=1-exp(-dt*.8);fr=lerpf(fr,[0.0,0.0,.022,.050][st],k);fy=lerpf(fy,[0.0,0.0,.025,.06][st],k)
	# no fim da vida, a água entra borbulhando nos lados
	for e in ve:
		var b=e[0];if b.fe==null or b.fe.st<3:continue
		b.fe.fo-=dt;if b.fe.fo>0:continue
		b.fe.fo=[.30,.18,.11][int(jogo.cfg.q)];if b.D>45:continue
		var K=b.K;var w=(randf()-.5)*(K.c*1.2 if K.nau else 3.6);var p=b.ponto((1.0 if randf()<.5 else -1.0)*((K.meia(w) if K.nau else 2.0)+.12),w);br.ag.solta(p.x,jogo.M.onda(p.x,p.y,jogo.uT)+.03,p.y,Color("f4fdff"),1,{"e":.18,"f":.35,"vy":1.1,"g":-5,"s":.045,"v":.55})
# ───────── afunda. b: o barco, na hora em que ele ainda está inteiro ali
func peca(W,pv:Vector3,o:Dictionary)->Dictionary:
	var g=Node3D.new();var i=Node3D.new();i.position=-pv;g.add_child(i);W.g.add_child(g);var p=Casco.do(W.x,W.z,W.yw,pv.x*W.e,pv.z*W.e);var q={"g":g,"i":i,"x":p.x,"z":p.y,"y":pv.y*W.e,"dy":W.dy,"ry":0.0,"rz":0.0,"vu":0.0,"vw":0.0,"a":0.0,"ts":0.0,"tb":false,"fim":false};q.merge(o,true);W.P.append(q);return q
func bota(q:Dictionary,R:Dictionary,k:String,mt:Material)->MeshInstance3D:
	if not R.has(k):return null
	jogo.br.mi(q.i,R[k],Obras.sombra(),0,70,1,1);return jogo.br.mi(q.i,R[k],mt)
func afunda(b)->void:
	if b==null or b.mod==null or b.raiz==null:return
	while l.size()>2:l[0].g.queue_free();l.remove_at(0)
	var br=jogo.br;if br.porv==b:br.sai_porao()
	var K=b.K;var st=b.fe.st if b.fe else 0;var W={"t":0.0,"x":b.x,"z":b.z,"yw":b.yaw,"e":K.e,"dy":b.y-jogo.M.onda(b.x,b.z,jogo.uT),"P":[],"so":0,"fo":0.0,"nau":K.nau>0,"K":K,"p0":b.rx,"r0":b.rz,"c":K.c if K.nau else 2.5,"l":K.l if K.nau else 2.0,"g":Node3D.new(),"b":{"can":b.can,"poco":b.poco,"porta":b.porta},"q":int(jogo.cfg.q),"me":b.meu,"lado":1.0 if randf()<.5 else -1.0};add_child(W.g)
	# enquanto os pedaços não chegam, ele desce inteiro
	W.a=arg("af",b,W.q,3 if st else 0);var t=peca(W,Vector3.ZERO,{"rx":-.55,"rz":.30*W.lado,"s":2.6,"vS":.32,"f":5+.45*W.c+(3.5 if K.nau else 0.0),"L":W.c});b.mod.reparent(t.i,false)
	b.mod=null;b.fe=null;b.px=[];b.tem=-1;b.sig="";b.lem=[];b.velas=[];b.can=[];b.poco=null;b.porta=null;b.luz=null;b.cabi=null;b.pora=null;b.raiz.visible=false;b.naf=Time.get_ticks_msec()+1200;l.append(W);parte(W);espalha(W)
func parte(W)->void:
	var R=jogo.br.modelo(W.a,0.0);if R==null:return
	var T=W.P[0];W.P=[];var Q=W.q;var L=W.lado;W.ok=true
	if W.nau:
		var K=W.K;var C=K.c;var z0=-.18*C if K.n<16 else .13*C;var m=K.mastros;var me=(m[0].y+m[1].y)/2 if m.size()>1 else 0.0;var mt=Casas.mt(Q);var mv=Barcos.bm(Q);var cm=3.5
		var A=peca(W,Vector3(0,0,(z0+C)/2),{"rx":-1.02,"rz":.30*L,"vw":.42,"s":3.6,"vS":.30,"f":5+.45*C+(cm if m.size()>1 or m[0].y>z0 else 0.0),"L":C-z0});var B=peca(W,Vector3(0,0,(z0-C)/2),{"rx":.86,"rz":-.42*L,"vw":-.30,"s":2.3,"vS":.33,"f":5+.45*C+(cm if m.size()>1 or m[0].y<=z0 else 0.0),"L":C+z0});var i=0
		for q in[A,B]:
			bota(q,R,"a%d"%i,mt);bota(q,R,"v%d"%i,mv);if R.has("f%d"%i):jogo.br.mi(q.i,R["f%d"%i],mt)
			if R.has("p%d"%i):jogo.br.mi(q.i,R["p%d"%i],mv)
			if R.has("mi"):var n=jogo.br.mi(q.i,R.mi,mt);n.position.z=z0;n.rotation.y=0.0 if i else PI
			i+=1
		for n in W.b.can+[W.b.poco,W.b.porta]:
			if n==null or not is_instance_valid(n):continue
			var fr_=n.position.z>z0 or n==W.b.poco and K.por and K.por.a+K.por.b>z0*2;n.reparent((A if fr_ else B).i,false)
	else:
		var mt=Barcos.bm(Q);var i=0
		for x in[-1.5,-.5,.5,1.5]:var q=peca(W,Vector3(x,.2,-.2),{"rx":(randf()-.5)*.34,"ry":(randf()-.5)*1.3,"rz":(randf()-.5)*.5,"vu":x*.36,"vw":(randf()-.5)*.5,"a":.25+randf()*.5,"s":6.5+randf()*4,"vS":.10,"f":2.6,"L":2.2});bota(q,R,"a%d"%i,mt);i+=1
		if R.has("a4"):
			var q=peca(W,Vector3(0,.35,.5),{"rx":.14,"ry":.5*L,"rz":1.42*L,"vu":.22*L,"vw":.14,"a":.35,"s":5.6,"vS":.16,"f":3.4,"L":2.0,"tb":true});bota(q,R,"a4",mt);bota(q,R,"p0",mt)
		var q=peca(W,Vector3(0,.4,-.4),{"rx":-.38,"ry":-.4*L,"rz":-.55*L,"vu":-.12*L,"vw":-.30,"a":.15,"s":2.6,"vS":.24,"f":3.6,"L":2.0});bota(q,R,"a5",mt)
	T.g.queue_free();jogo.br.esquece(W.a)
func quadro(dt:float)->void:
	for i in range(esp.size()-1,-1,-1):
		esp[i][0]-=dt;if esp[i][0]<=0:var f=esp[i][1];esp.remove_at(i);if jogo.estado=="jogo":f.call()
	feridas(dt);destrocos(dt);var ag:Agua=jogo.br.ag;var M:Mundo=jogo.M;var q=int(jogo.cfg.q)
	for i in range(l.size()-1,-1,-1):
		var W=l[i];W.t+=dt;if not W.has("ok") and W.t<3.4:parte(W)
		var s=sin(W.yw);var c=cos(W.yw);var D=Vector2(W.x-jogo.pos.x,W.z-jogo.pos.z).length();var viv=0
		# estalos, tranco e espuma no meio, onde ele rachou
		if(W.so==0 and W.t>.9 or W.so==1 and W.t>2.4) and D<150:
			W.so+=1;jogo.sn.em("madeira",W.x,W.z,90);if D<30:jogo.br.tremor=maxf(jogo.br.tremor,.22*(1-D/30))
			ag.solta(W.x,M.onda(W.x,W.z,jogo.uT)+.5,W.z,Color("c99a63"),[6,10,16][q],{"e":1.6,"f":2.6,"vy":3.4,"g":-9,"s":.08,"v":1})
		W.fo-=dt;if W.fo<=0 and W.t<(9.0 if W.nau else 6.0) and D<70:
			W.fo=.55;var w=(randf()-.5)*W.c*1.2;var u=(randf()-.5)*W.l*1.4;ag.lencol(W.x+u*c+w*s,W.z-u*s+w*c,randf()*TAU,.5+randf()*.5,.45,0,0,1);jogo.agt.bate(W.x+u*c+w*s,W.z-u*s+w*c,.5,.5)
		for o in W.P:
			if o.fim:continue
			var t=maxf(0,W.t-o.a);var k1=Mundo.ss(0,3.2,t);var k2=Mundo.ss(2.2,7.4,t);var e=1-exp(-t*.75);var k0=exp(-t*1.4);var dr=Mundo.ss(.1,1.9,t) if o.tb else .40*k1+.60*k2;var u=o.vu*e/.75*1.6;var w=o.vw*e/.75*1.6;var x=o.x+u*c+w*s;var z=o.z-u*s+w*c;var su=o.vS*pow(maxf(0,t-o.s),1.55);var a=M.onda(x,z,jogo.uT);var bo=.045*sin(jogo.uT*1.5+o.vS*40)*(1-k2);var n:bool=W.nau
			o.g.transform=Transform3D(Basis.from_euler(Vector3(W.p0*k0+o.rx*(.38*k1+.62*k2 if n else k1)+bo,W.yw+o.ry*(.5*k1+.5*k2),W.r0*k0+o.rz*dr+bo*.8+(.05*sin(t*9)*exp(-t*2.2) if n else 0.0)),EULER_ORDER_YXZ)*Basis.from_scale(Vector3.ONE*W.e),Vector3(x,a+o.y+o.dy*k0-(.42 if n else .10)*k1-su,z))
			# bolhas onde a água engole
			o.ts-=dt;if o.ts<=0 and D<80 and t>.6 and su<o.f:
				o.ts=[.16,.10,.065][q];var b=(randf()*2-1)*o.L*.5;var X=x+b*s+(randf()-.5)*1.6*c;var Z=z+b*c-(randf()-.5)*1.6*s;ag.solta(X,M.onda(X,Z,jogo.uT)+.03,Z,Color("f4fdff"),2 if n else 1,{"e":.35,"f":.7,"vy":1.5+su*.2,"g":-6,"s":.055,"v":.6})
			if su>o.f:
				o.fim=true;o.g.visible=false;if D<90:
					ag.cai_agua(x,z,1.3 if n else .5);if n:jogo.sn.em("agua",x,z,80)
			else:viv+=1
		if viv==0:
			W.g.queue_free();l.remove_at(i);if not W.has("ok"):jogo.br.esquece(W.a)
# ───────── tábuas e barris: sobem do fundo, boiam e afundam um a um
func espalha(W)->void:
	var q=int(jogo.cfg.q);var a=[roundi([6,10,17][q]*(.6+W.c*.10)),[1,2,3][q] if W.c>5 else [0,1,1][q]];var s=sin(W.yw);var d=cos(W.yw)
	for k in 2:for i in a[k]:var u=(randf()*2-1)*W.l*1.2;var w=(randf()*2-1)*W.c*.95;var A=randf()*TAU;var v=.12+.30*randf();des.append({"k":k,"x":W.x+u*d+w*s,"z":W.z-u*s+w*d,"vx":sin(A)*v,"vz":cos(A)*v,"ry":randf()*TAU,"vr":(randf()-.5)*.7,"t":-(.3+randf()*3.6),"T":15+randf()*13,"e":1.0 if k else .55+randf()*.75,"f":randf()*6,"c":.80+randf()*.32})
	for k in 2:
		var n=des.filter(func(o):return o.k==k).size()-ND[q][k];for o in des.duplicate():if n>0 and o.k==k:des.erase(o);n-=1
func destrocos(dt:float)->void:
	if des.is_empty():
		for m in mm:if m.visible:m.visible=false
		return
	var q=int(jogo.cfg.q);var R=jogo.br.modelo({"t":"de","q":q},0.0);if R==null:return
	if mm.is_empty():
		for k in 2:
			var m=MultiMeshInstance3D.new();m.multimesh=MultiMesh.new();m.multimesh.transform_format=MultiMesh.TRANSFORM_3D;m.multimesh.use_colors=true;m.multimesh.instance_count=ND[2][k];m.custom_aabb=Agua.LONGE;m.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;add_child(m);mm.append(m)
	for k in 2:var g=R["d%d"%k];if mm[k].multimesh.mesh!=g:mm[k].multimesh.mesh=g;mm[k].material_override=load("res://g/lambert_%d.tres"%q)
	var N=[0,0];var M:Mundo=jogo.M;var T:float=jogo.uT
	for i in range(des.size()-1,-1,-1):
		var o=des[i];var an=o.t;o.t+=dt;if o.t>o.T+4:des.remove_at(i);continue
		if o.t<0:continue
		var a=exp(-o.t*.12);o.x+=o.vx*a*dt;o.z+=o.vz*a*dt;o.ry+=o.vr*a*dt;var y=M.onda(o.x,o.z,T);var su=1-Mundo.ss(0,1.1,o.t);var af=maxf(0,o.t-o.T);if an<.9 and o.t>=.9 and q and o.k:jogo.br.ag.cai_agua(o.x,o.z,.4)
		var k=o.k;if N[k]>=ND[2][k]:continue
		var B=Basis.from_euler(Vector3(.10*sin(T*1.2+o.f)+(0.0 if k else .9*su+.35*minf(1,af)),o.ry,.09*sin(T*1.45+o.f*2)+(.5*sin(T*.8+o.f) if k else 0.0)),EULER_ORDER_YXZ)*Basis.from_scale(Vector3.ONE*o.e);mm[k].multimesh.set_instance_transform(N[k],Transform3D(B,Vector3(o.x,y+(.05 if k else .015)+.07*sin(T*1.5+o.f)*(1-su)-1.4*su-.32*af*af,o.z)));var r=sqrt(o.c);mm[k].multimesh.set_instance_color(N[k],Color(r,r,r));N[k]+=1
	for k in 2:mm[k].multimesh.visible_instance_count=N[k];mm[k].visible=N[k]>0
