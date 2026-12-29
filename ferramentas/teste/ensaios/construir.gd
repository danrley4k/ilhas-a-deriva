extends "res://ens_base.gd"
func toque(p:Vector2)->void:J.ui._abaixa(0,p*J.ui.esc);await s(.05);J.ui._solta(0)
func espera()->void:
	await s(.1);while J.rg.voo>0 and not J.rg.obra or J.rg.suja:await J.get_tree().process_frame
	await s(.25)
func di(t:String)->void:var o=J.ct.o;print("[e] ",t,": ",[o.t,o.nao,o.ok,o.g,o.n,o.d,o.fan] if o else null," av ",J.ui.av)
func faz()->void:
	J.hora=.3;var I=J.M.L[J.minha];while not I.lg.has("forja"):await s(.2)
	vai(Vector3(I.x-12,2.6,I.z+8));cam(2.4,.45,9);await s(1);await toque(J.ui.E.obA.r.get_center());await espera();di("obra");await foto()
	J.rg.faz(["esc",">mv"]);await espera();di("moveis")
	J.rg.faz(["esc","tocha"]);await espera();await s(.4);di("tocha");await foto()
	await toque(J.ct.ret(J.ct.med().g_).get_center());await espera();di("gira")
	var n=I.co.size();await toque(J.ct.ret(J.ct.med().ok).get_center());await s(1.2);di("pos");print("[e] coisas ",n," -> ",I.co.size());await foto()
	J.rg.faz(["esc",">casa"]);J.rg.faz(["esc",">ce"]);J.rg.faz(["esc","cerca"]);await espera();vai(Vector3(I.x-14,2.6,I.z-3));await s(1);di("cerca");n=I.co.size();J.rg.faz(["ok"]);await s(1.2);print("[e] coisas ",n," -> ",I.co.size());await foto()
	J.rg.faz(["esc",">casa"]);J.rg.faz(["esc","p"]);vai(Vector3(I.x-15,2.6,I.z+1.5));await s(1);di("piso");n=I.lar.l.size();J.rg.faz(["ok"]);await s(1.2);print("[e] pecas ",n," -> ",I.lar.l.size());await foto()
	J.rg.faz(["esc","x"]);await s(.6);di("remover");await foto()
	J.rg.faz(["ok"]);await s(1.2);print("[e] pecas -> ",I.lar.l.size())
	J.rg.faz(["esc",">ce"]);J.rg.faz(["esc",">mr"]);var a=2.2;var r=I.m.r;vai(Vector3(I.x+sin(a)*r*.8,2.6,I.z+cos(a)*r*.8));await s(.3);J.pos.y=J.M.alt(J.pos.x,J.pos.z);J.cy=a;await s(1);di("muralha");n=I.mu.size();J.rg.faz(["ok"]);await s(1.5);print("[e] muro ",n," -> ",I.mu.size());await foto()
	await toque(J.ct.ret(J.ct.med().x).get_center());await espera();di("saiu");await foto()
