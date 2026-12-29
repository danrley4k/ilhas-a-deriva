p='/home/claude/godot/proj/main.gd';s=open(p).read()
s=s.replace('	if args.has("gira"):gira()\n','	if args.has("gira"):gira()\n	if args.has("peso"):peso()\n')
s=s.replace('	rd.ep=int(d.ep);rd.ult="";vy=0;vel=0\n','	if args.has("peso") and rd.ep>0:\n		rd.ep=int(d.ep);rd.ult="";return\n	rd.ep=int(d.ep);rd.ult="";vy=0;vel=0\n')
s+='''
func peso()->void:
	await get_tree().create_timer(9.0).timeout;var I=M.L[minha];print("pronta ",cs.pronta());var R=RenderingServer;var V=get_viewport().get_viewport_rid()
	var ob=cs.ob_;var c=ob.co.get(I.i);var m=ob.mu.get(I.i);var G={"muralha":m.bl.map(func(b):return b.n)+m.po.map(func(b):return b.n) if m else [],"obras e pier":[],"coisas":[],"cercas":[],"casa":[cs.ob[I.i].no] if cs.ob.has(I.i) else [],"somb muro":m.so if m else [],"somb obras":c.so,"clarao":[c.cl] if c.cl else []}
	for b in c.bl:G[{1:"obras e pier",2:"coisas",3:"cercas",5:"somb obras"}[b.t]].append(b.n)
	for P0 in [[Vector2(0,-50),0],[Vector2(30,30),4],[Vector2(14,-14),0],[Vector2(0,12),2],[Vector2(-20,10),2],[Vector2(48,10),4]]:
		pos=Vector3(I.x+P0[0].x,0,I.z+P0[0].y);pos.y=M.chao(pos.x,pos.z);M.perto(pos.x,pos.z);alv=pos+Vector3(0,1.45,0);cy=P0[1]*PI/3;cp=.3;olhou=9;for i in 8:await get_tree().process_frame
		var le=func():return [R.viewport_get_render_info(V,0,0)+0,R.viewport_get_render_info(V,0,1),R.viewport_get_render_info(V,0,2),R.viewport_get_render_info(V,1,1),R.viewport_get_render_info(V,1,2)]
		var a=le.call();print(P0," tela ",a[1]/1000,"k em ",a[2]," chamadas; sombra ",a[3]/1000,"k em ",a[4])
		for k in G:
			var L_=[];for n in G[k]:if is_instance_valid(n) and n.visible:L_.append(n);n.visible=false
			for i in 3:await get_tree().process_frame
			var b=le.call();for n in L_:n.visible=true
			print("    ",k,": tela ",(a[1]-b[1])/1000.0,"k em ",a[2]-b[2],"; sombra ",(a[3]-b[3])/1000.0,"k em ",a[4]-b[4]," (nós ",L_.size(),")")
	get_tree().quit()
'''
open(p,'w').write(s)
