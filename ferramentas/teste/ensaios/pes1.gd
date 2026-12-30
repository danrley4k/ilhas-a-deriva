extends "res://ens_base.gd"
func di(t:String)->void:var c=J.psc.c;print("[e] ",t," esp ",J.co.esp," c ",[c.f,snappedf(c.a,.01),snappedf(c.v,.01)] if c else null," fis ",[J.psc.fis.k,snappedf(J.psc.fis.t,.01),J.psc.fis.e] if J.psc.fis else null," cardumes ",J.px.l.values().map(func(s):return [Peixes.ESP[s.e],snappedf(s.x-J.pos.x,.1),snappedf(s.z-J.pos.z,.1),s.viv])," vis ",J.px.mm.map(func(m):return m.multimesh.visible_instance_count if m.visible else 0)," perto ",J.px.perto!=null)
func faz()->void:
	J.hora=.35;var I=J.M.L[J.minha];var a=float(J.args.get("ang","1.2"));var r=8.0;while J.M.alt(I.x+sin(a)*r,I.z+cos(a)*r)>.12:r+=.3
	vai(Vector3(I.x+sin(a)*r,J.M.chao(I.x+sin(a)*r,I.z+cos(a)*r)+.1,I.z+cos(a)*r));J.yaw=a;J.cy=a+.9;J.cp=.25;J.cDz=5;J.cD=5;J.co.pega_fer("vara");await s(2.5);di("vara");await foto()
	J.bate()
	for i in 6:await s(.22);di("joga");await foto()
	for i in 60:
		if J.psc.c and J.psc.c.f==2:break
		await s(.1)
	await s(.3);di("mordeu");await foto();J.bate();for i in 30:
		if J.psc.fis:break
		await s(.05)
	for i in 10:await s(.24);di("sai");await foto()
	await s(.6);di("fim");await foto()
	for q in J.px.l.values():
		J.vai if false else null
		var p=Vector3(q.x,0,q.z);vai(Vector3(p.x+3,J.M.chao(p.x+3,p.z)+.1,p.z));J.cy=-PI/2;J.cp=.6;J.cDz=5;J.cD=5;await s(1.2);di("cardume");await foto();J.ui.joy=Vector2(0,.6);await s(.5);J.ui.joy=Vector2.ZERO;for i in 20:
			if J.px.perto!=null:break
			await s(.1)
		di("perto");await foto();J.px.pega();await s(.5);di("pegou "+J.ui.av+J.ui.avP);await foto();break
