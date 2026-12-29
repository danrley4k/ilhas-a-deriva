extends "res://ens_base.gd"
# árvores no jogo. vs: i/az/dist/altura/alvo,... (i: número da árvore em I.m.pl)
var ve=null
func olha()->void:
	if ve:J.cam.set_perspective(float(J.args.get("fov","55")),.2,1800);J.cam.position=ve[0];J.cam.look_at(ve[1]);J.cam.force_update_transform();J.mar_ceu()
func faz()->void:
	var I=J.M.L[J.minha] if not J.args.has("il") else J.M.L[int(J.args.il)];J.ui.pai.visible=false;J.ui.med.visible=false;J.ui.ch.visible=false;J.ui.nomes.visible=false;J.hora=float(J.args.get("hr",".2"));J.P.visible=false
	var P=[];for q in I.m.pl:if str(q[0])==str(J.args.get("tipo","palma")):P.append(q)
	print("[e] ha ",P.size()," ilha ",I.i," casa ",I.m.casa);RenderingServer.frame_pre_draw.connect(olha)
	for v in str(J.args.vs).split(","):
		var q=v.split("/");var a=P[int(q[0])];var x=I.x+float(a[1]);var z=I.z+float(a[3]);var y=float(a[2]);var az=float(q[1]);var d=float(q[2]);var o=Vector3(x+sin(az)*d,maxf(y,J.M.alt(x+sin(az)*d,z+cos(az)*d))+float(q[3]),z+cos(az)*d);vai(Vector3(o.x,y,o.z));J.nada=false;ve=[o,Vector3(x,y+float(q[4]),z)];await s(float(J.args.get("esp",".5")));J.reflexo(true);if J.nvs and J.nvs.on:await J.nvs.liga(J.nvs.ceu,J.mar.material_override)
		await foto();print("[e] tri ",RenderingServer.get_rendering_info(RenderingServer.RENDERING_INFO_TOTAL_PRIMITIVES_IN_FRAME)," pecas ",RenderingServer.get_rendering_info(RenderingServer.RENDERING_INFO_TOTAL_DRAW_CALLS_IN_FRAME))
