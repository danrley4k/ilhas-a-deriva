extends "res://ens_base.gd"
func usa_(r:String)->void:
	for o in J.co.coisas(J.pos,false):if o.r==r:J.br.usa(o);return
	print("[e] FALTA ",r)
func a_()->String:var a=J.co.acao();return str(a.r," ",a.get("fa","")) if a else "nada"
func faz()->void:
	J.hora=.35;var I=J.M.L[J.minha];while not I.lg.has("forja"):await s(.2)
	var X=I.x+3.0;var Z=I.z+13.5;vai(Vector3(X,J.M.chao_de(X,Z,3.2),Z));J.yaw=.3;cam(.3,.4,6);J.co.pega_fer("pa");await s(1)
	J.co.bate();await s(2.0);usa_("Plantar");await s(1);J.cr.ac(["planta","palma"]);await s(2.5);print("[e] pl ",I.m.pl[-1]);J.co.solta_mao();await s(.3);print("[e] ac ",a_());J.co.usa();await s(2.4);print("[e] regou ",I.m.pl[-1][7]," ac ",a_());await foto()
	J.co.pega_fer("pa");await s(.3);print("[e] com pa ",a_());J.co.usa();await s(2.5);print("[e] tirou: pl ",I.m.pl.size()," se ",J.J.get("se")," sl ",I.sl);await foto()
	# planta o bordo e espera crescer
	J.yaw=.3;J.co.bate();await s(1.8);usa_("Plantar");await s(1);print("[e] tela ",J.cr.v.get("tela"));J.cr.ac(["planta","bordo"]);await s(2);var t0=J.uT;while Mudas.jovem(I.m.pl[-1]) and J.uT-t0<60:await s(.5)
	print("[e] cresceu ",I.m.pl[-1]," mapa ",J.il.nos[I.i].mapa.get(I.m.pl.size()-1,[]).size());await s(1.5);await foto();J.co.pega_fer("machado2");await s(.4);print("[e] ac ",a_());var m0=J.J.inv.get("madeira",0);for i in 8:
		var a=J.co.acao();if a and a.get("rep"):J.br.usa(a)
		await s(1.0)
	print("[e] vivo ",I.vivo[I.m.pl.size()-1]," inv ",m0," -> ",J.J.inv.get("madeira",0)," ",J.J.inv.get("bordo"));await foto()
	# tapar um buraco no modo construir
	J.co.pega_fer("pa");await s(.3);vai(Vector3(I.x-3,J.M.chao_de(I.x-3,I.z+16,3.2),I.z+16));J.yaw=.3;await s(.5);J.co.bate();await s(2);print("[e] sl ",I.sl.size() if I.sl else 0);J.rg.faz(["obra","ilha"]);await s(1);print("[e] ct ",J.ct.o.b if J.ct.o else null)
	J.rg.faz(["po","x"]);await s(1);J.yaw=.3;await s(.6);print("[e] x ",J.ct.o.t if J.ct.o else null," ",J.ct.o.fan if J.ct.o else null," ok ",J.ct.o.ok if J.ct.o else null);await foto();J.rg.faz(["ok"]);await s(2);print("[e] tapou ",I.sl," cvN ",I.cvN.keys());await foto();J.ct.sai();await s(.5)
	J.yaw=.3;J.co.bate();await s(2);J.co.bate();await s(2);print("[e] sl ",I.sl);J.cav.muda(I,{"s":4});await s(1);print("[e] chuva ",I.sl," ",I.cvN.keys());J.cav.muda(I,{"s":9});await s(1);print("[e] chuva ",I.sl," ",I.cvN.keys());await foto()
