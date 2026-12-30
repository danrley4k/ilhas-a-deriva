extends "res://ens_base.gd"
func faz()->void:
	J.hora=.4;vai(J.pos+Vector3(0,0,-22));await s(3);await foto();J.mp.abre();J.mp.OLHA=J.M.L[J.minha];await s(1);await foto()
	for q in J.M.L:
		if q.m!=null and not J.mp.dona(q) and Vector2(q.x-J.pos.x,q.z-J.pos.z).length()>350:J.mp.OLHA=q;break
	J.mp.DEST=J.mp.OLHA;await s(1);await foto();J.mp.fecha();J.cr.abre("mis");await s(1);await foto();J.cr.ac(["aba","r"]);await s(.7);await foto();J.cr.fecha();J.ui.raro("presa","Presa do Lobo Branco");await s(1);await foto()
