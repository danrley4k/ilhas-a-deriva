extends "res://ens_base.gd"
func faz()->void:
	J.hora=.35;var I=J.M.L[J.minha];while not I.lg.has("forja"):await s(.2)
	vai(Vector3(I.x+4,J.M.alt(I.x+4,I.z+13),I.z+13));J.yaw=0;cam(2.2,.1,2.2);J.co.solta_mao();J.ui.visible=false;J.ui.pai.visible=false
	for q in["cantil","m:milho","carne","fruta"]:J.cs.ob_.item(q,int(J.cfg.q))
	await s(3)
	for g in[["rega",[.3,.5,.7]],["enche",[.2,.45]],["cuia",[.27,.55]],["assa",[.3,.5]],["racao",[.3,.55]],["semeia",[.1,.27,.45,.68]],["muda",[.3,.6]],["chao",[.35,.6]]]:
		for t in g[1]:
			J.co.tarefa(g[0],Vector2(J.pos.x,J.pos.z+1),{"assa":"carne","racao":"fruta","semeia":"milho"}.get(g[0],""))
			for i in 12:J.pega=t-.002;await J.get_tree().process_frame
			await foto();print("[e] ",g[0]," ",t," itm ",J.P.itm.visible if J.P.itm else null," ",J.P.itm.transform.origin if J.P.itm else "")
