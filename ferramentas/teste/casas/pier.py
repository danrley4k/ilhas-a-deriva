p='/home/claude/godot/proj/main.gd';s=open(p).read()
s=s.replace('	if args.has("gira"):gira()\n','	if args.has("gira"):gira()\n	if args.has("pier"):pier_()\n')
s=s.replace('	rd.ep=int(d.ep);rd.ult="";vy=0;vel=0\n','	if args.has("pier") and rd.ep>0:\n		rd.ep=int(d.ep);rd.ult="";return\n	rd.ep=int(d.ep);rd.ult="";vy=0;vel=0\n')
s+='''
func pier_()->void:
	Engine.max_fps=30;var I=M.L[int(args.get("em",str(minha)))];await get_tree().create_timer(7.0).timeout;var P_=I.m.pier;print("pier ",P_," sol ",I.sol.size()," deq ",I.deq," qd ",I.qd.size()," gr ",I.gr.size()," mur ",I.mur.size()," pronta ",cs.pronta())
	var vai_=func(n,a:Vector2,b:Vector2,y,T:=2.5):
		pos=Vector3(I.x+a.x,y if y!=null else M.chao(I.x+a.x,I.z+a.y),I.z+a.y);alv=pos;vy=0;nada=false;chao=y==null;yc=pos.y;var t=0.0;await get_tree().process_frame;var mx=-9.0
		while Vector2(pos.x-I.x,pos.z-I.z).distance_to(b)>.3 and t<T:
			cy=atan2(I.x+b.x-pos.x,I.z+b.y-pos.z);ui.joy=Vector2(0,.8);olhou=1;await get_tree().process_frame;t+=.033;mx=maxf(mx,pos.y)
		ui.joy=Vector2.ZERO;print(n,": de ",a.snappedf(.1)," para ",b.snappedf(.1)," parou em ",Vector3(pos.x-I.x,pos.y,pos.z-I.z).snappedf(.01)," t ",snappedf(t,.1)," nada ",nada," alto ",snappedf(mx,.01))
	var z=P_.z0;var nv=float(I.deq[1][1]) if I.deq and I.deq.size()>1 else P_.w
	await vai_.call("anda até a ponta",Vector2(0,P_.z1+3),Vector2(0,z+1),null,5.0)
	await vai_.call("contra o poste",Vector2(-.3,z+7),Vector2(-1.7,z+7),null)
	await vai_.call("contra o poste na beira",Vector2(1.2,z+5.5),Vector2(1.2,z+3.0),null)
	await vai_.call("sai pelo lado, entre postes",Vector2(0,z+5.3),Vector2(-3,z+5.3),null)
	await vai_.call("na plataforma, contra a corda",Vector2(3,z+3.3),Vector2(6.5,z+3.3),null)
	await vai_.call("nadando por baixo",Vector2(-4,z+9),Vector2(4,z+9),-1.2,4.0)
	await vai_.call("nadando contra a estaca",Vector2(-4,z+7),Vector2(4,z+7),-1.2,4.0)
	for t in I.mur:
		if t.g:
			var d=Vector2(t.x,t.z).normalized();await vai_.call("portão %d por dentro"%t.s,Vector2(t.x,t.z)-d*4,Vector2(t.x,t.z)+d*4,null,3.0);print("  aberto ",cs.ob_.mu[I.i].po.filter(func(p):return p.id==int(t.s)).map(func(p):return snappedf(p.ab,.01)));break
	for t in I.mur:
		if not t.g:var d=Vector2(t.x,t.z).normalized();await vai_.call("muro %d"%t.s,Vector2(t.x,t.z)-d*4,Vector2(t.x,t.z)+d*4,null);await vai_.call("muro %d de fora"%t.s,Vector2(t.x,t.z)+d*4,Vector2(t.x,t.z)-d*4,null);break
	for g in I.seg:var c=Vector2((g[0]+g[2])/2,(g[1]+g[3])/2);await vai_.call("cerca (porteira %d)"%int(g[4]),c-Vector2(0,2),c+Vector2(0,2),null)
	print("fim");get_tree().quit()
'''
open(p,'w').write(s)
