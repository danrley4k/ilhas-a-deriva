extends "res://ens_base.gd"
# as nuvens andam sem salto? guarda o céu quadro a quadro, de 0,1 em 0,1 s, passando por duas trocas de mapa
func faz()->void:
	J.ui.pai.visible=false;J.ui.med.visible=false;J.ui.ch.visible=false;J.set_process(false);var N=J.nvs;J.mar.visible=false;J.il.visible=false;for x in J.cs.get_children():if x is Node3D:x.visible=false
	J.br.visible=false;J.gd.visible=false;J.P.visible=false;J.ui.nomes.visible=false
	J.cam.set_perspective(60,.2,1800);J.cam.look_at(J.cam.position+Vector3(.6,.45,-.7));J.mar_ceu();RenderingServer.global_shader_parameter_set("g_t",5.0)
	var ant=null;var L=[];var t=1000000.0;J.args.nt=0.0;var base=J.rd.agora()
	await N.liga(N.ceu,J.mar.material_override);await s(1);N.inteiro(N.C);await s(1);N.k=N.qds.size()-14
	for i in int(J.args.get("nq","60")):
		var alvo=base+i*.1;J.args.nt=alvo-J.rd.agora();J.espN+=1;N.quadro(.1);await RenderingServer.frame_post_draw;await RenderingServer.frame_post_draw
		var im=J.get_viewport().get_texture().get_image();im.convert(Image.FORMAT_L8);var d=im.get_data()
		if ant:
			var q=0;var mx=0;for k in range(0,d.size(),7):var e=absi(d[k]-ant[k]);q+=e;mx=maxi(mx,e)
			L.append(q/float(d.size()/7));print("[e] q ",i," k ",N.k," dif media %.3f maior %d"%[L[-1],mx])
		ant=d
