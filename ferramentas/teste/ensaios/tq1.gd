extends "res://ens_base.gd"
func di(t:String)->void:print("[e] ",t," esp ",J.co.esp," M ",J.arq.M!=null," w %.2f"%J.arq.w," golpe %.2f"%J.golpe," fl ",J.arq.n_fl()," c ",J.psc.c!=null," fis ",J.psc.fis!=null," voam ",J.arq.fl.filter(func(f):return f.on).size())
func faz()->void:
	J.hora=.35;var u=J.ui;var I=J.M.L[J.minha];var a=1.2;var r=8.0;while J.M.alt(I.x+sin(a)*r,I.z+cos(a)*r)>.12:r+=.3
	vai(Vector3(I.x+sin(a)*r,J.M.chao(I.x+sin(a)*r,I.z+cos(a)*r)+.1,I.z+cos(a)*r));J.yaw=a;J.cy=a+.5;J.cp=.25;J.cDz=5;J.cD=5;await s(.5)
	var b=u.E.bBate.r.get_center()*u.esc;J.co.pega_fer("arco");await s(1);await foto()
	u._abaixa(3,b);await s(.6);di("segurando");u._move(3,b+Vector2(30,10)*u.esc);await s(.5);await foto();di("mirando");u._solta(3);await s(.25);di("soltou");await foto();await s(1.2);di("depois");await foto()
	u._abaixa(3,b);await s(.05);u._solta(3);await s(.5);di("toque rapido");await s(1.5)
	u._abaixa(3,b);await s(.6);u.pula=true;await s(.2);di("pulo cancela");u._solta(3);await s(.5);di("solto")
	J.co.pega_fer("vara");await s(.6);await foto();u._abaixa(3,b);await s(.1);u._solta(3);await s(1.8);di("linha");await foto()
	for i in 60:
		if J.psc.c==null or J.psc.c.f==2:break
		await s(.1)
	await s(.15);await foto();u._abaixa(3,b);await s(.05);u._solta(3);await s(1.3);di("puxou");await foto();await s(.8);await foto()
	J.co.pega_fer("vara") if false else J.co.solta_mao();await s(.6);di("mão livre");await foto()
