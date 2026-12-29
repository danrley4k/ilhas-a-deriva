extends "res://ens_base.gd"
func ate(p:Vector2,q:=.5,mx:=8.0)->bool:
	var t=Time.get_ticks_msec();var D=9.0
	while Time.get_ticks_msec()-t<mx*1000:
		var d=p-Vector2(J.pos.x,J.pos.z);D=d.length();if D<q:break
		J.cy=atan2(d.x,d.y);J.ui.joy=Vector2(0,1);await J.get_tree().process_frame
	J.ui.joy=Vector2.ZERO;await s(.3);return D<q
func faz()->void:
	var I=J.M.L[J.minha];var P=I.m.pier;var b=br.meu;var K=b.K;print("[e] nv ",br.nv_cais(I)," vaga ",br.vaga," casco n ",K.n," a ",K.a," c ",K.c," l ",K.l," ass ",K.ass," cab ",K.cab," escada ",K.escada())
	vai(Vector3(I.x,1.2,I.z+P.z0+2));await s(1.5);st("pier")
	print("[e] junto do casco ",await ate(b.ponto(K.meia(0)+.5 if b.u(J.pos.x,J.pos.z).x>0 else -K.meia(0)-.5,-1.0),.6,5));st("encostado")
	for i in 3:
		if ac()=="Subir":break
		await s(.3)
	J.co.usa();for i in 5:await s(.4);st("sobe")
	print("[e] convés até perto do leme ",await ate(b.ponto(0,-1.0),.6,5));st("convés")
	print("[e] leme ",await ate(b.ponto(K.ass.x,K.ass.z+1.0),.6,6));st("perto do leme")
	J.co.usa();for i in 4:await s(.5);st("leme")
	J.ui.joy=Vector2(0,1);for i in 12:await s(1);st("navega")
	J.ui.joy=Vector2(1,.8);for i in 5:await s(1);st("vira")
	J.ui.joy=Vector2.ZERO;await s(4);st("solta");J.co.usa();await s(1);st("de pé")
	print("[e] proa ",await ate(b.ponto(0,K.c*.6),.6,8));st("proa")
	print("[e] cabine ",K.cab," porao ",b.pora," poco ",b.poco," cabi ",b.cabi)
	for w in[-.3,-.5,-.6,-.7,-.8]:print("[e] w ",w," ",await ate(b.ponto(0,K.c*w),.5,4));st("popa")
	await s(8);st("fim")
