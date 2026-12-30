extends "res://ens_base.gd"
func pede(l:Array)->void:var f=FileAccess.open("/tmp/pedido.json",FileAccess.WRITE);f.store_string(JSON.stringify(l));f.close()
func di(t:String)->void:print("[e] ",t," esp ",J.co.esp," fl ",J.arq.n_fl()," golpe %.2f"%J.golpe," w %.2f"%J.arq.w," M ",J.arq.M!=null," voando ",J.arq.fl.filter(func(f):return f.on).size()," feras ",J.fr.l.values().map(func(a):return [a.k,snappedf(a.x-J.pos.x,.1),snappedf(a.z-J.pos.z,.1),a.hp,a.cai]))
func faz()->void:
	J.hora=.35;var I=null;var q=1e9
	for o in J.M.L:
		if o.m and not o.m.casa and o.i>7 and o.sink<1:
			var D=Vector2(o.x-J.pos.x,o.z-J.pos.z).length();if D<q:q=D;I=o
	var x=I.x;var z=I.z+4;vai(Vector3(x,J.M.chao(x,z)+.1,z));pede([{"limpa":1}]);await s(3);x=J.pos.x;z=J.pos.z
	J.cy=PI;J.cp=.3;J.cDz=6;J.cD=6;pede([{"t":"lobo","x":0,"z":-11,"imo":1}]);J.co.pega_fer("arco");await s(2.5);di("parado");await foto()
	J.cy=PI+.9;await s(.6);await foto();J.cy=PI;await s(.4)
	J.bate();for i in 5:
		await s(.13);di("tiro");await foto()
	await s(.8);di("depois");J.arq.seg=true;await s(1.0);di("mira");await foto();J.olha(Vector2(30,-20),2);await s(.4);await foto();di("mira2");J.olha(Vector2(0,-160),2);await s(.4);await foto();J.arq.larga();for i in 4:
		await s(.12);di("solta");await foto()
	await s(1.2);await foto();di("fim")
