extends "res://ens_base.gd"
func di(t:String)->void:print("[e] ",t," cardumes ",J.px.l.values().map(func(s):return [Peixes.ESP[s.e],snappedf(s.x-J.pos.x,.1),snappedf(s.z-J.pos.z,.1),s.viv])," vis ",J.px.mm.map(func(m):return m.multimesh.visible_instance_count if m.visible else 0)," perto ",J.px.perto!=null," nada ",J.nada)
func faz()->void:
	J.hora=.35;vai(Vector3(J.M.L[J.minha].x+34,2,J.M.L[J.minha].z-30));
	for i in 40:
		await s(.6);if J.px.l.values().any(func(o):return o.id<4000):break
	di("a")
	var q=null;for o in J.px.l.values():if q==null or o.id<4000:q=o
	if q==null:return
	var p=Vector3(q.x,0,q.z);vai(Vector3(p.x+3,J.M.chao(p.x+3,p.z)+.1,p.z));J.cy=-PI/2;J.cp=.8;J.cDz=5;J.cD=5;await s(1.0);di("cardume");await foto();await s(.3);await foto();J.cp=.3;await s(.3);await foto();J.cp=.8
	for k in 5:
		var a=Vector2(q.x-J.pos.x,q.z-J.pos.z);J.cy=atan2(a.x,a.y);J.ui.joy=Vector2(0,.5);await s(.5);J.ui.joy=Vector2.ZERO;await s(.3);di("perto");await foto()
		if J.px.perto!=null:J.px.pega();await s(.5);di("pegou "+J.ui.av+" "+J.ui.avP);await foto()
