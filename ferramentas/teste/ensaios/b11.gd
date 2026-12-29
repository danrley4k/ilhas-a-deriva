extends "res://ens_base.gd"
func faz()->void:
	# troca de barco no píer: pega o leme do parado
	var o=br.par.get(J.minha,[]);print("[e] parados ",o.size());if o.is_empty():return
	var b=o[0];var K=b.K;print("[e] parado n ",K.n," em ",b.x," ",b.z," | meu n ",br.meu.K.n);var q=b.ponto(K.ass.x,K.ass.z+.6);J.pos=Vector3(q.x,b.y+K.a+.1,q.y);J.nada=false;await s(.6);st("no parado");J.co.usa();await s(2);st("trocou");print("[e] meu n ",br.meu.K.n," parados ",br.par.get(J.minha,[]).map(func(e):return e.K.n))
	J.co.usa();for i in 4:await s(.6);st("pega")
	J.ui.joy=Vector2(0,1);await s(8);J.ui.joy=Vector2.ZERO;st("foi");J.co.usa();await s(1);st("levantou")
	# volta nadando para o píer e chama
	var I=J.M.L[J.minha];vai(Vector3(I.x,1.2,I.z+I.m.pier.z0+2));await s(1.5);st("píer");J.co.usa();await s(1.5);st("chamou")
