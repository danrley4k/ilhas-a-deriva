p='/home/claude/godot/proj/main.gd';s=open(p).read()
s=s.replace('	if args.has("gira"):gira()\n','	if args.has("gira"):gira()\n	if args.has("cpug"):cpug()\n')
s+='''
func cpug()->void:
	await get_tree().create_timer(7.0).timeout;Engine.max_fps=0;ui.visible=false
	var T=func(n,f):
		var t0=Time.get_ticks_usec();for i in 300:f.call()
		print(n," ",(Time.get_ticks_usec()-t0)/300.0," us")
	T.call("ovos",func():gd.ovos(pos,.0166));T.call("anda todos",func():for a in gd.l.values():gd.anda(a,M,uT,.0166))
	T.call("frustum",func():for a in gd.l.values():cam.is_position_in_frustum(Vector3(a.x,a.y,a.z)))
	var a=gd.l.values()[0];T.call("texto",func():for i in 14:"[%d,%d,%.4f,%.2f,%.2f,%.2f,%.3f,%.3f,%.2f,%d,%d,%s,%.2f,%.3f]"%[a.li,a.id,minf(.12,a.dt),a.x,a.y,a.z,a.yaw,a.vs,a.tv,int(a.na),a.jp,"null",a.dor,a.m])
	var f=PackedFloat32Array();f.resize(96*48*4);T.call("imagem",func():gd.po.tx[0].update(Image.create_from_data(96,48,false,Image.FORMAT_RGBAF,f.to_byte_array())))
	T.call("quadro sem mandar",func():gd.quadro(pos,.0166));T.call("manda",func():gd.po.livre=true;gd.acum=1.0;gd.quadro(pos,.0166))
	var s=0;var mx=0
	for i in 200:var t0=Time.get_ticks_usec();gd.quadro(pos,.0166);var d=Time.get_ticks_usec()-t0;s+=d;mx=maxi(mx,d);await get_tree().process_frame
	print("quadro ",s/200," maior ",mx," poses ",gd.po.us," animais ",gd.l.size());get_tree().quit()
'''
open(p,'w').write(s)
