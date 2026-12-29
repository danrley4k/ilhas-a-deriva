p='/home/claude/godot/proj/main.gd';s=open(p).read()
s=s.replace('	if args.has("gira"):gira()\n','	if args.has("gira"):gira()\n	if args.has("furo"):furo_()\n')
s+='''
func furo_()->void:
	await get_tree().create_timer(9.0).timeout;var I=M.L[minha];var v=cs.ob[I.i].som.mesh.surface_get_arrays(0)[0];var L=dia.sol.normalized();print("tri ",v.size()/3)
	for j in range(0,14):
		var l="";for i in range(0,24):
			var px=Vector2(490+i*6,235+j*5);var o=cam.project_ray_origin(px);var d=cam.project_ray_normal(px);var t=1.0
			while t<60 and (o+d*t).y>M.alt((o+d*t).x,(o+d*t).z):t+=.02
			var P0=o+d*t-Vector3(I.x,-I.sink,I.z)+Vector3(0,.02,0);var h=[]
			for k in range(0,v.size(),3):var r=Geometry3D.ray_intersects_triangle(P0,L,v[k],v[k+1],v[k+2]);if r!=null:h.append(Vector3(r).snappedf(.01))
			l+=str(mini(9,h.size()));if j in[3,5] and i in[6,9,12]:print(px," ",P0.snappedf(.01)," ",h)
		print(l)
	get_tree().quit()
'''
open(p,'w').write(s)
