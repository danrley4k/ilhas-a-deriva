p='/home/claude/godot/proj/main.gd';s=open(p).read()
s=s.replace('	if args.has("gira"):gira()\n','	if args.has("gira"):gira()\n	if args.has("vivo"):vivo_()\n')
s+='''
func vivo_()->void:
	await get_tree().create_timer(6.0).timeout;var I=M.L[minha];var ob=cs.ob_
	var ve=func(n):
		var t0=Time.get_ticks_msec();await get_tree().create_timer(.2).timeout;while not cs.pronta() or cs.of.has_method("ocupada") and cs.of.ocupada():
			await get_tree().process_frame;if Time.get_ticks_msec()-t0>20000:break
		await get_tree().create_timer(2.5).timeout;var c=ob.co.get(I.i);var m=ob.mu.get(I.i);print(n,": obras ",ob.ob[I.i].bl.size()," coisas ",c.bl.size() if c else -1," filhos ",c.no.get_child_count() if c else -1," velho ",c.velho!=null if c else "-"," sol ",I.sol.size()," seg ",I.seg.size()," po ",c.po.size() if c else -1," | muro ",m.bl.size() if m else -1," folhas ",m.po.size() if m else -1," trechos ",I.mur.size()," filhos da ilha ",il.nos[I.i].raiz.get_child_count()," mem ",OS.get_static_memory_usage()/1048576)
	await ve.call("início");var L0=I.co.duplicate(true)
	recebe("hr",{"i":minha,"l":L0.slice(0,10)});await ve.call("dez coisas")
	recebe("hr",{"i":minha,"l":[]});await ve.call("nenhuma");recebe("hr",{"i":minha,"l":L0});await ve.call("todas de novo")
	recebe("mh",{"i":minha,"s":3,"h":20});await ve.call("trecho 3 quase caindo");recebe("mh",{"i":minha,"s":3,"h":0});await ve.call("trecho 3 caiu")
	recebe("mg",{"i":minha,"s":15,"o":1});await get_tree().create_timer(2.0).timeout;print("portão 15 aberto ",ob.mu[I.i].po.filter(func(p):return p.id==15).map(func(p):return snappedf(p.ab,.01))," mua ",I.mua);recebe("mg",{"i":minha,"s":15,"o":0});await get_tree().create_timer(2.0).timeout;print("fechado ",ob.mu[I.i].po.filter(func(p):return p.id==15).map(func(p):return snappedf(p.ab,.01)))
	recebe("mw",{"i":minha,"l":[]});await ve.call("sem muralha")
	for q in [0,2,1,3]:await muda("q",q);await ve.call("qualidade %d"%q)
	print("fim");get_tree().quit()
'''
open(p,'w').write(s)
