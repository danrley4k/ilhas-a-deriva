extends "res://ens_base.gd"
func nav():
	for P in J.gt.l.values():
		if P.bar and P.bar.on and P.bar.K.nau:return P
	return null
func faz()->void:
	vai(Vector3(640,1.2,-33));await s(1)
	for i in 40:
		await s(1)
		if nav():break
	for P in J.gt.l.values():print("[e] ",P.n," bar ",P.bar!=null," dc ",P.dc)
	var P=nav();if P==null:print("[e] sem navio");return
	var b=P.bar;print("[e] navio de ",P.n," em ",b.x," ",b.z," v ",b.v," K ",b.K.n);J.cy=atan2(b.x-J.pos.x,b.z-J.pos.z);await s(.6);await foto()
	# em cima do convés dele
	var q=b.ponto(0,1.0);J.pos=Vector3(q.x,b.y+b.K.a+.1,q.y);J.nada=false;J.chao=true
	for i in 12:
		await s(1);var e=b.u(J.pos.x,J.pos.z);print("[e] no convés: local (%.2f %.2f) alt %.2f, navio v %.2f ep %d ac %s car %s aqui %s"%[e.x,e.y,J.pos.y-b.y-b.K.a,b.v,J.rd.ep,ac(),br.car!=null,br.aqui()==b])
	J.cy=b.yaw+2.5;await s(.5);await foto()
	# anda até a proa enquanto ele navega
	J.cy=b.yaw;J.ui.joy=Vector2(0,1);await s(.5);J.ui.joy=Vector2.ZERO;await s(1);var e=b.u(J.pos.x,J.pos.z);print("[e] andou: local ",e)
	J.co.usa();await s(2);print("[e] usou, pil ",br.pil!=null)
