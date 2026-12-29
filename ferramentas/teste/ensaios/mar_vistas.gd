extends "res://ens_base.gd"
# vistas do mar: vs = "x/y/z/rumo/inclinação/hora" separadas por vírgula, x e z a partir do meio da ilha
func faz()->void:
	var I=J.M.L[J.minha];J.ui.pai.visible=false;J.ui.med.visible=false;J.ui.ch.visible=false;J.ui.nomes.visible=false
	var hz="";for v in str(J.args.vs).split(","):
		var q=v.split("/");var p=Vector3(I.x+float(q[0]),float(q[1]),I.z+float(q[2]));var a=float(q[3]);var e=float(q[4])
		J.set_process(true);J.pos=Vector3(p.x,maxf(J.M.chao(p.x,p.z),0),p.z);J.M.perto(p.x,p.z);J.hora=float(q[5]);J.luz(true);if J.nvs.on and q[5]!=hz:await J.nvs.liga(J.nvs.ceu,J.mar.material_override)
		hz=q[5];J.cam.position=p;await s(.5);J.set_process(false)
		J.P.visible=false;J.cam.set_perspective(float(J.args.get("fov","55")),.2,1800);J.cam.position=p;J.cam.look_at(p+Vector3(sin(a)*cos(e),sin(e),cos(a)*cos(e)));J.mar_ceu();J.reflexo(true);await foto()
