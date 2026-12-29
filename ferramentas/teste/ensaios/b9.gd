extends "res://ens_base.gd"
func faz()->void:
	var b=br.meu;var q=b.ponto(0,1.2);J.pos=Vector3(q.x,b.y+b.K.a+.1,q.y);J.nada=false;J.cy=PI-.5;await s(1.5);st("jangada");await foto()
	J.co.usa();await s(3);J.ui.joy=Vector2(0,1);await s(5);st("remando");await foto()
	J.ui.joy=Vector2(.6,1);await s(4);st("curva");J.cy=b.yaw+1.2;J.olhou=5.0;await s(.5);await foto()
	for i in 30:
		var P=null;for o in J.gt.l.values():if o.bar and o.bar.on and o.bar.D<60:P=o
		if P:J.ui.joy=Vector2.ZERO;var c=P.bar;J.pos=Vector3(c.x,0,c.z);J.cy=atan2(c.x-b.x,c.z-b.z);J.olhou=9.0;await s(.6);J.cy=atan2(c.x-b.x,c.z-b.z);await s(.4);st("frota");await foto();break
		await s(1)
	J.hora=.93;await s(1);await foto()
