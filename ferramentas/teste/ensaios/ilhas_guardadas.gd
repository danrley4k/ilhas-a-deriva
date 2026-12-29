extends "res://ens_base.gd"
func mem()->String:return "%d MB"%((Performance.get_monitor(Performance.MEMORY_STATIC)+Performance.get_monitor(Performance.RENDER_VIDEO_MEM_USED))/1048576.0)
func faz()->void:
	var I0=J.M.L[J.minha];print("[e] começo ",mem())
	var l=[];for I in J.M.L:if I.m and I.i!=J.minha:l.append([Vector2(I.x-I0.x,I.z-I0.z).length(),I])
	l.sort_custom(func(a,b):return a[0]<b[0])
	for v in 2:
		for e in l.slice(0,4)+[[0,I0]]:
			var I=e[1];var mx=0.0;vai(Vector3(I.x+I.m.r+25,0,I.z));J.nada=true;J.pos.y=0;var t=Time.get_ticks_usec()
			for i in 260:J.pos=Vector3(I.x+I.m.r+25,0,I.z);await J.get_tree().process_frame;var w=Time.get_ticks_usec();mx=maxf(mx,(w-t)/1000.0);t=w
			var n=0;for k in J.il.nos.values():if k.perto:n+=1
			print("[e] volta ",v," ilha ",I.i," maior quadro %.1f"%mx," completas ",n," ",mem())
