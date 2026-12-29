extends "res://ens_base.gd"
func espera()->void:
	await s(.1);while J.rg.voo>0 and not J.rg.obra or J.rg.suja:await J.get_tree().process_frame
	await s(.3)
func toque(p:Vector2)->void:J.ui._abaixa(0,p*J.ui.esc);await s(.05);J.ui._solta(0)
func faz()->void:
	J.hora=.3;var I=J.M.L[J.minha];while not I.lg.has("forja"):await s(.2)
	print("[e] dn ",I.lar.dn," qb ",I.qb," mq ",I.mq," mu ",I.mu)
	var e=I.lar.l.filter(func(q):return q[0]=="w" and q[6]==0)[0];vai(Vector3(I.x+e[1]*3+(1.0 if e[3] else 1.5),2.6,I.z+e[2]*3+(1.5 if e[3] else 1.0)));await s(1);print("[e] acao ",ac())
	if ac()=="Consertar":J.co.usa();await s(1.5);print("[e] dn ",I.lar.dn," qb ",I.qb," acao ",ac())
	await s(6);J.co.acao();await s(1);print("[e] trs ",I.trs.size() if I.trs else null);if I.trs:var t=I.trs[int(I.mq[0][0]) if I.mq.size() else 5];vai(Vector3(I.x+(t[0]+t[2])/2*.95,1.5,I.z+(t[1]+t[3])/2*.95));J.cy=0;await s(1);print("[e] acao ",ac());J.co.usa();await s(1.5);print("[e] mq ",I.mq," mu ",I.mu," av ",J.ui.av,J.ui.avP)
	# as janelas em pé e deitado, com o jeito do computador
	for m in[["criar",[]],["mesa",["ver","machado2"]]]:
		J.cr.abre(m[0]);await espera();if m[1].size():J.cr.ac(m[1]);await espera()
		await foto();J.cr.fecha();await espera()
	vai(Vector3(I.x+8,2.6,I.z+1.6));await s(.6);J.cr.abre("f");await espera();J.cr.ac(["rec","sucata"]);await espera();J.cr.ac(["frn","sucata",2]);await espera();await foto();J.cr.ac(["livro",1]);await espera();await foto();J.cr.ac(["aba","c"]);await espera();await foto();J.cr.ac(["aba","e"]);await espera();await foto();J.cr.fecha();await espera()
	J.cr.abre("criar");await espera();J.cr.ac(["aj","cama"]);await espera();await foto()
