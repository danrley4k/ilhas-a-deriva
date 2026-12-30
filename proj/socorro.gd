class_name Socorro extends Control
# caído e socorro (chegaTombo, poseFerido, poseAju, socorros e tomboVivo, em jogo.js): quem cai fica no chão esperando alguém do grupo, e quem chega perto levanta a pessoa. Aqui é só o desenho e o aviso: as contas são do servidor (servidor/tombo.js)
# os movimentos (cai, ferido, levanta1/2, ajuda1/2) foram gravados do jogo do navegador (ferramentas/gd/pose9.js)
const TOMBO=45.0;const LEVANTA=4.0;const PERTO=2.7
var jogo;var C:={};var AJ:={};var tD:=0.0;var rB:=Rect2()
# C: quem está no chão {t, fe, u (0 deitado, 1 em pé), s (de que lado está quem ajuda), sobe, ate, l (quem levanta), li (desde quando)}. AJ: quem está levantando alguém {q (o caído), c, w (quanto do gesto)}
func _init()->void:mouse_filter=Control.MOUSE_FILTER_IGNORE;set_anchors_preset(Control.PRESET_FULL_RECT);visible=false
func eu()->int:return jogo.rd.eu
func limpa()->void:C={};AJ={};visible=false
# eu estou no chão: nada responde, só a conversa e o botão de desistir
func caido()->bool:return C.has(eu()) and not C[eu()].sobe
func ocupa(id:int)->bool:return C.has(id) or AJ.has(id)
func acaba()->void:C.erase(eu());AJ.erase(eu());queue_redraw()
# ───────── do servidor
func recebe(d:Dictionary)->void:
	var id=int(d.id);var ag=Time.get_ticks_msec();var s=float(d.s);var l=int(d.l) if d.get("l") else 0;queue_redraw()
	if s<=0:
		# levantou, ou acabou o tempo: faz o caminho de volta
		var v=C.get(id);if v!=null and not v.sobe:v.sobe=true;v.l=0
		return
	var c=C.get(id);var novo=c==null or c.sobe
	if novo:c={"t":0.0,"u":0.0,"s":1,"sobe":false,"l":0,"li":0,"ate":0};C[id]=c
	c.ate=ag+int(s*1000);c.l=l;c.li=ag if l else 0
	if novo and id==eu():cai_eu()
func cai_eu()->void:
	var j=jogo
	if j.mo.ab:j.mo.fecha()
	j.mp.fecha();j.cr.corta();j.ct.fecha();j.arq.cancela();j.cn.larga()
	if j.psc.c!=null:j.rd.manda({"a":"pu"});j.psc.c=null
	if j.ui.pn.modo!="":j.ui.pn.abre("")
	j.br.ir=null;j.br.sb=null;j.golpe=-1.0;j.pega=-1.0;j.vel=0.0;j.co.mart=-1.0;j.co.lida=null;j.co.sg=null;j.ui.joy=Vector2.ZERO;j.ui.pula=false;j.ui.aperta=""
	j.som("morte_m" if j.rd.fem else "morte_h");j.ui.pai.queue_redraw()
# onde está uma pessoa (eu ou outra), se ela aparece na tela
func gente(id:int):
	if id==eu():return {"x":jogo.pos.x,"y":jogo.pos.y,"z":jogo.pos.z,"yaw":jogo.yaw,"vel":jogo.vel}
	var P=jogo.gt.l.get(id);if P==null or not P.on or P.p==null or not P.p.visible or P.modo!=0:return null
	return {"x":P.x,"y":P.p.position.y,"z":P.z,"yaw":P.yaw,"vel":P.vel}
# ───────── cada quadro: quanto cada um já caiu, levantou e chegou perto
func quadro(dt:float)->void:
	if C.is_empty() and AJ.is_empty():
		if visible:visible=false;jogo.ui.pai.queue_redraw()
		return
	var ag=Time.get_ticks_msec();var era=caido()
	for id in C.keys():
		var c=C[id];c.t+=dt
		if id!=eu() and not jogo.gt.l.has(id):C.erase(id);continue
		if c.sobe:
			c.u+=dt*1.1;if c.u>=1:C.erase(id)
			continue
		var F=gente(id);var A=gente(c.l) if c.l else null
		var ok=F!=null and A!=null and not C.has(c.l) and A.vel<.7 and Vector2(A.x-F.x,A.z-F.z).length()<3.8
		c.u=minf(.94,c.u+clampf((ag-c.li)/1000.0/LEVANTA-c.u,0,dt*.6)) if ok else maxf(0,c.u-dt*.7)
		if ok and(not AJ.has(c.l) or not is_same(AJ[c.l].c,c)):
			AJ[c.l]={"q":id,"c":c,"w":0.0}
			# de que lado quem ajuda chegou
			if c.u<.03:c.s=-1 if(A.x-F.x)*cos(F.yaw)-(A.z-F.z)*sin(F.yaw)<0 else 1
	for id in AJ.keys():
		var j=AJ[id];var c=j.c;var vai=is_same(C.get(j.q),c) and not C.has(id) and(c.sobe or c.l==id and(id!=eu() or jogo.vel<.7))
		j.w=clampf(j.w+(dt*2.2 if vai else -dt*2.6),0,1)
		if not vai and j.w<=0:AJ.erase(id)
	# parado enquanto ajuda, o corpo fica virado para quem caiu
	var m=AJ.get(eu());if m!=null and jogo.golpe<0 and jogo.vel<.2:var F=gente(m.q);if F!=null:jogo.yaw=atan2(F.x-jogo.pos.x,F.z-jogo.pos.z)
	if era!=caido():jogo.ui.pai.queue_redraw()
	var on=jogo.estado=="jogo" and jogo.ui.tl=="jogo" and jogo.vis==null and aviso()!=null
	if on!=visible:visible=on;queue_redraw()
	tD-=dt;if on and tD<=0:tD=.1;queue_redraw()
# ───────── a pose, antes de ser posta no corpo (chamada depois de andar, parar etc.)
func pose(P:Pessoa,id:int)->void:
	var c=C.get(id)
	if c!=null:
		var t:float=c.t;var u:float=c.u
		# cai; depois respira fundo e de vez em quando ergue a cabeça e estica a mão
		if t<1.35:P.amostra("cai",t/1.3,false)
		else:P.amostra("cai",1.0,false);P.mistura("ferido",fposmod(t,7.5)/7.5,Mundo.ss(1.35,2.1,t))
		if u>0:P.mistura("levanta1" if c.s>=0 else "levanta2",u,Mundo.ss(0,.1,u),false)
		return
	var j=AJ.get(id);if j==null:return
	# chega para o lado de quem caiu, ajoelha, dá a mão e apoia as costas; os dois se levantam juntos
	var F=gente(j.q);if F==null:return
	var u:float=j.c.u;var n="ajuda1" if j.c.s>=0 else "ajuda2";var w=Mundo.ss(0,1,j.w);P.mistura(n,u,w,false)
	var mv:Array=Pessoa.C[n].mv;var i=clampf(u,0,1)*(mv.size()-1);var a=int(i);var b=mini(a+1,mv.size()-1);var k=i-a
	var o=Vector3(lerpf(mv[a][0],mv[b][0],k),0,lerpf(mv[a][1],mv[b][1],k));var ry=lerp_angle(mv[a][2],mv[b][2],k)
	var y=P.basis.get_euler().y
	P.position=P.position.lerp(Vector3(F.x,F.y,F.z)+Basis(Vector3.UP,F.yaw)*o,w);P.basis=Basis(Vector3.UP,lerp_angle(y,F.yaw+ry,w))
# ───────── o botão de levantar alguém do grupo
func acoes(L:Array)->void:
	var p:Vector3=jogo.pos
	for id in C:
		var c=C[id];if id==eu() or c.sobe:continue
		var P=jogo.gt.l.get(id);if P==null or not P.on or P.p==null or not P.p.visible or not jogo.br.perto_grupo(P.n):continue
		var d=Vector2(P.x-p.x,P.z-p.z).length();if d>=PERTO or absf(p.y-P.p.position.y)>=1.9:continue
		if c.l:L.append({"q":d*.1,"r":"Levantar","i":"mao","fa":"Levantando %s: fique perto"%P.n if c.l==eu() else "Já estão levantando "+P.n,"fb":""})
		else:L.append({"q":d*.1,"r":"Levantar","i":"mao","a":1.2,"p":func():return Vector2(P.x,P.z),"f":func():jogo.rd.manda({"a":"lv","id":id});jogo.som("pega")})
# ───────── o aviso embaixo: para quem caiu, quanto falta; para quem levanta, quanto já foi
func aviso():
	if caido():return C[eu()]
	for id in C:if id!=eu() and not C[id].sobe and C[id].l==eu():return C[id]
	return null
func _draw()->void:
	rB=Rect2();var q=aviso();if q==null:return
	var u:Interface=jogo.ui;var meu=caido();var ag=Time.get_ticks_msec();var n="Alguém";var t="";var s=""
	if meu:
		var A=jogo.gt.l.get(q.l);if A:n=A.n
		t=n+" está levantando você" if q.l else "Você caiu";s="Quase lá" if q.l else "Espere alguém do seu grupo chegar: %d s"%maxi(0,ceili((q.ate-ag)/1000.0))
	else:
		for id in C:if is_same(C[id],q):var P=jogo.gt.l.get(id);if P:n=P.n
		t="Levantando "+n;s="Fique perto até terminar"
	var k=clampf((ag-q.li)/1000.0/LEVANTA,0,1) if q.l else clampf((q.ate-ag)/1000.0/TOMBO,0,1)
	var w=minf(340,u.LW-28);var L=u.quebra(u.fb,s,14,w-32);var bt=meu and not q.l;var h=8+24+L.size()*19+4+9+(45 if bt else 0)+10
	var r=Rect2((u.LW-w)/2,u.LH-10-h,w,h);var cor=Color("8fe3a8") if q.l else Color("ff6b4a")
	u.caixa(self,r,Color("04202c",.88),16,cor,2.0)
	var st=19.0;while u.larg(u.ft,t,st)>w-24 and st>12:st-=.5
	u.texto(self,u.ft,Vector2(u.LW/2-u.larg(u.ft,t,st)/2,r.position.y+8+st),t,st,Color("ffcf6b"))
	var y=r.position.y+8+24
	for l in L:u.texto(self,u.fb,Vector2(u.LW/2-u.larg(u.fb,l,14)/2,y+14),l,14,Color("fdf3e0"));y+=19
	y+=4;var b=Rect2(r.position.x+16,y,w-32,9);u.caixa(self,b,Color(0,0,0,.4),4.5);if k>.02:u.caixa(self,Rect2(b.position,Vector2(maxf(9,b.size.x*k),9)),cor,4.5)
	if bt:
		var x="Desistir e acordar em casa";var lx=u.larg(u.fb,x,13)+28;rB=Rect2(u.LW/2-lx/2,y+9+7,lx,38)
		u.caixa(self,rB,Color(1,1,1,.17),12);u.texto(self,u.fb,Vector2(u.LW/2-u.larg(u.fb,x,13)/2,rB.get_center().y+4.7),x,13,Color("fdf3e0"))
# o toque no botão de desistir
func toque(p:Vector2)->bool:
	if not visible or not caido() or not rB.grow(5).has_point(p):return false
	jogo.som("clique");jogo.rd.manda({"a":"dt"});return true
