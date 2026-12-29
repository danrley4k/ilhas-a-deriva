extends "res://ens_base.gd"
func faz()->void:
	var b=br.meu;var K=b.K
	J.pos=Vector3(b.ponto(0,-1.2).x,b.y+K.a+.1,b.ponto(0,-1.2).y);J.nada=false;await s(1);st("convés");J.cy=b.yaw+.6;await s(1);await foto()
	J.co.usa();await s(3);st("leme");await foto()
	J.ui.joy=Vector2(0,1);await s(6);st("navega");await foto();J.cy=b.yaw+1.3;J.olhou=5.0;await s(.6);await foto()
	J.ui.joy=Vector2.ZERO;await s(3);J.co.usa();await s(1.5);st("de pé")
	var q=b.ponto(0,(K.cab.w0+K.cab.w1)/2);J.pos=Vector3(q.x,b.y+K.a+.1-K.cab.ud,q.y);J.cy=b.yaw+PI;await s(2);st("cabine");await foto()
	J.hora=.92;await s(1);q=b.ponto(0,1.0);J.pos=Vector3(q.x,b.y+K.a+.1,q.y);J.cy=b.yaw+2.6;await s(2);await foto()
