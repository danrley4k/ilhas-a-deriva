extends "res://ens_base.gd"
func espera()->void:
	await s(.1);while J.rg.voo>0 and not J.rg.obra or J.rg.suja:await J.get_tree().process_frame
	await s(.3)
func toque(p:Vector2)->void:J.ui._abaixa(0,p*J.ui.esc);await s(.05);J.ui._solta(0)
func bt(t:String):
	for l in[J.cr.fx,J.cr.rl]:for o in l:if o.has("t") and str(o.t).begins_with(t):return o
	return null
func faz()->void:
	J.hora=.3;var I=J.M.L[J.minha];while not I.lg.has("forja"):await s(.2)
	var f=J.co.ofis(I,"forja")[0];print("[e] forja ",f);vai(Vector3(f.x+1.2,f.y,f.z+1.4));await s(.8);J.cr.abre("f");await espera();await toque(bt("Mudar").r.get_center());await s(1);print("[e] obra ",J.ct.o.t if J.ct.o else null," fan ",J.ct.o.fan if J.ct.o else null);await foto()
	vai(Vector3(I.x+12,2.4,I.z+10));J.cy=.8;await s(1);print("[e] obra ",J.ct.o.t if J.ct.o else null);await foto();await toque(J.ct.ret(J.ct.med().ok).get_center());await s(2.5);print("[e] obra ",J.ct.o!=null," forja ",J.co.ofis(I,"forja"));await foto()
	# longe da bancada, com o que precisa: vai andando até lá
	vai(Vector3(I.x-3,2.6,I.z+9));await s(.6);J.cr.abre("criar");await espera();J.cr.ac(["ver","corda"]);J.cr.ac(["ver","machado2"]);await espera();print("[e] ",J.cr.v.get("bt")," nota ",J.cr.v.get("nota"));J.cr.ac(["nao","machado2",0]);await s(1);print("[e] ir ",J.br.ir!=null," av ",J.ui.av," ab ",J.cr.ab);for i in 12:await s(1);if J.br.ir==null:break
	await s(1);print("[e] pos ",J.pos," forja ",J.co.ofis(I,"forja")," mesa ",J.co.ofis(I,"mesa")," tela ",J.cr.v.get("t"));await foto()
	J.cr.fecha();await espera();J.cr.abre("criar");await espera();J.cr.ac(["aba","ban"]);await espera();await foto();J.cr.ac(["ver","carp"]);await espera();await foto();J.cr.ac(["aba","jang"]);J.cr.ac(["ver","jsolta"]);await espera();await foto();J.cr.ac(["ver","navio"]);await espera();await foto()
	J.get_viewport().get_window().size=Vector2i(844,390);await s(1);await foto()
