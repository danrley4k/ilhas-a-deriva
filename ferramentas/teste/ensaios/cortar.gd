extends "res://ens_base.gd"
var co
func q()->String:var o=co.acao();return "-" if o==null else str(o.r,"/",o.i,"/",o.get("fa",""))
func perto_de(tipos:Array)->Dictionary:
	var m=null;var md=1e9
	for I in J.M.viz:
		for k in I.m.pl.size():
			if I.vivo[k] and str(I.m.pl[k][0]) in tipos:var a=co.de(I,k);var d=Vector2(a.x-J.pos.x,a.z-J.pos.z).length();if d<md:md=d;m=a
	return m
func faz()->void:
	co=J.co;var f=co.F();print("[e] arma ",co.arma()," desenho ",co.desenho(co.arma())," eq ",co.eq.size()," barra ",co.BAR," usados ",co.usados()," nm ",f.get("mao")," inv ",J.J.inv.fruta," agua ",co.conta("cantil"))
	J.hora=.3;await foto()
	var a=perto_de(["palma","arvore"]);var d=Vector2(J.pos.x-a.x,J.pos.z-a.z).normalized();vai(Vector3(a.x+d.x*(a.r+1.2),J.M.chao(a.x+d.x*2,a.z+d.y*2),a.z+d.y*(a.r+1.2)));cam(atan2(-d.x,-d.y)+.9,.25,7);await s(.5)
	print("[e] acao ",q()," hp? ",J.pos);J.ui.ac=co.acao();co.usa();co.sg=co.alvo if co.alvo else null
	for i in 5:
		await s(.42);await foto()
		if i==1:print("[e] golpe ",J.golpe," gn ",co.gn," fer ",J.P.fer," fo ",J.P.fo," an ",co.an.size())
	for i in 8:
		if not a.I.vivo[a.k]:break
		co.usa();await s(1.0)
	print("[e] vivo ",a.I.vivo[a.k]," madeira ",co.inv("madeira")," an ",co.an.size()," tocos ",co.TOC.size())
	for i in 6:await foto();await s(.35)
	await s(3.0);await foto();print("[e] an ",co.an.size()," coco ",co.inv("coco"))
	co.sg=null;var b=perto_de(["rocha","negra"]);d=Vector2(J.pos.x-b.x,J.pos.z-b.z).normalized();vai(Vector3(b.x+d.x*(b.r+1.0),J.M.chao(b.x+d.x*2,b.z+d.y*2),b.z+d.y*(b.r+1.0)));cam(atan2(-d.x,-d.y)+.8,.25,6);await s(.5);print("[e] pedra ",q());co.usa();await s(.45);await foto()
	b=perto_de(["graveto","pedrinha"]);if b:vai(Vector3(b.x+1,J.M.chao(b.x+1,b.z),b.z));await s(1.0);print("[e] chao ",q());co.usa();await s(.35);await foto();await s(1);print("[e] vivo ",b.I.vivo[b.k])
	co.usa_barra(co.BAR.find("fruta") if co.BAR.find("fruta")>=0 else 0);co.come("fruta");await s(.6);await foto();await s(1.6);co.bebe();await s(.8);await foto();await s(1.5)
