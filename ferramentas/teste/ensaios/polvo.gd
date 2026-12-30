extends "res://ens_base.gd"
func pede(l:Array)->void:var f=FileAccess.open("/tmp/pedido.json",FileAccess.WRITE);f.store_string(JSON.stringify(l));f.close()
func di(t:String)->void:print("[e] ",t," hp ",J.hp," feras ",J.fr.l.values().map(func(a):return [a.k,a.km,a.tam,snappedf(a.x-J.pos.x,.1),snappedf(a.y,.1),snappedf(a.z-J.pos.z,.1),a.hp,a.cai,a.tem,snappedf(a.tb,.1),snappedf(a.bh,.1)])," vul ",J.fr.vul!=null and J.fr.vul.visible," presa ",J.fr.presa_)
func faz()->void:
	J.hora=.35;pede([{"limpa":1}]);await s(1);
	var bx=0.0;var bz=0.0;var mq=0.0
	for i in 400:
		var x=randf_range(-500,900);var z=randf_range(-500,700);var q=1e9
		for I in J.M.L:q=minf(q,Vector2(x-I.x,z-I.z).length())
		if q>mq:mq=q;bx=x;bz=z
	print("[e] ponto ",bx," ",bz," a ",mq);J.br.meu.x=bx;J.br.meu.z=bz;J.pos=Vector3(J.br.meu.x,1,J.br.meu.z);J.br.pega_remo();await s(1);cam(.4,.3,12)
	for i in 40:
		await s(.5);if J.fr.l.size()>0:break
	di("veio");await foto()
	for i in 7:await s(2.4);cam(.4+i*.5,.3,11);await s(.1);await foto();di("p")
	J.br.levanta();await s(.3)
	for i in 8:
		var a=null;var q=1e9
		for e in J.fr.l.values():
			var d=Vector2(e.x-J.pos.x,e.z-J.pos.z).length();if d<q and not e.cai:q=d;a=e
		if a:J.yaw=atan2(a.x-J.pos.x,a.z-J.pos.z)
		J.co.bate();await s(.62)
	di("bati");await foto()
