p='/home/claude/godot/proj/main.gd';s=open(p).read()
s=s.replace('	if args.has("gira"):gira()\n','	if args.has("gira"):gira()\n	if args.has("rota"):rota()\n')
s+='''
func rota()->void:
	var I=M.L[int(args.get("em",str(minha)))];Engine.max_fps=30;pos=Vector3(I.x+1.5,3,I.z+12);alv=pos;await get_tree().create_timer(6.0).timeout;var L=I.lar;print("dono ",I.d);print("casa ",L!=null," cômodo ",L.cmd.size()," pronta ",cs.pronta());var k=0
	for a in args.rota.split(";"):
		var v=Array(a.split(",")).map(func(x):return float(x));var t=0.0;var A=Vector2(I.x+v[0],I.z+v[1]);var pm=0.0
		if k==0:pos=Vector3(A.x,M.chao(A.x,A.y),A.y);alv=pos;k+=1;continue
		while Vector2(pos.x,pos.z).distance_to(A)>.35 and t<4:
			cy=atan2(A.x-pos.x,A.y-pos.z);ui.joy=Vector2(0,.8);olhou=1;await get_tree().process_frame;t+=.033;for p in L.prt:pm=maxf(pm,p.ab)
		ui.joy=Vector2.ZERO;for i in 12:await get_tree().process_frame
		print("ponto ",k," ",a," chegou ",t<9," em ",snappedf(t,.1)," pos ",Vector3(pos.x-I.x,pos.y,pos.z-I.z).snappedf(.01)," chao ",chao," porta ",snappedf(pm,.01)," piso ",piso()," cam ",snappedf(cam.position.distance_to(alv),.1)," uDe ",Casas.mt(int(cfg.q),true).get_shader_parameter("uDe")," furados ",cs.ob[I.i].bl.filter(func(b):return b.f).size())
		if args.has("fotos"):get_viewport().get_texture().get_image().save_png("/home/claude/fotos/r%d.png"%k)
		k+=1
	if args.has("trocas"):
		for v in args.trocas.split(","):
			var t0=Time.get_ticks_msec();await muda("q",int(v));print("quali ",v," em ",Time.get_ticks_msec()-t0," ms; pronta ",cs.pronta()," blocos ",cs.ob[I.i].bl.size()," tri ",cs.ob[I.i].bl.reduce(func(a,b):return a+b.tri,0)," portas ",cs.ob[I.i].pts.size()," motor ini ",cs.of.msI," ultimo ",cs.of.msU," filhos ",cs.ob[I.i].no.get_child_count()," mem ",OS.get_static_memory_usage()/1048576);await get_tree().create_timer(1.5).timeout
			if args.has("fotos"):get_viewport().get_texture().get_image().save_png("/home/claude/fotos/q%s.png"%v)
	print("fim erros?");get_tree().quit()
'''
open(p,'w').write(s)
