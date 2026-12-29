extends "res://ens_base.gd"
# a água que reage. modo: pier, nada, raso, barco, pulo. O tempo anda de 1/60 em 1/60 (rodar com FX=60)
var base=0.0;var nq=0;var ve=null
func reloj()->void:
	nq+=1;J.rd.difH=base+nq/60.0-Time.get_unix_time_from_system()
func olha()->void:
	if ve:J.cam.set_perspective(60,.2,1800);J.cam.position=ve[0];J.cam.look_at(ve[1]);J.cam.force_update_transform();J.mar_ceu()
func q(n:int)->void:
	if n>5:J.get_viewport().disable_3d=true
	for i in n:
		if i==n-4:J.get_viewport().disable_3d=false
		await J.get_tree().process_frame
func faz()->void:
	var I=J.M.L[J.minha];J.ui.pai.visible=false;J.ui.med.visible=false;J.ui.ch.visible=false;J.ui.nomes.visible=false
	J.hora=float(J.args.get("hr",".2"));base=1767000000.0+float(J.args.get("tt","100"));J.get_tree().process_frame.connect(reloj);RenderingServer.frame_pre_draw.connect(olha);var p=I.m.pier;var ms=str(J.args.modo).split(",")
	print("[e] pier ",p," I ",I.x," ",I.z," postes ",I.sol.size());var ns=int(J.args.get("nq","120"))
	for m in ms:
		J.ui.joy=Vector2.ZERO;ve=null
		if m=="pier":
			var o="";for x in I.sol:if x[1]<-38 and x[1]>-75:o+="(%.1f %.1f r%.2f %.1f a %.1f fundo %.1f) "%[x[0],x[1],x[2],x[3],x[4],J.M.alt(I.x+x[0],I.z+x[1])]
			print("[e] sol ",o)
			vai(Vector3(I.x+3.5,.5,I.z+p.z0+5));ve=[Vector3(I.x+6.5,2.0,I.z+p.z0-3.5),Vector3(I.x+2.4,-.2,I.z+p.z0+.8)];await q(ns)
			for i in 3:await foto();await q(14)
		if m=="praia":
			var z=I.z+p.z0+4;while J.M.alt(I.x+7,z)<.35:z+=.2
			vai(Vector3(I.x+7,J.M.alt(I.x+7,z),z+1));ve=[Vector3(I.x+9.5,4.6,z+2.5),Vector3(I.x+6.5,-.3,z-3.5)]
			for i in 9:await q(50);await foto()
		if m=="lua":
			var z=I.z+p.z0+4;while J.M.alt(I.x+9,z)<.35:z+=.2
			vai(Vector3(I.x+9,J.M.alt(I.x+9,z),z+1));J.yaw=PI
			for h in str(J.args.get("hs",".8")).split(","):
				J.hora=float(h);await q(6);await J.nvs.liga(J.nvs.ceu,J.mar.material_override);var d=J.dia.sol;var o=Vector3(I.x+10,2.4,z+5);var a=atan2(d.x,d.z);ve=[o,o+Vector3(sin(a)*10,float(J.args.get("sb","4")),cos(a)*10)];await q(12);await foto()
		if m=="nada":
			vai(Vector3(I.x+8,0,I.z+p.z0-6));J.nada=true;await q(4);J.cy=0;J.ui.joy=Vector2(0,1);J.get_viewport().disable_3d=true;for i in ns:J.get_viewport().disable_3d=i<ns-4;J.cy=0;await q(1);var b=J.pos;ve=[b+Vector3(2.6,2.6,-3.4),b+Vector3(0,0,-.4)]
			await foto();J.ui.joy=Vector2.ZERO;await q(90);await foto()
		if m=="raso":
			var z=I.z+p.z0+8;while J.M.alt(I.x+9,z)<-.62:z+=.2
			vai(Vector3(I.x+9,J.M.alt(I.x+9,z),z));await q(4);J.ui.joy=Vector2(0,1)
			for i in 26:J.get_viewport().disable_3d=i<22;J.cy=.25;await q(1);var b=J.pos;ve=[b+Vector3(3.0,1.9,-2.0),b+Vector3(-.2,.1,-.3)]
			await foto();await q(8);await foto()
		if m=="barco":
			var b=br.meu;var a=b.ponto(0,1.2 if not b.K.nau else 0.0);J.pos=Vector3(a.x,b.y+b.K.a+.1,a.y);J.nada=false;await q(70);print("[e] ac ",ac());J.co.usa();for i in 400:if not br.bordo:await q(1)
			J.ui.joy=Vector2(0,1)
			for i in ns:
				J.get_viewport().disable_3d=i<ns-4;await q(1);var c=Vector3(b.x,0,b.z);var f=Vector3(sin(b.yaw),0,cos(b.yaw));var l=Vector3(f.z,0,-f.x);var e=b.K.c if b.K.nau else 2.5;ve=[c+f*e*float(J.args.get("vf","1.6"))+l*(e*1.5+2.5)+Vector3(0,e*.5+1.2,0),c-f*e*.6]
			print("[e] v ",b.v," bordo ",br.bordo);await foto();ve[0]=Vector3(b.x,0,b.z)-Vector3(sin(b.yaw),0,cos(b.yaw))*(b.K.c*2.4+3)+Vector3(0,b.K.c*1.1+2,0);await q(1);await foto()
		if J.args.has("sim"):
			var im=J.agt.V[J.agt.k].get_texture().get_image();print("[e] fmt ",im.get_format());var o=Image.create(512,256,false,Image.FORMAT_RGBA8);var mx=0.0;for y in 256:for x in 256:var c=im.get_pixel(x,y);mx=maxf(mx,absf(c.r));o.set_pixel(x,y,Color(.5+c.r*3,.5+c.r*3,.5+c.r*3));o.set_pixel(x+256,y,Color(c.b,c.b,c.b))
			o.save_png("/home/claude/fotos/%s_s%d.png"%[nome,ms.find(m)]);print("[e] maior ",mx," viva ",J.agt.viva," est ",J.agt.est.size())
