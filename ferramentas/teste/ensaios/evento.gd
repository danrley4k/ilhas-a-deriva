extends "res://ens_base.gd"
var trava:=-1.0;var II=null;var de:=Vector3.ZERO;var ate:=Vector3.ZERO;var meu:=false
func prende()->void:
	if trava>=0.0 and II!=null:J.enf.queda={"t":trava,"I":II}
func olho()->void:
	if meu:
		J.cam.look_at_from_position(de,ate);J.cam.force_update_transform()
func ver(a:Vector3,b:Vector3,t:=3.0)->void:
	de=a;ate=b;meu=true;await s(t);await foto()
func faz()->void:
	J.hora=float(J.args.get("h",".35"))
	while J.mp.EV==null or J.mp.EV.f<2 or J.M.L[J.mp.EV.i].m==null:await s(.5)
	var I=J.M.L[J.mp.EV.i];II=I;var C=Vector3(I.x,float(I.m.topo),I.z);print("[e] ev ",J.mp.EV.k," em ",I.x," ",I.z," topo ",I.m.topo)
	J.get_tree().process_frame.connect(prende);RenderingServer.frame_pre_draw.connect(olho)
	var x=I.x-float(I.m.r)*1.2-6.0;br.meu.x=x;br.meu.z=I.z;J.pos=Vector3(x,1,I.z);J.M.perto(x,I.z);await s(8)
	if int(J.args.get("queda","1"))==1:
		trava=2.2;await ver(C+Vector3(-70,6,100),C+Vector3(70,45,-55));trava=3.0;await ver(C+Vector3(-40,6,55),C+Vector3(30,20,-30),2.0);trava=-1.0;J.enf.queda=null;J.enf.bola.visible=false
	await ver(C+Vector3(-14,7,16),C+Vector3(0,-2.5,0))
	await ver(C+Vector3(-32,18,30),C+Vector3(0,-3,0))
	J.hora=.02;await s(5);await ver(C+Vector3(-14,7,16),C+Vector3(0,-2.5,0))
	print("[e] no ",J.il.nos.has(I.i)," nevoa ",J.il.nos[I.i].raiz.get_node_or_null("nevoa"))
