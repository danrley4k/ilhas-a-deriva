extends "res://ens_base.gd"
func faz()->void:
	J.hora=.35;var I=J.M.L[J.minha];var a=1.2;var r=8.0;while J.M.alt(I.x+sin(a)*r,I.z+cos(a)*r)>.12:r+=.3
	var p=Vector3(I.x+sin(a)*r,0,I.z+cos(a)*r);p.y=J.M.chao(p.x,p.z)+.02
	OS.create_process("node",["/home/claude/godot/ferramentas/teste/arqueiro.js","3700",str(p.x),str(p.y),str(p.z),"1.25","90"])
	vai(Vector3(p.x-3.5,J.M.chao(p.x-3.5,p.z+1),p.z+1));J.yaw=a;J.cy=a-.3;J.cp=.2;J.cDz=4;J.cD=4
	for i in 60:
		await s(.4);var n=J.gt.l.values().filter(func(P):return P.p!=null and P.on and P.dc<20);if n.size() and n[0].golpe>=0:break
	for i in 4:await foto();await s(.15)
	for i in 60:
		if J.psc.os.size():break
		await s(.2)
	await s(.4);await foto();await s(1.5);await foto()
	for i in 80:
		if J.psc.os.values().any(func(o):return o.fis!=null):break
		await s(.1)
	for i in 4:await s(.45);await foto()
	print("[e] os ",J.psc.os.size()," pessoas ",J.gt.l.values().map(func(P):return [P.n,P.dc,P.f&8,P.gn]))
