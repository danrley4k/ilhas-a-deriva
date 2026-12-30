extends "res://ens_base.gd"
func usa_(r:String)->void:
	for k in 40:
		var L=[];J.co.animais(J.pos,L);for o in L:if o.r==r:print("[e] usa ",r," ",o.i);J.br.usa(o);return
		await s(.2)
	var L=[];J.co.animais(J.pos,L);print("[e] FALTA ",r," em ",L.map(func(o):return o.r))
func bi(k:int):for a in J.gd.l.values():if a.k==k:return a
func junto(k:int,d:=1.3)->void:var a=bi(k);J.pos=Vector3(a.x+sin(a.yaw+1.6)*d,a.y,a.z+cos(a.yaw+1.6)*d);J.vel=0;await s(.5)
func di(t:String)->void:print("[e] ",t," inv leite ",J.J.inv.get("leite")," la ",J.J.inv.get("la")," ovo ",J.J.inv.get("ovo")," trufa ",J.J.inv.get("trufa")," bichos ",J.gd.l.values().map(func(a):return [a.k,a.lt,a.jp,a.mas,snappedf(a.x-J.M.L[J.minha].x,.1),snappedf(a.z-J.M.L[J.minha].z,.1)]))
func faz()->void:
	J.hora=.35;var I=J.M.L[J.minha];while not I.lg.has("forja"):await s(.2)
	di("ini");J.co.solta_mao();vai(Vector3(I.x+4,J.M.alt(I.x+4,I.z+13.6),I.z+13.6));await s(1);await usa_("Pegar");await s(1.5);di("ovos chg "+str(I.chg))
	await junto(3);J.cy=bi(3).yaw+2.9;J.cp=.3;J.cDz=4;J.cD=4;await usa_("Tosquiar");for i in 4:await s(.75);await foto()
	await s(3);di("tosquia lida "+str(J.co.lida))
	await junto(4,1.6);J.cy=bi(4).yaw+2.9;J.cDz=4.5;await usa_("Ordenhar");for i in 5:await s(.85);await foto()
	await s(3);di("ordenha")
	await junto(2,1.2);await usa_("Ordenhar" if false else "Pegar");await s(1.2);di("cabra");await usa_("Amarrar");await s(.5);await foto();await s(1.0);di("amarrou");J.pos.x-=3;await s(2);await foto();di("andou");await usa_("Soltar");await s(1.5);di("soltou");await foto()
