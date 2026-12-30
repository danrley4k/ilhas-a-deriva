extends "res://ens_base.gd"
func pede(l:Array)->void:var f=FileAccess.open("/tmp/pedido.json",FileAccess.WRITE);f.store_string(JSON.stringify(l));f.close()
func di(t:String)->void:print("[e] ",t," ult ",J.fr.ult.size()," mol ",J.fr.MOL.keys()," ped ",J.fr.ped.keys()," ms ",J.fr.ms.size()," livre ",J.fr.po.livre," ok ",J.fr.po.ok," hp ",J.hp," feras ",J.fr.l.values().map(func(a):return [a.k,snappedf(a.x-J.pos.x,.1),snappedf(a.y,.1),snappedf(a.z-J.pos.z,.1),a.hp,a.cai,a.tem,a.no!=null and a.no.visible,a.det])," tiros ",J.fr.tiros," us ",J.fr.po.us)
func faz()->void:
	J.hora=.35;var L=str(J.args.get("k","caranguejo,lobo,cobra")).split(",");var I=null;var q=1e9
	for o in J.M.L:
		if o.m and not o.m.casa and o.i>7 and o.sink<1 and(not J.args.has("ilha") or str(o.m.id)==str(J.args.ilha)):
			var D=Vector2(o.x-J.pos.x,o.z-J.pos.z).length();if D<q:q=D;I=o
	print("[e] ilha ",I.i," ",I.m.id," ",I.m.b);var x=I.x+float(J.args.get("px","0"));var z=I.z+float(J.args.get("pz","4"));vai(Vector3(x,J.M.chao(x,z)+.1,z));pede([{"limpa":1}]);await s(3);x=J.pos.x;z=J.pos.z
	J.cy=PI;J.cp=.32;J.cDz=float(J.args.get("d","8"));J.cD=J.cDz;var l=[];var n=0;for t in L:l.append({"t":t,"x":(n-(L.size()-1)/2.0)*float(J.args.get("esp","2.6")),"z":-float(J.args.get("lon","4")),"imo":1});n+=1
	pede(l);await s(3);di("a");await foto();await s(1);await foto();await s(1.2);di("b");await foto()
	if J.args.has("bate"):
		for i in 14:
			J.co.bate();await s(.25)
			if i%3==0:await foto()
			await s(.4)
			if i%4==0:di("bate")
		await s(.5);await foto()
