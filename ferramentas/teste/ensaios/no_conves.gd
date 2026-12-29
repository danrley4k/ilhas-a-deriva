extends "res://ens_base.gd"
# em pé no convés, com o barco tombando
var n=0;var amp=0.0;var ve=null
func bal()->void:n+=1;var b=br.meu;b.inc=amp/.45*sin(n/60.0*1.3);b.ap=amp*.4*sin(n/60.0*.9)
func olha()->void:
	if ve:J.cam.set_perspective(50,.2,1800);J.cam.position=ve[0];J.cam.look_at(ve[1]);J.cam.force_update_transform();J.mar_ceu()
func q(k:int)->void:
	J.get_viewport().disable_3d=true
	for i in k:
		if i==k-3:J.get_viewport().disable_3d=false
		await J.get_tree().process_frame
func faz()->void:
	J.ui.pai.visible=false;J.ui.med.visible=false;J.ui.ch.visible=false;J.ui.nomes.visible=false;J.hora=.2
	var b=br.meu;amp=float(J.args.get("amp",".22"));var u=float(J.args.get("u","0"));var w=float(J.args.get("w","3"));var p=b.ponto(u,w)
	J.pos=Vector3(p.x,b.y+4,p.y);J.nada=false;J.yaw=b.yaw;await q(10);J.pos.y=br.conves(p.x,p.y,1e9)+.05;await q(20);print("[e] aqui ",br.aqui()!=null," y ",J.pos.y-b.y)
	J.get_tree().process_frame.connect(bal);RenderingServer.frame_pre_draw.connect(olha)
	for k in 3:
		await q([72,72,73,72][k]);var P=J.P.position;var s=Vector3(sin(b.yaw),0,cos(b.yaw));ve=[P-s*3.4+Vector3(s.z,0,-s.x)*float(J.args.get("la","-1.4"))+Vector3(0,1.3,0),P+Vector3(0,.75,0)];await q(3);P=J.P.position;ve=[P-s*3.4+Vector3(s.z,0,-s.x)*float(J.args.get("la","-1.4"))+Vector3(0,1.3,0),P+Vector3(0,.75,0)];await foto()
		print("[e] rz %.3f rx %.3f pos "%[b.rz,b.rx],J.pos," corpo ",J.P.position," w %.2f"%J.P.eqW)
