extends "res://ens_base.gd"
func toque(p:Vector2)->void:J.ui._abaixa(0,p*J.ui.esc);await s(.05);J.ui._solta(0)
func espera()->void:
	await s(.1);while J.rg.voo>0 or J.rg.suja:await J.get_tree().process_frame
	await s(.15)
func ac()->String:var a=J.co.acao();return str(a.r," ",a.i," ",a.get("fa","")) if a else "nada"
func usa_(r:String)->void:
	for o in J.co.coisas(J.pos,false):if o.r==r:J.br.usa(o);return
	print("[e] FALTA ",r," em ",J.co.coisas(J.pos,false).map(func(o):return o.r))
func tem(r:String)->bool:return J.co.coisas(J.pos,false).any(func(o):return o.r==r)
func quadros_(n:int,dt:float)->void:for i in n:await s(dt);await foto()
func faz()->void:
	J.hora=.35;var I=J.M.L[J.minha];while not I.lg.has("forja"):await s(.2)
	print("[e] co ",I.co[-1]," se ",J.J.get("se"));J.co.pega_fer("enxada");await s(.3)
	var a=null
	for k in 200:
		var g=k*.7;var r=11.0+k*.12;var X=I.x+cos(g)*r;var Z=I.z+sin(g)*r;if J.M.chao_de(X,Z,9.0)>3.4 or J.M.alt(X,Z)<1.2:continue
		vai(Vector3(X,J.M.chao_de(X,Z,3.2),Z));J.yaw=k*.4;J.cy=J.yaw+.6;await s(.3)
		if J.co.ara and J.co.ara[4]=="":a=J.co.ara;break
	print("[e] ara ",a," em ",J.pos-Vector3(I.x,0,I.z));await foto()
	J.co.bate();await s(.26);await foto();await s(1.2);print("[e] co ",I.co[-1]," se ",J.J.get("se"));await foto()
	print("[e] ac ",ac());usa_("Plantar");await espera();print("[e] tela ",J.cr.v.get("tela"));await foto()
	J.cr.ac(["planta","milho"]);await s(.4);await foto();await s(.5);await foto();await s(.4);await foto();await s(.8)
	print("[e] co ",I.co[-1]," se ",J.J.get("se")," ac ",ac());await foto()
	usa_("Regar");await s(.5);await foto();await s(.3);await foto();await s(1.1);print("[e] regou ",I.co[-1]," ac ",ac()," ag ",J.J.get("ag"));await foto()
	print("[e] junto: ",J.co.coisas(J.pos,false).map(func(o):return str(o.r,"/",o.get("fa",""))))
	var t0=J.uT;while not tem("Colher") and J.uT-t0<60:await s(.5)
	print("[e] ",J.uT-t0,"s ",ac());await foto();usa_("Colher");await s(.35);await foto();await s(1.2);print("[e] colheu ",J.J.inv.get("milho")," se ",J.J.get("se")," ",I.co[-1]," ac ",ac());await foto()
	await s(1);J.co.pega_fer("machado2");await s(.4);print("[e] ara vis ",J.co.arM.visible," ",J.co.ara)
	# em volta do coletor: encher o cantil e beber; e várias terras de uma vez
	var lg=I.lg.get("chuva");print("[e] chuva ",lg);if lg:vai(Vector3(I.x+float(lg[0])+1.3,float(lg[3])-I.sink+.1,I.z+float(lg[1])));await s(.8);usa_("Beber");await s(3);print("[e] ag ",J.J.get("ag")," sede ",J.sede)
