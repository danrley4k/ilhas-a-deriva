extends "res://ens_base.gd"
func toque(p:Vector2)->void:J.ui._abaixa(0,p*J.ui.esc);await s(.05);J.ui._solta(0)
func espera()->void:
	await s(.1);while J.rg.voo>0 or J.rg.suja:await J.get_tree().process_frame
	await s(.15)
func faz()->void:
	J.hora=.3;var I=J.M.L[J.minha];while not I.lg.has("forja"):await s(.2)
	print("[e] lg ",I.lg.keys());await toque(J.ui.E.fazB.r.get_center());await espera();print("[e] tela ",J.cr.v.get("tela")," us ",J.rg.us);await foto()
	J.cr.ac(["aba","ilha"]);await espera();print("[e] us ",J.rg.us);await foto()
	J.cr.ac(["ver","machado2"]);await espera();print("[e] us ",J.rg.us);await foto()
	J.cr.ac(["aj","machado"]);await espera();await foto()
	J.cr.fecha();await espera();vai(Vector3(I.x+8,2.6,I.z+1.5));await s(1);print("[e] acao ",J.co.acao());J.cr.abre("f");await espera();print("[e] tela ",J.cr.v.get("tela")," ",J.cr.v.get("t"));await foto()
	J.cr.ac(["livro",1]);await espera();await foto()
	J.cr.ac(["rec","barra"]);await espera();await foto()
	J.cr.ac(["aba","c"]);await espera();await foto()
	J.cr.fecha();await espera();vai(Vector3(I.x-2.5,2.6,I.z+5));await s(1);print("[e] acao ",J.co.acao());J.cr.abre("cz");await espera();await foto()
