extends Node3D
const ENT=Vector3(646.4279351342499,2.299999952316284,25.19057837428948);const AZ=2.188001306027475
var cam:=Camera3D.new();var sol:=DirectionalLight3D.new();var P:=Pessoa.new();var mar:=MeshInstance3D.new();var ceu:=MeshInstance3D.new();var muro:=MeshInstance3D.new();var nuv:=MultiMeshInstance3D.new();var pe:=MultiMeshInstance3D.new()
var cena={};var M:Mundo;var mundos={};var estado:="";var uT:=0.0
var pos:=Vector3.ZERO;var yaw:=3.14;var vel:=0.0;var vy:=0.0;var chao:=true;var nada:=false;var passo:=0.0;var ar:=0.0;var pouso:=0.0;var golpe:=-1.0;var pega:=-1.0;var fn:=0.0;var tid:=0.0;var gir:=0.0
var cy:=3.14;var cp:=.42;var cDz:=10.5;var cD:=10.5;var alv:=Vector3.ZERO;var giro:=0.0;var olhou:=0.0
var ui:Interface;var args={}
var livre:=Rect2(0,300,360,156);var sn:Sons;var its:=[];var pePasso:=0;var emNada:=false
var cfg={"q":1,"s":-1,"nit":1,"aa":true,"re":true,"fps":true,"lim":false,"som":true}
var cel:=false;var junta:=false;var carr:=false;var pronto={};var solR:=DirectionalLight3D.new();var esp:=SubViewport.new();var camR:=Camera3D.new();var espN:=0;var sombra:=true
func mi(n:MeshInstance3D,m:String)->void:
	n.mesh=load("res://g/%s.res"%m);n.material_override=load("res://g/%s.tres"%m) if not m.begins_with("mar") else null;n.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;add_child(n)
func _ready()->void:
	for a in OS.get_cmdline_user_args():
		var k=a.split("=");args[k[0]]=k[1] if k.size()>1 else "1"
	DisplayServer.window_set_vsync_mode(DisplayServer.VSYNC_DISABLED);cel=OS.has_feature("mobile")or args.has("cel");var pl=RenderingServer.get_video_adapter_name();junta=not cel and(pl.contains("Intel")and not pl.contains("Arc")or pl.contains("Radeon(TM)")or pl.contains("Vega "))
	var c_=JSON.parse_string(FileAccess.get_file_as_string("user://ajustes.json")) if FileAccess.file_exists("user://ajustes.json") and not args.has("foto") and not args.has("dedos") else null
	if c_ is Dictionary:
		for k in cfg:if c_.has(k):cfg[k]=int(c_[k]) if cfg[k] is int else bool(c_[k])
	for k in["q","s","nit"]:if args.has(k):cfg[k]=int(args[k])
	for k in["aa","re","fps"]:if args.has(k):cfg[k]=args[k]=="1"
	var we=WorldEnvironment.new();var e=Environment.new();e.background_mode=Environment.BG_COLOR;e.background_color=Color(.0800216,.3168721,.2726103).linear_to_srgb();e.ambient_light_source=Environment.AMBIENT_SOURCE_DISABLED;e.reflected_light_source=Environment.REFLECTION_SOURCE_DISABLED;e.tonemap_mode=Environment.TONE_MAPPER_LINEAR;we.environment=e;add_child(we)
	sol.layers=1;sol.directional_shadow_mode=DirectionalLight3D.SHADOW_ORTHOGONAL;sol.directional_shadow_fade_start=.92;sol.shadow_bias=.1;sol.shadow_normal_bias=1.4;sol.light_specular=0;add_child(sol)
	sol.look_at_from_position(Vector3(-0.2058135257,0.8949894607,-0.3957709664)*100,Vector3.ZERO)
	# o reflexo da Alta: a cena vista de baixo do nível do mar, em metade da resolução, com um sol que não refaz a sombra
	solR.layers=2;solR.light_specular=0;solR.shadow_enabled=false;add_child(solR);solR.global_transform=sol.global_transform
	esp.transparent_bg=true;esp.render_target_update_mode=SubViewport.UPDATE_DISABLED;esp.size=Vector2i(64,64);esp.positional_shadow_atlas_size=0;add_child(esp);esp.world_3d=get_viewport().find_world_3d();esp.add_child(camR);camR.cull_mask=2;camR.current=true;var er:Environment=e.duplicate();er.background_color=Color(0,0,0);camR.environment=er
	add_child(cam);cam.near=.2;cam.far=1800;cam.cull_mask=1;cam.current=true
	mi(mar,"marM" if cel else "marP");mar.layers=1;mi(ceu,"ceu");mi(muro,"muro");nuv.multimesh=load("res://g/nuvens.res");nuv.material_override=load("res://g/nuvem.tres");nuv.cast_shadow=0;add_child(nuv);pe_novo()
	add_child(P);sn=Sons.new();add_child(sn);add_child(ui_novo());await vai(args.get("modo","ini"))
	if args.has("zoom"):cDz=float(args.zoom);cD=cDz
	if args.has("cy"):cy=float(args.cy)
	if args.has("x"):pos.x=float(args.x);pos.z=float(args.z);pos.y=M.chao(pos.x,pos.z);yaw=cy
	if args.has("corre"):ui.joy=Vector2(0,1)
	if args.has("seg"):SEG=float(args.seg)
	if args.has("dedos"):dedos()
	if args.has("gira"):gira()
	if args.has("cpu"):mede_cpu()
	if args.has("sem"):
		match args.sem:
			"nuv":nuv.visible=false
			"ceu":ceu.visible=false
			"muro":muro.visible=false
			"mar":mar.visible=false
	if args.has("tela"):
		match args.tela:
			"carr":ui.cg.abre("Preparando a qualidade Média");ui.cg.poe(.62);ui.pai.visible=false;ui.med.visible=false;ui.cg.k=.62
			"cfg":ui.pn.abre("cfg")
			"res":ui.pn.res=[{"n":"Leve","m":120,"p":97,"x":14},{"n":"Média","m":118,"p":84,"x":19},{"n":"Alta","m":71,"p":52,"x":31}];ui.pn.rodape=sobre()+" Tela de 120 Hz: a média não passa disso.";ui.pn.abre("res")
			"tst":tst={"t":4.0,"l":PackedFloat32Array(),"on":false,"q":1};ui.med.queue_redraw()
	if args.has("foto"):foto()
func pe_novo()->void:
	var mm=MultiMesh.new();mm.transform_format=MultiMesh.TRANSFORM_3D;mm.use_colors=true;mm.mesh=load("res://g/quad.res");mm.instance_count=1;mm.set_instance_transform(0,Transform3D.IDENTITY);mm.set_instance_color(0,Color(1,1,1,.42));pe.multimesh=mm;pe.material_override=load("res://g/mancha.tres");pe.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;add_child(pe)
func ui_novo()->Interface:
	ui=Interface.new();ui.jogo=self;return ui
# ───────── ajustes: os mesmos do menu do jogo
func guarda()->void:
	var f=FileAccess.open("user://ajustes.json",FileAccess.WRITE);if f:f.store_string(JSON.stringify(cfg))
func nsom()->int:return cfg.q if cfg.s<0 else cfg.s
func muda(k:String,v)->void:
	if k=="q":
		if v==cfg.q:return
		cfg.q=v;cfg.s=-1;guarda();await vai(estado);ui.pn.monta();return
	if k=="s":cfg.s=-1 if v==cfg.q else v
	else:cfg[k]=v
	guarda();ajusta();ui.mede();ui.zera();ui.pn.monta()
func ajusta()->void:
	Engine.max_fps=60 if cfg.lim else 0;AudioServer.set_bus_mute(0,not cfg.som);get_viewport().msaa_3d=Viewport.MSAA_4X if cfg.aa else Viewport.MSAA_DISABLED
	var s=nsom();sombra=s>0;sol.shadow_enabled=sombra;RenderingServer.directional_shadow_atlas_set_size([512,1024 if cel else 2048,2048 if cel or junta else 4096][s],true);RenderingServer.directional_soft_shadow_filter_set_quality(RenderingServer.SHADOW_QUALITY_SOFT_LOW if s==2 else RenderingServer.SHADOW_QUALITY_HARD)
	sol.directional_shadow_max_distance=([46,46,56] if cel else[56,56,74])[s]
	if cena.has(estado):
		for n in cena[estado].get_children():
			if n is GeometryInstance3D and n.cast_shadow==GeometryInstance3D.SHADOW_CASTING_SETTING_SHADOWS_ONLY:n.visible=sombra
			elif n.name.begins_with("manchasS"):n.visible=sombra
			elif n.name.begins_with("manchasL"):n.visible=not sombra
	for m in["alta","alta0","baixa","moita"]:pass
	(mar.material_override as ShaderMaterial).set_shader_parameter("uRl",0.0);espN=0
func sobre()->String:
	var v=get_viewport().get_visible_rect().size*ui.esm;return "Desenhando em %d x %d. %s."%[roundi(v.x),roundi(v.y),RenderingServer.get_video_adapter_name()]
# distâncias em que cada coisa troca de modelo e some: as contas de enquadra(), do jogo
func pxd()->float:
	var h=get_viewport().get_visible_rect().size.y*ui.esm;var f=70.0 if ui.LW<ui.LH else 58.0;return h/(2.0*tan(deg_to_rad(f/2)))/(1080.0/(2.0*tan(deg_to_rad(29.0))))
func lod(todos:=false)->void:
	if not cena.has(estado):return
	var Q=cfg.q;var ec=Q>1 and(cel or junta);var px=pxd();var fQ=clampf(get_viewport().get_visible_rect().size.y*ui.esm/1060.0,.65,1.0) if Q>1 and not ec else 1.0;var fm=(clampf(px/.96,.6,1.0) if cel else clampf(px/.78,.6,1.35)) if ec else 1.0;var perto=[15.0,26.0 if cel else 38.0,70.0 if cel else 100.0][Q];var gd=[34.0,50.0 if cel else 70.0,70.0 if cel else 95.0][Q]
	var D=minf(perto,38.0*maxf(.45,px)) if Q==1 else perto;var I=1e9;var fr=[[.592,.4556,.465],[.65,.5,.51]]
	var T={"capim":[(8.0 if ec else 12.0*fQ) if Q>1 else 6.0 if cel else 9.0,20.0 if ec else 30.0*fQ,gd],"flor":[(10.0 if ec else 15.0*fQ) if Q>1 else I,I,gd],"enf":[(8.0 if ec else 12.0*fQ) if Q>1 else 6.0 if cel else 9.0,I,gd],"arbusto":[I if Q==0 else(18.0 if ec else 26.0*fQ) if Q>1 else minf(20,D*.7),38.0 if ec else 55.0*fQ,64.0 if Q==0 else 92.0],"mao":[(8.0 if ec else 14.0*fQ) if Q>1 else I,I,70.0 if Q==0 else 95.0],"pedra":[(14.0 if ec else 24.0*fQ) if Q>1 else I,I,170.0],"arv":[(12.0 if ec else 20.0*fQ) if Q>1 else D,I,I]}
	for n in cena[estado].get_children():
		if not n.has_meta("lo"):continue
		var o=n.get_meta("lo");var t=T.get(o[0],T.enf);var a=t[0]*fm;var b=t[1]*fm;var c=t[2];var de=0.0;var ate=c
		if o[1]==0:ate=minf(a,c)
		elif o[1]==1:de=a;ate=minf(b,c)
		elif o[1]==2:de=b
		if o[0]!="arv" and ate>=c and c<I:ate=c+9.0
		if n.cast_shadow==GeometryInstance3D.SHADOW_CASTING_SETTING_SHADOWS_ONLY:de=0;ate=45.0
		elif de<ate:n.visible=true
		else:n.visible=false
		n.visibility_range_begin=0.0 if todos else de;n.visibility_range_end=0.0 if todos or ate>=1e8 else ate
		if o[2]>0 and cel:n.multimesh.visible_instance_count=ceili(n.multimesh.instance_count*fr[o[2]-1][Q])
	(load("res://g/baixa_%d.tres"%Q) as ShaderMaterial).set_shader_parameter("gd",gd)
	if Q==2:
		(load("res://g/pedra_2.tres") as ShaderMaterial).set_shader_parameter("lr_",14.0 if cel else 24.0)
		for b in 3:(load("res://g/chao%d_2.tres"%b) as ShaderMaterial).set_shader_parameter("lr_",12.0 if cel else 20.0)
# ───────── carregamento: tudo é lido e desenhado uma vez atrás da tela de carregar, para nada ser preparado no meio do jogo
var UN=["Leve","Média","Alta"]
func vai(m:String)->void:
	if carr:return
	var Q=int(cfg.q);var ch=m+str(Q);var q=func(n):for i in n:await get_tree().process_frame
	if pronto.has(ch):poe_cena(m);return
	carr=true;ui.cg.abre("Preparando a qualidade "+UN[Q] if m!="ini" or estado!="" else "Abrindo o jogo");ui.pai.visible=false;ui.med.visible=false;await q.call(4)
	if cena.has(estado):remove_child(cena[estado])
	for k in cena.keys():
		var e=pronto.get(k+"q",-1)
		if e!=Q:cena[k].queue_free();cena.erase(k);pronto.erase(k+str(e))
	var L=["res://g/%s%d.scn"%[m,Q],"res://g/uH_%s.res"%m,"res://g/mar_%d.tres"%Q,"res://g/pes%d0.res"%Q,"res://g/pes%d1.res"%Q,"res://g/pessoa_%d.tres"%Q]
	for l in L:ResourceLoader.load_threaded_request(l)
	var n=0.0
	while n<L.size():
		n=0
		for l in L:
			var pr=[];var st=ResourceLoader.load_threaded_get_status(l,pr);n+=1.0 if st!=ResourceLoader.THREAD_LOAD_IN_PROGRESS else pr[0]*.99
		ui.cg.poe(.03+.5*n/L.size());await get_tree().process_frame
	var G=[];for l in L:G.append(ResourceLoader.load_threaded_get(l))
	cena[m]=G[0].instantiate();pronto[m+"q"]=Q;ui.cg.poe(.58);await q.call(1)
	if not mundos.has(m):mundos[m]=Mundo.new();mundos[m].MH=115.2 if cel else 135.2;mundos[m].dados(m)
	mar.material_override=G[2];G[2].set_shader_parameter("uMH",115.2 if cel else 135.2);P.veste(G[3],G[4],G[5]);nuv.multimesh.visible_instance_count=[18,34,46][Q]
	ui.cg.poe(.62);await q.call(1);poe_cena(m);lod(true);ui.cg.poe(.66)
	# olha para todos os lados, com todos os modelos à mostra: a placa prepara materiais, malhas e sombras agora
	var o=Vector3(640,5,27.5) if m=="jogo" else ENT+Vector3(0,1.5,0);cam.set_perspective(80,.2,1800);var smd=sol.directional_shadow_max_distance
	for i in 8:
		var a=i*PI/4;cam.position=o+(Vector3(0,5,0) if i%2 else Vector3.ZERO);cam.look_at(cam.position+Vector3(sin(a),-.18,cos(a)));reflexo(true);ui.cg.poe(.68+.03*i);await q.call(1)
	if ui.pn.modo=="teste" or ui.pn.modo=="cfg":ui.pn.visible=true
	lod();pronto[ch]=true;sol.directional_shadow_max_distance=smd;poe_cena(m);carr=false;ui.cg.poe(1.0);await q.call(12);ui.pai.visible=true;ui.med.visible=true;ui.zera();ui.cg.fecha()
func poe_cena(m:String)->void:
	if cena.has(estado) and cena[estado].is_inside_tree():remove_child(cena[estado])
	estado=m;add_child(cena[m]);M=mundos[m];ajusta();if not carr:lod()
	var mt:ShaderMaterial=mar.material_override;mt.set_shader_parameter("uH",load("res://g/uH_%s.res"%m));mt.set_shader_parameter("uMa",Vector4(.82,0,0,1))
	var l=M.isl.duplicate();l.sort_custom(func(a,b):return Vector2(a[0]-640,a[1]-25).length()<Vector2(b[0]-640,b[1]-25).length());var A=PackedVector4Array();var B=PackedVector4Array();var C=PackedVector4Array()
	for i in 4:
		if i<l.size():
			var f=l[i][2];A.append(Vector4(l[i][0],l[i][1],f[0],1));B.append(Vector4(f[1],f[2],f[3],f[4]));C.append(Vector4(f[5],f[6],0,0))
		else:A.append(Vector4(1e5,1e5,0,0));B.append(Vector4.ZERO);C.append(Vector4.ZERO)
	mt.set_shader_parameter("uIA",A);mt.set_shader_parameter("uIB",B);mt.set_shader_parameter("uIC",C);mar.position.x=-9999
	if m=="ini":P.position=ENT;P.rotation=Vector3(0,AZ-.12,0);pe.visible=false
	else:
		pos=Vector3(640,2.29,27.5);yaw=3.14;cy=3.14;cp=.42;cDz=10.5;cD=10.5;vel=0;vy=0;chao=true;nada=false;alv=pos+Vector3(0,1.45,0);pe.visible=true
	its=[];ui.gr=0
	if m=="jogo":
		var g={}
		for n in cena[m].get_children():
			if n.name.begins_with("graveto_")or n.name.begins_with("pedrinha_"):
				var mm=(n as MultiMeshInstance3D).multimesh
				if not n.has_meta("b"):n.set_meta("b",mm.buffer)
				mm.buffer=n.get_meta("b");var k=n.name.get_slice("_n",0)
				if not g.has(k):g[k]=[];for i in mm.instance_count:g[k].append([[],n.position+mm.get_instance_transform(i).origin,n.name.begins_with("graveto"),i,true])
				for i in g[k]:i[0].append(mm)
		for k in g:its.append_array(g[k])
	ui.tela(m)
# ───────── reflexo da Alta
func reflexo(ja:=false)->void:
	var mt:ShaderMaterial=mar.material_override;var on=cfg.q==2 and cfg.re
	if not on:
		if esp.render_target_update_mode!=SubViewport.UPDATE_DISABLED:esp.render_target_update_mode=SubViewport.UPDATE_DISABLED;mt.set_shader_parameter("uRl",0.0)
		return
	var v=get_viewport().get_visible_rect().size*ui.esm*.5;var tm=Vector2i(maxi(64,roundi(v.x)),maxi(64,roundi(v.y)));if esp.size!=tm:esp.size=tm;ja=true
	espN+=1
	if (cel or junta)and espN%2 and not ja and espN>2:return      # como no jogo: no celular a imagem do reflexo é refeita um quadro sim, outro não
	if espN<2:mt.set_shader_parameter("uR",esp.get_texture())
	var f=-cam.global_basis.z;var p=cam.global_position;camR.position=Vector3(p.x,-p.y,p.z);camR.look_at(camR.position+Vector3(f.x,-f.y,f.z));var o=cam.frustum_offset
	if cam.projection==Camera3D.PROJECTION_FRUSTUM:camR.set_frustum(cam.size,Vector2(o.x,-o.y),cam.near,cam.far)
	else:camR.set_perspective(cam.fov,cam.near,cam.far)
	var V=camR.global_transform.affine_inverse();var pr=camR.get_camera_projection()
	mt.set_shader_parameter("uRM",Projection(Vector4(.5,0,0,0),Vector4(0,.5,0,0),Vector4(0,0,.5,0),Vector4(.5,.5,.5,1))*pr*Projection(V));mt.set_shader_parameter("uRl",1.0);esp.render_target_update_mode=SubViewport.UPDATE_ONCE
# ───────── teste de FPS: corre em volta da ilha girando a câmera, o mesmo tempo em cada qualidade
var SEG:=10.0
var tst=null
func teste_fps()->void:
	if tst!=null or carr:return
	var era=cfg.duplicate();var de=estado;var R_=[];tst={"t":0.0,"l":PackedFloat32Array(),"on":false,"q":0};ui.pn.abre("");Engine.max_fps=0;ui.pn.res=[]
	for q in 3:
		if tst==null:break
		tst.q=q;tst.on=false;cfg.q=q;cfg.s=-1;cfg.re=true;cfg.lim=false;if estado!="jogo" or not pronto.has("jogo%d"%q):await vai("jogo")
		else:poe_cena("jogo")
		if tst==null:break
		pos=Vector3(640,M.chao(640,37),37);tst.t=0.0;tst.l=PackedFloat32Array();await get_tree().create_timer(1.6).timeout
		if tst==null:break
		tst.on=true
		while tst!=null and tst.t<SEG:await get_tree().process_frame
		if tst==null:break
		var l:PackedFloat32Array=tst.l;l.sort();var s=0.0;for v in l:s+=v
		var n=maxi(1,int(l.size()*.01));var p=0.0;for i in n:p+=l[l.size()-1-i]
		R_.append({"n":UN[q],"m":roundi(l.size()/s),"p":roundi(n/p),"x":roundi(l[l.size()-1]*1000)})
	var ok=tst!=null;tst=null;cfg=era;ui.joy=Vector2.ZERO;var h=DisplayServer.screen_get_refresh_rate()
	if ok:ui.pn.res=R_;ui.pn.rodape=sobre()+(" Tela de %d Hz: a média não passa disso."%roundi(h) if h>0 and(cel or OS.has_feature("mobile")) else "")
	await vai(de)
	if ok:ui.pn.abre("res")
func roda_teste(dt:float)->void:
	if tst==null or estado!="jogo":return
	if tst.on:tst.t+=dt;tst.l.append(dt)
	var a=atan2(pos.x-640,pos.z-25);var r=Vector2(pos.x-640,pos.z-25).length();var d=a+PI/2+clampf((23.0-r)*-.06,-.7,.7);cy+=dif(cy,d+sin(tst.t*1.1)*1.5)*(1-exp(-dt*2.2));var e=dif(cy,d);ui.joy=Vector2(-sin(e),cos(e));cp=.32+.14*sin(tst.t*.8);olhou=1
	ui.med.queue_redraw()
func _process(dt:float)->void:
	uT=fmod(uT+dt,3600.0);RenderingServer.global_shader_parameter_set("g_t",uT);if M==null:return
	if carr:mar_ceu();return
	roda_teste(dt);dt=minf(dt,.05)
	if estado=="ini":cam_ini(dt);sn.ambiente(.45,dt)
	else:
		anda(dt);pose(dt);camera(dt)
	mar_ceu();reflexo()
	venta();RenderingServer.global_shader_parameter_set("g_pl",Vector4(P.position.x,P.position.y,P.position.z,vel) if estado!="ini" else Vector4(0,-99,0,0));RenderingServer.global_shader_parameter_set("g_vt",Vector4(-.1035,-.9946,sin(yaw),cos(yaw)))
func mar_ceu()->void:
	var c=cam.position;var q=7.2 if cel else 5.2;var cx=roundf(c.x/q)*q;var cz=roundf(c.z/q)*q
	if mar.position.x!=cx or mar.position.z!=cz:
		mar.position=Vector3(cx,0,cz);(mar.material_override as ShaderMaterial).set_shader_parameter("uC",Vector2(cx,cz));M.c=Vector2(cx,cz)
	ceu.position=c;(nuv.material_override as ShaderMaterial).set_shader_parameter("pos",Vector3(c.x*.8+sin(uT*.004)*90,0,c.z*.8))
# de tempos em tempos passa uma rajada de vento, que mexe o capim, as copas e a água
var rk:=-1;var ro:=0.0
func venta()->void:
	var k=int(uT/34.0);var s=uT-k*34.0-5.0;var w=0.0
	if estado=="jogo" and s>0 and s<17:
		if k!=rk:rk=k;ro=cam.position.x*-.1035+cam.position.z*-.9946-95.0
		w=.8
	RenderingServer.global_shader_parameter_set("g_rj",Vector4(-.1035,-.9946,ro+13.5*s,w))
func cam_ini(dt:float)->void:
	if not ui.arr:gir*=1.0-minf(1.0,dt*.5)
	P.rotation=Vector3(0,AZ+gir-.12,0);tid+=dt;P.amostra("parado",tid/17.0);P.poe(1.0)
	var W=ui.LW;var H=ui.LH;var F=36.0;var k=2.0*tan(deg_to_rad(F/2));var ep=W<H*1.05;var r=livre;var px=minf(r.size.y*(.96 if ep else .6),r.size.x*(.95 if ep else .9));var D=clampf(1.9*H/(k*maxf(60,px)),3.4,14);var a=AZ+sin(uT*.17)*.09;var p=ENT
	var X=p.x+sin(a)*D;var Z=p.z+cos(a)*D;cam.position=Vector3(X,maxf(p.y+1.25+D*.03,M.alt(X,Z)+.6),Z);cam.look_at(Vector3(p.x,p.y+1,p.z))
	var cx=r.position.x+r.size.x/2;var cy_=r.position.y+r.size.y*(.5 if ep else .62);var s=2*cam.near*tan(deg_to_rad(F/2));cam.set_frustum(s,Vector2((W/2-cx)/H*s,(cy_-H/2)/H*s),.2,1800)
static func dif(a:float,b:float)->float:return wrapf(b-a,-PI,PI)
static func firme(k:float,dt:float)->float:return k*dt/(1.0+k*dt)
func anda(dt:float)->void:
	var j=ui.joy;var kf=(1.0 if Input.is_physical_key_pressed(KEY_W)or Input.is_physical_key_pressed(KEY_UP)else 0.0)-(1.0 if Input.is_physical_key_pressed(KEY_S)or Input.is_physical_key_pressed(KEY_DOWN)else 0.0);var ks=(1.0 if Input.is_physical_key_pressed(KEY_D)else 0.0)-(1.0 if Input.is_physical_key_pressed(KEY_A)else 0.0)
	cy-=((1.0 if Input.is_physical_key_pressed(KEY_RIGHT)else 0.0)-(1.0 if Input.is_physical_key_pressed(KEY_LEFT)else 0.0))*dt*2.2
	var f=kf+j.y;var s=ks+j.x;if args.has("anda"):f=1.0
	var l=sqrt(f*f+s*s);var fx=sin(cy);var fz=cos(cy);var mx=fx*f-fz*s;var mz=fz*f+fx*s;var cor=Input.is_physical_key_pressed(KEY_SHIFT)or j.length()>.86
	var v=((4.3 if cor else 2.6) if nada else(6.3 if cor else 4.0))*minf(1,l)*(.45 if golpe>=0 or pega>=0 else 1.0) if l>.1 else 0.0;vel=lerpf(vel,v,1-exp(-dt*12))
	if l>.1:
		yaw+=dif(yaw,atan2(mx,mz))*(1-exp(-dt*13));var st=vel*dt;var h=sqrt(mx*mx+mz*mz);var ux=mx/h;var uz=mz/h
		var pode=func(x,z):var q=M.chao(x,z);return q-pos.y<(1.35 if M.no_pier(x,z) else .55+st*1.6)
		if pode.call(pos.x+ux*st,pos.z+uz*st):pos.x+=ux*st;pos.z+=uz*st
		elif pode.call(pos.x+ux*st,pos.z):pos.x+=ux*st*.8
		elif pode.call(pos.x,pos.z+uz*st):pos.z+=uz*st*.8
	for n in M.nos:
		var dx=pos.x-n.x;var dz=pos.z-n.z;var d=dx*dx+dz*dz
		if d<n.y*n.y and d>1e-6:d=sqrt(d);pos.x=n.x+dx/d*n.y;pos.z=n.z+dz/d*n.y
	var b=Vector2(pos.x-M.X,pos.z-M.Z)
	if b.length()>120:b=b.normalized()*120;pos.x=M.X+b.x;pos.z=M.Z+b.y
	var h=M.chao(pos.x,pos.z);var fundo=h<-.4;var ag=M.onda(pos.x,pos.z,uT,true) if fundo else -99.0;var era=nada;nada=h<ag-1.15 and pos.y<ag+(.8 if era else -.6)
	if nada:pos.y=lerpf(pos.y,M.onda(pos.x,pos.z,uT)-1.12,1-exp(-dt*9));vy=0;chao=false
	else:
		if chao and(Input.is_physical_key_pressed(KEY_SPACE)or ui.pula):vy=6.6;chao=false;som("pula")
		vy-=17*dt;pos.y+=vy*dt
		if pos.y<=h or chao and pos.y-h<.5 and vy<=0:
			if not chao and vy<-3:pouso=.3;som("cai")
			pos.y=maxf(h-.6,lerpf(pos.y,h,1-exp(-dt*22))) if pos.y<h else h;vy=0;chao=true
		else:chao=pos.y-h<.05
	ui.pula=false
func pose(dt:float)->void:
	var pn=int(floor(passo/PI));passo+=dt*P.cadencia(vel);if chao and vel>.8 and int(floor(passo/PI))!=pn:som("passo_"+piso(),.7+vel*.08)
	if nada!=emNada:emNada=nada;if nada:som("agua")
	sn.ambiente(1.0-.8*Mundo.ss(.7,4.2,M.alt(pos.x,pos.z)),dt);tid+=dt;ar=0.0 if chao or nada else ar+dt
	P.rotation=Vector3(0,yaw,0);P.position=pos;pe.visible=chao
	if nada:
		var k=Mundo.ss(.3,1.2,vel);var c=Mundo.ss(3,3.7,vel);fn=fposmod(fn+dt*lerpf(.52,lerpf(.60,.86,c),k),1.0);P.amostra("boia",fn);P.mistura("nada",fn,k);P.mistura("crawl",fn,c)
		var s=sin(yaw);var C=cos(yaw);var w=M.onda(pos.x,pos.z,uT);var on=atan2(M.onda(pos.x+s*.7,pos.z+C*.7,uT)-M.onda(pos.x-s*.7,pos.z-C*.7,uT),1.4);var L=lerpf(.10,lerpf(1.33,1.45,c),k)-on*.85*k;var h=w+lerpf(-.455+.035*sin(fn*4*PI),lerpf(-.215+.075*sin(TAU*(fn-.18)),-.135,c),k)
		P.basis=Basis.from_euler(Vector3(L,yaw,0),EULER_ORDER_YXZ);P.position=Vector3(pos.x-s*.84*sin(L)*lerpf(.3,1,k),h-.84*cos(L),pos.z-C*.84*sin(L)*lerpf(.3,1,k));P.poe(firme(30,dt));return
	var f=passo/TAU;P.amostra("parado",tid/17.0)
	if ar>.05:P.amostra("salto",clampf((6.6-vy)/15.6,0,1),false)
	elif vel>.05:
		P.mistura("devagar",f,Mundo.ss(.05,1.2,vel));P.mistura("anda",f,Mundo.ss(2.2,3.8,vel));P.mistura("corre",f,Mundo.ss(4.2,6.2,vel))
	if golpe>=0:
		golpe+=dt/.45;P.mistura("soco",golpe,1.0-Mundo.ss(1.0,3.5,vel)*.5,false);if golpe>=1:golpe=-1
	if pega>=0:
		pega+=dt/.7;P.mistura("pega",pega,1.0,false);if pega>=1:pega=-1
	if pouso>0:pouso=maxf(0,pouso-dt);P._h.y-=sin(PI*pow(pouso/.3,.6))*.12
	P.poe(firme(52.0 if golpe>=0 else lerpf(44,78,Mundo.ss(2,8,vel)) if vel>1 else 30.0,dt))
	if sombra:pe.transform=encosto(pos.x,pos.z,.42);pe.multimesh.set_instance_color(0,Color(1,1,1,.42))
	else:mancha_leve()
func mancha_leve()->void:
	# a sombra simples da Leve: puxada para o lado contrário do sol e mais fraca no pulo
	var al=maxf(0,pos.y-M.chao(pos.x,pos.z));var r=.52+al*.1;var d=.22*.415;var a=1+.22*.415*.3/r;var U=Vector2(.4614,.8872);var X=pos.x+U.x*d;var Z=pos.z+U.y*d;var y=M.chao(pos.x,pos.z);var gx=(M.alt(pos.x+.7,pos.z)-M.alt(pos.x-.7,pos.z))/1.4;var gz=(M.alt(pos.x,pos.z+.7)-M.alt(pos.x,pos.z-.7))/1.4
	if M.no_pier(pos.x,pos.z):gx=0;gz=0
	pe.visible=not nada;pe.multimesh.set_instance_color(0,Color(1,1,1,.62/(1+al*1.2)));pe.transform=Transform3D(Vector3(U.x*r*a,(gx*U.x+gz*U.y)*r*a,U.y*r*a),Vector3(0,1,0),Vector3(-U.y*r,(-gx*U.y+gz*U.x)*r,U.x*r),Vector3(X,y+gx*(X-pos.x)+gz*(Z-pos.z)+.045,Z))
func encosto(x:float,z:float,r:float)->Transform3D:
	var gx=(M.alt(x+.7,z)-M.alt(x-.7,z))/1.4;var gz=(M.alt(x,z+.7)-M.alt(x,z-.7))/1.4
	if M.no_pier(x,z):gx=0;gz=0
	return Transform3D(Vector3(r,gx*r,0),Vector3(0,1,0),Vector3(0,gz*r,r),Vector3(x,pos.y+.045,z))
func olha(d:Vector2,q:float)->void:cy-=d.x*.0027*q;cp=clampf(cp+d.y*.0022*q,-.12,1.25);olhou=1.6
func camera(dt:float)->void:
	if ui.toque:
		var q=sin(dif(cy,yaw))*1.05*minf(1,vel/4.0) if olhou<=0 and vel>1 and golpe<0 else 0.0;giro=lerpf(giro,q,firme(5,dt));if absf(giro)>.002:cy+=giro*dt
	olhou-=dt;cD=lerpf(cD,cDz,1-exp(-dt*4));var y=pos.y+(1.25 if nada else 1.45);alv=alv.lerp(Vector3(pos.x,y,pos.z),firme(24,dt));var d=cD
	var em=func(q):return Vector3(alv.x-sin(cy)*cos(cp)*q,alv.y+sin(cp)*q,alv.z-cos(cy)*cos(cp)*q)
	var r=1.5
	while r<=cD:
		var a=em.call(r)
		if M.alt(a.x,a.z)>a.y-.35:d=maxf(1.6,r-.6);break
		r+=.7
	var p=em.call(d);p.y=maxf(p.y,maxf(M.alt(p.x,p.z)+.4,.55))
	if nada:p.y=maxf(p.y,M.onda(p.x,p.z,uT)+.55)
	cam.position=p;cam.look_at(Vector3(alv.x,alv.y+.35*minf(1,d/2),alv.z));cam.set_perspective(70.0 if ui.LW<ui.LH else 58.0,.2,1800)
func som(k:String,v:=1.0)->void:sn.toca(k,v)
func piso()->String:
	if M.no_pier(pos.x,pos.z)and pos.y>.9:return "madeira"
	var h=M.alt(pos.x,pos.z);return "agua" if h<.12 else "areia" if h<1.3 else "grama"
func bate()->void:
	if estado!="jogo" or golpe>=0 or nada:return
	golpe=0;pega=-1;som("golpe_leve")
func item_perto():
	if nada or pega>=0:return null
	var m=null;var d=1.75
	for i in its:
		if i[4]:
			var q=Vector2(i[1].x-pos.x,i[1].z-pos.z).length();if q<d:d=q;m=i
	return m
func pega_item()->void:
	if estado!="jogo":return
	var i=item_perto();if i==null or golpe>=0:return
	pega=0;yaw=atan2(i[1].x-pos.x,i[1].z-pos.z);await get_tree().create_timer(.32).timeout
	if estado!="jogo":return
	i[4]=false;for mm in i[0]:mm.set_instance_transform(i[3],Transform3D(Basis.from_scale(Vector3.ONE*1e-4),Vector3(0,-50,0)));som("pega")
	if i[2]and ui.gr<6:
		ui.gr+=1;ui.pai.queue_redraw()
		if ui.gr==6:som("meta");ui.avisa("Passo feito! O teste termina aqui")
func mede_cpu()->void:
	await get_tree().create_timer(1.0).timeout
	var a=Time.get_ticks_usec();for i in 300:_process(.0166)
	var b=Time.get_ticks_usec();for i in 300:pose(.0166)
	var c=Time.get_ticks_usec();for i in 300:M.onda(700,25,uT)
	var d=Time.get_ticks_usec();print("quadro ",(b-a)/300.0," us; pose ",(c-b)/300.0," onda ",(d-c)/300.0);get_tree().quit()
func dedos()->void:
	var T=func(id,p,on):var e=InputEventScreenTouch.new();e.index=id;e.position=p*ui.esc;e.pressed=on;Input.parse_input_event(e)
	var A=func(id,p,r):var e=InputEventScreenDrag.new();e.index=id;e.position=p*ui.esc;e.relative=r*ui.esc;Input.parse_input_event(e)
	var q=func(n):for i in n:await get_tree().process_frame
	await q.call(5);var c=ui.E.jogar.r.get_center();T.call(0,c,true);await q.call(3);T.call(0,c,false);await q.call(3);print("carregando ",carr);while carr:await get_tree().process_frame
	await q.call(5);print("estado ",estado," tela ",ui.tl," itens ",its.size())
	var j=ui.E.joy.r.get_center();var p0=pos;T.call(0,j,true);A.call(0,j+Vector2(0,-60),Vector2(0,-60));await q.call(20);T.call(1,Vector2(ui.LW*.55,ui.LH*.5),true);A.call(1,Vector2(ui.LW*.55-60,ui.LH*.5),Vector2(-60,0));var c0=cy;await q.call(3);print("andou ",pos.distance_to(p0)," vel ",vel," camera girou ",cy-c0)
	var b=ui.E.bPula.r.get_center();T.call(2,b,true);await q.call(4);print("pulo y ",pos.y-M.chao(pos.x,pos.z)," chao ",chao," joy ",ui.joy);T.call(2,b,false);T.call(1,Vector2(0,0),false);T.call(0,j,false);await q.call(60);print("parou ",vel," joy ",ui.joy)
	b=ui.E.bBate.r.get_center();T.call(0,b,true);await q.call(3);print("golpe ",golpe);T.call(0,b,false);await q.call(60)
	for k in its:
		if k[2]and k[4]:
			pos=k[1]+Vector3(0,0,.8);pos.y=M.chao(pos.x,pos.z);await q.call(3);b=ui.E.bInt.r.get_center();var pe_=ui.perto;T.call(0,b,true);await q.call(2);T.call(0,b,false);await q.call(70);print("perto ",pe_," gravetos ",ui.gr)
			if ui.gr>=6:break
	var toca=func(t):
		for o in ui.pn.its:
			if o.get("t","")==t and o.has("f"):
				var p=o.r.get_center()+ui.pn.corpo.position/ui.esc-Vector2(0,ui.pn.rol);T.call(0,p,true);await q.call(2);T.call(0,p,false);await q.call(2);return
		print("não achei ",t)
	var g=ui.E.menuB.r.get_center();T.call(0,g,true);await q.call(2);T.call(0,g,false);await q.call(2);print("menu ",ui.pn.modo," rolagem ",ui.pn.lim)
	await toca.call("Alta");print("troca ",carr," q ",cfg.q);while carr:await get_tree().process_frame
	await q.call(3);print("alta ",pronto.keys()," menu ",ui.pn.modo," sombra ",nsom()," gravetos ",ui.gr);await toca.call("Máxima");print("nit ",cfg.nit," esc ",ui.esm)
	ui.pn.rol=ui.pn.lim;await toca.call("Bordas lisas");print("aa ",cfg.aa," msaa ",get_viewport().msaa_3d);await toca.call("Reflexo na água");await q.call(3);print("reflexo ",cfg.re," ",esp.render_target_update_mode);await toca.call("Limite de 60 fps");print("lim ",Engine.max_fps);await toca.call("Limite de 60 fps");await toca.call("Reflexo na água")
	ui.pn.rol=0;var t0=Time.get_ticks_msec();await toca.call("Fazer o teste de FPS");await q.call(3);print("teste ",tst!=null)
	while tst!=null or carr:await get_tree().process_frame
	await q.call(5);print("fim ",(Time.get_ticks_msec()-t0)/1000.0," s ",ui.pn.modo," ",ui.pn.res," q ",cfg.q," ",estado," ",ui.pn.rodape);await toca.call("Copiar resultado");print(DisplayServer.clipboard_get());await toca.call("Fechar");print("menu [",ui.pn.modo,"]")
	g=ui.E.menuB.r.get_center();T.call(0,g,true);await q.call(2);T.call(0,g,false);await q.call(2);ui.pn.rol=ui.pn.lim;await toca.call("Tela inicial");while carr:await get_tree().process_frame
	await q.call(3);print("estado ",estado);get_tree().quit()
func gira()->void:
	for k in 60:await get_tree().process_frame
	for v in 3:
		var l=[]
		for i in 40:cy+=TAU/40;var a=Time.get_ticks_usec();await get_tree().process_frame;l.append((Time.get_ticks_usec()-a)/1000.0)
		var o=l.duplicate();o.sort();print("volta ",v+1," mediana ",snappedf(o[20],.1)," maior ",snappedf(o[39],.1)," segundo ",snappedf(o[38],.1))
	get_tree().quit()
func foto()->void:
	RenderingServer.render_loop_enabled=false
	if args.has("tela"):ui.cg.visible=args.tela=="carr"
	for i in int(args.get("n","60")):await get_tree().process_frame
	RenderingServer.render_loop_enabled=true
	for i in 4:await get_tree().process_frame
	await RenderingServer.frame_post_draw
	get_viewport().get_texture().get_image().save_png(args.foto);print("PP ",pos," ",P.position," ",P.rotation," vel ",vel," nada ",nada," ag ",M.onda(pos.x,pos.z,uT));print("draws ",Performance.get_monitor(Performance.RENDER_TOTAL_DRAW_CALLS_IN_FRAME)," tris ",Performance.get_monitor(Performance.RENDER_TOTAL_PRIMITIVES_IN_FRAME)," fps ",Engine.get_frames_per_second());get_tree().quit()
