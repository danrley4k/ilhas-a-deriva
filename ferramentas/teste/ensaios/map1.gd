extends "res://ens_base.gd"
func faz()->void:
	J.hora=.4;await s(4);print("[e] mapa ",J.ui.E.mapaB.r," vis ",J.mp.mini.visible," carimbos ",J.mp.ST.size()," mi ",J.J.get("mi")," mis ",J.ui.E.misB.r);await foto()
	J.mp.abre();await s(1);await foto()
	var L=J.M.L.filter(func(I):return I.m!=null and I.i!=J.minha);L.sort_custom(func(a,b):return Vector2(a.x-J.pos.x,a.z-J.pos.z).length()<Vector2(b.x-J.pos.x,b.z-J.pos.z).length());print("[e] ilhas ",L.size())
	var a=L[mini(4,L.size()-1)];for q in L:
		if not J.mp.dona(q) and Vector2(q.x-J.pos.x,q.z-J.pos.z).length()>350:a=q;break
	J.mp.OLHA=a;await s(.6);await foto();J.mp.fecha();J.cr.abre("mis");await s(1.2);await foto();J.cr.ac(["aba","r"]);await s(.8);await foto();J.cr.ac(["aba","p"]);await s(.8);await foto();J.cr.fecha()
	J.ui.raro("presa","Presa do Lobo Branco");await s(1);await foto()
	br.pega_remo();await s(1);var t=Time.get_ticks_msec();J.mp.vai_so(a);while J.mp.AU==null and Time.get_ticks_msec()-t<8000:await s(.05)
	print("[e] rota em ",Time.get_ticks_msec()-t," ms ",J.mp.AU.p if J.mp.AU else null," destino ",J.mp.nome(a)," ",a.x," ",a.z," av ",J.ui.av)
	for k in 40:
		await s(1);if k%5==0:print("[e] barco (%.0f %.0f) v %.1f yaw %.2f falta %d dist %.0f"%[br.meu.x,br.meu.z,br.meu.v,br.meu.yaw,J.mp.AU.p.size() if J.mp.AU else -1,Vector2(br.meu.x-a.x,br.meu.z-a.z).length()])
		if k==6:await foto()
		if k==14:J.mp.abre();await s(.5);await foto();J.mp.fecha()
		if J.mp.AU==null:break
	await foto()
