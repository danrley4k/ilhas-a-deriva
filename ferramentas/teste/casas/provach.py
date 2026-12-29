p='/home/claude/godot/proj/main.gd';s=open(p).read()
s=s.replace('	if args.has("gira"):gira()\n','	if args.has("gira"):gira()\n	if args.has("provach"):provach()\n')
s+='''
func provach()->void:
	var q=func(n):for i in n:await get_tree().process_frame
	var bate=func(r):ui._abaixa(5,r.get_center()*ui.esc);ui._solta(5)
	var foto=func(n):await q.call(3);get_viewport().get_texture().get_image().save_png("/home/claude/fotos/%s_%s.png"%[args.provach,n])
	pos=Vector3(640,0,38);M.perto(640,38);pos.y=M.chao(640,38);cy=3.14;print("vazio ",ui.ch.ret()," linhas ",ui.ch.linhas.size());await foto.call("a");await get_tree().create_timer(11.0).timeout
	print("fechada ",ui.ch.ret()," todas ",ui.ch.todas.size()," falas ",ui.falas.size());await foto.call("b")
	bate.call(ui.ch.ret());print("abriu ",ui.ch.aberta," ",ui.ch.ret()," medidor ",ui.ret_med());ui.ch.campo.text="oi gente, cheguei pelo aplicativo";ui.ch.envia();await get_tree().create_timer(1.0).timeout;print("local ",ui.ch.F.l.size()," global ",ui.ch.F.g.size()," falas ",ui.falas.size());await foto.call("c")
	for h in ui.ch.hits:if h.k=="aba" and h.c=="g":bate.call(h.r);break
	ui.ch.campo.text="/global alguém quer trocar madeira por pedra? Tenho 200 aqui na minha ilha perto do vulcão";ui.ch.envia();await get_tree().create_timer(1.0).timeout;print("canal ",ui.ch.canal," global ",ui.ch.F.g.size()," lim ",ui.ch.lim);await foto.call("d")
	for h in ui.ch.hits:if h.k=="aba" and h.c=="a":bate.call(h.r);break
	await foto.call("e");args.tec="250";ui.ch.canal="g";await q.call(3);print("teclado ",ui.ch.ret());await foto.call("f");args.erase("tec")
	ui.ch.canal="l";ui.ch.rol=999;ui.ch.muda();await q.call(2)
	for l in ui.ch.linhas:
		if l.has("m") and not l.m.eu and ui.ch.mudos.is_empty():
			for i in 2:
				bate.call(Rect2(l.r.position+ui.ch.cr.position-Vector2(0,ui.ch.topo())+Vector2(12,4),Vector2(20,14)));print("cala ",ui.ch.cala)
	print("mudos ",ui.ch.mudos," global ",ui.ch.linhas.size());ui._abaixa(6,Vector2(ui.LW*.7,ui.LH*.45)*ui.esc);ui._solta(6);print("fechou ",not ui.ch.aberta);await q.call(5);print("fim");get_tree().quit()
'''
open(p,'w').write(s)
