extends "res://ens_base.gd"
var co
func toque(p:Vector2)->void:J.ui._abaixa(0,p*J.ui.esc);await s(.05);J.ui._solta(0)
func ache(f:Callable):
	for o in J.mo.its:if f.call(o):return o
	return null
func faz()->void:
	co=J.co;J.hora=.3;await toque(J.ui.ret_moc().get_center());await s(.8);print("[e] aberta ",J.mo.ab," cx ",J.mo.CX);await foto()
	var o=ache(func(x):return x.tp=="it" and x.get("k")=="fruta");await toque(o.r.get_center());await s(.3);await foto()
	for b in J.mo.menB:print("[e]  botao ",b[1])
	await toque(J.mo.menB[0][0].get_center());await s(.6);print("[e] fruta ",co.inv("fruta")," fome ",J.fome)
	var jg=J.mo.menB.filter(func(b):return b[1][0]=="j1")[0];await toque(jg[0].get_center());await s(.8);print("[e] fruta ",co.inv("fruta")," bolsas ",co.BOL.size())
	o=ache(func(x):return x.tp=="it" and x.get("e") and x.e.k=="lanca");if o:await toque(o.r.get_center());await s(.3);await foto();for b in J.mo.menB:print("[e]  botao ",b[1])
	if o:await toque(J.mo.menB[0][0].get_center());await s(.5);print("[e] arma ",co.arma()," ",co.MAO)
	# arrasta a pedra para fora
	o=ache(func(x):return x.tp=="it" and x.get("k")=="pedra");J.ui._abaixa(0,o.r.get_center()*J.ui.esc);J.ui._move(0,(o.r.get_center()+Vector2(20,20))*J.ui.esc);await s(.1);await foto();J.ui._move(0,Vector2(3,3)*J.ui.esc);J.ui._solta(0);await s(.8);print("[e] pedra ",co.inv("pedra")," bolsas ",co.BOL.size(),co.BOL.values().map(func(b):return b.l))
	J.mo.fecha();await s(.5);cam(J.yaw+.6,.35,5);await s(1);await foto();print("[e] acao ",co.acao())
	var I=J.M.L[J.minha];for q in I.co:if q[1]=="bau2":print("[e] bau2 ",q)
	var bb=I.co.filter(func(q):return q[1]=="bau2")[0];vai(Vector3(I.x+bb[2],2.6,I.z+bb[3]+1.3));J.cy=0;await s(1);var a=co.acao();print("[e] acao ",a);if a and a.get("f"):co.usa()
	await s(.6);print("[e] bau aberto ",J.mo.ab," ",J.mo.outro());await foto()
	o=ache(func(x):return x.tp=="it" and x.get("k")=="tabua" and x.l==0)
	if o:await toque(o.r.get_center());await s(.7);print("[e] tabua ",co.inv("tabua"));await foto()
	J.mo.fecha();await s(.3)
	if I.lg.has("chuva"):vai(Vector3(I.x+I.lg.chuva[0]+1.6,I.lg.chuva[3],I.z+I.lg.chuva[1]));await s(1);print("[e] chuva ",co.acao());co.usa();await s(.8);print("[e] agua ",co.conta("cantil")," sede ",J.sede);await foto()
