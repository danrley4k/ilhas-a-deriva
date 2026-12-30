extends "res://ens_base.gd"
func faz()->void:
	J.hora=.35;var I=J.M.L[J.minha];while not I.lg.has("forja"):await s(.2)
	var f=func():return I.co.filter(func(o):return o[1]=="arado").map(func(o):return [o[0],o[5]])
	for p in[[13,2.6],[17.8,7.2]]:
		vai(Vector3(I.x+p[0],J.M.alt(I.x+p[0],I.z+p[1]),I.z+p[1]));await s(.8);var a=J.co.acao();print("[e] ",a.r," ",a.i," ",f.call()," inv ",J.J.inv.get("milho")," ",J.J.inv.get("algodao"));J.br.usa(a);await s(.4);await foto();await s(1.5);print("[e] depois ",f.call()," ",J.J.get("se")," inv ",J.J.inv.get("milho"));a=J.co.acao();print("[e] agora ",a.r if a else a);await foto()
	# plantar em todas de uma vez
	J.rg.faz(["sem",16]);await s(1);print("[e] ",J.cr.v.get("n")," ",J.cr.v.get("todos"));J.cr.ac(["todos"]);await s(.6);print("[e] todos ",J.cr.v.get("todos")," cfg ",J.cfg.sem);J.cr.ac(["todos"]);await s(.6);J.cr.ac(["planta","cenoura"]);await s(1.2);print("[e] plantou ",f.call()," ",J.J.get("se"));await foto()
	J.co.pega_fer("cantil");await s(3)
