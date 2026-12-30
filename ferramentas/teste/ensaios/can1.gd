extends "res://ens_base.gd"
func di(t:String)->void:print("[e] ",t," M ",J.cn.M!=null," arts ",J.cn.arts," rec ",J.cn.rec.size()," fla ",J.cn.fla.size()," rc ",J.cn.rc," pos ",J.pos," ac ",ac()," av ",J.ui.av," bala ",J.co.inv("bala"),"/",J.co.inv("polvora"))
func faz()->void:
	J.hora=float(J.args.get("h",".35"));await s(1);var b=br.meu;print("[e] nau ",b.K.n," can ",b.K.can," b.can ",b.can.size()," code ",b.code," y ",b.y," a ",b.K.a)
	var i=int(J.args.get("ci","0"));var c=b.K.can[i];var po=c.size()>2;var q=b.ponto(b.K.por.u,b.K.por.a-.5) if po else b.ponto(c[0]*.8,c[1]-1.2);vai(Vector3(q.x,b.y+b.K.a+.1,q.y));await s(1.5)
	if po:
		J.cy=b.yaw;J.yaw=b.yaw;J.ui.joy=Vector2(0,1);await s(.9);J.ui.joy=Vector2.ZERO;await s(.4)
		for k in 40:
			if absf(b.u(J.pos.x,J.pos.z).x)<.3 and absf(b.u(J.pos.x,J.pos.z).y-c[1])<.4:break
			var t=b.u(J.pos.x,J.pos.z);J.cy=b.yaw+atan2(0-t.x,c[1]-t.y);J.ui.joy=Vector2(0,1);await s(.1)
		J.ui.joy=Vector2.ZERO;await s(.3)
	di("em cima");await foto()
	J.cn.pega(i,J.rd.eu);await s(1.2);di("pegou");await foto();J.olha(Vector2(60,-14),2);await s(.6);await foto();J.bate();await s(.15)
	for k in 7:di("tiro");await foto();await s(.06)
	for k in 5:await s(.35);await foto()
	di("depois");J.ui.joy=Vector2(0,1);await s(.8);J.ui.joy=Vector2.ZERO;await s(.5);di("saiu");await foto()
