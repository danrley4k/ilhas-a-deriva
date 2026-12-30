extends "res://ens_base.gd"
func pede(o)->void:var f=FileAccess.open("/tmp/pedido.json",FileAccess.WRITE);f.store_string(JSON.stringify(o));f.close()
func faz()->void:
	J.hora=.35;var b=br.meu;var X=b.x;var Z=b.z-22.0;J.pos=Vector3(X+7,-.6,Z+2);OS.create_process("node",["/home/claude/godot/ferramentas/teste/artilheiro.js","3700",str(X),str(Z),"110"])
	var P=null;for k in 80:
		await s(.3);for p in J.gt.l.values():if p.bar and p.bar.mod and absf(p.bar.x-X)<3 and absf(p.bar.z-Z)<3 and p.bar.K.nau>5:P=p
		if P and J.cn.arts.has(P.id):break
	print("[e] P ",P!=null," arts ",J.cn.arts," av ",J.ui.av);if P==null:return
	J.pos=Vector3(X+6,-.6,Z+1);J.cy=atan2(-4.5,2.5);J.cp=.12;J.cDz=5
	for k in 12:
		await foto();print("[e] ",J.cn.arts," rec ",J.cn.rec.size()," fla ",J.cn.fla.size()," can ",P.bar.can.size());await s(.3)
	var id=P.id;var i=-1;var n=0;pede([{"dano":0,"j":1}]);for k in 60:
		await s(.05);if J.nf.l.size():break
	print("[e] afunda ",J.nf.l.size());J.cp=.25;J.cDz=8
	for k in 5:await foto();print("[e] t ",J.nf.l[0].t if J.nf.l.size() else -1," ok ",J.nf.l.size() and J.nf.l[0].has("ok")," des ",J.nf.des.size());await s(1.2)
