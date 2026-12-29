extends "res://ens_base.gd"
func faz()->void:
	var I=J.M.L[J.minha];var P=I.m.pier;print("[e] nv ",br.nv_cais(I)," vaga ",br.vaga," F ",br.feitos())
	vai(Vector3(I.x,1.2,I.z+P.z0+2));cam(PI);await s(1.5);st("pier")
	# anda até o convés da própria jangada
	J.cy=PI;J.ui.joy=Vector2(0,1)
	for i in 10:
		await s(.4);st("anda %d"%i)
		if br.aqui()==br.meu:break
	J.ui.joy=Vector2.ZERO;await s(.5);st("parou");J.co.usa()
	for i in 8:
		await s(.5);st("usa")
		if br.bordo:break
	J.ui.joy=Vector2(0,1)
	for i in 10:await s(1);st("frente")
	J.ui.joy=Vector2(1,.6)
	for i in 6:await s(1);st("vira")
	J.ui.joy=Vector2(0,0);await s(3);st("solta remo");J.co.usa();await s(.5);st("levantou");await s(2);st("de pé")
	# pula na água
	J.cy=br.meu.yaw+PI/2;J.ui.joy=Vector2(0,1);await s(1.6);J.ui.joy=Vector2.ZERO;await s(1);st("na água")
	for i in 3:
		J.co.usa();await s(1.2);st("sobe")
		if br.aqui()==br.meu:break
	await s(2);st("fim")
