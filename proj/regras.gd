class_name Regras extends Node
# as regras de criar e construir: roda o código do jogo do navegador (js/regras_.js, com a ponte js/regras.js) em um motor só dele, em outra linha. Entra o que mudou no jogo e o que a pessoa fez; sai o que a janela mostra (oficio.gd), o que o modo construir mostra (construir.gd) e o que aconteceu (pedidos ao servidor, avisos, sons)
var jogo;var th:Thread=null;var sem:=Semaphore.new();var mu:=Mutex.new();var fila:=[];var prontos:=[];var fim:=false;var ok:=true
var voo:=0;var suja:=false;var visto:={};var tP:=0.0;var tE:=-1.0;var us:=0;var obra:=false;var tO:=0.0;var tMi:=0
func liga()->void:
	if th==null and Oficina.tem():
		th=Thread.new();th.start(roda,Thread.PRIORITY_NORMAL)
		mu.lock();fila.append(JSON.stringify({"e":{},"a":["pref",{"ilhas-sem":"1" if jogo.cfg.sem else "0","ilhas-dcava":"1" if jogo.cfg.dcava else null}]}));mu.unlock();voo+=1;sem.post()
func roda()->void:
	var m=ClassDB.instantiate("Motor");var r:String=m.call("roda","var window=globalThis,self=globalThis,module=undefined,console={log(){},error(){},warn(){}};if(typeof performance=='undefined')var performance={now:()=>Date.now()};0")
	for t in[Oficina.codigo("mundo"),FileAccess.get_file_as_string("res://js/regras.js").replace("//REGRAS",FileAccess.get_file_as_string("res://js/regras_.js"))]:
		if not r.begins_with("\u0001"):r=m.call("roda",t)
	ok=not r.begins_with("\u0001");if not ok:printerr("regras: ",r.substr(1).left(400))
	while true:
		sem.wait();if fim:break
		mu.lock();var j=fila.pop_front();mu.unlock();if j==null:continue
		var t0=Time.get_ticks_usec();r=m.call("chama","app_regra",j) if ok else "\u0001desligado";if r.begins_with("\u0001"):printerr("regras: ",r.substr(1).left(400));r="{}"
		mu.lock();prontos.append(r);us=Time.get_ticks_usec()-t0;mu.unlock()
	m.call("para");m.free()
func _exit_tree()->void:
	if th==null:return
	fim=true;sem.post();th.wait_to_finish();th=null
# a: [o que a pessoa fez, …], ou nada para só refazer o que está na tela
func faz(a:Array=[],e:={})->void:
	if not Oficina.tem():jogo.ui.avisa("Criar não funciona neste aparelho","",2.4);return
	liga();var d=conta(a.is_empty() or not a[0] in["passo","ara","curral"]);d.merge(e,true);var j={"e":d};if a.size():j.a=a
	mu.lock();fila.append(JSON.stringify(j));mu.unlock();voo+=1;sem.post()
# saiu da ilha, do jogo ou trocou de conta: esquece o que já contou
func zera()->void:visto={};obra=false
# algo do jogo mudou e a janela está aberta
func mudou()->void:suja=true
func _process(dt:float)->void:
	mu.lock();var l=prontos;prontos=[];mu.unlock()
	for t in l:voo-=1;var r=JSON.parse_string(t);if r is Dictionary:chega(r)
	if jogo.estado!="jogo":return
	# a primeira vez leva um instante: fica pronto antes de a pessoa abrir
	if tE<0:tE=0.0
	elif th==null:tE+=dt;if tE>6 and jogo.minha>=0:liga()
	if jogo.cr.ab and jogo.cr.v.get("a")=="mism" and Time.get_ticks_msec()-tMi>1000:tMi=Time.get_ticks_msec();if voo==0 and jogo.J.get("mi",[]).any(func(q):return not q is Array and q>=0):visto.erase("J");suja=true
	if suja and voo==0 and(jogo.cr.ab and jogo.cr.dono==null or obra):suja=false;faz()
	if obra:
		tO-=dt;if tO<=0 and voo==0:tO=.07;faz(["passo"])
func chega(r:Dictionary)->void:
	for f in r.get("ef",[]):efeito(f)
	if r.has("v"):jogo.cr.chega(r.v)
	if r.has("o"):obra=r.o!=null;jogo.ct.chega(r.o)
func efeito(f:Array)->void:
	match str(f[0]):
		"s":jogo.som(str(f[1]))
		"a":jogo.ui.avisa(str(f[1]),str(f[2]),float(f[3]))
		"m":
			var d={};for k in f[1]:if f[1][k]!=null:d[k]=f[1][k]
			jogo.rd.manda(d)
		"p":
			var o={};for k in f[6]:o[k]=f[6][k]
			jogo.br.ag.solta(f[1],f[2],f[3],Color(str(f[4])) if f[4] is String else Color("7d5433"),int(f[5]),o)
		"g":jogo.co.martela()
		"mb":jogo.nm.martela(int(f[1])>0)
		"ir":
			var v=Vector2(f[1],f[3]);jogo.br.usa({"r":"","i":"","a":float(f[4]),"p":func():return v,"f":func():faz(["chegou"])})
		"tar":jogo.co.tarefa(str(f[1]),f[2],str(f[3]))
		"yaw":jogo.yaw=float(f[1])
		"ara":jogo.co.mira_ara(f[1])
		"cur":
			var c={};for i in f[1].size():for k in f[1][i]:c[int(k)]=i+1
			jogo.co.cur=c
		"grava":
			var k={"ilhas-sem":"sem","ilhas-dcava":"dcava"}.get(f[1],"");if k!="":jogo.cfg[k]=f[2]!=null and str(f[2])!="0" if k=="dcava" else str(f[2])!="0";jogo.guarda()
		"tr":jogo.M.L[int(f[1])].trs=f[2]
		"fer":jogo.co.pega_fer(str(f[1]))
		"rar":jogo.ui.raro(str(f[1]),str(f[2]))
		"j":jogo.ui.avisa(str(f[1]),str(f[2]),5.0)
		"erro":printerr("regras: ",f[1])
# ───────── o que as regras precisam saber: só vai de novo o que mudou
const CHJ=["mr","ag","fl","n","inv","bau","f","eq","be","beb","bs","tr","am","bc","bu","so","xp","moe","rc","se","jv","ve","lj","az","pz"]
func conta(tudo:bool)->Dictionary:
	var p:Vector3=jogo.pos;var br=jogo.br;var e={"tu":jogo.tut.obra_k,"pl":[p.x,p.y,p.z,1 if br.bordo or br.pil or br.sb else 0,1 if jogo.nada else 0,jogo.yaw],"cy":jogo.cy,"tq":1 if jogo.ui.toque else 0}
	if not jogo.ui.toque and obra:e.merge(camera());var q=jogo.get_viewport().get_mouse_position();var s=jogo.get_viewport().get_visible_rect().size;e.rato=[q.x/s.x*2-1,1-q.y/s.y*2]
	if not is_same(visto.get("J"),jogo.J) or visto.get("inv")!=jogo.J.get("inv",{}).hash():
		visto.J=jogo.J;visto.inv=jogo.J.get("inv",{}).hash();var d={}
		for k in CHJ:if jogo.J.get(k)!=null:d[k]=jogo.J[k]
		# a espera da próxima missão chega em tempo que falta: conta desde que chegou
		if jogo.J.get("mi") is Array:var pas=Time.get_ticks_msec()-jogo.miT;d.mi=jogo.J.mi.map(func(q):return q if q is Array or q<0 else maxf(0,q-pas))
		e.J=d
	var I=jogo.M.L[jogo.minha] if jogo.minha>=0 and jogo.M.L[jogo.minha].m else null
	if I==null:
		if visto.has("m"):visto.erase("m");e.m=null
	else:
		var l=I.lar.l if I.lar else [];var a=[I.i,I.rm,I.rg,I.nV,l.size(),I.mu.hash(),str(I.d.get("f") if I.d else 0),I.sink>.02,I.sv,I.pmS];var v=visto.get("m")
		if v==null or v[0]!=a or not is_same(v[1],l) or not is_same(v[2],I.co) or not is_same(v[3],I.d):
			visto.m=[a,l,I.co,I.d];var t="";for q in I.vivo:t+="1" if q else "0"
			var d=I.d if I.d is Dictionary else {};var mu_=[];for s in I.mu:var w=I.mu[s];mu_.append([s,w.nv,w.g,w.h,w.a])
			e.m={"i":I.i,"x":I.x,"z":I.z,"sink":I.sink,"f":int(Coleta.n1(d.get("f",0))),"mm":I.rm,"mg":I.rg,"v":t,"pl":l.map(func(q):return q.slice(0,7)),"co":I.co,"em":jogo.rd.ms()-I.coT,"mu":mu_,"mq":I.mq,"d":{"n":d.get("n"),"mo":d.get("mo"),"mv":d.get("mv")}}
			if I.pmS!="":var b=Mundo.ML[I.id].pl.size();e.m.pm=I.m.pl.slice(b).map(func(p):return [p[0],p[1],p[3],p[4],p[5],1 if p[7].jov else 0])
			if I.sl!=null:var s=[];for k in I.sl:s.append(k);s.append(I.sl[k]);e.m.sl=s
			if d.has("u"):e.m.u=0 if d.u is float and d.u==0 else d.u
	if tudo:
		var L=[];var am=[]
		for q in jogo.M.viz:
			if q.m==null or q.d==null or Vector2(p.x-q.x,p.z-q.z).length()>q.m.r*1.6+5:continue
			var d=q.d;var o={"i":q.i,"x":q.x,"z":q.z,"sink":q.sink,"r":q.m.r,"f":int(Coleta.n1(d.get("f",0))),"d":{"n":d.get("n"),"mo":d.get("mo")},"fl":{},"of":[]}
			if q!=I:
				o.lg=q.lg;o.co=q.co;if jogo.co.nossa(q):am.append(d.get("n"))
			for k in q.ofi:
				var F=fila_(q.ofi[k])
				if k is String:o.fl[k]=F
				else:o.of.append([k,F])
			L.append(o)
		e.L=L;e.am=am;e.pr=[1 if praia() else 0,1 if br.na_beira() else 0];var n=0;for g in jogo.gd.l.values():if g.dn==1 and g.jp==0 and g.mas==0:n+=1
		e.gd=n;e.arma=jogo.co.arma();e.nv=1 if jogo.nm.a_bordo() else 0;e.bl=1 if br.vaga!=null and br.meu.on and Vector2(br.meu.x-br.vaga.x,br.meu.z-br.vaga.y).length()>(52 if I and I.d is Dictionary and I.d.get("mo") else 26) else 0
	return e
# a câmera, para achar o ponto do chão embaixo do mouse ou do dedo
func camera()->Dictionary:
	var c:Camera3D=jogo.cam;var t=tan(deg_to_rad(c.fov/2));var s=c.get_viewport().get_visible_rect().size;var b=c.global_basis;var x=b.x*t*s.x/s.y;var y=b.y*t;var z=-b.z;var o=c.global_position;return {"cam":[o.x,o.y,o.z,x.x,x.y,x.z,y.x,y.y,y.z,z.x,z.y,z.z]}
static func fila_(F:Dictionary)->Array:var t=Time.get_ticks_msec();return [F.l,F.p,F.a-t,F.z-t]
func praia()->bool:
	var p:Vector3=jogo.pos;var br=jogo.br;if br.bordo or br.pil or br.sb or jogo.nada or jogo.estado!="jogo" or br.aqui()!=null:return false
	return p.y-jogo.M.alt(p.x,p.z)<.6 and jogo.M.piso(p.x,p.z,p.y+.3,p.y+.3)<-50 and br.na_beira()
