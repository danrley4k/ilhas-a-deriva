extends "res://ens_base.gd"
func pede(l:Array)->void:var f=FileAccess.open("/tmp/pedido.json",FileAccess.WRITE);f.store_string(JSON.stringify(l));f.close()
func di(t:String)->void:print("[e] ",t," ut ",J.fr.ut," tb ",J.fr.tb.values().map(func(a):return [a.id,snappedf(a.x-J.pos.x,.1),snappedf(a.y,.1),snappedf(a.z-J.pos.z,.1),a.tem,a.no!=null and a.no.visible,a.li,a.det])," MOL ",J.fr.MOL.has(90)," hp ",J.hp," nada ",J.nada," sac ",J.fr.sac)
func faz()->void:
	J.hora=.35;J.sede=100;pede([{"tubx":1}]);await s(1.5);var T=JSON.parse_string(FileAccess.get_file_as_string("/tmp/tub.json"));var x=float(T[0])+12;var z=float(T[1]);vai(Vector3(x,-1,z));J.cp=.35;J.cDz=9;J.cD=9;await s(3);di("a");pede([{"perto":1}])
	for i in 60:
		if J.fr.tb.size() and J.fr.tb.values()[0].D<16:break
		await s(.5)
		if i%8==0:di("espera")
	for i in 12:
		var a=null;for q in J.fr.tb.values():if a==null or q.D<a.D:a=q
		if a:J.cy=atan2(a.x-J.pos.x,a.z-J.pos.z)
		await s(.35);await foto();di("x")
