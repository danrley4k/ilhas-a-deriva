extends "res://ens_base.gd"
func faz()->void:
	J.hora=.8;await s(1)
	vai(Vector3(60,-.6,45));J.cy=atan2(-60,-45);J.cp=.1;J.cDz=9;await s(1)
	for k in 200:
		if J.nm.f==1:break
		await s(.2)
	for k in 5:print("[e] f ",J.nm.f," dist ",J.nm.dist()," D ",J.nm.g.position if J.nm.g else null);J.cy=atan2((J.nm.g.position.x if J.nm.g else 0.0)-J.pos.x,(J.nm.g.position.z if J.nm.g else 0.0)-J.pos.z);await s(.15);await foto();await s(.5)
	for k in 60:
		if J.nm.f==2:break
		await s(.3)
	var n=Mercante.fora(3.2,-6.5);vai(Vector3(n.x,4.3,n.y));J.cy=J.nm.N.yaw+PI/2;J.cp=.25;J.cDz=6;await s(3);await foto()
	J.cr.abre("loja:com");await s(2);await foto();J.cr.ac(["aba","rar"]);await s(1.5);await foto();J.cr.ac(["lc","po"]);await s(1.5);print("[e] ",J.cr.v.get("f")," moe ",J.J.get("moe"));J.cr.fecha()
	print("[e] gente ",J.nm.gente.filter(func(e):return e.on).size()," fps ",Engine.get_frames_per_second())
