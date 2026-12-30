class_name Arromba extends Control
# arrombar o baú dos outros: o da ilha, o do barco parado no píer, o do barco em que se está e o da balsa dos piratas. Aqui é o botão, a barra e o gesto;
# quem decide tudo é o servidor (saque.js e abordar.js). As mesmas condições de coisas() e baudB, em jogo.js
var jogo;var ms:=0;var ini:=0
func _init()->void:mouse_filter=Control.MOUSE_FILTER_IGNORE;set_anchors_preset(Control.PRESET_FULL_RECT);visible=false
func ativo()->bool:return ms>0
func para()->void:ms=0;visible=false
func recebe(d:Dictionary)->void:
	ms=int(d.get("ms",0));ini=Time.get_ticks_msec();visible=ms>0
	if ms>0:jogo.som("madeira");queue_redraw()
func pose(P:Pessoa)->void:
	if ms>0:P.gesto("bau",fposmod(Time.get_ticks_msec()*.0014,1.0),jogo.vel)
func _process(_dt:float)->void:
	if ms==0:return
	if not jogo.rd.ligado or jogo.estado!="jogo" or Time.get_ticks_msec()-ini>ms+3000:para();return
	queue_redraw()
func _draw()->void:
	var u:Interface=jogo.ui;if ms==0 or u.tl!="jogo" or jogo.vis!=null:return
	var r=Rect2((u.LW-238)/2,u.LH*.58,238,52);u.caixa(self,r,Color("06303f",.83),12)
	var t="Arrombando o baú";u.texto(self,u.fb,Vector2(u.LW/2-u.larg(u.fb,t,14)/2,r.position.y+23),t,14,Color("fdf3e0"))
	var b=Rect2(r.position.x+14,r.position.y+34,210,8);u.caixa(self,b,Color("120904"),5);var k=clampf((Time.get_ticks_msec()-ini)/float(ms),0,1);if k>.03:u.caixa(self,Rect2(b.position,Vector2(maxf(8,b.size.x*k),8)),Color("f0693f"),4)

# ───────── o botão
# no: por que não dá (fica por último, só dizendo). onde: para onde a pessoa vira
func _poe(L:Array,q:float,no:String,onde:Callable,alc:float,pede:Dictionary)->void:
	if no!="":L.append({"q":q+50,"r":"Arrombar","i":"cadeado","fa":no,"fb":""});return
	L.append({"q":q,"r":"Arrombar","i":"cadeado","a":alc,"p":onde,"f":func():
		if jogo.co.cheia():return
		var v:Vector2=onde.call();if v!=Vector2.INF:jogo.yaw=atan2(v.x-jogo.pos.x,v.y-jogo.pos.z)
		jogo.rd.manda(pede)})
func novato()->String:return "Saques a partir de %d de experiência"%jogo.co.T.INICIANTE if float(jogo.J.get("xp",0))<jogo.co.T.INICIANTE else ""
# o baú de um barco. porao: quem está no porão alcança de mais longe
func _barco(L:Array,b,no:String,pede:Dictionary,porao:=false)->void:
	var p:Vector3=jogo.pos;var K=b.K;var D:float=b.ponto(K.bau.x,K.bau.y).distance_to(Vector2(p.x,p.z))
	if D>(3.0 if porao else 2.3) or not porao and absf(p.y-b.y-K.a)>1.1:return
	_poe(L,.6 if porao else D*.5,no if no!="" or pede.has("pi") else novato(),func():return b.ponto(K.bau.x,K.bau.y),1.1,pede)
func acoes(L:Array)->void:
	if ms>0 or jogo.J.is_empty():return
	var br=jogo.br;var p:Vector3=jogo.pos;var aq=br.aqui()
	if aq:
		# no barco de alguém que não é do grupo (com o casco, ou navio: é o que tem baú)
		var P=br.car
		if aq.meu or P==null or jogo.co.leva()!=null or not(aq.K.nau>0 or P.f&16) or br.perto_grupo(P.n):return
		var na:bool=aq.K.nau>0;var y:float=p.y-aq.y;if na and aq.K.esc!=null and y>aq.K.a+1.2:return
		var no:String=P.n+" é iniciante: baú protegido" if P.ini else P.n+" está protegido" if P.imu>Time.get_unix_time_from_system() else ""
		_barco(L,aq,no,{"a":"xb","id":int(P.id)},na and aq.K.por!=null and y<aq.K.a-.7);return
	if jogo.nada:return
	# a balsa dos piratas
	for N in jogo.pi.nav.values():
		if N.f==5 or N.so or N.co or N.pg:continue
		if Vector2(N.b.x-p.x,N.b.z-p.z).length()<6:_barco(L,N.b,"",{"a":"xb","i":int(N.i),"pi":1})
	# os barcos parados no píer de outra ilha
	for i in br.par:
		var I=jogo.M.L[i];if i==jogo.minha or not I.d is Dictionary or Vector2(p.x-I.x,p.z-I.z).length()>115:continue
		for b in br.par[i]:
			if not b.bv or b.raiz==null or not b.raiz.visible or Vector2(b.x-p.x,b.z-p.z).length()>=b.K.c+3:continue
			var nomes:Array=[I.d.get("n")]+(I.d.mo if I.d.get("mo") else []);var n=nomes[b.p] if b.p>=0 and b.p<nomes.size() else I.d.get("n")
			if n and br.perto_grupo(Rede.limpa(str(n))):continue
			_barco(L,b,"",{"a":"xb","i":i,"p":b.p})
	# o baú (e os baús extras) da ilha de outra pessoa
	for I in jogo.M.viz:
		if I.i==jogo.minha or I.m==null or not I.d is Dictionary or I.sink>4 or Vector2(p.x-I.x,p.z-I.z).length()>I.m.r*1.9:continue
		var u=I.d.get("u");if u is float and u==0:continue      # quem acabou de chegar ainda não tem baú
		var q:Dictionary=I.d;var ag:=Time.get_ticks_msec()
		if q.get("be") and not q.has("beA"):
			var A={};for e in q.be:A[int(e[0])]=ag+float(e[1])*60000.0
			q["beA"]=A
		var no:String="Ilha de iniciante: protegida" if q.get("c") else "Protegida pelo escudo" if Coleta.n1(q.get("s",0))>0 else novato()
		var B=[[float(I.bauL[0]),float(I.bauL[1]),float(I.bauL[2]),0]] if I.bauL else []
		for o in I.co:if o[1]=="bau2":B.append([float(o[2]),I.lar.piso(o[2],o[3],99.0,99.0,-99.0) if I.lar and int(Coleta.n1(o[8]) if o.size()>8 else 0.0)>0 else I.altura(I.x+o[2],I.z+o[3]),float(o[3]),int(o[0])])
		for b in B:
			var x:float=I.x+b[0];var z:float=I.z+b[2];var d:=Vector2(x-p.x,z-p.z).length()
			if d>2.1 or absf(p.y-(b[1]-I.sink))>=1.8 or I.lar and I.lar.tapado(p.x-I.x,p.z-I.z,b[0],b[2],p.y+I.sink+1):continue
			var fe:float=q.get("beA",{}).get(b[3],0.0)-ag;var n=no
			if n=="" and fe>0:n="Baú já arrombado: protegido por "+("%d h"%ceili(fe/36e5) if fe>36e5 else "%d min"%ceili(fe/6e4))
			_poe(L,d,n,jogo.co.lugar(x,z),1.6,{"a":"x","i":I.i,"b":b[3]})
