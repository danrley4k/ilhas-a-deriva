extends "res://ens_base.gd"
func pede(l:Array)->void:var f=FileAccess.open("/tmp/pedido.json",FileAccess.WRITE);f.store_string(JSON.stringify(l));f.close()
func di(t:String)->void:print("[e] ",t," hp ",J.hp," pir ",J.pi.pir," l ",J.pi.l.values().map(func(a):return [a.k,a.pi,a.fl,snappedf(a.x-J.pos.x,.1),snappedf(a.y,.1),snappedf(a.z-J.pos.z,.1),a.hp,snappedf(a.golpe,.1),a.p!=null and a.p.visible,a.nv,a.p.fer if a.p else "?"])," nav ",J.pi.nav.values().map(func(N):return [N.i,N.f,N.n,snappedf(N.b.x-J.pos.x,.1),snappedf(N.b.y,.1),snappedf(N.b.z-J.pos.z,.1),N.b.mod!=null]))
func olha(p:Vector3,d:float,cp:=.35)->void:J.cy=atan2(p.x-J.pos.x,p.z-J.pos.z);J.cp=cp;J.cDz=d;J.cD=d
func faz()->void:
	J.hora=.35;await s(2);pede([{"pir":1,"d":22}])
	for i in 60:
		await s(.25);if J.pi.nav.size():break
	di("chegando");var N=J.pi.nav.values()[0];var d=Vector2(N.b.x-J.pos.x,N.b.z-J.pos.z);var u=d.normalized();var x=N.b.x-u.x*22;var z=N.b.z-u.y*22;vai(Vector3(x,J.M.chao(x,z)+.1,z));olha(Vector3(N.b.x,0,N.b.z),7);await s(1.5);await foto();di("a")
	for i in 9:
		await s(2.2);var e=null;var q=1e9
		for p in J.pi.l.values():
			var D=Vector2(p.x-J.pos.x,p.z-J.pos.z).length();if D<q:q=D;e=p
		if e:olha(Vector3(e.x,0,e.z),6);J.yaw=J.cy
		if i>3 and e:
			vai(Vector3(e.x+1.4,e.y,e.z));await s(.2);J.co.bate();await s(.3);await foto();di("bate")
		else:await foto();di("b")
