extends "res://ens_base.gd"
# vistas do céu e do mar da Ultra. vs: "hora/rumo/inclinação/altura" separados por vírgula
func faz()->void:
	var I=J.M.L[J.minha];vai(Vector3(I.x,1.2,I.z+I.m.pier.z0+2));await s(.5)
	J.ui.pai.visible=J.args.has("hud");J.ui.med.visible=false;J.ui.ch.visible=false
	for v in str(J.args.vs).split(","):
		var q=v.split("/");J.set_process(true);J.hora=float(q[0]);J.luz(true);if J.nvs.on:await J.nvs.liga(J.nvs.ceu,J.mar.material_override)
		await J.get_tree().process_frame;J.set_process(false)
		var a=float(q[1]);var e=float(q[2]);var p=Vector3(I.x+float(J.args.get("dx","-9")),float(q[3]),I.z+I.m.pier.z0+float(J.args.get("dz","-4")));J.cam.set_perspective(float(J.args.get("fov","62")),.2,1800);J.cam.position=p;J.cam.look_at(p+Vector3(sin(a)*cos(e),sin(e),cos(a)*cos(e)));J.mar_ceu();J.reflexo(true);await foto()
