extends "res://ens_base.gd"
func e(t:String)->void:print("[e] ",t," ped ",J.tu.PED.size()," am ",J.ui.ch.am.size()," gr ",J.grupo," sel ",J.tu.SEL.n if J.tu.SEL else "-"," jan ",J.tu.jan if J.tu.minha() else "-"," av ",J.ui.av)
func faz()->void:
	J.hora=.4;vai(Vector3(640,1.6,-14));J.cy=PI;J.cp=.25;J.cDz=7;await s(1)
	for k in 40:
		if J.tu.PED.size() and J.gt.l.size():break
		await s(.5)
	var P=null;for q in J.gt.l.values():P=q
	e("pedido");var c=J.cam.unproject_position(P.p.position+Vector3(0,1,0))
	for v in[true,false]:var t=InputEventScreenTouch.new();t.index=0;t.position=c;t.pressed=v;Input.parse_input_event(t);await s(.12)
	await s(.6);e("tocou");await foto();J.tu.abre();await s(.8);await foto()
	for p in J.tu.PED.duplicate():J.tu.responde(p,true)
	await s(2);J.tu.ac(["am",J.ui.ch.am[0].id if J.ui.ch.am.size() else ""]);await s(.6);e("amigo");await foto();J.cr.fecha();await s(.5);await foto();J.tu.grAb=9;await s(.5);await foto();J.tu.pede_perfil("Remador");await s(1.2);await foto();J.cr.fecha();await s(.3)
	J.tu.moj={"p":{"id":"x","n":"Remador"},"v":false};J.tu.mostra("mor");await s(.6);await foto();J.cr.fecha();J.cr.fecha();await s(.3);J.tu.REC=["Remador levou 3 troncos e 2 pedras.","Capitao derrubou 2 trechos da sua muralha."];await s(1);await foto()
