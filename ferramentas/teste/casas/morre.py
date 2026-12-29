p='/home/claude/godot/proj/main.gd';s=open(p).read()
s=s.replace('	if args.has("gira"):gira()\n','	if args.has("gira"):gira()\n	if args.has("morre"):morre_()\n')
s=s.replace('		"gd":gd.chega(d)\n','		"gd":if not args.has("morre") or d.has("meu"):gd.chega(d)\n')
s+='''
func morre_()->void:
	await get_tree().create_timer(6.0).timeout;ui.visible=false;var L=[];for i in 7:L.append([900+i,i,pos.x-4+i*1.35,pos.z-4.5,1.2,0,0,0,null,null,0,1,0,100])
	recebe("gd",{"l":L,"meu":1});await get_tree().create_timer(2.0).timeout;var k=0
	var foto=func(n):get_viewport().get_texture().get_image().get_region(Rect2i(0,60,960,340)).save_png("/home/claude/fotos/mo%d.png"%n)
	for v in [1.2,3.6]:
		for j in 24:
			for e in L:e[5]=v;e[2]+=v*.05*sin(1.2);e[3]+=v*.05*cos(1.2);e[4]=1.2
			recebe("gd",{"l":L,"meu":1});await get_tree().create_timer(.05).timeout
		foto.call(k);k+=1
	for e in L:e[5]=0;e[2]=pos.x-4+(e[0]-900)*1.35;e[3]=pos.z-4.5;e[13]=60 if int(e[0])%2 else 100
	recebe("gd",{"l":L,"meu":1});await get_tree().create_timer(2.0).timeout;foto.call(2)
	for i in 7:recebe("gm",{"id":900+i})
	await get_tree().create_timer(.25).timeout;foto.call(3);await get_tree().create_timer(.6).timeout;foto.call(4);await get_tree().create_timer(1.2).timeout;print("restam ",gd.l.size()," linhas ",gd.lin.size());get_tree().quit()
'''
open(p,'w').write(s)
