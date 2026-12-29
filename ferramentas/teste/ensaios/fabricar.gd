extends "res://ens_base.gd"
var I
func espera()->void:
	await s(.1);while J.rg.voo>0 and not J.rg.obra or J.rg.suja:await J.get_tree().process_frame
	await s(.3)
func bt(t:String):
	for l in[J.cr.fx,J.cr.rl]:for o in l:if o.has("t") and str(o.t).begins_with(t):return o
	return null
func ap(t:String)->void:
	var o=bt(t);if o==null:print("[e] SEM BOTAO ",t," ",J.cr.v.get("tela")," ",J.cr.v.get("bt"));return
	var p=o.r.get_center();if o in J.cr.rl:p+=J.cr.rol.position-Vector2(0,J.cr.rY)
	J.ui._abaixa(0,p*J.ui.esc);await s(.05);J.ui._solta(0);await s(.9);await espera()
func n(k)->int:return J.co.inv(k)
func av()->String:return J.ui.av+" / "+J.ui.avP
func faz()->void:
	J.hora=.3;I=J.M.L[J.minha];while not I.lg.has("forja"):await s(.2)
	var me=J.co.ofis(I,"mesa")[0];vai(Vector3(me.x-1.3,me.y,me.z+.9));await s(.8);print("[e] acao ",ac());J.co.usa();await s(1.5);await espera();print("[e] ",J.cr.v.get("t"));await foto()
	J.cr.ac(["livro",1]);await espera();J.cr.ac(["aba","mao"]);await espera();J.cr.ac(["ver","corda"]);await espera();var eq=J.co.eq.size();await ap("Criar");print("[e] corda ",eq," -> ",J.co.eq.size()," av ",av());await foto()
	J.cr.ac(["ver","tocha"]);await espera();await ap("Criar");print("[e] m_tocha ",n("m_tocha")," av ",av());await foto()
	await ap("Colocar na ilha");print("[e] obra ",J.ct.o.t if J.ct.o else null);await s(.5);await foto();if J.ct.o:J.ct.sai();await espera()
	J.cr.abre("mesa");await espera();J.cr.ac(["ver","pano"]);await espera();var p0=n("pano");await ap("Criar 5");print("[e] pano ",p0," -> ",n("pano")," av ",av());await foto()
	J.cr.fecha();await s(.4);var c=J.co.ofis(I,"carp")[0];vai(Vector3(c.x+1.2,c.y,c.z+1.4));await s(.8);print("[e] acao ",ac());J.co.usa();await s(1.5);await espera();print("[e] ",J.cr.v.get("t"));J.cr.ac(["rec","tabua"]);await espera();await ap("Criar 5");await s(1);print("[e] fila ",I.ofi," madeira ",n("madeira"));await foto();await s(9);await foto()
	var t0=n("tabua");await ap("Pegar");print("[e] tabua ",t0," -> ",n("tabua"));J.cr.fecha();await s(.5)
	var f=J.co.ofis(I,"forja")[0];vai(Vector3(f.x+1.2,f.y,f.z+1.4));await s(.8);print("[e] acao ",ac());J.cr.abre("f");await espera();J.cr.ac(["rec","sucata"]);await espera();await ap("Criar 1");await foto();J.cr.ac(["aba","c"]);await espera();var u=J.co.eq.filter(func(e):return e.k=="machado")[0];J.cr.ac(["con",u.id]);await espera();await s(.6);await foto();for e in J.co.eq:if e.k=="machado":print("[e] machado ",u.u," -> ",e.u)
	J.cr.fecha();await s(.4);var g=J.co.ofis(I,"fogueira")[0];vai(Vector3(g.x+1.6,g.y,g.z+1.4));await s(.8);print("[e] acao ",ac());J.co.usa();await s(3);print("[e] fogo ",I.fgo," acao ",ac());await s(28);print("[e] fogo ",I.fgo," acao ",ac());J.co.usa();await s(1.2);print("[e] assada ",n("assada"))
	J.cr.fecha();await s(.4)
	# longe da bancada: o botão leva a pessoa até lá
	vai(Vector3(I.x-14,2.6,I.z+4));await s(.6);J.pos.y=J.M.alt(J.pos.x,J.pos.z);J.cr.abre("criar");await espera();J.cr.ac(["aba","mao"]);J.cr.ac(["ver","vara"]);await espera();print("[e] ",J.cr.v.get("nota"));await ap("Criar");print("[e] av ",av()," ab ",J.cr.ab," ir ",J.br.ir!=null);await s(9);await foto();print("[e] pos ",J.pos," tela ",J.cr.v.get("t"))
