extends "res://ens_base.gd"
func usa_(r:String)->void:
	for o in J.co.coisas(J.pos,false):if o.r==r:J.br.usa(o);return
	print("[e] FALTA ",r," em ",J.co.coisas(J.pos,false).map(func(o):return o.r))
func faz()->void:
	J.hora=.35;var I=J.M.L[J.minha];while not I.lg.has("forja"):await s(.2)
	var X=I.x+3.0;var Z=I.z+13.5;vai(Vector3(X,J.M.chao_de(X,Z,3.2),Z));J.yaw=.3;cam(1.2,.55,5.0);J.co.pega_fer("pa");J.co.arma();print("[e] arma ",J.co.arma());await s(1.5)
	J.co.bate();for t in 3:await s(.25);await foto()
	await s(1.5);print("[e] sl ",I.sl.size() if I.sl!=null else null," cvN ",I.cvN.keys()," us ",J.cs.of.msU);await foto()
	J.yaw=.3;J.co.bate();await s(2.0);print("[e] sl ",I.sl.values().max()," cvN ",I.cvN.keys()," ms ",J.cs.of.msU," inv ",J.J.inv.get("pedra")," ",J.J.inv.get("fibra"));await foto()
	J.yaw=.3;J.co.bate();await s(1.2)
	J.yaw=1.5;J.co.bate();await s(1.6);J.yaw=1.5;J.co.bate();await s(2.0);await foto();cam(.3,.9,3.5);await s(.3);await foto()
	# anda para dentro
	var y0=J.pos.y;J.pos+=Vector3(sin(.3),0,cos(.3));await s(.6);print("[e] dentro ",y0," -> ",J.pos.y," fundo ",I.fundo(J.pos.x-I.x,J.pos.z-I.z));await foto()
	J.pos-=Vector3(sin(.3),0,cos(.3))*1.2;J.yaw=.3;await s(.5);print("[e] cova ",J.cav.cova());usa_("Plantar");await s(1.2);print("[e] tela ",J.cr.v.get("tela"));await foto()
	J.cr.ac(["planta","palma"]);await s(.8);await foto();await s(1.8);print("[e] se ",J.J.get("se")," sl ",I.sl.size() if I.sl!=null else null," pl ",I.m.pl.size());await foto()
	await s(3);J.co.solta_mao();cam(.3,.45,5.5);await s(.5);print("[e] muda ",I.m.pl[-1]," ac ",J.co.acao().r," jov ",Mudas.jovem(I.m.pl[-1]));await foto()
	J.co.usa();await s(2.5);print("[e] regou ",I.m.pl[-1]);await foto()
	var t0=J.uT;while Mudas.jovem(I.m.pl[-1]) and J.uT-t0<70:await s(1)
	print("[e] cresceu em ",J.uT-t0," ",I.m.pl[-1]);await s(1.5);cam(.3,.25,9);await s(.4);await foto();var a=J.co.acao();print("[e] ac ",a.r," ",a.get("fa",""));J.co.pega_fer("pa");await s(.3);print("[e] ac pa ",J.co.acao().r);J.co.usa();await s(2);print("[e] se ",J.J.get("se"));await foto()
