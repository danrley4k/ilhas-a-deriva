extends "res://ens_base.gd"
func ate(p:Vector2,q:=.5,mx:=8.0)->bool:
	var t=Time.get_ticks_msec();var D=9.0
	while Time.get_ticks_msec()-t<mx*1000:
		var d=p-Vector2(J.pos.x,J.pos.z);D=d.length();if D<q:break
		J.cy=atan2(d.x,d.y);J.ui.joy=Vector2(0,1);await J.get_tree().process_frame
	J.ui.joy=Vector2.ZERO;await s(.3);return D<q
func faz()->void:
	# nada até a própria jangada e sobe da água
	var b=br.meu;vai(Vector3(b.x+6,0,b.z-3));await s(1.5);st("na água")
	print("[e] chegou ",await ate(Vector2(b.x+3.2,b.z)));st("ao lado");J.co.usa();for i in 6:await s(.4);st("sobe")
	print("[e] chegou ",await ate(b.ponto(0,1.0)));st("frente do convés")
	# pula do convés para o píer
	var I=J.M.L[J.minha];var P=I.m.pier;print("[e] chegou ",await ate(b.ponto(0,-1.8)));st("popa");J.cy=0.0;J.ui.joy=Vector2(0,1);J.pula=true if "pula" in J else false;await s(1.5);J.ui.joy=Vector2.ZERO;await s(.5);st("para o píer")
	print("[e] vb ",I.d.get("vb"));for o in br.par.get(J.minha,[]):print("[e] parado n ",o.K.n," em ",o.x," ",o.z," yaw ",o.yaw," fy ",o.fy);break
