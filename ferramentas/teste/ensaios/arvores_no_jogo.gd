extends "res://ens_base.gd"
# árvores no jogo. vs: i/az/dist/altura/alvo,... (i: número da árvore em I.m.pl)
var ve=null
func olha()->void:
	J.ui.pn.visible=false;J.ui.visible=false
	if ve:J.cam.set_perspective(float(J.args.get("fov","55")),.2,1800);J.cam.position=ve[0];J.cam.look_at(ve[1]);J.cam.force_update_transform();J.mar_ceu()
func faz()->void:
	var I=J.M.L[J.minha] if not J.args.has("il") else J.M.L[int(J.args.il)];J.ui.pai.visible=false;J.ui.med.visible=false;J.ui.ch.visible=false;J.ui.nomes.visible=false;J.hora=float(J.args.get("hr",".2"));J.P.visible=false
	if J.args.has("il"):
		for x in J.M.L:
			if x!=null and x.m!=null and x.m.get("pl",[]).any(func(q):return str(q[0])==str(J.args.tipo)):I=x;break
	var P=[];for q in I.m.pl:if str(q[0])==str(J.args.get("tipo","palma")):P.append(q)
	print("[e] ha ",P.size()," ilha ",I.i," casa ",I.m.casa);RenderingServer.frame_pre_draw.connect(olha)
	if J.args.has("il"):vai(Vector3(I.x,8,I.z));await s(14)
	if J.args.has("prv"):
		var az=float(J.args.prv);var r=5.0;vai(Vector3(I.x,8,I.z));print("[e] sink ",I.sink);I.sink=0.0
		r=160.0
		while J.M.alt(I.x+sin(az)*r,I.z+cos(az)*r)<.3 and r>5:r-=.5
		var c=Vector3(I.x+sin(az)*r,0,I.z+cos(az)*r);vai(Vector3(I.x+sin(az)*(r-9),4,I.z+cos(az)*(r-9)));ve=[Vector3(I.x+sin(az+.12)*(r-7),J.M.alt(I.x+sin(az+.12)*(r-7),I.z+cos(az+.12)*(r-7))+6.0,I.z+cos(az+.12)*(r-7)),c];print("[e] raio ",r)
		for i in 12:print("[e] perfil ",i," ",J.M.alt(I.x+sin(az)*(r-4+i*1.5),I.z+cos(az)*(r-4+i*1.5)))
		for i in 3:
			I.sink=[0.0,1.2,2.6][i];if I.has_meta("alvo"):I.set_meta("alvo",I.sink)
			await s(1.3);await foto()
		return
	for v in str(J.args.vs).split(","):
		var q=v.split("/");var a=P[int(q[0])];var x=I.x+float(a[1]);var z=I.z+float(a[3]);var y=float(a[2]);var az=float(q[1]);var d=float(q[2]);var o=Vector3(x+sin(az)*d,maxf(y,J.M.alt(x+sin(az)*d,z+cos(az)*d))+float(q[3]),z+cos(az)*d);vai(Vector3(o.x,y,o.z));J.nada=false;ve=[o,Vector3(x,y+float(q[4]),z)];await s(float(J.args.get("esp",".5")));J.reflexo(true);if J.nvs and J.nvs.on:await J.nvs.liga(J.nvs.ceu,J.mar.material_override)
		await foto();print("[e] tri ",RenderingServer.get_rendering_info(RenderingServer.RENDERING_INFO_TOTAL_PRIMITIVES_IN_FRAME)," pecas ",RenderingServer.get_rendering_info(RenderingServer.RENDERING_INFO_TOTAL_DRAW_CALLS_IN_FRAME))
