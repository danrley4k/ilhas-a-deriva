extends "res://ens_base.gd"
func di(t:String)->void:print("[e] ",t," f ",J.nm.f," dist %.1f"%J.nm.dist()," g ",J.nm.g!=null," perto ",J.nm.perto_.size()," sg ",J.nm.sg," gente ",J.nm.gente.filter(func(e):return e.on).size()," pos ",J.pos," nada ",J.nada," chao ",J.chao," ac ",ac()," av ",J.ui.av)
func faz()->void:
	J.hora=float(J.args.get("h",".35"));await s(1);di("inicio");for k in 60:
		if J.nm.f==2 and J.nm.g:break
		await s(.5)
	vai(Vector3(40,-.6,30));J.cy=atan2(-40,-30);J.cp=.12;J.cDz=9;await s(4);di("perto");await foto()
	# no cais, a nado
	var q=Mercante.fora(16.5,8);vai(Vector3(q.x,-.9,q.y));var c=Mercante.fora(0,8);J.cy=atan2(c.x-q.x,c.y-q.y);J.cp=.2;J.cDz=6;await s(1.5);di("na agua");J.ui.joy=Vector2(0,1);await s(2.2);J.ui.joy=Vector2.ZERO;await s(.6);di("subiu?");await foto()
	J.cDz=9;var ww=Mercante.fora(26,-26);vai(Vector3(ww.x,-.6,ww.y));J.cy=atan2(-ww.x,-ww.y);J.cp=.06;await s(1.5);await foto()
	J.cDz=6;var n=Mercante.fora(-3.2,-6.5);vai(Vector3(n.x,4.3,n.y));J.cy=J.nm.N.yaw-PI/2;J.cp=.22;await s(3);di("loja");await foto()
	var a
	n=Mercante.fora(-4,12.2);vai(Vector3(n.x+.4,4.3,n.y));J.cy=J.nm.N.yaw-PI/2;await s(3);di("ferreiro");await foto();a=J.co.acao();if a:a.f.call();await s(2.5);J.cr.ac(["aba","a"]);await s(1.5);await foto();J.cr.fecha()
	n=Mercante.fora(0,-22.2);vai(Vector3(n.x,7.2,n.y));J.cy=J.nm.N.yaw+PI;await s(2.5);di("capitao");await foto();a=J.co.acao();if a:a.f.call();await s(.6);await foto()
	n=Mercante.fora(0,18);vai(Vector3(n.x,4.3,n.y));J.cy=J.nm.N.yaw+PI;J.cp=.3;J.cDz=9;await s(2);await foto();di("convés")
