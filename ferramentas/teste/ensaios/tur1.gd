extends "res://ens_base.gd"
func e(t:String)->void:print("[e] ",t," ped ",J.tu.PED.size()," am ",J.ui.ch.am.size()," gr ",J.grupo," sel ",J.tu.SEL.n if J.tu.SEL else "-"," jan ",J.tu.jan if J.tu.minha() else "-"," av ",J.ui.av)
func faz()->void:
	J.hora=.4;vai(Vector3(640,1.6,-14));J.cy=PI;J.cp=.25;J.cDz=7;await s(1)
	for k in 40:
		if J.tu.PED.size():break
		await s(.5)
	e("pedido");var P=null;for q in J.gt.l.values():P=q
	if P:J.tu.escolhe(P)
	await s(.6);await foto();J.tu.abre();await s(.8);await foto();if J.tu.PED.size():J.tu.responde(J.tu.PED[0],true)
	await s(1.5);J.tu.amv=J.ui.ch.am[0].id if J.ui.ch.am.size() else "";J.tu.refaz();await s(.6);e("amigo");await foto();J.cr.fecha()
	for k in 40:
		if J.tu.PED.size():break
		await s(.5)
	e("grupo?");await s(.3);await foto();if J.tu.PED.size():J.tu.responde(J.tu.PED[0],true)
	await s(1.5);e("no grupo");await foto();J.tu.grAb=9;await s(.5);await foto();J.tu.pede_perfil("Remador");await s(1.2);e("perfil");await foto();J.cr.fecha();await s(.3)
	J.tu.moj={"p":{"id":"x","n":"Remador"},"v":false};J.tu.mostra("mor");await s(.6);await foto();J.cr.fecha();await s(.6);e("voltou");J.tu.ac(["am",""]);await s(.5);await foto()
