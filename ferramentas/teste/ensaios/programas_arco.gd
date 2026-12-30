extends "res://ens_base.gd"
# programas da placa: arco, mira, flecha, vara, peixe na linha, cardume
func t(n:String)->void:print("[t] %d %s"%[Time.get_unix_time_from_system()*1000,n])
func faz()->void:
	var I=J.M.L[J.minha];var a=1.2;var r=8.0;while J.M.alt(I.x+sin(a)*r,I.z+cos(a)*r)>.12:r+=.3
	t("comecou");vai(Vector3(I.x+sin(a)*r,J.M.chao(I.x+sin(a)*r,I.z+cos(a)*r)+.1,I.z+cos(a)*r));J.yaw=a;J.cy=a+.5;J.cp=.25;J.cDz=5;await s(3);t("na praia")
	J.co.pega_fer("arco");await s(2);t("arco");J.bate();await s(2);t("tiro");J.arq.seg=true;await s(2);t("mira");J.arq.larga();await s(3);t("soltou")
	J.co.pega_fer("vara");await s(2);t("vara");J.bate();await s(4);t("linha")
	for i in 60:
		if J.psc.c==null or J.psc.c.f==2:break
		await s(.1)
	J.bate();await s(3);t("peixe")
	for i in 30:
		if J.px.l.values().any(func(o):return o.id<4000):break
		await s(.5)
	for q in J.px.l.values():
		vai(Vector3(q.x+3,J.M.chao(q.x+3,q.z)+.1,q.z));J.cy=-PI/2;J.cp=.6;await s(3);t("cardume");J.cp=.3;await s(2);t("cardume2");break
