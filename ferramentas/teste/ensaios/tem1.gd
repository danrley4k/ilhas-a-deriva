extends "res://ens_base.gd"
func di(t:String)->void:print("[e] ",t," s %.0f tp %.2f uma %.2f rzs %d ral %s pn %s %s av '%s' onk %s bordo %s y %.2f"%[J.mau.s(),J.cl.tp,J.M.uma,J.mau.rzs.size(),str(J.mau.ral.keys().size()>0),str(J.mau.pn.visible),str(J.mau.pq.get("t",""))+" | "+str(J.mau.pq.get("b","")),J.ui.av,str(J.mau.onk.get("k","-")),str(br.bordo),br.meu.y])
func ate(q:float)->void:
	for i in 400:
		if J.mau.s()>=q:return
		await s(.5)
func faz()->void:
	J.hora=.4;var bx=0.0;var bz=0.0;var mq=0.0
	for i in 400:
		var x=randf_range(-600,600);var z=randf_range(-600,600);var q=1e9
		for I in J.M.L:
			if I.m:q=minf(q,Vector2(x-I.x,z-I.z).length())
		if q>mq:mq=q;bx=x;bz=z
	print("[e] ponto ",bx," ",bz," a ",mq," nv ",br.meu.K.nau);br.meu.x=bx;br.meu.z=bz;J.pos=Vector3(bx,1,bz);J.br.pega_remo();await s(1.5);cam(br.meu.yaw,.22,13);await s(.5);di("no mar");await foto()
	await ate(48);di("aviso");await foto()
	await ate(66);di("chegou");await foto()
	await ate(76);di("forte");await foto();J.ui.joy=Vector2(0,1)
	var n=0;var r=0
	for i in 90:
		await s(.4)
		if J.mau.rzs.size() and r<3:r+=1;di("raio a caminho");await foto()
		if J.mau.ral.size() and J.mau.agora()-J.mau.ral.em<.5 and n<2:n+=1;di("caiu");await foto()
		if i%15==0:di("remando");await foto();cam(br.meu.yaw+[0.0,1.4,3.1][(i/15)%3],.2,13)
		if n>=2 and i>45:break
	J.ui.joy=Vector2.ZERO;di("fim");await s(.5);await foto()
