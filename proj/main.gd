extends Node3D
const ENT=Vector3(646.4279351342499,2.299999952316284,25.19057837428948);const AZ=2.188001306027475
# valor global que o APK antigo ainda não conhece: uma textura não cabe em g/globais.json. Tem que existir antes de o primeiro material ser lido
static func _static_init()->void:
	for n in["g_ceu","g_som"]:
		if not ProjectSettings.has_setting("shader_globals/"+n):RenderingServer.global_shader_parameter_add(n,RenderingServer.GLOBAL_VAR_TYPE_SAMPLER2D,null)
var cam:=Camera3D.new();var sol:=DirectionalLight3D.new();var P:=Pessoa.new();var mar:=MeshInstance3D.new();var ceu:=MeshInstance3D.new();var muro:=MeshInstance3D.new();var nuv:=MultiMeshInstance3D.new();var agt:=Agito.new();var nvs:=Nuvens.new();var pe:=MultiMeshInstance3D.new()
var tro:=Troca.new()      # troca suave entre os modelos das plantas (troca.gd)
var cl:=Clima.new()      # o tempo: chuva, neve, neblina (clima.gd)
var mau:=Tempestade.new()      # a tempestade no mar aberto (tempestade.gd)
var enf:=Enfeites.new()      # o meteoro, o navio fantasma e as faíscas das ilhas de evento (enfeites.gd)
var fa:=Farol.new()      # o farol por dentro
var arb:=Arromba.new()      # arrombar o baú dos outros
var fur:=Furto.new()      # andar furtivo
var sen:=Sente.new();var qd:=Queda.new()      # a pessoa sente o clima (sente.gd)
var dsb:=Desaba.new()      # a parede que cai (desaba.gd)
var au:=Robo.new()      # o botão Auto
var so:=Socorro.new()      # caído e socorro
var cena:Node3D=null;var M:Mundo;var mundos={};var estado:="";var uT:=0.0      # cena: a ilha da tela inicial; no jogo as ilhas moram em il
var pos:=Vector3.ZERO;var yaw:=3.14;var vel:=0.0;var vy:=0.0;var chao:=true;var nada:=false;var passo:=0.0;var ar:=0.0;var pouso:=0.0;var golpe:=-1.0;var pega:=-1.0;var fn:=0.0;var tid:=0.0;var gir:=0.0
var cy:=3.14;var cp:=.42;var cDz:=10.5;var cD:=10.5;var alv:=Vector3.ZERO;var giro:=0.0;var olhou:=0.0
var ui:Interface;var args={}
var livre:=Rect2(0,300,360,156);var sn:Sons;var pePasso:=0;var emNada:=false
var cfg={"q":1,"s":-1,"nit":1,"nv0":0,"nv1":0,"nv2":0,"aa":true,"aaq":4,"re":true,"fps":true,"cmp":false,"dist":100,"ul":false,"nv3":0,"lim":false,"limU":true,"som":true,"sem":true,"dcava":false,"mig":0,"vE":70,"vB":70,"vA":70,"vU":70,"tam":"a"}
var cel:=false;var junta:=false;var carr:=false;var pronto={};var solR:=DirectionalLight3D.new();var esp:=SubViewport.new();var camR:=Camera3D.new();var espN:=0;var sombra:=true
var rd:=Rede.new();var il:=Ilhas.new();var gt:=Gente.new();var gd:=Gado.new();var fr:=Feras.new();var pi:=Piratas.new();var efx:=Efeitos.new();var lt:=Luta.new();var arq:=Arco.new();var psc:=Pesca.new();var px:=Peixes.new();var cn:=Canhao.new();var nf:=Naufragio.new();var nm:=Mercante.new();var mp:=Mapa.new();var tu:=Turma.new();var br:=Barcos.new();var co:=Coleta.new();var mo:=Mochila.new();var rg:=Regras.new();var cr:=Oficio.new();var ct:=Construir.new();var cav:=Cava.new();var md:=Mudas.new();var pas:=Pasto.new();var rj:=Vector4(0,0,0,0);var grupo:=[];var cs:=Casas.new();var yc:=0.0;var cL:=99.0;var naCasa=null;var dia:=Dia.new();var amb:Environment;var ambR:Environment      # yc: altura do último chão pisado. cL: até onde a câmera pode ir dentro de casa. naCasa: a ilha da casa em que a pessoa está
# o que o servidor diz de mim: J (nível, mochila, construções), o corpo e o mar onde estou
var J:={};var hp:=100.0;var fome:=100.0;var sede:=100.0;var minha:=-1;var marN:=0;var fila:=[];var marq=null;var area=null;var vis=null;var dor:=0.0;var tub:=[];var tTub:=0.0;var tD:=0.0;var hora:=-1.0
func mi(n:MeshInstance3D,m:String)->void:
	n.mesh=load("res://g/%s.res"%m);n.material_override=load("res://g/%s.tres"%m) if not m.begins_with("mar") else null;n.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;add_child(n)
func _ready()->void:
	for a in OS.get_cmdline_user_args():
		var k=a.split("=");args[k[0]]=k[1] if k.size()>1 else "1"
	Oficina.fala=args.has("fala")
	DisplayServer.window_set_vsync_mode(DisplayServer.VSYNC_DISABLED);cel=OS.has_feature("mobile")or args.has("cel");var pl=RenderingServer.get_video_adapter_name();junta=not cel and(pl.contains("Intel")and not pl.contains("Arc")or pl.contains("Radeon(TM)")or pl.contains("Vega "))
	var c_=JSON.parse_string(FileAccess.get_file_as_string("user://ajustes.json")) if FileAccess.file_exists("user://ajustes.json") and not args.has("foto") and not args.has("dedos") else null
	if c_ is Dictionary:
		for k in cfg:if c_.has(k) and c_[k]!=null:cfg[k]=int(c_[k]) if cfg[k] is int else str(c_[k]) if cfg[k] is String else bool(c_[k])
	if not cfg.tam in["p","a","g"]:cfg.tam="a"
	if not cfg.dist in DIST:cfg.dist=100
	# 0.4.2: a automática não desce mais no meio do jogo para buscar 120. Quem ficou com a imagem baixa por causa disso recomeça da mais nítida
	if int(cfg.mig)<1:cfg.mig=1;for k in 4:cfg["nv%d"%k]=0
	# a trava de 60 passou a ser de cada um: a da Ultra vem ligada, e a das outras não herda a que foi ligada na Ultra
	if int(cfg.mig)<2:cfg.mig=2;cfg.limU=true;if cfg.ul:cfg.lim=false
	# a Ultra roda sempre a 60, no ritmo da tela (pedido do dono, 29/12)
	if int(cfg.mig)<3:cfg.mig=3;cfg.limU=true
	for k in["q","s","nit","nv0","nv1","nv2","nv3","dist"]:if args.has(k):cfg[k]=int(args[k])
	if args.has("q"):cfg.ul=int(args.q)==3
	cfg.q=mini(int(cfg.q),2)
	for k in["aa","re","fps","cmp"]:if args.has(k):cfg[k]=args[k]=="1"
	if args.has("hora"):hora=float(args.hora)
	if args.has("nova"):tNova=float(args.nova)
	var we=WorldEnvironment.new();var e=Environment.new();e.background_mode=Environment.BG_COLOR;e.ambient_light_source=Environment.AMBIENT_SOURCE_DISABLED;e.reflected_light_source=Environment.REFLECTION_SOURCE_DISABLED;e.tonemap_mode=Environment.TONE_MAPPER_LINEAR;we.environment=e;amb=e;add_child(we)
	sol.layers=1;sol.directional_shadow_mode=DirectionalLight3D.SHADOW_ORTHOGONAL;sol.directional_shadow_fade_start=.92;sol.shadow_bias=.1;sol.shadow_normal_bias=1.4;sol.light_specular=0;sol.directional_shadow_pancake_size=0;add_child(sol)
	# o reflexo da Alta: a cena vista de baixo do nível do mar, em metade da resolução, com um sol que não refaz a sombra
	solR.layers=2;solR.light_specular=0;solR.shadow_enabled=false;add_child(solR)
	esp.transparent_bg=true;esp.render_target_update_mode=SubViewport.UPDATE_DISABLED;esp.size=Vector2i(64,64);esp.positional_shadow_atlas_size=0;add_child(esp);esp.world_3d=get_viewport().find_world_3d();esp.add_child(camR);camR.cull_mask=2;camR.current=true;ambR=e.duplicate();ambR.background_color=Color(0,0,0);camR.environment=ambR
	add_child(cam);cam.near=.2;cam.far=1800;cam.cull_mask=1;cam.current=true
	add_child(mar);mi(ceu,"ceu");mi(muro,"muro");nuv.multimesh=load("res://g/nuvens.res");nuv.material_override=load("res://g/nuvem.tres");nuv.cast_shadow=0;add_child(nuv);nvs.jogo=self;add_child(nvs);agt.jogo=self;add_child(agt);pe_novo()
	cl.jogo=self;add_child(cl);cvn.jogo=self;add_child(cvn);mau.jogo=self;add_child(mau);enf.jogo=self;add_child(enf);cl.forca=float(args.get("chuva",-1));cl.forca_mo=float(args.get("molhado",-1))
	so.jogo=self;fa.jogo=self;arb.jogo=self;fur.jogo=self;au.jogo=self;add_child(au);sen.jogo=self;qd.jogo=self;dsb.jogo=self;add_child(dsb)
	add_child(P);sn=Sons.new();add_child(sn);rd.jogo=self;il.jogo=self;gt.jogo=self;cs.jogo=self;gd.jogo=self;gd.of=cs.of;fr.jogo=self;fr.of=cs.of;pi.jogo=self;lt.jogo=self;arq.jogo=self;psc.jogo=self;px.jogo=self;cn.jogo=self;add_child(cn);nf.jogo=self;add_child(nf);pas.jogo=self;add_child(pas);nm.jogo=self;mp.jogo=self;tu.jogo=self;cr.lis.add_child(tu.campo);add_child(nm);add_child(arq);add_child(psc);add_child(px);br.jogo=self;br.of=cs.of;co.jogo=self;mo.jogo=self;rg.jogo=self;cr.jogo=self;ct.jogo=self;add_child(rg);ct.pronto();cav.jogo=self;add_child(cav);md.jogo=self;add_child(md);cav.pronto();add_child(ui_novo());add_child(rd);add_child(il);add_child(gt);add_child(cs);add_child(gd);add_child(fr);add_child(pi);add_child(lt);efx.jogo=self;add_child(efx);add_child(br);add_child(co);P.veste(rd.fem,Pessoa.vis_ok(rd.vis,rd.cor),rd.cor,cfg.q);cDz=10.5 if cel else 7.0;cD=cDz;luz(true);VER=JSON.parse_string(FileAccess.get_file_as_string("res://versao.json"));await vai("ini");if not args.has("entra") and not args.has("foto"):
		deu_certo();if rd.parou and rd.retoma_g():espera_google()
	if args.has("entra"):
		if args.has("nome"):rd.nome=args.nome
		if args.has("fem"):rd.fem=int(args.fem)
		if args.has("vi"):rd.vis=Array(args.vi.split(",")).map(func(v):return int(v))
		entra()
		while estado!="jogo" or carr:await get_tree().process_frame
		if args.has("zoom"):cDz=float(args.zoom);cD=cDz
		if args.has("cy"):cy=float(args.cy)
		if args.has("x"):pos.x+=float(args.x);pos.z+=float(args.get("z","0"));M.perto(pos.x,pos.z);pos.y=M.chao(pos.x,pos.z);yaw=cy
		if args.has("ir"):var a=args.ir.split(",");pos=Vector3(float(a[0]),0,float(a[1]));M.perto(pos.x,pos.z);pos.y=M.chao(pos.x,pos.z);alv=pos;il.quadro(pos,0,true)
		if args.has("corre"):ui.joy=Vector2(0,1)
	if args.has("seg"):SEG=float(args.seg)
	if args.has("dedos"):dedos()
	if args.has("gira"):gira()
	if args.has("cpu"):mede_cpu()
	if args.has("robo"):robo()
	if args.has("tela"):
		match args.tela:
			"carr":ui.cg.abre("Preparando a qualidade Média");ui.cg.poe(.62);ui.pai.visible=false;ui.med.visible=false;ui.cg.k=.62
			"cfg":ui.pn.abre("cfg")
			"criar":abre_visual()
			"msg":fora("Conexão perdida","Tentando voltar ao mar. Sua ilha está guardada no servidor.","")
			"res":ui.pn.res=[{"n":"Leve","m":120,"p":97,"x":14},{"n":"Média","m":118,"p":84,"x":19},{"n":"Alta","m":71,"p":52,"x":31}];ui.pn.rodape=sobre()+" Tela de 120 Hz: a média não passa disso.";ui.pn.abre("res")
			"tst":tst={"t":4.0,"l":PackedFloat32Array(),"on":false,"q":1};ui.med.queue_redraw()
	if args.has("exame"):
		await get_tree().create_timer(3).timeout;await exame();await quadros(4);ui.pn.copia();print(DisplayServer.clipboard_get());print(ui.mc.texto());if args.exame!="1":get_viewport().get_texture().get_image().save_png(args.exame)
		get_tree().quit()
	if args.has("foto"):foto()
# a luz da hora: muda tão devagar que 8 vezes por segundo bastam. Os textos do jogo dizem a mesma hora para todos
var solA:=Vector3.ZERO
func luz(ja:=false)->void:
	# com relâmpago, a luz muda em todo quadro
	tD-=1;if tD>0 and not ja and not(cl.clarao>0 or cl.piscava):return
	tD=maxf(6,Engine.get_frames_per_second()/8.0)
	# lá embaixo a hora e o tempo não contam
	if cvn.I:
		dia.cava(hora if hora>=0 else Mundo.dia(rd.agora()));amb.background_color=dia.fundo;nuv.visible=false;var u:=dia.sol
		if ja or solA.dot(u)<.999994:solA=u;sol.look_at_from_position(u*100,Vector3.ZERO,Vector3.RIGHT);solR.global_transform=sol.global_transform
		return
	var nb=0.0 if estado!="jogo" else Mundo.ss(Mundo.NEBLINA-75,Mundo.NEBLINA+5,Vector2(pos.x,pos.z).length())
	dia.nu=cl.nu;dia.cal=cl.cal if estado=="jogo" and vis==null else 0.0;dia.tp=cl.tp if estado=="jogo" else 0.0;dia.clarao=cl.clarao;dia.poe(hora if hora>=0 else Mundo.dia(rd.agora()),vis!=null,nb);amb.background_color=dia.fundo;var d=dia.sol
	# a sombra só anda em passos de um quinto de grau (uns 3 s): a cada passo ela é refeita em outros quadradinhos, e oito vezes por segundo a borda ficava tremendo
	if ja or solA.dot(d)<.999994:solA=d;sol.look_at_from_position(d*100,Vector3.ZERO,Vector3.UP if absf(d.y)<.99 else Vector3.RIGHT);solR.global_transform=sol.global_transform
	nuv.visible=nb<.5 and not nvs.on
	if ceu.material_override:ceu.material_override.set_shader_parameter("g_neb",nb)
func pe_novo()->void:
	var mm=MultiMesh.new();mm.transform_format=MultiMesh.TRANSFORM_3D;mm.use_colors=true;mm.use_custom_data=true;mm.mesh=load("res://g/quad.res");mm.instance_count=32;mm.visible_instance_count=0;pe.multimesh=mm;mMan=load("res://g/mancha.tres");pe.material_override=mMan;pe.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;pe.custom_aabb=AABB(Vector3(-2000,-50,-2000),Vector3(4000,200,4000));add_child(pe)
# missões: quantas estão prontas para receber, e o "3 de 10" que sobe quando uma anda
var miT:=0;var misN:=0
func mis_mudou(era:Dictionary)->void:
	miT=Time.get_ticks_msec();misN=0;var l=J.get("mi",[]);if not l is Array:return
	var v=era.get("mi",[]);for i in l.size():
		var q=l[i];if not q is Array:continue
		if q[3]>=q[2]:misN+=1
		var o=v[i] if v is Array and i<v.size() else null;if o is Array and o[0]==q[0] and o[1]==q[1] and q[3]>o[3] and estado=="jogo":ui.ganha("missao","%d de %d"%[q[3],q[2]],1.9,"ffe08a")
func ui_novo()->Interface:
	ui=Interface.new();ui.jogo=self;return ui
# o tutorial e a dica do que fazer (tutorial.gd)
var tut:=Tutorial.new()
var cvn:=Caverna.new()      # a caverna por dentro (caverna.gd). cav é o buraco da pá
# ───────── ajustes: os mesmos do menu do jogo
func guarda()->void:
	var f=FileAccess.open("user://ajustes.json",FileAccess.WRITE);if f:f.store_string(JSON.stringify(cfg))
# a Ultra usa os modelos da Alta, com as distâncias, as sombras, o mar e o reflexo do computador forte. É cfg.q 2 com cfg.ul ligado. qi(): 0 Leve, 1 Média, 2 Alta, 3 Ultra
func ultra()->bool:return cfg.ul and cfg.q==2
func lim60()->bool:return cfg.limU if ultra() else cfg.lim
func qi()->int:return 3 if ultra() else int(cfg.q)
# celq: as economias de celular valem? Na Ultra, não
func celq()->bool:return cel and not ultra()
# só aparece no menu de quem tem placa para ela: Adreno 730 em diante, Mali G710 em diante, Immortalis, Xclipse, Apple, ou computador com placa separada
# aparelho com 7 GB ou mais, e o jogo usando menos de 1 GB: o que já foi montado fica guardado em vez de ser jogado fora e montado de novo (pedido do dono, 29/12)
var ramT:=-1.0
func folga_mem()->bool:
	if ramT<0:ramT=float(OS.get_memory_info().get("physical",0))
	return ramT>7.0e9 and forte() and Performance.get_monitor(Performance.MEMORY_STATIC)+Performance.get_monitor(Performance.RENDER_VIDEO_MEM_USED)<1.0e9
func forte()->bool:
	if args.has("forte") or cfg.ul:return true
	if not cel:return not junta
	var pl=RenderingServer.get_video_adapter_name();var e=RegEx.create_from_string("(Adreno|Mali-G)\\D*(\\d+)").search(pl)
	if e:var n=int(e.get_string(2));return n>=730 if e.get_string(1)=="Adreno" else n>=710
	return pl.contains("Immortalis") or pl.contains("Xclipse") or pl.contains("Apple")
func nsom()->int:return cfg.q if cfg.s<0 else cfg.s
func muda(k:String,v)->void:
	if k=="q":
		if v==qi():return
		cfg.q=mini(v,2);cfg.ul=v==3;cfg.s=-1;guarda();await vai(estado);ui.pn.monta();return
	if k=="s":cfg.s=-1 if v==cfg.q else v
	else:cfg[k]=v
	guarda();ajusta();ui.mede();ui.zera();ui.pn.monta()
# distância de renderização: multiplica as distâncias em que cada coisa troca de modelo e some. As ilhas ao longe e as pessoas não dependem dela, para ninguém levar vantagem
const DIST=[25,50,75,100,125,150,175,200]
func kD()->float:return cfg.dist/100.0
func muda_dist(i:int,fim:bool)->void:
	cfg.dist=DIST[i];if fim:guarda();lod();cs.lod();il.quadro(pos,0) if estado=="jogo" else null
# até onde aparece o capim. Mais que 150 m não se vê
# Ultra: 190 m, para a outra ponta da ilha também ter mato (pedido do dono, 29/12). capim_agora: longe da terra volta a 135 m, e o mato da ilha vizinha não surge de uma vez quando ela troca de modelo
func capim_ate()->float:return clampf(190.0*kD(),60.0,220.0) if ultra() else minf([34.0,50.0 if cel else 70.0,70.0 if cel else 95.0][qi()]*kD(),150.0)
var gdA:=-1.0;var baix:=[]
func capim_agora()->void:
	if not ultra() or estado!="jogo":return
	var d=1e9;for I in M.viz:d=minf(d,Ilhas.dist(I,pos))
	var g=roundf(lerpf(capim_ate(),minf(capim_ate(),135.0),Mundo.ss(0,60,d)));if g==gdA:return
	gdA=g;poe_gd(g)
func poe_gd(g:float,moi:=-1.0)->void:
	for m in baix+[load("res://g/baixa_%d.tres"%int(cfg.q))]:m.set_shader_parameter("gd",g)
	load("res://g/moita_%d.tres"%int(cfg.q)).set_shader_parameter("gd",g if moi<0 else moi)
func txt_dist()->String:
	return "Capim até %d m, pedras até %d m e ilha completa até %d m. 100%% é igual ao navegador. Os outros jogadores aparecem sempre."%[roundi(capim_ate()),roundi((220 if ultra() else 170)*kD()),roundi(il.LON())]
func muda_med(i:int)->void:cfg.fps=i>0;cfg.cmp=i==2;guarda();ui.zera();ui.med.queue_redraw();ui.mc.queue_redraw();ui.pn.monta()
# o que o jogo acabou de fazer: o medidor junta com a queda, se foi na mesma hora
# na própria ilha: do meio dela até a ponta do píer (e as passarelas dos barcos)
var casaA:=false
func em_casa(p:Vector3)->bool:
	if minha<0 or M==null or M.L[minha].m==null:casaA=false;return false
	var I=M.L[minha];casaA=Vector2(p.x-I.x,p.z-I.z).length()<(100.0 if casaA else 88.0)+maxf(0,I.rg-1)*8.0;return casaA
# o nome de um lugar para o medidor: nunca o apelido de ninguém
func lugar(I)->String:
	if I.i==minha:return "minha ilha"
	return "ilha vizinha "+("de jogador" if I.m.casa else str(Interface.NOMES.get(str(I.m.id),"deserta")))+" (a %d m)"%roundi(Vector2(pos.x-I.x,pos.z-I.z).length())
func onde()->String:
	if nm.a_bordo():return "no Navio Mercante"
	if M.no_pier(pos.x,pos.z):return "no píer" if area==null or area.i==minha or em_casa(pos) else "no píer da "+lugar(area)
	if area and (not nada or M.alt(pos.x,pos.z)>-1.5):return lugar(area)
	if minha>=0:return "no mar, a %d m da minha ilha"%roundi(Vector2(pos.x-M.L[minha].x,pos.z-M.L[minha].z).length())
	return "no mar"
var rit:=Ritmo.new();var mMan:ShaderMaterial
var dtR:=.016;var fez:="";var fezT:=-99999
func fiz(t:String)->void:fez=t;fezT=Time.get_ticks_msec()
func pontos()->String:var v=get_viewport().get_visible_rect().size*ui.esm;return "%dx%d"%[roundi(v.x),roundi(v.y)]
func ajusta()->void:
	rit.limita(lim60(),ultra());AudioServer.set_bus_mute(0,not cfg.som);volumes();get_viewport().msaa_3d=msaa()
	var s=nsom();sombra=s>0;sol.shadow_enabled=sombra;RenderingServer.directional_shadow_atlas_set_size([512,1024 if cel else 2048,2048 if celq() or junta else 4096][s],true);RenderingServer.directional_soft_shadow_filter_set_quality(RenderingServer.SHADOW_QUALITY_SOFT_HIGH if s==2 and ultra() else RenderingServer.SHADOW_QUALITY_SOFT_LOW if s==2 else RenderingServer.SHADOW_QUALITY_HARD)
	# na Ultra a sombra é feita em dois pedaços: até 17 m, com pontos de 2 cm, e o resto
	var dois=s==2 and ultra();sol.directional_shadow_mode=DirectionalLight3D.SHADOW_PARALLEL_2_SPLITS if dois else DirectionalLight3D.SHADOW_ORTHOGONAL;sol.directional_shadow_split_1=.19;sol.directional_shadow_blend_splits=false
	sol.directional_shadow_max_distance=90 if s==2 and ultra() else([46,46,56] if cel else[56,56,74])[s]
	# com a sombra fina da Ultra, o encosto no chão fica só um toque
	if mMan:mMan.set_shader_parameter("uF",.45 if dois else 1.0)
	if cena:il.sombras(cena)
	for n in il.nos.values():if n.perto:il.sombras(n.perto)
	cs.sombras();P.sombra(sombra)
	if mar.material_override:(mar.material_override as ShaderMaterial).set_shader_parameter("uRl",0.0);espN=0
# bordas lisas: quantas vezes a placa olha cada ponto da borda (4, ou 2 para quem quiser mais fps). Vale o que a pessoa escolher no menu
func msaa()->int:return Viewport.MSAA_DISABLED if not cfg.aa else Viewport.MSAA_2X if int(cfg.aaq)==2 else Viewport.MSAA_4X
func sobre()->String:
	var v=get_viewport().get_visible_rect().size*ui.esm;return "Versão %s. Bordas %s. "%[VER.get("nome",""),"sem alisar" if not cfg.aa else "%dx"%int(cfg.aaq)]+"Nitidez %s, %d x %d, densidade %.1f, distância %d%%. %s."%[["menor","automática","máxima"][cfg.nit],roundi(v.x),roundi(v.y),ui.dpr(),int(cfg.dist),RenderingServer.get_video_adapter_name()]
# distâncias em que cada coisa troca de modelo e some: as contas de enquadra(), do jogo
func pxd()->float:
	var h=get_viewport().get_visible_rect().size.y*ui.esm;var f=70.0 if ui.LW<ui.LH else 58.0;return h/(2.0*tan(deg_to_rad(f/2)))/(1080.0/(2.0*tan(deg_to_rad(29.0))))
func lod(todos:=false)->void:
	if cena:lod_de(cena,todos)
	for n in il.nos.values():if n.perto:lod_de(n.perto,todos)
	il.pdV=true
func gente_d()->float:return [7.0,10.0 if cel else 15.0,32.0,50.0][qi()]
# no celular o jogo põe menos capim, flor e enfeite: quantos deste grupo aparecem
const FR=[[.592,.4556,.465],[.65,.5,.51]]
func quantas(lo:Array,n:int)->int:return ceili(n*FR[lo[2]-1][cfg.q]) if lo[2]>0 and celq() else n
func lod_de(raiz:Node3D,todos:=false,de_:=0,ate_:=1<<30)->void:
	var Q=cfg.q;var ec=Q>1 and(cel or junta);var px=pxd();var fQ=clampf(get_viewport().get_visible_rect().size.y*ui.esm/1060.0,.65,1.0) if Q>1 and not ec else 1.0;var fm=(clampf(px/.96,.6,1.0) if cel else clampf(px/.78,.6,1.35)) if ec else 1.0;var perto=[15.0,26.0 if cel else 38.0,70.0 if cel else 100.0][Q];var gd=capim_ate()
	var D=minf(perto,38.0*maxf(.45,px)) if Q==1 else perto;var I=1e9
	var T={"capim":[(8.0 if ec else 12.0*fQ) if Q>1 else 6.0 if cel else 9.0,20.0 if ec else 30.0*fQ,gd],"flor":[(10.0 if ec else 15.0*fQ) if Q>1 else I,I,gd],"enf":[(8.0 if ec else 12.0*fQ) if Q>1 else 6.0 if cel else 9.0,I,gd],"arbusto":[I if Q==0 else(18.0 if ec else 26.0*fQ) if Q>1 else minf(20,D*.7),38.0 if ec else 55.0*fQ,64.0 if Q==0 else 92.0],"mao":[(8.0 if ec else 14.0*fQ) if Q>1 else I,I,70.0 if Q==0 else 95.0],"pedra":[(14.0 if ec else 24.0*fQ) if Q>1 else I,I,170.0],"arv":[(12.0 if ec else 20.0*fQ) if Q>1 else D,I,I]}
	# a distância do menu mexe em tudo junto: onde troca de modelo e onde some (com o modelo simples mais perto, em 200% o capim ficava ralo)
	var kd=kD();fm*=kd
	var ul=ultra()
	# Ultra: tudo caprichado até 50 m, e o capim cheio até o fim. É a qualidade do visual: aqui nada é tirado para ganhar fps (pedido do dono, 29/12)
	# o mato não troca de modelo de uma vez: o de longe cresce por dentro do de perto, que encolhe em seguida (mz). O resto fica com o modelo de perto até 65 m e nunca usa o mais simples
	if ul:
		var u=50.0;fm=minf(kd,1.0);T={"capim":[u,105.0,gd],"flor":[u,I,gd],"enf":[u,I,gd],"arbusto":[65.0,I,gd],"mao":[65.0,I,gd],"pedra":[65.0,I,220.0],"arv":[21.0,55.0,I],"coco":[u,I,I]}
		if baix.is_empty():for i in 3:baix.append(load("res://g/baixa_2.tres").duplicate())
		for i in 3:baix[i].set_shader_parameter("mz",[Vector4(34*fm,44*fm,0,0),Vector4(27*fm,37*fm,1,82*fm),Vector4(72*fm,84*fm,1,0)][i])
	for n in raiz.get_children().slice(de_,ate_):
		if not n.has_meta("lo"):continue
		var o=n.get_meta("lo");var t=T.get(o[0],T.enf);var a=t[0]*fm;var b=t[1]*fm;var c=t[2] if t[2]==gd else t[2]*kd;var de=0.0;var ate=c
		if o[1]==0:ate=minf(a,c)
		elif o[1]==1:de=a;ate=minf(b,c)
		elif o[1]==2:de=b
		if o[0]!="arv" and o[0]!="coco" and ate>=c and c<I:ate=c+9.0
		if n.cast_shadow==GeometryInstance3D.SHADOW_CASTING_SETTING_SHADOWS_ONLY:de=0;ate=90.0 if ul else 45.0
		elif de<ate:n.visible=true
		else:n.visible=false
		if ul and o[0]=="capim" and o[1]>=0:
			var rb=n.multimesh.get_aabb().size;var rr=Vector2(rb.x,rb.z).length()/2+1;n.material_override=baix[o[1]];de=[0.0,27*fm-rr,72*fm-rr][o[1]];ate=[44*fm+rr,94*fm+rr,gd+rr][o[1]]
		n.visibility_range_begin=0.0 if todos else de;n.visibility_range_end=0.0 if todos or ate>=1e8 else ate
		if n.has_meta("tr"):Troca.solta(n)
		if o[2]>0 and cel and not n.has_meta("mm0"):n.multimesh.visible_instance_count=quantas(o,n.multimesh.instance_count)
	gdA=-1.0;poe_gd(gd,-1.0 if ul else T.arbusto[2]*kd)
	if Q==2:
		for m in["pedra_2","casa_2","casaF_2"]:(load("res://g/%s.tres"%m) as ShaderMaterial).set_shader_parameter("lr_",50.0 if ul else 14.0 if cel else 24.0)
		for b in 3:for c in["","C"]:(load("res://g/chao%s%d_2.tres"%[c,b]) as ShaderMaterial).set_shader_parameter("lr_",40.0 if ul else 12.0 if cel else 20.0)
# ───────── carregamento: tudo é lido e desenhado uma vez atrás da tela de carregar, para nada ser preparado no meio do jogo
var UN=["Leve","Média","Alta","Ultra"];var marN_:=""
# a malha do mar e até onde vão as ondas altas: a de celular ou a de computador
func malha_mar()->void:
	var n="marM" if celq() else "marP";if n!=marN_:
		marN_=n;for f in mar.get_children():mar.remove_child(f);f.queue_free()
		mar.add_child(load("res://g/%s.scn"%n).instantiate())
	for w in mundos.values():w.MH=mh()
func mh()->float:return 115.2 if celq() else 135.2
func quadros(n:int)->void:for i in n:await get_tree().process_frame
func vai(m:String,txt:="")->void:
	if carr:return
	var Q=int(cfg.q);var ini=m=="ini"
	carr=true;ui.cg.abre(txt if txt!="" else "Preparando a qualidade "+UN[qi()] if estado!="" else "Abrindo o jogo");ui.pai.visible=false;ui.med.visible=false;await quadros(3)
	if cena:cena.queue_free();cena=null
	cl.limpa()
	if ini:il.limpa();br.limpa();gt.limpa();cs.limpa()
	elif il.modo!=qi():il.limpa();cs.limpa()
	il.Q=Q;il.modo=qi();var visu=Pessoa.vis_ok(rd.vis,rd.cor);var L=["res://g/mar_%d.tres"%qi(),"res://g/ceu_%d.tres"%qi(),"res://g/pessoa_%d.tres"%Q,"res://g/pessoa_%d.tres"%mini(Q,1)]
	if not mundos.has(m):
		var w=Mundo.new();w.MH=mh();mundos[m]=w
		if ini:
			for e in JSON.parse_string(FileAccess.get_file_as_string("res://g/ini.json")).isl:
				for I in w.L:if I.x==e[0] and I.z==e[1]:w.poe({"i":I.i,"m":e[3],"e":[0,0,0,0]})
	M=mundos[m];il.M=M;gt.M=M;malha_mar()
	if ini:L.append("res://g/ini%d.scn"%Q)
	else:L.append_array(il.lista(pos))
	for q in[str(Q),"L"]:L.append_array(Pessoa.arquivos(q,rd.fem,visu[2]))
	for l in L:ResourceLoader.load_threaded_request(l)
	var n=0.0
	while n<L.size():
		n=0
		for l in L:
			var pr=[];var st=ResourceLoader.load_threaded_get_status(l,pr);n+=1.0 if st!=ResourceLoader.THREAD_LOAD_IN_PROGRESS else pr[0]*.99
		ui.cg.poe(.03+.47*n/L.size());await get_tree().process_frame
	var G={};for l in L:G[l]=ResourceLoader.load_threaded_get(l)
	mar.material_override=G[L[0]];for f in mar.get_child(0).get_children():f.material_override=G[L[0]]
	mar.material_override.set_shader_parameter("uMH",M.MH);ceu.material_override=G[L[1]];Pessoa.adianta(Q,folga_mem());P.veste(rd.fem,visu,rd.cor,Q);nuv.multimesh.visible_instance_count=[18,34,46][Q]
	if ini:cena=G["res://g/ini%d.scn"%Q].instantiate();add_child(cena)
	else:
		for l in L:if l.begins_with("res://g/il/"):il.pre[l]=G[l]
		var k=0;for I in M.L:
			il.poe(I);cs.remonta(I)
			k+=1
			if k%6==0:ui.cg.poe(.50+.10*k/M.L.size());await get_tree().process_frame
		il.quadro(pos,0,true)
	if ultra():luz(true);await nvs.liga(ceu.material_override,mar.material_override);agt.liga(mar.material_override)
	else:nvs.desliga();agt.desliga()
	estado=m;if m!="jogo":sn.musica(false);perS=0.0
	rg.zera();cr.corta();ct.fecha();an={};ui.nitidez();await fundo_novo();ajusta();lod(true);ui.cg.poe(.64);await quadros(1)
	# olha para todos os lados, com todos os modelos à mostra: a placa prepara materiais, malhas e sombras agora. Um segundo boneco e a jangada passam por aqui também, por causa de quem ainda vai chegar
	var o=ENT+Vector3(0,1.5,0) if ini else pos+Vector3(0,2.7,0);cam.set_perspective(80,.2,1800);var smd=sol.directional_shadow_max_distance;var ex=Pessoa.new();ex.veste(1-rd.fem,Pessoa.vis_ok(null,1),1,Q,true);add_child(ex);var jg=MeshInstance3D.new();jg.mesh=load("res://g/jang_0_1.res");jg.material_override=load("res://g/lambert_%d.tres"%Q);add_child(jg);var cx=casa_teste(Q);jg.add_child(cx);br.ag.aquece(true);fr.aquece(true);psc.aquece(true);cn.aquece(true);ct.aquece(o+Vector3(0,-.5,6));luz(true)
	cl.aquece(true);enf.aquece(true)
	efx.aquece(true)
	tut.rastro.aquece(cam)
	cvn.aquece(o)
	for i in 8:
		var a=i*PI/4;cam.position=o+(Vector3(0,5,0) if i%2 else Vector3.ZERO);cam.look_at(cam.position+Vector3(sin(a),-.18,cos(a)));ex.position=cam.position+Vector3(sin(a)*6,-1,cos(a)*6);jg.position=cam.position+Vector3(sin(a)*9,-1.5,cos(a)*9);il.quadro(cam.position,0,true);mar_ceu();reflexo(true);ui.cg.poe(.68+.03*i);await quadros(1)
	ex.queue_free();jg.queue_free();br.ag.aquece(false);fr.aquece(false);psc.aquece(false);cn.aquece(false);ct.aquece(null);tut.rastro.aquece(null);cvn.aquece(null);lod();sol.directional_shadow_max_distance=smd;ajusta()
	cl.aquece(false);enf.aquece(false)
	efx.aquece(false)
	if not ini:
		await acha_nit()
		# as casas que o servidor já mandou são montadas aqui, atrás da tela de carregar, por até três linhas ao mesmo tempo. Na primeira vez isso demora; depois fica guardado no aparelho e é só ler. As ilhas de longe são montadas quando a pessoa chega perto delas
		if marq==null:
			for d in fila:if str(d.t)=="det" and M.L[int(d.i)].m:(func():var I=M.L[int(d.i)];I.det=true;I.cq=d.get("cq");cs.pecas(I,d.get("p"),d.get("dn"));cs.ob_.coisas(I,d.get("co"));cs.ob_.muro(I,d.get("mw"),d.get("mwa"))).call()
		# e o barco da pessoa, com os que estão parados no píer dela
		var c_=J;var vb=null;for d in fila:
			if str(d.t)=="eu":c_=d
			if minha>=0 and str(d.t) in["det","ilha"] and int(d.get("i",-1))==minha and d.has("vb"):vb=d.vb
		if vb==null and minha>=0 and M.L[minha].d is Dictionary:vb=M.L[minha].d.get("vb")
		var f_=c_.get("f");if f_ is Dictionary and(f_.get("nau") or int(c_.get("tr",0))>=20 and c_.get("am")):br.adianta(f_,vb)
		cs.of.limite(100.0 if em_casa(pos) else PERTO_C);cs.of.turbo(true);cs.orc=30000;var t0=Time.get_ticks_msec();var f0=cs.of.fez;var tot=maxi(1,cs.of.falta(PERTO_C))
		while not cs.pronta(PERTO_C) and Time.get_ticks_msec()-t0<ESPERA_C:
			if Time.get_ticks_msec()-t0>1500:ui.cg.diz("Montando as casas","Isto só demora na primeira vez. Depois fica guardado no aparelho.")
			ui.cg.poe(.92+.07*minf(1,float(cs.of.fez-f0)/tot));cs.quadro(pos,.016);await get_tree().process_frame
		cs.of.turbo(false);cs.orc=1500
		# olha em volta do lugar onde a pessoa está, já com tudo pronto: o que a placa prepara na primeira vez que desenha acontece aqui, e não no meio do jogo
		alv=pos+Vector3(0,1.45,0);cam.set_perspective(70 if ui.LW<ui.LH else 58,.2,1800)
		for i in 8:var a=yaw+i*PI/4;cam.position=alv+Vector3(-sin(a)*5,2.6,-cos(a)*5);cam.look_at(alv+Vector3(sin(a)*6,0,cos(a)*6));il.quadro(pos,0);cs.quadro(pos,.016);mar_ceu();reflexo(true);await quadros(1)
	poe_cena(m);carr=false
	if marq!=null:var x=marq;marq=null;chega_mar.call_deferred(x)
	else:solta_fila()
	ui.cg.poe(1.0);await quadros(12);ui.pai.visible=true;ui.med.visible=true;ui.zera();ui.cg.fecha()
	if args.has("abre") and not ini:abre_teste()
	if ui.pn.modo in["teste","cfg"]:ui.pn.visible=true;ui.pn.monta()
# teste: o que a placa ainda teve de preparar depois da tela de carregar (cada programa novo vira um arquivo em shader_cache), e os quadros lentos
func abre_teste()->void:
	print("[abre] tela fechou aos ",Time.get_ticks_msec()," ms; fila ",cs.of.fila.size());var ja={};var lista=func():
		var r={};var a=func(d,f):
			for n in DirAccess.get_files_at(d):r[d+"/"+n]=1
			for n in DirAccess.get_directories_at(d):f.call(d+"/"+n,f)
		a.call("user://shader_cache",a);return r
	ja=lista.call();var t0=Time.get_ticks_msec();var ate=float(args.abre)*1000;var lento=0;var n=0;var fim=0;var u=Time.get_ticks_usec()
	while Time.get_ticks_msec()-t0<ate:
		await get_tree().process_frame;var v=Time.get_ticks_usec();n+=1
		if v-u>120000:
			var g=lista.call();var nv=g.keys().filter(func(k):return not ja.has(k));print("[abre] quadro de ",(v-u)/1000," ms aos ",Time.get_ticks_msec()," ",fez," ",Time.get_ticks_msec()-fezT," novos ",nv.map(func(k):return k.replace("user://shader_cache/","").left(60)));ja=g;v=Time.get_ticks_usec();lento+=1
		u=v;if not cs.pronta():fim=Time.get_ticks_msec()
	var g=lista.call();print("[abre] acabou de montar aos ",fim," quadros ",n," lentos ",lento," novos ",g.keys().filter(func(k):return not ja.has(k)));if cfg.cmp:print(ui.mc.texto())
	get_tree().quit()
const PERTO_C=Oficina.LONGE;const ESPERA_C=45000      # até que distância as ilhas têm que estar prontas para abrir o jogo, e quanto esperar no máximo
# as ilhas mudaram: o fundo do mar e as costas são refeitos
func fundo_novo()->void:
	var t=M.fundo();if mar.material_override:for m in aguas():m.set_shader_parameter("uH",t);m.set_shader_parameter("uMa",Vector4(M.uma,0,0,Mundo.calmo));m.set_shader_parameter("uMH",M.MH)
	mar.position.x=-9999;await quadros(1)
func aguas()->Array:var l=br.ag.da_agua();l.append_array(fr.agua_mt());l.append(mar.material_override);l.append(cl.da_agua());return l
func costas()->void:
	M.costas(mar.position.x,mar.position.z);var A=PackedVector4Array();var B=PackedVector4Array();var C=PackedVector4Array()
	for i in 4:
		if i<M.isl.size():var I=M.isl[i];var f=I[2];A.append(Vector4(I[0],I[1],f[0],I[3]));B.append(Vector4(f[1],f[2],f[3],f[4]));C.append(Vector4(f[5],f[6],0,0))
		else:A.append(Vector4(1e5,1e5,0,0));B.append(Vector4.ZERO);C.append(Vector4.ZERO)
	for mt in aguas():mt.set_shader_parameter("uIA",A);mt.set_shader_parameter("uIB",B);mt.set_shader_parameter("uIC",C)
func poe_cena(m:String)->void:
	mar.position.x=-9999;pe.multimesh.visible_instance_count=0;P.visible=true
	if m=="ini":M.perto(640,25);P.position=ENT;P.rotation=Vector3(0,AZ-.12,0)
	else:M.perto(pos.x,pos.z);pos.y=maxf(pos.y,M.chao(pos.x,pos.z));alv=pos+Vector3(0,1.45,0)
	mar_ceu();ui.tela(m)
# ───────── entrar no mar
func entra()->void:
	if carr or rd.ligado:return
	if rd.nome.length()<2:abre_visual();return
	ui.trava=true;ui.recado("Entrando no mar…");rd.liga()
# ───────── entrada com o Google (rede.gd google())
func com_google()->void:
	if carr or rd.ligado:return
	rd.google();espera_google()
func espera_google()->void:
	ui.trava=true;ui.recado("");ui.pn.msg={"t":"Continue no navegador","p":"Escolha a sua conta do Google na página que abriu e volte para cá. O jogo entra sozinho.","b":"Abrir a página de novo","f":func():rd.abre_g(),"c":func():rd.larga_g();fecha_msg()};ui.pn.abre("msg")
func troca_boneco()->void:P.veste(rd.fem,Pessoa.vis_ok(rd.vis,rd.cor),rd.cor,cfg.q);ui.pai.queue_redraw()
func chegou_google()->void:
	fecha_msg();ui.trava=true;ui.recado("Entrando com o Google…");rd.liga()
# a internet do navegador não é a mesma daqui: o código da página prova que é a mesma pessoa. Se ela copiou, já vem pronto
var colou:=""
func pede_codigo(erro:bool)->void:
	ui.trava=false;ui.recado("");var c=DisplayServer.clipboard_get().strip_edges().to_upper() if DisplayServer.has_feature(DisplayServer.FEATURE_CLIPBOARD) else ""
	if not erro and c.length()==6 and c!=colou and RegEx.create_from_string("^[A-Z2-9]{6}$").search(c):colou=c;rd.gc=c;chegou_google();return
	rd.gc="";ui.pn.msg={"t":"Código da página","p":"Este código não confere. Veja de novo na página do navegador." if erro else "Digite o código de 6 letras que apareceu na página do navegador."};ui.pn.abre("cod")
func manda_codigo()->void:
	if rd.gc.length()==6:chegou_google()
func recusou(t:String)->void:
	ui.trava=false;ui.recado(t)
	if estado=="jogo":vai("ini")
func sem_nome(d:Dictionary)->void:
	ui.trava=false
	if estado=="jogo":await vai("ini")
	if vis==null:abre_visual()
	ui.recado("");ui.pn.livre={"n":rd.nome,"livre":false,"s":d.get("s",[])} if d.get("m")=="existe" else null;ui.pn.falta=d.get("m")!="existe";ui.pn.monta()
# fora do mar por um motivo que a pessoa precisa saber. b: o botão que tenta de novo
func fora(t:String,p:String,b:String)->void:
	ui.trava=false;ui.recado("");ui.pn.msg={"t":t,"p":p,"b":b,"f":func():fecha_msg();ui.trava=estado=="ini";rd.liga()};ui.pn.abre("msg")
# ───────── o servidor passou para uma versão nova: baixa a do aplicativo e entra de novo, sem pedir APK
var VER={};var tentv:=0
# com o jogo aberto: de 5 em 5 minutos vê se saiu versão nova. Só avisa; quem escolhe a hora de reiniciar é a pessoa
var nova:="";var tNova:=240.0
func olha_nova(dt:float)->void:
	tNova-=dt;if tNova>0 or nova!="":return
	tNova=300.0;var d=await rd.busca_versao();if not d is Dictionary or int(d.get("n",0))<=int(VER.n):return
	var e=estado_atu();if e is Dictionary and int(e.get("ruim",0))==int(d.n):return
	nova=str(d.get("nome",""));ui.pai.queue_redraw();ui.pn.monta()
	while carr or tst!=null or ui.pn.modo!="":await get_tree().create_timer(1.0).timeout
	ui.avisa("Saiu a versão "+nova,"Quando puder, abra o menu e toque em Atualizar agora. O jogo volta do mesmo lugar.",8)
func velho(menu:=false)->void:
	tentv+=1;ui.trava=true;var aviso=func(t,p,b:="",f=null):ui.pn.msg={"t":t,"p":p,"b":b,"f":f if f else func():fecha_msg()};ui.pn.abre("msg")
	if not menu:ui.recado("");aviso.call("Versão desatualizada","Procurando a versão nova…")
	var d=await rd.busca_versao()
	var e=estado_atu();var ruim=int(e.get("ruim",0)) if e is Dictionary else 0
	# já reiniciou por causa dela e não deu (sem internet boa, ou o pacote não abriu): não ficar reiniciando
	var pula=d is Dictionary and int(d.get("base",0))==int(VER.base) and not menu and(jatv or ruim==int(d.get("n",0)))
	if d is Dictionary and int(d.get("n",0))>int(VER.n) and not pula:
		if int(d.base)==int(VER.base):aviso.call("Versão desatualizada","Vou baixar a versão %s. O jogo fecha, abre de novo e entra sozinho."%str(d.nome));await get_tree().create_timer(2.2).timeout;reinicia(menu)
		else:aviso.call("Versão nova do aplicativo","Desta vez é preciso instalar o APK novo.","Baixar o APK" if d.get("apk") else "Fechar",func():
			if d.get("apk"):OS.shell_open(str(d.apk))
			fecha_msg())
		return
	if menu:ui.trava=false;ui.pn.atz="Você já tem a versão mais nova." if d is Dictionary else "Sem resposta. Tente daqui a pouco.";ui.pn.monta();return
	# não há aplicativo mais novo: a mudança foi só no servidor. Acerta o número e entra
	if tentv<4 and(not d is Dictionary or d.get("livre",true)):
		var p=await rd.busca_proto()
		if p>0 and p!=rd.proto:rd.novo_proto(p);fecha_msg();ui.trava=true;ui.recado("Entrando no mar…");rd.liga();return
	aviso.call("Versão desatualizada","A versão nova do aplicativo ainda não saiu. Tente de novo daqui a pouco.","Tentar de novo",func():tentv=0;velho())
func fecha_msg()->void:
	ui.trava=false;ui.pn.msg={};if vis!=null:ui.pn.abre("criar")
	else:ui.pn.abre("")
const EST="user://atualiza/estado.json"
func estado_atu():return JSON.parse_string(FileAccess.get_file_as_string(EST)) if FileAccess.file_exists(EST) else null
func guarda_atu(e:Dictionary)->void:var f=FileAccess.open(EST,FileAccess.WRITE);if f:f.store_string(JSON.stringify(e))
func reinicia(menu:=false)->void:
	var e=estado_atu();e=e if e is Dictionary else {};e.entra=1
	if menu:e.erase("ruim")
	certo=true;guarda_atu(e);rd.desliga()
	if OS.has_feature("android") and Engine.has_singleton("AndroidRuntime"):
		var at=Engine.get_singleton("AndroidRuntime").getActivity();var pp=JavaClassWrapper.wrap("org.godotengine.godot.utils.ProcessPhoenix")
		if at and pp:pp.triggerRebirth(at);await get_tree().create_timer(4.0).timeout
	else:OS.set_restart_on_exit(true,OS.get_cmdline_args()+PackedStringArray(["--"])+OS.get_cmdline_user_args())
	get_tree().quit()
var certo=false;var jatv=false
# a pessoa fechou ou saiu do aplicativo com ele ainda abrindo: não é defeito do pacote, conta só um terço (inicio.gd descarta em 2)
func _notification(w:int)->void:
	if certo or w!=NOTIFICATION_APPLICATION_PAUSED and w!=NOTIFICATION_WM_CLOSE_REQUEST and w!=NOTIFICATION_WM_GO_BACK_REQUEST:return
	certo=true;var e=estado_atu()
	if e is Dictionary and float(e.get("tent",0))>=1:e.tent=float(e.tent)-.66;guarda_atu(e)
# chegou à tela inicial: o pacote baixado funciona. Depois de atualizar, já entra no mar
func deu_certo()->void:
	var e=estado_atu();if not e is Dictionary:return
	certo=true;var nv=e.get("novo");var en=e.get("entra");jatv=en!=null and nv==null;e.tent=0;e.erase("novo");e.erase("entra");guarda_atu(e)
	if nv and int(nv)==int(VER.n):var d=Engine.get_meta("versao",{});ui.avisa("Jogo atualizado",str(d.get("txt","Versão "+str(VER.nome))),4.5)
	if(nv or en)and rd.conta!="" and rd.nome.length()>1:entra()
func sem_rede(atu:bool)->void:
	if estado!="jogo":
		if ui.trava:ui.recado("Sem conexão com o servidor. Tentando de novo…")
		return
	fora("Atualizando o jogo" if atu else "Conexão perdida","Já volta, do mesmo lugar." if atu else "Tentando voltar ao mar. Sua ilha está guardada no servidor.","")
func sair()->void:rd.desliga();ui.ch.limpa();ui.trava=false;await vai("ini")
var conta_={}
func chega(t:String,d:Dictionary)->void:
	if args.has("foto"):conta_[t]=conta_.get(t,0)+1
	if t=="mar":
		fila=[];if carr:marq=d
		else:chega_mar(d)
		return
	if carr or fila.size():fila.append(d);return
	recebe(t,d)
func chega_mar(d:Dictionary)->void:
	qd.larga()
	var W:Mundo=mundos.get("jogo");var novo=W==null or estado!="jogo"
	if W==null:W=Mundo.new();W.MH=mh();mundos.jogo=W
	marN=int(d.id);minha=int(d.casa) if d.get("casa")!=null else -1;uT=fposmod(float(d.s)/1000.0,4000.0);br.limpa();gt.limpa();gd.limpa();pas.limpa();fur.zera();au.liga(false,"");fr.limpa();pi.limpa();lt.limpa();efx.limpa();arq.limpa();psc.limpa();px.limpa();cn.limpa();nf.limpa();nm.limpa();mp.limpa();tut.limpa();tu.limpa();co.limpa();tub=[]
	cl.limpa();mau.limpa();enf.limpa();so.limpa()
	if d.get("tm") is Dictionary:mau.chega(d.tm,true)
	for b in d.get("bo",[]):co.poe_bolsa(b)
	if d.get("nv") is Dictionary:nm.chega(d.nv,true)
	if d.get("ev") is Dictionary and not d.ev.is_empty():mp.evento(d.ev,true)
	var tem={};var muda=[];for r in d.ils:
		tem[int(r.i)]=true;var I=W.L[int(r.i)];var era=I.id;W.poe(r);if era!=I.id:muda.append(I)
	for I in W.L:if I.m and not tem.has(I.i):I.m=null;I.id=-1;I.d=null;muda.append(I)
	W.vx=1e9;var p=d.pos;pos=Vector3(p.x,0,p.z);W.perto(pos.x,pos.z);var h=W.chao(pos.x,pos.z);pos.y=maxf(h,float(p.h)) if p.get("h")!=null and h>-1 and absf(float(p.h)-h)<6 else maxf(h,0.0);yaw=float(p.y);cy=yaw;cp=.42;vel=0;vy=0;chao=true;nada=false;golpe=-1;rd.ngolpe=0;onde_estava=p
	if ui.pn.modo in["msg","criar"]:ui.pn.abre("")
	vis=null;ui.trava=false;ui.recado("")
	if novo or muda.size()>3:
		await vai("jogo","Criando as ilhas")
	else:
		for I in muda:
			il.poe(I);cs.remonta(I)
		il.quadro(pos,0,true);if muda.size():await fundo_novo()
		poe_cena("jogo");solta_fila()
	if not J.is_empty() and float(J.get("xp",0))==0 and novo:ui.avisa("Você naufragou","Não sobrou nada. Olhe em volta: esta ilha é sua.",4.6)
var onde_estava=null      # o lugar que o servidor mandou ao entrar: o barco é posto quando a conta (eu) já chegou
func solta_fila()->void:
	var f=fila;fila=[];for d in f:recebe(str(d.t),d)
	if onde_estava!=null and not J.is_empty():var p=onde_estava;onde_estava=null;br.entrou(p)
const MUDA_R=["eu","det","pc","hr","ilha","mw","mh","fn","ob","ams","gr","cq"]
func recebe(t:String,d:Dictionary)->void:
	if (cr.ab or rg.obra) and t in MUDA_R:rg.mudou()
	match t:
		"s":gt.lugares(d.l)
		"q":gt.quem(d)
		"x":gt.sai(int(d.id))
		"v":if gt.l.has(int(d.id)):gt.l[int(d.id)].h=int(d.h)
		"fu":if gt.l.has(int(d.id)):gt.l[int(d.id)].fu=int(d.v)
		"eu":
			var era=int(J.get("xp",0));var rc0=J.get("rc");var J0=J;J=d;mis_mudou(J0);if str(rc0)!=str(d.get("rc")) and minha>=0:cs.ob_.cocho(M.L[minha])
			if onde_estava!=null:var p=onde_estava;onde_estava=null;br.entrou(p)
			else:br.eu_mudou()
			co.eu(era if not J0.is_empty() else null);tu.refaz()
			if d.has("gg") and bool(d.gg)!=rd.gLig:rd.gLig=bool(d.gg);rd.guarda()
			if str(d.n)!=rd.nome:rd.nome=str(d.n);rd.guarda()
		"co":hp=float(d.v);fome=float(d.f);sede=float(d.s)
		"gd":gd.chega(d)
		"gm":gd.morre(d)
		"d":machuca(d)
		"mo":so.acaba();morreu(d)
		"tb":so.recebe(d)
		"arr":arb.recebe(d)
		"fc":fur.costas(d)
		"tp":if not qd.guarda(d):volta(d)
		"mc":minha=int(d.i) if d.get("i")!=null else -1;br.eu_mudou()
		"ilha":ilha(d.r)
		"pst":pas.poe(M.L[int(d.i)],d.get("s"))
		"bal":pas.encheu(d)
		"det":
			var I=M.L[int(d.i)];if I.m==null:return
			I.det=true;I.cq=d.get("cq");I.chg=d.get("cg") if d.get("cg") else [];I.qb=d.qb if d.get("qb") is Array else [];co.oficinas(I,d);cs.pecas(I,d.get("p"),d.get("dn"));cs.ob_.coisas(I,d.get("co"));cs.ob_.muro(I,d.get("mw"),d.get("mwa"));cav.poe(I,d.get("cv"));pas.poe(I,d.get("pst"));var h={};for e in d.h:h[int(e[0])]=float(e[1])
			for p in I.vivo.size():il.planta(I,p,h.get(p,1.0)>0)
			I.cxs=[];for c in d.get("c",[]):I.cxs.append({"x":float(c[0]),"z":float(c[1]),"ry":float(c[2]),"ab":bool(c[3]),"tr":c.size()>4,"i":I.cxs.size()})
		"ch":ui.ch.chega(d)
		"chh":ui.ch.historico(d)
		"chd":ui.ch.apagou(d)
		"ams":ui.ch.amigos(d);mp.recebe(t,d);tu.recebe(t,d)
		"gv","chg","mjc","pe","rec":tu.recebe(t,d)
		"pc":M.L[int(d.i)].qb=d.qb if d.get("qb") is Array else [];dsb.confere(d);cs.pecas(M.L[int(d.i)],d.get("l"),d.get("dn"));cs.ob_.pede(M.L[int(d.i)])
		"bu":cav.muda(M.L[int(d.i)],d)
		"cg":var I=M.L[int(d.i)];I.chg=d.get("l") if d.get("l") else [];gd.tO=0
		"cq":var I=M.L[int(d.i)];I.cq=d.get("l");cs.ob_.pede(I)
		"hr":cs.ob_.coisas(M.L[int(d.i)],d.get("l"))
		"mw":cs.ob_.muro(M.L[int(d.i)],d,null)
		"mh":
			var I=M.L[int(d.i)];var k=int(d.s);if I.mu.has(k):
				if float(d.h)>0:I.mu[k].h=float(d.h)
				else:I.mu.erase(k)
				cs.ob_.pede_muro(I)
		"tu":tut.chega(d)
		"mg":
			var I=M.L[int(d.i)];if int(d.o):I.mua[int(d.s)]=1
			else:I.mua.erase(int(d.s))
		"n","g","cheia","sm","pa","eqg","qp","qb","bo","bx","c","rs","fn","fg","ob","rg","cv":co.recebe(t,d)
		"m":
			for e in d.l:
				var I=M.L[int(e[0])];if I.m:ui.mr.chega(I,e);I.est=int(e[1]);I.t=float(e[2]);I.set_meta("alvo",float(e[3]))
		"i":tub=d.get("u",[]);fr.chega(d)
		"em","ez","ef","pj":fr.recebe(t,d)
		"fl","fh":arq.recebe(t,d)
		"ps","pz","pp":psc.recebe(t,d)
		"px":px.chega(d)
		"ct","cp":cn.recebe(t,d)
		"nv","lj","bg","mel","esp":nm.recebe(t,d)
		"vg","nvp","amp","ev":mp.recebe(t,d)
		"tm":mau.chega(d)
		"on":mau.onda(d)
		"rz":mau.raio(d)
		"mf":rg.faz(["mfim",str(d.d)])
		"mr":rg.faz(["mrec",{"mo":int(d.mo),"po":int(d.get("po",0) if d.get("po") else 0)}])
		"ra":if str(d.k)!="po":rg.faz(["achou",str(d.k),int(d.n)])
		"sj":pi.soltas(d.get("l",[]))
		"pv":pi.racha(d)
		"ui":sn.em("uivo",d.x,d.z,170)
		"pl":
			var l=[];var g=d.get("g",{});for k in g:if float(g[k])>0:l.append(Coleta.nome(k,int(g[k])))
			ui.avisa("Pegaram coisas do seu baú!" if l.size() else "O baú estava vazio",", ".join(l)+". Derrube quem está com o saco." if l.size() else "Os piratas estão indo embora.",6.0);som("alerta")
		"lt":
			var a=Time.get_ticks_msec();lento=a+int(float(d.s)*1000);if a-lentoA>20000:lentoA=a;ui.avisa("Você está congelando","Anda mais devagar por uns segundos.",1.8)
		"gr":mp.recebe(t,d);grupo=d.get("l",[]).map(func(a):return Rede.limpa(str(a.n)));tu.recebe(t,d)
		"tj","ub","nn","nd","nf","jv","lp","lf","lb","vb","sb","ca":br.recebe(t,d)
		"cx":mo.chega(d)
		"av","avg":ui.avisa(str(d.get("a",d.get("x",""))),str(d.get("b","")),5.2 if d.get("al") else 3.6)
		"atu":ui.avisa("Atualização em %d s"%int(d.s),"O jogo pausa e continua sozinho, do mesmo lugar.",5)
func ilha(r)->void:
	var I=M.L[int(r.i)];var era=I.id;var d0=I.d;M.poe(r);var d=I.d
	if era!=I.id:
		il.poe(I);if I.m:rd.manda({"a":"dt","i":I.i})
		cs.remonta(I)
		il.quadro(pos,0,true);fundo_novo()
	else:
		if il.nos.has(I.i) and il.nos[I.i].perto:il.bau(il.nos[I.i])
		cs.ob_.pede(I);if I.pmN:md.monta(I);rg.mudou()
	if I.i==minha:return
	var mesmo=d0!=null and d!=null and d0.n==d.n
	if d!=null and d.get("o") and not(mesmo and d0.get("o")):ui.avisa(str(d.n)+" entrou no mar","Nível %d"%int(d.get("v",1))+(", iniciante" if d.get("c") else ""),2.6)
	elif d0!=null and d0.get("o") and not(mesmo and d.get("o")):ui.avisa(str(d0.n)+" saiu do jogo","",2.2)
const MORTE={"raio":"Um raio caiu em você.","canhaop":"O canhão dos piratas derrubou você.","pirata":"Um pirata derrubou você.","capitao":"O capitão pirata derrubou você.","caranguejo":"Um caranguejo gigante derrubou você.","gelado":"Um caranguejo de gelo derrubou você.","brasa":"Um caranguejo de brasa derrubou você.","rei":"O rei caranguejo venceu a luta.","tubarao":"Um tubarão pegou você no mar aberto.","lobo":"Os lobos pegaram você.","alfa":"O lobo alfa derrubou você.","colosso":"O colosso esmagou você.","fantasma":"Um pirata fantasma derrubou você.","almirante":"O almirante fantasma derrubou você.","urso":"O urso polar derrubou você.","cobra":"Uma cobra derrubou você.","gosma":"Uma gosma derrubou você.","morcego":"Um morcego derrubou você.","esqueleto":"Um esqueleto derrubou você.","arqueiro":"A flecha de um esqueleto derrubou você.","sapo":"Um sapo venenoso derrubou você.","bruxo":"O fogo de um bruxo derrubou você.","golem":"Um golem esmagou você.","guardiao":"O guardião da caverna derrubou você.","veneno":"O veneno da cobra venceu. Coma uma fruta para cortar.","polvo":"O polvo gigante esmagou você.","lava":"A lava do Vulcão Negro queimou você.","sede":"A sede venceu.","fome":"A fome venceu."}
func morreu(d:Dictionary)->void:
	var cai:Array=d.cai if d.get("cai") is Array else []
	tut.morreu(co.carga()>0 or cai.size()>0)
	qd.comeca()
	fur.agacha(false);au.liga(false,"")
	if mo.ab:mo.fecha()
	mp.fecha()
	cr.corta();ct.fecha()
	br.solta_leme(true);br.bordo=false;br.car=null;br.sb=null;hp=100;fome=maxf(fome,60);sede=maxf(sede,60);golpe=-1;var q=str(d.get("q",""));ui.pn.msg={"t":"Você não voltou","p":Rede.limpa(str(d.get("n","")))+" venceu a luta." if q=="jogador" else MORTE.get(q,"Você caiu."),"b":"Acordar na sua ilha","f":func():ui.pn.abre("")}
	if cai.size()>0:ui.pn.msg.d="Caiu junto com a mochila: "+", ".join(cai.map(func(q):return Coleta.nome_k(str(q[0]),int(Coleta.n1(q[1])))+Coleta.bn_n(q[2] if q.size()>2 else null)))+". Fica 5 minutos no lugar."
	ui.pn.abre("msg")
# o servidor manda a pessoa para outro lugar: voltou para casa, ou andou mais do que podia
func volta(d:Dictionary)->void:
	if d.get("cv"):cvn.leva(d);return
	rd.ep=int(d.ep);rd.ult="";vy=0;vel=0
	if d.get("casa") and minha>=0:
		var I=M.L[minha];var h=d.get("h");pos=Vector3(d.x if h!=null else I.x,0,d.z if h!=null else I.z+2.5);yaw=float(d.y) if h!=null else PI;cy=yaw
	else:pos.x=float(d.x);pos.z=float(d.z)
	br.voltou(d);if br.bordo:alv=pos;return
	M.perto(pos.x,pos.z);nada=false;pos.y=M.chao(pos.x,pos.z);if d.get("h")!=null:pos.y=maxf(pos.y,float(d.h)) if float(d.h)-pos.y<6 else pos.y
	if pos.y<-1:pos.y=0
	alv=pos+Vector3(0,1.45,0);il.quadro(pos,0,true)
# ───────── criar ou mudar o personagem: ele fica na frente da câmera enquanto a pessoa escolhe
func abre_visual()->void:
	var ini=estado=="ini";var v=Pessoa.vis_ok(rd.vis,rd.cor).duplicate();var p=pos
	if ini:
		var r=34.0;while r>8 and M.alt(658,25-r)<.7:r-=.4
		p=Vector3(658,0,25-r);p.y=M.chao(p.x,p.z)
	var s=atan2(dia.sol.x,dia.sol.z);var az=s+.5
	for k in[.5,-.5,1,-1,1.6,-1.6,2.3,-2.3,3.1]:
		var a=s+k;var ok=true
		for I in M.viz:
			for n in I.nos:
				for t in range(1,6):if Vector2(p.x+sin(a)*t-n.x,p.z+cos(a)*t-n.z).length()<n.y+.3:ok=false
		if ok:az=a;break
	vis={"ini":ini,"f":rd.fem,"v":v,"p":p,"az":az,"g":0.0 if ini else .35,"b":0.0,"y":yaw,"n":rd.nome};ui.pn.abre("criar");veste_vis();luz(true)
func veste_vis()->void:P.veste(vis.f,vis.v,rd.cor,cfg.q)
func fecha_visual(ok:bool)->void:
	if vis==null:return
	var v=vis
	if v.ini:
		if ok:
			if v.n.length()<2:ui.pn.falta=true;ui.pn.monta();return
			if ui.pn.livre!=null and not ui.pn.livre.livre and ui.pn.livre.n==v.n:ui.pn.monta();return
			rd.nome=v.n;rd.fem=v.f;rd.vis=v.v;rd.muda=true;rd.guarda();ui.trava=true;ui.pn.monta();ui.recado("Entrando no mar…");rd.liga();return
		rd.desliga();rd.larga_g();ui.trava=false;ui.recado("")
	elif ok:rd.fem=v.f;rd.vis=v.v;rd.guarda();rd.manda({"a":"pf","v":v.f,"vi":v.v})
	vis=null;ui.pn.abre("");P.veste(rd.fem,Pessoa.vis_ok(rd.vis,rd.cor),rd.cor,cfg.q);luz(true)
	if v.ini:P.position=ENT
func cam_visual(dt:float)->void:
	var v=vis;var W=ui.LW;var H=ui.LH;var x=ui.pn.cx;var de=W>H*1.05;var w=W-x.size.x-24 if de else W;var h=H if de else H-x.size.y-20;var F=34.0;var k=2*tan(deg_to_rad(F/2));var D=maxf(2.5/(k*maxf(h,60)/H),1.55/(k*maxf(w,60)/H));var p:Vector3=v.p
	if not ui.arr:
		if v.ini:v.b+=dt
		else:v.g+=dt*.55
	P.position=p;P.rotation=Vector3(0,v.az+v.g+(sin(v.b*.75)*.75 if v.ini else 0.0),0);tid+=dt;P.amostra("parado",tid/17.0);P.poe(firme(30,dt));var y=p.y+1.02;var X=p.x+sin(v.az)*D;var Z=p.z+cos(v.az)*D
	cam.position=Vector3(X,maxf(y+.22*D/4,M.alt(X,Z)+.5),Z);cam.look_at(Vector3(p.x,y,p.z));var s=2*cam.near*tan(deg_to_rad(F/2));var cx=w/2 if de else W/2;var c=H/2 if de else h/2;cam.set_frustum(s,Vector2((W/2-cx)/H*s,(c-H/2)/H*s),.2,1800)
# ───────── reflexo da Alta
func reflexo(ja:=false)->void:
	if cvn.I:return
	var mt:ShaderMaterial=mar.material_override;var on=cfg.q==2 and cfg.re
	if not on:
		if esp.render_target_update_mode!=SubViewport.UPDATE_DISABLED:esp.render_target_update_mode=SubViewport.UPDATE_DISABLED;mt.set_shader_parameter("uRl",0.0)
		return
	var v=get_viewport().get_visible_rect().size*ui.esm*(.7 if ultra() else .5);var tm=Vector2i(maxi(64,roundi(v.x)),maxi(64,roundi(v.y)));if esp.size!=tm:esp.size=tm;ja=true
	espN+=1
	if (cel or junta)and espN%2 and not ja and espN>2:return      # como no jogo: no celular a imagem do reflexo é refeita um quadro sim, outro não. Na Ultra, as nuvens são feitas no quadro que sobra (nuvens.gd)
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
	if estado!="jogo" or area==null or nada:ui.avisa("Vá para o meio da ilha","O teste corre em volta dela.",3);return
	var era=cfg.duplicate();var R_=[];tst={"t":0.0,"l":PackedFloat32Array(),"on":false,"q":0,"de":4 if forte() else 3};ui.pn.abre("");rit.limita(false,false);ui.pn.res=[]
	for q in tst.de:
		if tst==null:break
		tst.q=q;tst.on=false;cfg.q=mini(q,2);cfg.ul=q==3;cfg.s=-1;cfg.re=true;cfg.lim=false;cfg.limU=false;await vai("jogo")
		if tst==null:break
		tst.t=0.0;tst.l=PackedFloat32Array();await get_tree().create_timer(1.6).timeout
		if tst==null:break
		tst.on=true
		while tst!=null and tst.t<SEG:await get_tree().process_frame
		if tst==null:break
		var l:PackedFloat32Array=tst.l;l.sort();var s=0.0;for v in l:s+=v
		var n=maxi(1,int(l.size()*.01));var p=0.0;for i in n:p+=l[l.size()-1-i]
		var vt=get_viewport().get_visible_rect().size*ui.esm;R_.append({"n":UN[q],"m":roundi(l.size()/s),"p":roundi(n/p),"x":roundi(l[l.size()-1]*1000),"r":"%dx%d"%[roundi(vt.x),roundi(vt.y)]})
	var ok=tst!=null;ui.pn.raio=""
	if ok and(cel and mini(R_[1].m,R_[2].m)<57 or args.has("raio")):tst.on=false;ui.pn.raio=await raio_x()
	var nn=[cfg.nv0,cfg.nv1,cfg.nv2,cfg.nv3];tst=null;cfg=era;for q in 4:cfg["nv%d"%q]=nn[q]
	guarda();ui.joy=Vector2.ZERO;var h=DisplayServer.screen_get_refresh_rate()
	if ok:ui.pn.res=R_;ui.pn.rodape=sobre()+(" Tela de %d Hz: a média não passa disso."%roundi(h) if h>0 and(cel or OS.has_feature("mobile")) else "")+(" Na nitidez Automática fica mais leve." if cfg.nit==2 and R_[1].m<57 else "")
	await vai("jogo")
	if ok:ui.pn.abre("res")
# ───────── exame completo: parado onde a pessoa está, desliga uma parte do jogo de cada vez e mede o que muda. Entre uma e outra mede tudo ligado de novo, para o aparelho esquentando não enganar. Desenha um pouco maior que a tela, para o limite de 120 não esconder a diferença
var exa=null
func exame()->void:
	if exa!=null or tst!=null or carr or estado!="jogo":return
	ui.pn.abre("");rit.limita(false,false);exa={"n":"tudo ligado","k":0.0};var lig=ui.mc.lin.tent;ui.mc.lin.liga();var vp=get_viewport();var er=cfg.re;var e0=vp.scaling_3d_scale
	var mede_=func(s:float,q:=.3)->Dictionary:
		var t0=Time.get_ticks_msec();while Time.get_ticks_msec()-t0<q*1000:await get_tree().process_frame
		pS={};var r={"n":0,"t":0.0,"J":0.0,"D":0.0};var F=PackedFloat32Array();t0=Time.get_ticks_usec();var u=t0
		while Time.get_ticks_usec()-t0<s*1e6:await get_tree().process_frame;var v=Time.get_ticks_usec();F.append(v-u);u=v;r.n+=1;r.J+=ui.mc.uJ;r.D+=ui.mc.uD
		r.m=(u-t0)/1000.0/maxi(1,r.n)
		# sem os 10% mais lentos: um engasgo solto não conta para nenhuma parte
		F.sort();r.p1=1e6/maxf(1,F[int((F.size()-1)*.99)]);var nn=maxi(1,int(F.size()*.9));for i in nn:r.t+=F[i]/1000.0/nn
		var n=float(maxi(1,r.n));r.J/=n;r.D/=n;r.p={};for k in pS:r.p[k]=pS[k]/1000.0/n
		return r
	var nor=await mede_.call(3.0,2.0);var lin_=ui.mc.lin.texto(12)
	exa.n="com menos pontos";vp.scaling_3d_scale=e0*.7071;var me=await mede_.call(2.5,1.5);vp.scaling_3d_scale=e0*(1.0 if 1000/nor.t<ui.mc.hz*.92 else 1.3 if cfg.q else 1.6)
	var ch=[];var pl=[];for n in il.nos.values():
		if n.perto:for c in n.perto.get_children():
			if c.has_meta("lo"):pl.append(c)
			elif c is GeometryInstance3D and c.material_override and str(c.material_override.resource_path).contains("chao"):ch.append(c)
	var lem={};var vis_=func(l:Array,on:bool):
		for c in l:
			if not is_instance_valid(c):continue
			if on:c.visible=lem.get(c,true);il.pdV=true
			else:lem[c]=c.visible;c.visible=false
	var nos_=func(D:Dictionary)->Array:
		var l=[];for o in D.values():if o.no:l.append(o.no)
		return l
	var bi_=func(on:bool):
		gd.visible=on;if on:des.erase("bichos")
		else:des.bichos=1
	var viz=[];for n in il.nos.values():if area==null or n.I!=area:viz.append(n.raiz)
	var A=[["a sombra",func(on):sol.shadow_enabled=on and sombra],["as bordas lisas",func(on):vp.msaa_3d=msaa() if on else Viewport.MSAA_DISABLED],["o reflexo no mar",func(on):cfg.re=er and on;reflexo(true)],["o mar",func(on):mar.visible=on],["o preparo das nuvens",func(on):nvs.parado=not on],["o céu e as nuvens",func(on):ceu.visible=on;nuv.visible=on and not nvs.on;nvs.parado=not on],["o chão",func(on):vis_.call(ch,on)],["o capim, as plantas e as árvores",func(on):vis_.call(pl,on)],["as casas",func(on):vis_.call(nos_.call(cs.ob),on)],["as obras",func(on):vis_.call(nos_.call(cs.ob_.ob),on)],["as coisas da casa",func(on):vis_.call(nos_.call(cs.ob_.co),on)],["a muralha",func(on):vis_.call(nos_.call(cs.ob_.mu),on)],["as ilhas vizinhas",func(on):vis_.call(viz,on)],["os animais",bi_],["os barcos",func(on):br.visible=on],["as outras pessoas",func(on):gt.visible=on],["os nomes",func(on):ui.nomes.visible=on],["os botões",func(on):ui.pai.visible=on],["o medidor",func(on):ui.mc.visible=on]]
	var R_=[];var bas=await mede_.call(1.2,.6);var b0=bas;var i=0
	for x in A:
		if exa.has("fim"):break
		i+=1;exa.n="sem "+x[0];exa.k=float(i)/A.size();ui.med.queue_redraw();x[1].call(false);var m=await mede_.call(1.2);x[1].call(true);var b1=await mede_.call(.9)
		R_.append({"n":x[0].split(" ",true,1)[1],"t":(b0.t+b1.t)/2-m.t,"c":(b0.J+b1.J)/2-m.J,"d":(b0.D+b1.D)/2-m.D});b0=b1
	var tp_:=""
	if not exa.has("fim"):
		exa.n="esconder atrás das paredes";var d1_:=vp.get_render_info(Viewport.RENDER_INFO_TYPE_VISIBLE,Viewport.RENDER_INFO_DRAW_CALLS_IN_FRAME);cs.com_tapa=true;var c_=await mede_.call(1.5,1.0);var d2_:=vp.get_render_info(Viewport.RENDER_INFO_TYPE_VISIBLE,Viewport.RENDER_INFO_DRAW_CALLS_IN_FRAME);cs.com_tapa=false;var s_=await mede_.call(.9)
		tp_=" Esconder atrás das paredes (desligado no jogo, só medido aqui; mais é melhor): poupa %s ms, sendo desenho %s; %d desenhos viram %d."%[("%.2f"%((b0.t+s_.t)/2-c_.t)).replace(".",","),("%.2f"%((b0.D+s_.D)/2-c_.D)).replace(".",","),d1_,d2_]
	var tri_:=""
	if not exa.has("fim"):
		exa.n="contando os triângulos";ui.med.queue_redraw()
		tri_=await Conta.texto(self)
		tri_+=" Câmera a %d m da pessoa, tela %s."%[roundi(cam.position.distance_to(pos+Vector3(0,1.45,0))),"em pé" if ui.LW<ui.LH else "deitada"]
	vp.scaling_3d_scale=e0;ajusta();ui.nitidez();des={};var ok=not exa.has("fim");exa=null;if not lig and not ui.mc.liga():ui.mc.lin.desliga()
	ui.med.queue_redraw();if not ok:return
	R_.sort_custom(func(a,b):return a.t+a.c+a.d>b.t+b.c+b.d);var f=func(v):return ("%.1f"%v).replace(".",",")
	var P_=[];for k in nor.p:P_.append([nor.p[k],k])
	P_.sort();P_.reverse();var so=0.0;for e in P_:so+=e[0]
	ui.pn.res=R_;ui.pn.rodape="Qualidade %s. Lugar: %s. Tudo ligado: %s ms por quadro (%d fps, pior 1%% %d), sendo jogo %s, desenho %s e placa %s ms. Com metade dos pontos na tela: %d fps."%[UN[qi()],onde(),f.call(nor.t),roundi(1000/nor.t),roundi(nor.p1),f.call(nor.J),f.call(nor.D),f.call(maxf(0,nor.t-nor.J-nor.D)),roundi(1000/me.t)]+tp_+tri_
	ui.pn.raio="\nContas do jogo (ms por quadro): "+", ".join(P_.map(func(e):return "%s %s"%[e[1],("%.2f"%e[0]).replace(".",",")]))+", resto %s.\nProcessador: %s.\nAnimais %d, pessoas %d, %s. "%[("%.2f"%maxf(0,nor.J-so)).replace(".",","),lin_ if lin_!="" else "não deu para ler neste aparelho",gd.l.size(),gt.l.size(),dia.relogio()]+sobre();ui.pn.abre("exa")
# raio-x: quanto tempo cada parte toma da placa neste aparelho. Desenha maior que a tela, para passar do limite dela, e tira uma parte de cada vez. Fica atrás da tela de carregamento e vai só no texto copiado
func raio_x()->String:
	var sai="\nRaio-x (ms por quadro que cada parte toma):"
	for q in[1,2]:
		cfg.q=q;cfg.ul=false;cfg.s=-1;await vai("jogo");carr=true;ui.pai.visible=false;ui.med.visible=false;ui.cg.abre("Medindo o que pesa na placa");await quadros(3)
		var vp=get_viewport();vp.scaling_3d_scale=1.5 if q==1 else 1.2;var o=pos+Vector3(0,2.7,0);var a0=atan2(area.x-pos.x,area.z-pos.z) if area else 0.0;var ch=[];var pl=[]
		for n in il.nos.values():
			if n.perto:
				for c in n.perto.get_children():
					if c.has_meta("lo"):pl.append(c)
					elif c is GeometryInstance3D and c.material_override and str(c.material_override.resource_path).contains("chao"):ch.append(c)
		var mede_=func(refl:=true)->float:
			var s=0.0;var n=0
			for k in 2:
				var a=a0+k*2.2;cam.set_perspective(70 if ui.LW<ui.LH else 58,.2,1800);cam.position=o;cam.look_at(o+Vector3(sin(a),-.22,cos(a)));await quadros(4)
				var t0=Time.get_ticks_usec()
				for i in 7:
					if refl:reflexo()
					await get_tree().process_frame
				s+=(Time.get_ticks_usec()-t0)/1000.0;n+=7
			return s/n
		var vis_=func(l:Array,on:bool):for c in l:c.visible=on
		var dd=[100];await mede_.call();var tudo=await mede_.call();var P_=[["sombra",func(on):sol.shadow_enabled=on],["bordas lisas",func(on):vp.msaa_3d=msaa() if on else Viewport.MSAA_DISABLED],["mar",func(on):mar.visible=on],["céu",func(on):ceu.visible=on;nuv.visible=on and not nvs.on;nvs.parado=not on],["chão",func(on):vis_.call(ch,on)],["plantas",func(on):vis_.call(pl,on)],["distância pela metade",func(on):dd[0]=cfg.dist if not on else dd[0];cfg.dist=dd[0] if on else 50;lod()]]
		var r=[];var i=0
		for p in P_:p[1].call(false);r.append("%s %.1f"%[p[0],tudo-await mede_.call()]);p[1].call(true);i+=1;ui.cg.poe(float(i)/(P_.size()+2))
		if q==2:cfg.re=false;reflexo();r.append("reflexo %.1f"%(tudo-await mede_.call()));cfg.re=true
		var e0=vp.scaling_3d_scale;vp.scaling_3d_scale=e0*.7071;r.append("metade dos pontos %.1f"%(tudo-await mede_.call()));var v=vp.get_visible_rect().size*e0
		sai+="\n%s em %dx%d: tudo %.1f; "%[UN[q],roundi(v.x),roundi(v.y),tudo]+", ".join(r);ui.nitidez();ajusta();carr=false
	return sai
# ───────── nitidez automática. Trocar os pontos refaz a imagem inteira, e a tela pisca (visto no Adreno 825, 29/12). Por isso ela se acerta atrás da tela de carregar (acha_nit) e, com o jogo andando, só desce se faltar para os 60 por vários segundos: no máximo uma vez por minuto, e nunca na Ultra, que é a do visual. Subir de novo, só na próxima tela de carregar
var an={}
func poe_nit(n:int)->void:
	cfg["nv%d"%qi()]=n;guarda();ui.nitidez();lod();fiz("a nitidez mudou para %s"%pontos())
	if args.has("fala"):print("nitidez ",n," = ",snappedf(ui.esm,.001)," aos ",an.seg)
# atrás da tela de carregamento: mede poucos quadros e desce enquanto a placa não alcança 51 fps e descer ajudar
func acha_nit()->void:
	if cfg.nit!=1:return
	var N=ui.nivs(qi());var k="nv%d"%qi();var antes=0.0;var h=DisplayServer.screen_get_refresh_rate();var lento=maxf(19.5,1180.0/h if h>20 else 0.0);cam.position=pos+Vector3(0,2.7,0);cam.set_perspective(70 if ui.LW<ui.LH else 58,.2,1800)
	for v in N.size():
		var a=yaw+v*1.3;cam.look_at(cam.position+Vector3(sin(a),-.2,cos(a)));mar_ceu();reflexo(true);await quadros(4);var t0=Time.get_ticks_usec()
		for i in 10:reflexo();await get_tree().process_frame
		var ms=(Time.get_ticks_usec()-t0)/10000.0
		if antes>0 and ms>antes*.93:cfg[k]=maxi(0,int(cfg[k])-1);ui.nitidez();break
		if ms<lento or int(cfg[k])>=N.size()-1:break
		antes=ms;cfg[k]=int(cfg[k])+1;ui.nitidez()
	guarda();lod();if args.has("fala"):print("abriu na nitidez ",cfg[k]," = ",snappedf(ui.esm,.001))
func auto_nit(dt:float)->void:
	if cfg.nit!=1 or tst!=null or ui.pn.modo!="" or not DisplayServer.window_is_focused():an.erase("t");return
	if not an.has("bom"):an={"bom":0.0,"ruim":0.0,"teto":int(cfg["nv%d"%qi()]),"pausa":70.0,"subiu":-99.0,"seg":0.0,"mv":{},"fixa":-1.0,"testa":null}
	if not an.has("t"):an.t=0.0;an.n=0;an.x=0.0;an.l=0;an.acorda=3
	an.t+=dt;an.n+=1;an.x=maxf(an.x,dt);if dt>.025:an.l+=1
	if an.t<1.0:return
	var f=an.n/an.t;var x=an.x*1000;var l=an.l;an.t=0.0;an.n=0;an.x=0.0;an.l=0;an.seg+=1.0
	if an.acorda>0:an.acorda-=1;return
	var N=ui.nivs(qi());var nv=int(cfg["nv%d"%qi()]);var h=DisplayServer.screen_get_refresh_rate();var alvo=minf(57.0,h-3.0) if h>20 else 57.0
	# baixar várias vezes sem ganhar nada andando: o limite não é a placa. Volta para a mais nítida das iguais e espera 10 minutos
	if an.fixa>=0 and an.seg-an.fixa>600:an.fixa=-1.0;an.mv={}
	if cel and vel>.6:
		var m=an.mv.get(nv,[0.0,0]);m[0]+=minf(60,f);m[1]+=1;an.mv[nv]=m
		if an.fixa<0 and nv>=2 and m[1]>=4:
			for k in nv-1:
				var b=an.mv.get(k)
				if b and b[1]>=3 and m[0]/m[1]-b[0]/b[1]<2.5:an.fixa=an.seg;an.testa=null;an.teto=k;an.ruim=0.0;poe_nit(k);return
	if an.testa!=null:
		an.testa.n+=1;if an.testa.n<3:return
		if f-an.testa.f<2 and(an.testa.f<50 and nv>=N.size()-1 or an.testa.f>=57):an.fixa=an.seg;an.teto=an.testa.de;an.ruim=0.0;var de=an.testa.de;an.testa=null;poe_nit(de);return
		an.testa=null
	# uma travadinha sozinha não conta; muitos quadros lentos no mesmo segundo contam
	if f<alvo and not(x>70 and l<=3) or l>=9:an.ruim+=1.0;an.bom=maxf(0,an.bom-12)
	else:an.ruim=maxf(0,an.ruim-.5);an.bom+=1.0
	if an.ruim>=(5 if qi()==3 else 4):
		an.ruim=0.0
		if nv<N.size()-1 and an.fixa<0 and an.seg-an.subiu>60 and(qi()<3 or f<45):
			an.subiu=an.seg
			an.testa={"f":f,"n":0,"de":nv};an.teto=nv+1;an.bom=0.0
			poe_nit(nv+1)
	# sobrou por bastante tempo: da próxima vez que carregar, começa um degrau mais nítida
	elif an.bom>90 and nv>0 and not an.has("sobe"):an.sobe=1;cfg["nv%d"%qi()]=nv-1;guarda()
func roda_teste(dt:float)->void:
	if tst==null or estado!="jogo" or area==null:return
	if tst.on:tst.t+=dtR;tst.l.append(dtR)
	var a=atan2(pos.x-area.x,pos.z-area.z);var r=Vector2(pos.x-area.x,pos.z-area.z).length();var d=a+PI/2+clampf((23.0-r)*-.06,-.7,.7);cy+=dif(cy,d+sin(tst.t*1.1)*1.5)*(1-exp(-dt*2.2));var e=dif(cy,d);ui.joy=Vector2(-sin(e),cos(e));cp=.32+.14*sin(tst.t*.8);olhou=1
	ui.med.queue_redraw()
# ───────── o que cada parte do quadro gasta, em microssegundos. Só conta com o medidor completo ligado. des: partes desligadas pelo exame
var mede_p:=false;var pT:=0;var pS:={};var des:={}
func pa(n:String)->void:
	if mede_p:var t=Time.get_ticks_usec();pS[n]=pS.get(n,0)+t-pT;pT=t
func pb()->void:if mede_p:pT=Time.get_ticks_usec()
func _process(dt:float)->void:
	if not carr:rit.quadro()
	uT=fmod(uT+dt,4000.0);RenderingServer.global_shader_parameter_set("g_t",uT);if M==null:return
	if carr:mar_ceu();return
	mede_p=ui.mc.liga() or exa!=null;pb();olha_nova(dt)
	roda_teste(dt);if estado=="jogo" and exa==null:auto_nit(dt)
	if M!=null:cl.tp=mau.forca(estado!="jogo" or cvn.I!=null);cl.tempo(minf(dt,.05));cl.clarao=maxf(cl.clarao,mau.luz())
	var dr=dt;dt=minf(dt,.05);luz();pa("luz e hora")
	if estado=="jogo":so.quadro(dt)
	if vis!=null:cam_visual(dt);fundo_som(dt)
	elif estado=="ini":cam_ini(dt);fundo_som(dt)
	else:
		M.perto(pos.x,pos.z);cvn.vigia();mares(dt);arq.antes();anda(dt);co.quadro(dt);arq.mira(dt);cav.quadro(dt);md.quadro(dt);pa("andar e bater");br.quadro(dt,pos);agt.quadro(dt);pa("barcos e água");pose(dt);pa("meu corpo");camera(dt);pa("câmera")
	if estado=="jogo":
		cs.of.limite(100.0 if em_casa(pos) else PERTO_C)
		il.quadro(pos,dt);capim_agora()
		var nv_:bool=il.pdV;if nv_:tro.toma(il,cfg.q==2)
		il.poda(cam.position);tro.quadro(cam.position,dt,nv_);pa("ilhas e capim");cs.quadro(pos,dt);fa.quadro();pa("casas e obras");gt.quadro(minf(dr,.25));pa("outras pessoas")
		if not des.has("bichos"):gd.quadro(pos,dt);fr.quadro(pos,dt);pi.quadro(dt);lt.quadro(dt);efx.quadro(dt);px.quadro(dt)
		arq.quadro(dt);psc.quadro(dt);cn.quadro(dt);nf.quadro(dt);nm.quadro(dt);mp.quadro(dt);tu.quadro(dt)
		pa("bichos");manchas();pa("manchas no chão");rd.transmite(dr,pos,yaw,vel,nada and br.sb==null,ui.janela() or vis!=null);area=M.ilha(pos.x,pos.z,1.25);perigo(dt);pa("rede")
	elif tro.l.size():tro.larga();il.pdV=true
	mar_ceu();pa("mar e céu");nvs.quadro(dt);pa("nuvens");reflexo();pa("reflexo");if dor>0:dor-=dt*1.8
	cl.quadro(dt);mau.quadro(dt);enf.quadro(dt);pa("tempo")
	cvn.quadro(dt)
	tut.quadro(dt)
	ve=Vector2(sin(br.vento),cos(br.vento)) if estado=="jogo" else Vector2(-.1035,-.9946);venta();RenderingServer.global_shader_parameter_set("g_pl",Vector4(P.position.x,P.position.y,P.position.z,vel) if estado!="ini" else Vector4(0,-99,0,0));RenderingServer.global_shader_parameter_set("g_vt",Vector4(ve.x,ve.y,sin(yaw),cos(yaw)));pa("vento")
# a ilha do tesouro que está afundando desce aos poucos até onde o servidor disse
var tAf:=0.0;var afA:=Vector4.ZERO
func mares(dt:float)->void:
	for I in M.viz:
		if I.has_meta("alvo"):I.sink=move_toward(I.sink,I.get_meta("alvo"),dt*.6)
	# e a água precisa saber: sem isso o mar não era desenhado em cima do que já afundou, e ficava um buraco da cor do céu
	tAf-=dt;if tAf>0:return
	tAf=.1;var b:Mundo.Ilha=null;var bd=1e9
	for I in M.L:
		if I.m and I.sink>.01 and not I.m.get("cava",false):var d=Vector2(I.x-pos.x,I.z-pos.z).length();if d<bd:bd=d;b=I
	var v=Vector4(b.x,b.z,b.m.r*1.76,b.sink) if b else Vector4.ZERO
	if v.distance_to(afA)>.004:afA=v;for m in aguas():m.set_shader_parameter("uAf",v)
# tubarão chegando perto de quem está nadando: avisa e faz o som
var tTubS:=0.0
# música: piratas, fantasmas ou chefe por perto (ou a jangada pirata chegando) pedem a música, que ainda dura 9 s depois do perigo
var tMu:=0.0;var perS:=0.0
func musica_perigo(dt:float)->void:
	perS=maxf(0.0,perS-dt);tMu-=dt;if tMu>0:return
	tMu=.25
	var p:=false
	for L in[fr.l,pi.l]:
		for e in L.values():
			if e.cai or e.get("esc"):continue
			var r:=62.0 if e.k in[3,9,10,11,13] else 26.0 if e.k==22 else 38.0 if e.k in[4,5,12] else 0.0
			if r>0 and Vector2(e.x-pos.x,e.z-pos.z).length()<r:p=true;break
		if p:break
	if not p:
		for N in pi.nav.values():if N.f==1 and Vector2(N.b.x-pos.x,N.b.z-pos.z).length()<130:p=true;break
	if not p and cl.tp>.5 and mau.mar_bravo():p=true
	if p:perS=9.0
	if so.caido() or ui.pn.modo=="msg":perS=0.0
	sn.musica(perS>0)
func perigo(dt:float)->void:
	musica_perigo(dt)
	tTub-=dt;tTubS-=dt;if tTubS<=0 and nada:
		for a in fr.tb.values():if Vector2(a.x-pos.x,a.z-pos.z).length()<24:tTubS=3.4;sn.em("tubarao",a.x,a.z,40);break
	if not nada or tTub>0:return
	for t in tub:if Vector2(float(t[1])-pos.x,float(t[2])-pos.z).length()<48:tTub=6.0;ui.avisa("Tubarão por perto!","Volte para a praia.",2.6);som("meta");return
func mar_ceu()->void:
	var c=cam.position;var q=7.2 if celq() else 5.2;var cx=roundf(c.x/q)*q;var cz=roundf(c.z/q)*q
	# a posição guardada pelo Godot tem menos casas: comparada com cx, dava sempre diferente, e as costas eram refeitas em todo quadro
	if absf(mar.position.x-cx)>.01 or absf(mar.position.z-cz)>.01:
		mar.position=Vector3(cx,0,cz);for m in aguas():m.set_shader_parameter("uC",Vector2(cx,cz))
		M.c=Vector2(cx,cz);costas()
	ceu.position=c;(nuv.material_override as ShaderMaterial).set_shader_parameter("pos",Vector3(c.x*.8+sin(uT*.004)*90,0,c.z*.8))
# de tempos em tempos passa uma rajada de vento, que mexe o capim, as copas e a água
# de tempos em tempos passa uma rajada de vento, que mexe o capim, as copas e a água
var rk:=-1;var ro:=0.0;var rv:=Vector2(-.1035,-.9946);var ve:=Vector2(-.1035,-.9946)      # ve: para onde o vento sopra agora; rv: quando a rajada começou
func venta()->void:
	var k=int(uT/34.0);var s=uT-k*34.0-5.0;var w=0.0
	if estado=="jogo" and s>0 and s<17:
		if k!=rk:rk=k;rv=ve;ro=cam.position.x*rv.x+cam.position.z*rv.y-95.0
		w=.8
	rj=Vector4(rv.x,rv.y,ro+13.5*s,w);RenderingServer.global_shader_parameter_set("g_rj",rj)
func cam_ini(dt:float)->void:
	if not ui.arr:gir*=1.0-minf(1.0,dt*.5)
	P.rotation=Vector3(0,AZ+gir-.12,0);tid+=dt;P.amostra("parado",tid/17.0);P.poe(1.0)
	var W=ui.LW;var H=ui.LH;var F=36.0;var k=2.0*tan(deg_to_rad(F/2));var ep=W<H*1.05;var r=livre;var px=minf(r.size.y*(.96 if ep else .6),r.size.x*(.95 if ep else .9));var D=clampf(1.9*H/(k*maxf(60,px)),3.4,14);var a=AZ+sin(uT*.17)*.09;var p=ENT
	var X=p.x+sin(a)*D;var Z=p.z+cos(a)*D;cam.position=Vector3(X,maxf(p.y+1.25+D*.03,M.alt(X,Z)+.6),Z);cam.look_at(Vector3(p.x,p.y+1,p.z))
	var cx=r.position.x+r.size.x/2;var cy_=r.position.y+r.size.y*(.5 if ep else .62);var s=2*cam.near*tan(deg_to_rad(F/2));cam.set_frustum(s,Vector2((W/2-cx)/H*s,(cy_-H/2)/H*s),.2,1800)
static func dif(a:float,b:float)->float:return wrapf(b-a,-PI,PI)
static func firme(k:float,dt:float)->float:return k*dt/(1.0+k*dt)
const CABECA=.40;var bateu_p:=0.0      # CABECA: quanto da cabeça de quem nada fica fora da água
# o que é duro em volta: árvores e pedras, casas, obras e muralhas. o_: onde a pessoa estava
func solidos(o_:Vector3)->void:
	for I in M.viz:
		if Vector2(pos.x-I.x,pos.z-I.z).length()>I.m.r*1.4:continue
		if I.pV!=I.nV or absf(pos.x-I.pX)+absf(pos.z-I.pZ)>2.0:I.pega_perto(pos)
		for n in I.pN:
			var dx=pos.x-n.x;var dz=pos.z-n.z;var d=dx*dx+dz*dz
			if d<n.y*n.y and d>1e-6:d=sqrt(d);pos.x=n.x+dx/d*n.y;pos.z=n.z+dz/d*n.y
	for I in M.viz:
		if I.lar and absf(pos.x-I.x)<62 and absf(pos.z-I.z)<62:var D_=Vector3(I.x,-I.sink,I.z);pos=I.lar.anda(pos-D_,o_-D_,cs.abre(I,pos),chao)+D_
		if (I.sol.size() or I.mur.size()) and absf(pos.x-I.x)<110 and absf(pos.z-I.z)<110:var D_=Vector3(I.x,-I.sink,I.z);pos=cs.ob_.anda(I,pos-D_,o_-D_,I.altura(pos.x,pos.z),pos)+D_
# levou um golpe: a vida, o clarão, o tremor e o empurrão, que vai aos poucos e para no que é duro
func machuca(d:Dictionary)->void:
	var q=str(d.get("q",""));if q=="jogador":empurrao(float(d.get("y",0)),.8)
	elif q=="tubarao":fr.ms.append(["tb",0])
	if d.get("p"):empurrao(float(d.get("y",0)),float(d.p))
	hp=float(d.h);dor=1.0;br.tremor=maxf(br.tremor,.3);sn.toca("dano_m" if rd.fem else "dano_h");if float(d.get("d",0))>1.5 and q!="lava":lt.impacto(pos.x-sin(cy)*.3,pos.y+1.2,pos.z-cos(cy)*.3,.8,1)
var lento:=0;var lentoA:=-99999
func empurrao(y:float,D:float)->void:
	if br.bordo or br.sb or br.pil:return
	var n=ceili(D/.12)
	for k in n:
		var o=pos;var x=o.x+sin(y)*D/n;var z=o.z+cos(y)*D/n;var h=maxf(M.chao_de(x,z,pos.y,pos.y),br.conves(x,z,pos.y));if not cvn.passa(x,z):break
		if not nada and(absf(h-pos.y)>.6 or D>1 and h<.2):break
		pos.x=x;pos.z=z;solidos(o);pos=br.duros(pos,o);if(pos.x-o.x)*sin(y)+(pos.z-o.z)*cos(y)<.02:break
func anda(dt:float)->void:
	fa.onde()
	var tx=ui.janela() or exa!=null or so.caido();var ec=ui.ch.escreve();var j=ui.joy;var kf=(1.0 if Input.is_physical_key_pressed(KEY_W)or Input.is_physical_key_pressed(KEY_UP)else 0.0)-(1.0 if Input.is_physical_key_pressed(KEY_S)or Input.is_physical_key_pressed(KEY_DOWN)else 0.0);var ks=(1.0 if Input.is_physical_key_pressed(KEY_D)else 0.0)-(1.0 if Input.is_physical_key_pressed(KEY_A)else 0.0)
	if ec:kf=0.0;ks=0.0      # escrevendo, as teclas são do texto
	if not ec and not br.bordo and br.pil==null:cy-=((1.0 if Input.is_physical_key_pressed(KEY_RIGHT)else 0.0)-(1.0 if Input.is_physical_key_pressed(KEY_LEFT)else 0.0))*dt*2.2
	var f=kf+j.y;var s=ks+j.x;if args.has("anda"):f=1.0
	if tx:f=0.0;s=0.0
	br.nevoa-=dt;if br.bordo or br.pil:
		if not ec and not tx:s+=(1.0 if Input.is_physical_key_pressed(KEY_RIGHT)else 0.0)-(1.0 if Input.is_physical_key_pressed(KEY_LEFT)else 0.0)
		f=clampf(f,-1,1);s=clampf(s,-1,1);var au=mp.leme(dt,f,s);f=au[0];s=au[1];ui.pula=false;br.sb=null if br.bordo else br.sb
		if br.bordo:br.navega(dt,f,s)
		else:br.conduz(dt,f,s)
		return
	mp.AU=null;if cn.M and cn.anda(dt,f,s):return
	if br.sb:br.sobe(dt);ui.pula=false;return
	var l=sqrt(f*f+s*s);var fx=sin(cy);var fz=cos(cy);var mx=fx*f-fz*s;var mz=fz*f+fx*s;var cor=not ec and Input.is_physical_key_pressed(KEY_SHIFT)or j.length()>.86
	if br.ir!=null:
		if l>.1:br.ir=null
		else:
			var q=br.vai_ate(dt);if br.bordo:return
			if q!=null:l=1.0;mx=q[0];mz=q[1];cor=q[2]
	var v=((4.3 if cor else 2.6) if nada else(Furto.V if fur.on else(6.3 if cor else 4.0)*co.corrida()))*minf(1,l)*(.45 if golpe>=0 or pega>=0 else 1.0)*(.55 if Time.get_ticks_msec()<lento else 1.0) if l>.1 else 0.0;vel=lerpf(vel,v,1-exp(-dt*12))
	if chao:yc=pos.y
	var o_=pos
	if l>.1:
		if arq.M==null:yaw+=dif(yaw,atan2(mx,mz))*(1-exp(-dt*13))
		var st=vel*dt;var h=sqrt(mx*mx+mz*mz);var ux=mx/h;var uz=mz/h
		# embaixo do píer: nadando, passa se a cabeça couber entre a água e a madeira; com onda alta, bate nela. De pé, no raso, não cabe
		var yq=minf(pos.y,yc);var pode=func(x,z):
			if not cvn.passa(x,z):return false
			var te=M.teto(x,z,pos.y)
			if te<50 and M.teto(pos.x,pos.z,pos.y)>50:
				if not nada or M.onda(x,z,uT)+CABECA>te:
					if bateu_p<=0 and vel>1:bateu_p=.7;som("cai")
					return false
				return true
			# em cima de um barco: a borda segura, e quem está de carona em um barco andando não cai dele
			if br.car and chao and br.car.bar and br.car.bar.v>1.5:var e=br.car.bar.u(x,z);if not br.car.bar.K.dentro(e.x,e.y,-.12):return false
			if chao and br.fora_borda(x,z) or br.teto(x,z,pos.y)-pos.y<1.5:return false
			var cv=br.conves(x,z,1e9 if nada else pos.y);var q=maxf(M.chao_de(x,z,pos.y,yc),cv);if cv<q and M.forro(x,z,yq)-q<1.62:return false
			return q-pos.y<(.95 if chao and cv>q-.001 else 1.35 if M.piso(x,z,yq,pos.y)>-50 or Mercante.no_cais(x,z) else .55+st*1.6)
		if br.car==null and(nada or not chao and vy<1 or chao and br.na_escada(ux,uz)) and br.agarra(ux,uz) or nada and ui.pula and br.agarra_pier(ux,uz):br.sobe(dt);ui.pula=false;return
		if pode.call(pos.x+ux*st,pos.z+uz*st):pos.x+=ux*st;pos.z+=uz*st
		elif pode.call(pos.x+ux*st,pos.z):pos.x+=ux*st*.8
		elif pode.call(pos.x,pos.z+uz*st):pos.z+=uz*st*.8
	solidos(o_)
	if l<=.1 and nada and ui.pula and br.agarra_pier(sin(yaw),cos(yaw)):ui.pula=false;return
	pos=nm.anda(br.duros(pos,o_),nada,dt)
	fa.anda(o_,dt)
	bateu_p-=dt;var h0=M.chao_de(pos.x,pos.z,pos.y,yc);var cv=br.conves(pos.x,pos.z,1e9 if nada else pos.y);var h=maxf(h0,cv);var tN=br.teto(pos.x,pos.z,pos.y);var fundo=h<-.4;var ag=M.onda(pos.x,pos.z,uT,true) if fundo else -99.0;var era=nada;var no_b=not era and chao and cv>h0+.02;nada=not no_b and h<ag-1.15 and pos.y<maxf(ag,M.onda(pos.x,pos.z,uT))+(.8 if era else -.6)
	if nada:
		if not era:br.ag.cai_agua(pos.x,pos.z,clampf(.35-vy*.09,.3,1.2))
		# a onda subiu com a pessoa embaixo do píer: a madeira segura a cabeça dela, e ela afunda um pouco
		pos.y=minf(lerpf(pos.y,M.onda(pos.x,pos.z,uT)-1.12,1-exp(-dt*9)),M.teto(pos.x,pos.z,pos.y)-CABECA-1.12);vy=0;chao=false
	else:
		if chao and(not tx and not ec and Input.is_physical_key_pressed(KEY_SPACE)or ui.pula):fur.agacha(false);vy=6.6;chao=false;som("pula")
		if vy>0 and pos.y+1.72>minf(tN,M.forro(pos.x,pos.z,minf(pos.y,yc))):vy=0
		vy-=17*dt;pos.y+=vy*dt;if tN<90 and pos.y+1.72>tN:pos.y=maxf(h,tN-1.72)
		if pos.y<=h or chao and pos.y-h<(1.3 if no_b else .5) and vy<=0:
			if not chao and vy<-3:pouso=.3;som("cai")
			pos.y=maxf(h-.6,lerpf(pos.y,h,1-exp(-dt*22))) if pos.y<h else h;vy=0;chao=true
		else:chao=pos.y-h<.05
	ui.pula=false;br.acha_carona()
func pose(dt:float)->void:
	var pn=int(floor(passo/PI));passo+=dt*P.cadencia(vel)*(1.0+.26*P.agac);if chao and vel>.8 and not fur.on and not br.bordo and br.pil==null and int(floor(passo/PI))!=pn:som("passo_"+piso(),.7+vel*.08)
	if nada!=emNada:emNada=nada;if nada:som("agua")
	fundo_som(dt);tid+=dt;ar=0.0 if chao or nada else ar+dt
	co.veste(P);sen.tempo(dt);if br.minha_pose(dt):return
	if qd.pose(P,dt):return
	if co.lida!=null and co.faz_lida(P,dt):return
	var av=co.avanco();P.rotation=Vector3(0,yaw,0);P.position=pos+Vector3(sin(yaw)*av,0,cos(yaw)*av)
	if nada:
		fn=fposmod(fn+dt*Pessoa.ritmo(vel),1.0);P.nado(M,pos,yaw,vel,fn,uT,firme(30,dt));if fr.sac:P.basis=P.basis*Basis.from_euler(Vector3(0,float(fr.sac[0]),float(fr.sac[1])));P.position.y+=float(fr.sac[2])
		return
	P.passada(vel,passo,tid,vy,ar>.05)
	P.agac=lerpf(P.agac,1.0 if fur.on and ar<=.05 else 0.0,Gente.firme(8,dt));P.furtivo(passo,tid,vel)
	co.pose(P,dt);if golpe<0:psc.gesto(P,psc.c,psc.fis,vel)
	if pega>=0:
		pega+=dt/co.tT
		if co.tn=="pega":P.mistura("pega",pega,1.0,false)
		else:
			P.gesto(co.tn,pega,vel);if co.tn!="chao":co.na_tarefa(P,dt)
		if pega>=(.84 if co.tn=="enche" else 1.0) or vel>3 and not co.tn in["pega","chao"]:co.fim_tarefa(P)
	var mv_=cn.pose(P,0)
	so.pose(P,rd.eu)
	arb.pose(P)
	sen.pose(P,dt)
	if pouso>0:pouso=maxf(0,pouso-dt);P._h.y-=sin(PI*pow(pouso/.3,.6))*.12
	P.poe(firme(52.0 if golpe>=0 else lerpf(44,78,Mundo.ss(2,8,vel)) if vel>1 else 30.0,dt))
	var bq=br.aqui();if bq!=null:br.de_pe(P,bq,pos+Vector3(mv_.x*cos(yaw)+mv_.y*sin(yaw),0,-mv_.x*sin(yaw)+mv_.y*cos(yaw)),yaw,vel)
	cn.mao(P,0)
# a mancha escura embaixo de cada pessoa: com sombra de verdade é só o encosto dos pés; na Leve ela é a sombra
var incl:=[]
func manchas()->void:
	var mm=pe.multimesh;var n=0;var l=[]
	# a terra que recebeu água do balde fica escura até secar
	if vis==null:for o in pas.molhada():
		if n>=8:break
		if absf(o[0]-pos.x)>26 or absf(o[1]-pos.z)>26:continue
		mm.set_instance_transform(n,Transform3D(Basis.IDENTITY,Vector3(o[0],M.alt(o[0],o[1])+.03,o[1])));mm.set_instance_color(n,Color(1,1,1,.75*minf(1,.25+o[2])));mm.set_instance_custom_data(n,Color(2.5,0,o[3],o[4]));n+=1
	if not nada and vis==null and not br.bordo and br.pil==null and br.sb==null and br.aqui()==null:l.append(pos)
	for p in gt.l.values():if p.p and p.p.visible and p.modo==0 and p.sb==null and p.cr==null and p.dc<(26 if sombra else 44):l.append(p.p.position)
	# os animais: só o encosto dos pés
	for a in gd.l.values():
		if n>=mm.instance_count-8:break
		if a.no==null or not a.no.visible or a.jan or a.na or a.D>(26 if sombra else 40) or a.m>0:continue
		# a inclinação do chão só é medida de novo quando ele anda
		if absf(a.x-a.sx)+absf(a.z-a.sz)>.04:a.sx=a.x;a.sz=a.z;a.sg=(M.alt(a.x+.7,a.z)-M.alt(a.x-.7,a.z))/1.4;a.sh=(M.alt(a.x,a.z+.7)-M.alt(a.x,a.z-.7))/1.4
		var gx=a.sg;var gz=a.sh;var r=(.44 if a.k else .22)*a.te if sombra else(.52 if a.k else .27)
		mm.set_instance_transform(n,Transform3D(Basis.IDENTITY,Vector3(a.x,a.y,a.z)));mm.set_instance_color(n,Color(1,1,1,.42 if sombra else .5));mm.set_instance_custom_data(n,Color(r,0 if sombra else .12,gx,gz));n+=1
	var ip=-1
	for p in l:
		ip+=1;if n>=mm.instance_count:break
		var c=M.chao_de(p.x,p.z,p.y+.3);var al=maxf(0,p.y-c);if c<-1 or sombra and al>.12:continue
		if ip>=incl.size():incl.append([1e9,0.0,0.0,0.0])
		var K=incl[ip];if absf(p.x-K[0])+absf(p.z-K[1])>.06:
			K[0]=p.x;K[1]=p.z;K[2]=0.0;K[3]=0.0;if not M.no_pier(p.x,p.z) and M.piso(p.x,p.z,p.y,p.y+.3)<-50:K[2]=(M.alt(p.x+.7,p.z)-M.alt(p.x-.7,p.z))/1.4;K[3]=(M.alt(p.x,p.z+.7)-M.alt(p.x,p.z-.7))/1.4
		var gx=K[2];var gz=K[3]
		mm.set_instance_transform(n,Transform3D(Basis.IDENTITY,Vector3(p.x,c,p.z)));mm.set_instance_color(n,Color(1,1,1,.42 if sombra else .62/(1+al*1.2)));mm.set_instance_custom_data(n,Color(.42 if sombra else .52+al*.1,0 if sombra else .22,gx,gz));n+=1
	mm.visible_instance_count=n;pe.visible=n>0
func olha(d:Vector2,q:float)->void:
	var mi_=arq.M!=null;if mi_:q*=.55;arq.M.vai=null
	arq.cpV=null;cy-=d.x*.0027*q;cp=clampf(cp+d.y*(.0027 if mi_ else .0022)*q,-1.45 if mi_ else -.12,1.35 if mi_ else 1.25);olhou=1.6
var cvq:=0;var cvD:=0.0;var cvd:=1e9
func camera(dt:float)->void:
	# mirando com o canhão do porão: a câmera fica do lado de fora do casco
	if cn.M and cn.M.po and cn.M.b:
		var b=cn.M.b;var K_=b.K;var c=K_.can[cn.M.i];var o=b.ponto((-1.0 if c[0]<0 else 1.0)*(K_.meia(c[1])+.30),c[1]);var yo=b.y+K_.a+2.3;var qo=lerpf(.07,.40,clampf((cp+.04)/.72,0,1));olhou=1;alv=Vector3(pos.x,pos.y+1.45,pos.z);cL=99;var tr=Vector3.ZERO;var k=maxf(0,br.tremor)*.2;if k>0:tr=Vector3(cos(cy)*sin(uT*67)*k,sin(uT*53+1)*k,-sin(cy)*sin(uT*67)*k)
		P.visible=true;cam.set_perspective(70.0 if ui.LW<ui.LH else 58.0,.2,1800);cam.position=Vector3(o.x,yo,o.y)+tr;cam.look_at(Vector3(o.x+sin(cy)*20,yo-20*qo,o.y+cos(cy)*20));return
	if ui.toque and not br.bordo and br.pil==null:
		var q=sin(dif(cy,yaw))*1.05*minf(1,vel/4.0) if olhou<=0 and vel>1 and golpe<0 and co.esp!="arco" else 0.0;giro=lerpf(giro,q,firme(5,dt));if absf(giro)>.002:cy+=giro*dt
	olhou-=dt;var bo=br.bordo or br.pil!=null;var B=br.pil.P.bar if br.pil else br.meu;var mW=arq.w;cD=lerpf(cD,4.4 if cn.M else minf(cDz,5.2) if fa.modo()==1 else cDz+(5.5 if bo else 3.5 if br.car and br.car.bar and br.car.bar.v>1 else 0.0),1-exp(-dt*4));br.desv*=exp(-dt*5);var y=B.y*.55+1.7 if bo else pos.y+(1.25 if nada else 1.45);var al_=(Vector3(B.x,y,B.z) if bo else Vector3(pos.x,y,pos.z))+br.desv;alv=al_ if bo else alv.lerp(al_,firme(24,dt));var d=lerpf(cD,3.1,mW);var cp=maxf(self.cp,.12) if bo else minf(self.cp,.4) if fa.modo()==1 else self.cp;var LO=Vector3(-cos(cy)*Arco.LADO,.3,sin(cy)*Arco.LADO)*mW;if alv.distance_to(al_)>12:alv=al_
	var em=func(q):return Vector3(alv.x+LO.x-sin(cy)*cos(cp)*q,alv.y+LO.y+sin(cp)*q,alv.z+LO.z-cos(cy)*cos(cp)*q)
	# na caverna a câmera chega perto e não atravessa a pedra
	if cvn.I:
		var dc:float=cvn.camera(em,d);cL=dc if dc<cL else lerpf(cL,dc,firme(5,dt));dc=minf(dc,cL);var pc:Vector3=em.call(dc);P.visible=not(dc<.8);cam.set_perspective(70.0 if ui.LW<ui.LH else 58.0,.2,1800);cam.position=pc;cam.look_at(Vector3(alv.x+LO.x,alv.y+.35*minf(1,dc/2)+LO.y,alv.z+LO.z))
		if mW>0 or arq.pri:arq.olho_(pc)
		return
	cvq+=1;if cvq%2 or absf(cD-cvD)>.5:
		var r=1.5;cvD=cD;cvd=1e9
		while r<=cD:
			var a=em.call(r)
			if M.alt(a.x,a.z)>a.y-.35:cvd=maxf(1.6,r-.6);break
			r+=.7
	d=minf(d,cvd)
	# dentro de casa a câmera não atravessa parede: num cômodo apertado ela passa um pouco, e a parede fica pontilhada
	var te=99.0 if bo or fa.modo()>0 else M.forro(pos.x,pos.z,pos.y);naCasa=null;if te<90:for I in M.viz:if I.lar and absf(pos.x-I.x)<72 and absf(pos.z-I.z)<72:naCasa=I;break
	var lv=d
	if naCasa:
		var b=em.call(d);var k=naCasa.lar.cruza(pos.x-naCasa.x,pos.z-naCasa.z,b.x-naCasa.x,b.z-naCasa.z,pos.y+naCasa.sink+1.3)
		if k<=1:lv=maxf(2.1,k*d-.3)
	elif te>90 and fa.modo()==0:lv=minf(d,br.cam_nau(em,d))
	cL=lv if lv<cL else lerpf(cL,lv,firme(5,dt));d=minf(d,cL)
	var p=em.call(d);if te<90:p.y=minf(p.y,minf(te-.3,M.forro(p.x,p.z,pos.y)-.22))
	p.y=maxf(p.y,maxf(M.alt(p.x,p.z)+.4,.55))
	if nada or bo or br.car or br.aqui()!=null:p.y=maxf(p.y,M.onda(p.x,p.z,uT)+.55)
	P.visible=not(d<.8 and not bo and te>90)
	var uDe=1.0;if naCasa:uDe=2.0 if naCasa.lar.cruza(pos.x-naCasa.x,pos.z-naCasa.z,p.x-naCasa.x,p.z-naCasa.z,pos.y+naCasa.sink+1.3,true)<=1 else 0.0
	if mW>.3:uDe=0.0
	if cvq%2:for o in cs.ob.values():
		if o.no==null or not o.no.visible:continue
		if uDe>0 and absf(pos.x-o.I.x)<62 and absf(pos.z-o.I.z)<62:cs.fura(o,p,alv,d-.9,uDe)
		else:cs.solta_fura(o)
	if br.tremor>0:var q=maxf(0,br.tremor)*.42;p+=Vector3(cos(cy)*sin(uT*67)*q,sin(uT*53+1)*q*.8,-sin(cy)*sin(uT*67)*q)
	cam.set_perspective(70.0 if ui.LW<ui.LH else 58.0,.2,1800);cam.position=p;cam.look_at(Vector3(alv.x+LO.x,alv.y+.35*minf(1,d/2)+LO.y,alv.z+LO.z));if mW>0 or arq.pri:arq.olho_(p)
# um pedaço de casa de cada material, só para a placa preparar tudo na tela de carregar
func casa_teste(Q:int)->Node3D:
	var r=Node3D.new();var a=[];a.resize(Mesh.ARRAY_MAX);a[Mesh.ARRAY_VERTEX]=PackedVector3Array([Vector3.ZERO,Vector3(0,1,0),Vector3(1,0,0)]);a[Mesh.ARRAY_NORMAL]=PackedVector3Array([Vector3.BACK,Vector3.BACK,Vector3.BACK]);a[Mesh.ARRAY_COLOR]=PackedColorArray([Color.WHITE,Color.WHITE,Color.WHITE]);a[Mesh.ARRAY_INDEX]=PackedInt32Array([0,1,2])
	if Q==2:a[Mesh.ARRAY_CUSTOM0]=PackedFloat32Array([0,0,3,0,1,3,1,0,3])
	var m=Oficina.malha(a)
	for i in 5:
		var n;if i==1:n=MultiMeshInstance3D.new();var mm=MultiMesh.new();mm.transform_format=MultiMesh.TRANSFORM_3D;mm.mesh=m;mm.instance_count=1;n.multimesh=mm
		else:n=MeshInstance3D.new();n.mesh=m
		n.material_override=load("res://g/sombra.tres") if i==3 else Casas.mt(Q,i==2);n.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_SHADOWS_ONLY if i==3 else GeometryInstance3D.SHADOW_CASTING_SETTING_ON if i==1 else GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;n.position.x=i*.4;n.layers=3;r.add_child(n)
	# os materiais simples, que a muralha de longe (0) e os barcos de longe (1) usam também na Alta, e as letras da placa dos moradores
	for q_ in Q:var n=MeshInstance3D.new();n.mesh=m;n.material_override=Casas.mt(q_);n.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_ON;n.position=Vector3(2.2,0,0);n.layers=3;r.add_child(n)
	for i in 2:var t=Label3D.new();t.text="Moradores";t.font=ui.ft if i==0 else ui.fb;t.font_size=60 if i==0 else 50;t.outline_size=0;t.shaded=false;t.pixel_size=.004;t.position=Vector3(0,1.4+i*.4,0);r.add_child(t)
	# tudo o que as ilhas usam nesta qualidade: sem isto, a primeira ilha de neve ou de vulcão parava o jogo enquanto a placa preparava o chão dela (g/aquece.json)
	var x_=0;for e in JSON.parse_string(FileAccess.get_file_as_string("res://g/aquece.json")).get(str(Q),[]):
		var n;if e[1]:n=MultiMeshInstance3D.new();var mm=MultiMesh.new();mm.transform_format=MultiMesh.TRANSFORM_3D;mm.use_colors=true;mm.use_custom_data=true;mm.mesh=m;mm.instance_count=1;n.multimesh=mm
		else:n=MeshInstance3D.new();n.mesh=m
		n.material_override=load("res://g/%s.tres"%e[0]);n.cast_shadow=int(e[3]);n.layers=int(e[2])|1;n.position=Vector3(x_%7*.4-1.2,.9+x_/7*.4,0);r.add_child(n);x_+=1
	# os bichos e a sombra deles (dobrados pela placa)
	var w=[];w.resize(Mesh.ARRAY_MAX);w[Mesh.ARRAY_VERTEX]=a[Mesh.ARRAY_VERTEX];w[Mesh.ARRAY_NORMAL]=a[Mesh.ARRAY_NORMAL];w[Mesh.ARRAY_COLOR]=a[Mesh.ARRAY_COLOR];w[Mesh.ARRAY_INDEX]=a[Mesh.ARRAY_INDEX];w[Mesh.ARRAY_TEX_UV]=PackedVector2Array([Vector2.ZERO,Vector2(.1,0),Vector2(0,.1)]);w[Mesh.ARRAY_CUSTOM0]=PackedFloat32Array([0,0,0,1,0,0,0,2,0,0,0,3]);var mw=Oficina.malha(w,null,true)
	for i in 3:var n=MeshInstance3D.new();n.mesh=mw;n.material_override=Gado.mat([mini(Q,1),Q,-1][i]);n.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_SHADOWS_ONLY if i==2 else GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;n.position=Vector3(i*.4,-2.2,0);r.add_child(n)
	# os barcos: casco simples e caprichado, as velas (que o vento mexe), a sombra e o que a água faz em volta
	a[Mesh.ARRAY_TEX_UV]=PackedVector2Array([Vector2(1.1,0),Vector2(2.4,0),Vector2(1.9,0)]);var v_=Oficina.malha(a);var vs=[];vs.resize(Mesh.ARRAY_MAX);vs[Mesh.ARRAY_VERTEX]=a[Mesh.ARRAY_VERTEX];vs[Mesh.ARRAY_TEX_UV]=a[Mesh.ARRAY_TEX_UV];vs[Mesh.ARRAY_INDEX]=a[Mesh.ARRAY_INDEX];var i_=0
	for m_ in[Barcos.bm(0),Barcos.bm(Q),Barcos.bm(0,true),Barcos.bm(Q,true),Barcos.bm(0,false,true),load("res://g/fantasma.tres"),Barcos.bs()]:
		var n=MeshInstance3D.new();n.mesh=v_ if m_!=Barcos.bs() else Oficina.malha(vs);n.material_override=m_;n.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_SHADOWS_ONLY if m_==Barcos.bs() else GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;n.position=Vector3(i_*.35,-1.7,0);n.layers=3;r.add_child(n);i_+=1
	# as plantas da horta (com a folha que balança), o brilho das luzes e a chama
	a[Mesh.ARRAY_TEX_UV]=PackedVector2Array([Vector2.ZERO,Vector2(.1,0),Vector2.ZERO]);var c=a.duplicate();c[Mesh.ARRAY_CUSTOM0]=PackedFloat32Array([0,0,1,0,.5,0,1,0,0,.5,1,0])
	for i in 3:var n=MeshInstance3D.new();n.mesh=m if i==2 else Oficina.malha(a) if i==0 else Oficina.malha(c,null,true);n.material_override=[Obras.ht(Q),Obras.claro(),Obras.fogo()][i];n.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;n.position=Vector3(i*.4,-1.1,0);r.add_child(n)
	# as cópias que fazem a troca suave das plantas (troca.gd)
	if Q==2:
		var k_:=0
		for m_ in Troca.aquece():var n=MultiMeshInstance3D.new();var mm=MultiMesh.new();mm.transform_format=MultiMesh.TRANSFORM_3D;mm.use_colors=true;mm.use_custom_data=true;mm.mesh=m;mm.instance_count=1;n.multimesh=mm;n.material_override=m_;n.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;n.position=Vector3(k_*.4,2.4,0);n.layers=3;r.add_child(n);k_+=1
	# desenhados mesmo fora da vista: o que conta é a placa preparar o programa deles
	for n in r.get_children():if n is GeometryInstance3D:n.extra_cull_margin=60
	return r
func som(k:String,v:=1.0)->void:sn.toca(k,v)
const VOLS=[["vE","fx"],["vB","ani"],["vA","amb"],["vU","ui"]]
func volumes()->void:for a in VOLS:sn.volume(a[1],cfg[a[0]])
# o som de fundo, 4 vezes por segundo, com as mesmas contas do navegador
var ambS:=0.0
func fundo_som(dt:float)->void:
	ambS+=dt;sn.ouv=pos if estado=="jogo" else cam.position
	if ambS<.25:return
	var d=ambS;ambS=0
	if estado!="jogo" or vis!=null:sn.ambiente({"praia":.45,"vento":.12},d);return
	if cvn.I:cvn.som(d);return
	var I=M.ilha(pos.x,pos.z,1.75);var h=I.altura(pos.x,pos.z)-I.sink if I else -9.0;var b=str(I.m.get("b","")) if I else "";var mar_=I==null or h<-1.5
	var vj=absf(br.meu.v) if br.bordo else 0.0;var vu=0.0
	for i in M.viz:if str(i.m.get("b",""))=="vulcao":vu=maxf(vu,Mundo.ss(i.m.r+75,i.m.r+8,Vector2(i.x-pos.x,i.z-pos.z).length()))
	var fo=Vector2(cs.ob_.fg.x-pos.x,cs.ob_.fg.z-pos.z).length() if cs.ob_.fg!=null and cs.ob_.fgK>.3 else 99.0
	sn.ambiente({"praia":.25 if mar_ else Mundo.ss(4.2,.7,h),"aberto":1 if mar_ else 0,"chuva":cl.c,"abrigo":1 if cl.c>.05 and cl.teto_ else 0,"vento":clampf(.12+.55*cl.nu+.4*cl.tp+(.45 if b=="gelo" else 0.0)+(.2 if mar_ else 0.0)+vj*.03,0,1),"alto":Mundo.ss(7,24,pos.y),"fogo":Mundo.ss(13,1.6,fo),"casco":minf(1,vj/13),"vulcao":vu,"noite":dia.luz<.45,"vivo":b=="tropical" or b=="mata","mata":2 if b=="mata" else 1 if b=="tropical" else 0,"vida":hp/co.vida_max()},d)
# o tipo de chão em (x, z), para o som do passo
func chao_som(x:float,z:float)->String:
	var h=M.alt(x,z);if h<.12:return "agua"
	var I=M.ilha(x,z,1.7);var b=str(I.m.get("b","")) if I else ""
	return "neve" if b=="gelo" else "cinza" if b=="vulcao" else "areia" if h<1.3 else "grama"
func piso()->String:
	if fa.modo()>0:return "pedra"
	if br.aqui()!=null or nm.a_bordo() or M.no_pier(pos.x,pos.z)and pos.y>.9 or M.piso(pos.x,pos.z,pos.y,pos.y)>-50:return "madeira"
	return chao_som(pos.x,pos.z)
func bate()->void:
	if so.caido():return
	if cn.M:cn.atira();return
	if estado!="jogo" or golpe>=0 or nada:return
	co.bate()
func mede_cpu()->void:
	await get_tree().create_timer(1.0).timeout
	var a=Time.get_ticks_usec();for i in 300:_process(.0166)
	var b=Time.get_ticks_usec();for i in 300:pose(.0166)
	if args.cpu!="1":
		for f in [["anda",anda.bind(.0166)],["camera",camera.bind(.0166)],["casas",cs.quadro.bind(pos,.0166)],["mares",mares.bind(.0166)],["manchas",manchas],["mar_ceu",mar_ceu],["luz",luz],["forro",M.forro.bind(pos.x,pos.z,pos.y)],["chao_de",M.chao_de.bind(pos.x,pos.z,pos.y)]]:
			var t=Time.get_ticks_usec()
			for i in 300:f[1].call()
			print("  ",f[0]," ",(Time.get_ticks_usec()-t)/300.0)
	var c=Time.get_ticks_usec();for i in 300:M.onda(700,25,uT)
	var d=Time.get_ticks_usec();var g0=Time.get_ticks_usec();for i in 200:gt.quadro(.0166)
	var g1=Time.get_ticks_usec();for i in 200:ui._pinta_nomes.call() if false else il.quadro(pos,.0166)
	var g2=Time.get_ticks_usec();print("gente ",gt.l.size()," ",(g1-g0)/200.0," ilhas ",(g2-g1)/200.0);print("quadro ",(b-a)/300.0," us; pose ",(c-b)/300.0," onda ",(d-c)/300.0);get_tree().quit()
# robô de teste: anda em círculos e bate de vez em quando (args: robo, seg)
func robo()->void:
	var t=0.0
	while true:
		await get_tree().process_frame;Engine.max_fps=20
		if estado=="jogo" and not carr:
			t+=get_process_delta_time();var k=fmod(t+rd.eu*1.7,9.0);var c=Vector3(640,0,26);var a=atan2(pos.x-c.x,pos.z-c.z);var r=Vector2(pos.x-c.x,pos.z-c.z).length();cy=a+PI/2+clampf((7.0+rd.eu%4-r)*-.12,-.9,.9);ui.joy=Vector2(0,.6 if rd.eu%2 else 1.0) if k<6.0 else Vector2.ZERO
			if k>7.0 and golpe<0:bate()
			if args.has("fala") and int(t*.2)!=int((t-get_process_delta_time())*.2):print("robô ",rd.nome," ",pos," ep ",rd.ep," fps ",Engine.get_frames_per_second()," vê ",gt.l.size())
			if k>6.5 and k<6.6:ui.pula=true
		if args.has("ate") and t>float(args.ate):get_tree().quit();return
func dedos()->void:
	var T=func(id,p,on):var e=InputEventScreenTouch.new();e.index=id;e.position=p*ui.esc;e.pressed=on;Input.parse_input_event(e)
	var A=func(id,p,r):var e=InputEventScreenDrag.new();e.index=id;e.position=p*ui.esc;e.relative=r*ui.esc;Input.parse_input_event(e)
	var q=func(n):for i in n:await get_tree().process_frame
	var bt=func(k):var c=ui.E[k].r.get_center();T.call(0,c,true);await q.call(3);T.call(0,c,false);await q.call(3)
	var toca=func(t):
		for o in ui.pn.its:
			if str(o.get("t",""))==t and o.has("f"):
				if o.k!="x":ui.pn.rol=clampf(o.r.position.y-40,0,ui.pn.lim)
				var p=o.r.get_center() if o.k=="x" else o.r.get_center()+ui.pn.corpo.position/ui.esc-Vector2(0,ui.pn.rol);T.call(0,p,true);await q.call(2);T.call(0,p,false);await q.call(2);return
		print("não achei ",t)
	await q.call(5);print("início ",estado," conta ",rd.conta!="");await bt.call("jogar");print("personagem ",vis!=null," ",ui.pn.modo);await toca.call("Mulher");await toca.call("Cabelo");await toca.call("Coque");await toca.call("Chapéu");await toca.call("Boné");print("escolha ",vis.f," ",vis.v);await toca.call("Criar minha ilha");print("sem nome ",ui.pn.falta)
	var cp_=(ui.pn.campo.global_position+ui.pn.campo.size/2)/ui.esc;T.call(0,cp_,true);await q.call(2);T.call(0,cp_,false);await q.call(2)
	for ch in "Ana":var e=InputEventKey.new();e.unicode=ch.unicode_at(0);e.keycode=OS.find_keycode_from_string(ch.to_upper());e.physical_keycode=e.keycode;e.pressed=true;Input.parse_input_event(e);await q.call(2)
	print("digitou ",ui.pn.campo.text," foco ",ui.pn.campo.has_focus()," nome ",vis.n if vis else "");ui.pn.campo.text="Teste%d"%(randi()%9999);ui.pn.campo.text_changed.emit(ui.pn.campo.text);await get_tree().create_timer(4.0).timeout;print("livre ",ui.pn.livre);await toca.call("Criar minha ilha")
	var t0=Time.get_ticks_msec();while estado!="jogo" or carr:
		await get_tree().process_frame;if Time.get_ticks_msec()-t0>90000:print("não entrou ",ui.rec);get_tree().quit();return
	print("entrou em ",(Time.get_ticks_msec()-t0)/1000.0," s; casa ",minha," pos ",pos," conta ",rd.conta!=""," nome ",J.get("n"));await q.call(5)
	var j=ui.E.joy.r.get_center();var p0=pos;T.call(0,j,true);A.call(0,j+Vector2(0,-60),Vector2(0,-60));await q.call(20);T.call(1,Vector2(ui.LW*.55,ui.LH*.5),true);A.call(1,Vector2(ui.LW*.55-60,ui.LH*.5),Vector2(-60,0));var c0=cy;await q.call(3);print("andou ",pos.distance_to(p0)," vel ",vel," camera girou ",cy-c0)
	var b=ui.E.bPula.r.get_center();T.call(2,b,true);await q.call(4);print("pulo y ",pos.y-M.chao(pos.x,pos.z)," chao ",chao);T.call(2,b,false);T.call(1,Vector2(0,0),false);T.call(0,j,false);await q.call(60);print("parou ",vel)
	await bt.call("bBate");print("golpe ",golpe," ",rd.ngolpe);await bt.call("menuB");print("menu ",ui.pn.modo);await toca.call("Alta");while carr:await get_tree().process_frame
	await q.call(3);print("alta q ",cfg.q," ligado ",rd.ligado," menu ",ui.pn.modo);await toca.call("Personagem");print("visual ",vis!=null);await toca.call("Homem");await toca.call("Pronto");print("mudou ",rd.fem," ",vis==null);await get_tree().create_timer(6.0).timeout;print("ping ",rd.ping()," ep ",rd.ep," vida ",hp)
	await bt.call("menuB");await toca.call("Fazer o teste de FPS");while ui.pn.modo!="res":await get_tree().process_frame
	await q.call(5);print("teste ",ui.pn.res);await toca.call("Fechar");await bt.call("menuB");await toca.call("Tela inicial");while carr:await get_tree().process_frame
	await q.call(3);print("fim ",estado," conta ",rd.conta!="");get_tree().quit()
func gira()->void:
	for k in 60:await get_tree().process_frame
	for v in 3:
		var l=[]
		for i in 40:cy+=TAU/40;var a=Time.get_ticks_usec();await get_tree().process_frame;l.append((Time.get_ticks_usec()-a)/1000.0)
		var o=l.duplicate();o.sort();print("volta ",v+1," mediana ",snappedf(o[20],.1)," maior ",snappedf(o[39],.1)," segundo ",snappedf(o[38],.1))
	get_tree().quit()
func foto()->void:
	if args.has("espera"):await get_tree().create_timer(float(args.espera)).timeout
	RenderingServer.render_loop_enabled=false
	if args.has("tela"):ui.cg.visible=args.tela=="carr"
	for i in int(args.get("n","60")):await get_tree().process_frame
	RenderingServer.render_loop_enabled=true
	for i in 4:await get_tree().process_frame
	await RenderingServer.frame_post_draw
	get_viewport().get_texture().get_image().save_png(args.foto);print(conta_," ep ",rd.ep," lig ",rd.ligado," carr ",carr," fila ",fila.size());print("PP ",pos," ",P.position," ",P.rotation," vel ",vel," nada ",nada," ag ",M.onda(pos.x,pos.z,uT));print("draws ",Performance.get_monitor(Performance.RENDER_TOTAL_DRAW_CALLS_IN_FRAME)," tris ",Performance.get_monitor(Performance.RENDER_TOTAL_PRIMITIVES_IN_FRAME)," fps ",Engine.get_frames_per_second());for G in gt.l.values():print("par ",G.n," ",snappedf(G.x,.1)," ",snappedf(G.y,.1)," ",snappedf(G.z,.1)," modo ",G.modo," dc ",snappedf(G.dc,.1)," vê ",G.p!=null and G.p.visible," buf ",G.buf.size())
	get_tree().quit()
