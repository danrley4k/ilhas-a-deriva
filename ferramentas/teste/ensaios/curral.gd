extends "res://ens_base.gd"
func bi(k:int):for a in J.gd.l.values():if a.k==k:return a
func faz()->void:
	J.hora=.35;var I=J.M.L[J.minha];while not I.lg.has("forja"):await s(.2)
	print("[e] curral ",J.co.F().get("curral")," cercas ",I.co.filter(func(o):return str(o[1]) in["cerca","porteira"]).map(func(o):return [o[1],o[2],o[3]]))
	var a=bi(4);while a==null:await s(.3);a=bi(4)
	vai(Vector3(a.x+1.4,a.y,a.z));await s(1.5);var L=[];J.co.animais(J.pos,L);print("[e] cur ",J.co.cur.size()," em ",J.co.cur_em(I,J.pos.x,J.pos.z)," acoes ",L.map(func(o):return str(o.r," ",o.q)));J.cy=a.yaw+1.6+PI+.4;J.cp=.12;J.cDz=3.4;J.cD=3.4
	for o in L:if o.r=="Colher":J.br.usa(o);break
	for i in 5:await s(.7);await foto()
	print("[e] inv ",J.J.inv.get("leite")," ",J.J.inv.get("la")," lt ",J.gd.l.values().map(func(a):return [a.k,a.lt]))
