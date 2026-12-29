extends "res://ens_base.gd"
# a sombra da nuvem passando. t0: segundos do começo; acha quando a borda da sombra passa pela pessoa e fotografa em volta (dts)
func poe(n:float)->void:
	J.args.nt=1767000000.0+n-Time.get_unix_time_from_system()-J.rd.difH;J.nvs.poe(J.nvs.tempo());J.nvs.espelho();await J.get_tree().process_frame;await J.get_tree().process_frame
func faz()->void:
	var I=J.M.L[J.minha];J.ui.pai.visible=false;J.ui.med.visible=false;J.ui.ch.visible=false;J.ui.nomes.visible=false
	vai(Vector3(I.x+3,3,I.z+6));J.hora=float(J.args.get("hr",".2"));await s(1);var q=str(J.args.get("vp","-22/16/34/2.55/-.35")).split("/");J.set_process(false)
	var a0=float(J.args.get("t0","0"));J.args.nt=1767000000.0+a0-Time.get_unix_time_from_system()-J.rd.difH;J.luz(true);await J.nvs.liga(J.nvs.ceu,J.mar.material_override)
	J.get_viewport().disable_3d=true;var ant=-1.0;var ach=-1.0;var l=""
	for i in range(0,45):
		await poe(a0+i*3);var im=J.nvs.ps.get_texture().get_image();var v=im.get_pixel(128,128).r;l+="%d "%int(v*9)
		if ant>=0 and ach<0 and absf(v-ant)>.5:ach=a0+i*3-1.5
		ant=v
	J.get_viewport().disable_3d=false;print("[e] cobre ",l," acha ",ach);if ach<0:ach=a0+30
	for d in str(J.args.nts).split(","):
		await poe(ach+float(d));J.luz(true)
		var p=Vector3(I.x+float(q[0]),float(q[1]),I.z+float(q[2]));var a=float(q[3]);var e=float(q[4]);J.cam.set_perspective(60,.2,1800);J.cam.position=p;J.cam.look_at(p+Vector3(sin(a)*cos(e),sin(e),cos(a)*cos(e)));await poe(ach+float(d));J.mar_ceu();J.reflexo(true);await foto()
