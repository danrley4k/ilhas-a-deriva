extends SceneTree
func _init():
	var D=JSON.parse_string(FileAccess.get_file_as_string("/tmp/casos.json"));var L=Lar.new();L.poe(D.l,{});var e={"p":0,"t":0,"a":0,"c":0,"at":0};var n=0;var t0=Time.get_ticks_usec()
	for k in D.casos:
		var p=L.piso(k.x,k.z,k.yc,k.y,k.ter);if absf(p-k.p)>.002:
			e.p+=1;if e.p<4:print("piso ",k," ",p)
		var t=L.teto(k.x,k.z,k.yc,k.ter);if absf(t-k.t)>.002:
			e.t+=1;if e.t<4:print("teto ",k," ",t)
		var a=L.anda(Vector3(k.a[0],k.y,k.a[1]),Vector3(k.x,k.y,k.z),true,k.a[2]);if absf(a.x-k.b[0])>.002 or absf(a.z-k.b[1])>.002:
			e.a+=1;if e.a<4:print("anda ",k," ",a)
		var c=L.cruza(k.x,k.z,k.c[0],k.c[1],k.y,true)<=1;if c!=k.c[2]:
			e.c+=1;if e.c<4:print("cruza ",k," ",c)
		var h=L.alturaT(k.x,k.z);if absf(h-(k.at if k.at!=null else -99.0))>.002:e.at+=1
	print("erros ",e," de ",D.casos.size()," cômodos ",L.cmd.size()," de ",D.cmd.size()," tempo por caso ",(Time.get_ticks_usec()-t0)/D.casos.size()," us");quit()
