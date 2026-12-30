extends "res://ens_base.gd"
func pede(o)->void:var f=FileAccess.open("/tmp/pedido.json",FileAccess.WRITE);f.store_string(JSON.stringify(o));f.close()
func di(t:String)->void:print("[e] ",t," vida ",br.vida()," fe ",br.meu.fe.st if br.meu.fe else -1," mod ",br.meu.mod!=null," l ",J.nf.l.size()," des ",J.nf.des.size()," pos ",J.pos," meu ",Vector3(br.meu.x,br.meu.y,br.meu.z)," av ",J.ui.av)
func faz()->void:
	J.hora=float(J.args.get("h",".35"));await s(1);var b=br.meu;var K=b.K;var ld=float(J.args.get("ld","0"));print("[e] nau ",K.n," ve ",b.ve)
	# parado na água, olhando o barco de lado
	var q=b.ponto(K.l+7,1.0) if ld==0 else b.ponto(0,K.c*.2);vai(Vector3(q.x,(-.6 if ld==0 else b.y+K.a+.1),q.y));await s(1);J.cDz=9;var ol=func():var v=Vector2(b.x-J.pos.x,b.z-J.pos.z);J.cy=atan2(v.x,v.y);J.cp=.22
	if ld==0:ol.call()
	else:J.cp=.55;J.cDz=9
	await s(1);di("inteiro");await foto()
	for f in [.6,.4,.15]:
		pede([{"dano":f}]);await s(5);di("dano %s"%f);if ld==0:ol.call()
		await s(.3);await foto()
	if J.args.has("so"):return
	pede([{"dano":0}]);for k in 100:
		await s(.05);if J.nf.l.size():break
	q=b.ponto(K.l+4,1.0) if b.on else q;J.pos=Vector3(q.x,-.6,q.y);J.cDz=6;var W=J.nf.l[0] if J.nf.l.size() else null;if W==null:di("nada");return
	for k in 9:
		var v=Vector2(W.x-J.pos.x,W.z-J.pos.z);J.cy=atan2(v.x,v.y);J.cp=.2;di("afunda t %.2f ok %s P %d"%[W.t,W.has("ok"),W.P.size()]);await foto();await s(1.0)
	await s(4);di("fim");await foto()
