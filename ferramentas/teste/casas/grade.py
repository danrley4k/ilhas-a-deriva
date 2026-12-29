p='/home/claude/godot/proj/main.gd';s=open(p).read()
s=s.replace('	if args.has("gira"):gira()\n','	if args.has("gira"):gira()\n	if args.has("grade"):grade()\n')
s+='''
func grade()->void:
	await get_tree().create_timer(2.0).timeout;var I=M.L[minha];Engine.max_fps=0;set_process(false);var R=[];var n=0
	for z in range(-90,76,6):
		var l=""
		for x in range(-60,61,6):
			pos=Vector3(I.x+x,0,I.z+z);M.perto(pos.x,pos.z);pos.y=M.chao(pos.x,pos.z);if pos.y<-1.2:pos.y=-1.1
			alv=pos+Vector3(0,1.45,0);cy=float(args.get("cy","0"));for i in 4:_process(.016)
			var t=Time.get_ticks_usec();for i in 3:_process(.016)
			var v=(Time.get_ticks_usec()-t)/3000.0;R.append([v,x,z,pos.y,nada]);l+="%4.1f "%v
		print("z %4d "%z,l)
	R.sort_custom(func(a,b):return a[0]>b[0]);print(R.slice(0,6));get_tree().quit()
'''
open(p,'w').write(s)
