extends "res://ens_base.gd"
func usa_(r:String)->void:
	for o in J.co.coisas(J.pos,false):if o.r==r:J.br.usa(o);return
	print("[e] FALTA ",r)
func a_()->String:var a=J.co.acao();return str(a.r," ",a.get("fa","")) if a else "nada"
func faz()->void:
	J.hora=.35;var I=J.M.L[J.minha];while not I.lg.has("forja"):await s(.2)
	var X=I.x+3.0;var Z=I.z+13.5;vai(Vector3(X,J.M.chao_de(X,Z,3.2),Z));J.yaw=.3;cam(.3,.4,6);J.co.pega_fer("pa");await s(1)
	# tapar um buraco no modo construir
	J.co.bate();await s(2);print("[e] sl ",I.sl.size() if I.sl else 0);J.ui._abaixa(0,J.ui.E.obA.r.get_center()*J.ui.esc);await s(.05);J.ui._solta(0);await s(1);print("[e] ct ",J.ct.o.b if J.ct.o else null)
	J.rg.faz(["esc","x"]);await s(.5);
	for k in 14:
		J.pos-=Vector3(sin(.3),0,cos(.3))*.25;J.cy=.3;await s(.25);if J.ct.o and J.ct.o.fan:break
	await s(.4);print("[e] x ",J.ct.o.t if J.ct.o else null," ",J.ct.o.fan if J.ct.o else null," ok ",J.ct.o.ok if J.ct.o else null);await foto();J.rg.faz(["ok"]);await s(2);print("[e] tapou ",I.sl," cvN ",I.cvN.keys());await foto();J.ct.sai();await s(.5)
