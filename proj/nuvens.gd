class_name Nuvens extends Node
# as nuvens da Ultra: de volume, com a luz atravessando, andando com o vento. O céu inteiro é um mapa redondo (sh/nuvemV.gdshader), feito um quadradinho por vez, sem parar o jogo.
# São três mapas: dois prontos, que se misturam aos poucos na tela, e um sendo feito. No meio, cada um é empurrado pelo vento, e por isso elas andam sem salto (sh/nuvens.gdshaderinc)
const LADO=2048;const QD=128;const VEL=13.0;const REP=17000.0;const POR_S=45.0      # lado do mapa e do quadradinho em pontos; vento lá em cima em m/s; de quanto em quanto o desenho se repete; quadradinhos por segundo
var jogo;var V:=[];var R:=[];var mt:ShaderMaterial=null;var on:=false
var qds:=[];var of:=[Vector2.ZERO,Vector2.ZERO,Vector2.ZERO];var A:=0;var B:=1;var C:=2;var k:=0;var ac:=0.0;var rod:=false
var pq:=SubViewport.new();var mr:ShaderMaterial=null;var ps:=SubViewport.new();var ms:ShaderMaterial=null;var tR:=0;var ceu:ShaderMaterial=null;var parado:=false;var chaos:=[]
# onde o vento já levou as nuvens, vistas de onde a pessoa está. Sai do relógio do servidor: duas pessoas veem o mesmo céu
func desl(t:float)->Vector2:var c=jogo.cam.position;return Vector2(fposmod(t*VEL*.848+c.x,REP),fposmod(t*VEL*.53+c.z,REP))
func cobre(t:float)->float:return float(jogo.args.get("cob",.295+.06*sin(t*TAU/1860)+.04*sin(t*TAU/743)))+.24*jogo.cl.nu      # com o céu fechado, mais nuvem
func tempo()->float:return jogo.rd.agora()+float(jogo.args.get("nt",0))
static func volta(v:Vector2)->Vector2:return Vector2(wrapf(v.x,-REP/2,REP/2),wrapf(v.y,-REP/2,REP/2))
static func tex3(b:PackedByteArray,i:int,w:int,h:int,p:int)->ImageTexture3D:
	var l:Array[Image]=[];for n in p:l.append(Image.create_from_data(w,h,false,Image.FORMAT_R8,b.slice(i+n*w*h,i+(n+1)*w*h)))
	var t=ImageTexture3D.new();t.create(Image.FORMAT_R8,w,h,p,false,l);return t
func janela(lado:int,m:ShaderMaterial,tam:int)->SubViewport:
	var v=SubViewport.new();v.size=Vector2i(lado,lado);v.disable_3d=true;v.transparent_bg=true;v.gui_disable_input=true;v.positional_shadow_atlas_size=0;v.render_target_clear_mode=SubViewport.CLEAR_MODE_NEVER;v.render_target_update_mode=SubViewport.UPDATE_DISABLED
	var r=ColorRect.new();r.material=m;r.size=Vector2(tam,tam);v.add_child(r);add_child(v);return v
func _ready()->void:process_mode=Node.PROCESS_MODE_ALWAYS
# liga e já deixa dois mapas prontos: só atrás da tela de carregar
func liga(c:ShaderMaterial,mar:ShaderMaterial)->void:
	on=false
	ceu=c;ceu.set_shader_parameter("uLu",Ondas.lua())
	if V.is_empty():
		var f=FileAccess.open("res://g/nuvens.bin",FileAccess.READ);var n=f.get_32();var b=f.get_buffer(f.get_length()-4).decompress(n,FileAccess.COMPRESSION_ZSTD)
		mt=ShaderMaterial.new();mt.shader=load("res://sh/nuvemV.gdshader");mt.set_shader_parameter("uF",tex3(b,0,128,128,32));mt.set_shader_parameter("uM",tex3(b,524288,64,64,64));mt.set_shader_parameter("uTp",ImageTexture.create_from_image(Image.create_from_data(256,256,false,Image.FORMAT_RG8,b.slice(786432))));mt.set_shader_parameter("uTm",Vector2(LADO,LADO))
		for i in 3:V.append(janela(LADO,mt,LADO));R.append(V[i].get_child(0))
		mr=ShaderMaterial.new();mr.shader=load("res://sh/ceuR.gdshader");mr.set_shader_parameter("uN",load("res://g/uN.res"));pq=janela(160,mr,160);ms=ShaderMaterial.new();ms.shader=load("res://sh/somN.gdshader");ps=janela(256,ms,256)
		# só os quadradinhos que tocam no círculo
		var N=LADO/QD;for y in N:for x in N:
			var p=Vector2(clampf(LADO/2.0,x*QD,(x+1)*QD),clampf(LADO/2.0,y*QD,(y+1)*QD));if p.distance_to(Vector2(LADO,LADO)/2)<LADO*.51:qds.append(Vector2(x*QD,y*QD))
	var t=tempo();var pas=qds.size()/POR_S;A=0;B=1;C=2;k=0;ac=0;rod=false
	for i in 2:comeca(i,t-pas*(2-i));inteiro(i);await get_tree().process_frame;await get_tree().process_frame
	comeca(C,t);RenderingServer.global_shader_parameter_set("g_ceu",pq.get_texture());RenderingServer.global_shader_parameter_set("g_som",ps.get_texture());await Ondas.faz(self);mar.set_shader_parameter("uS",Ondas.tex);mar.set_shader_parameter("uEs",Ondas.espuma());
	for i in["0","1","2","C0","C1","C2"]:var m=load("res://g/chao%s_2.tres"%i);chaos.append(m);m.set_shader_parameter("uS",Ondas.tex);m.set_shader_parameter("uEs",Ondas.espuma())
	poe(t);tR=0;espelho();await get_tree().process_frame;await get_tree().process_frame;on=true
func inteiro(i:int)->void:R[i].position=Vector2.ZERO;R[i].size=Vector2(LADO,LADO);V[i].render_target_update_mode=SubViewport.UPDATE_ONCE
func desliga()->void:
	if on:RenderingServer.global_shader_parameter_set("g_nu",Vector4.ZERO);RenderingServer.global_shader_parameter_set("g_ceu",null);RenderingServer.global_shader_parameter_set("g_som",null)
	on=false;for v in V:v.queue_free()
	if V.size():pq.queue_free();ps.queue_free()
	V=[];R=[];qds=[];mt=null;mr=null;ms=null;ceu=null;chaos=[]
# a luz e o vento de um mapa são os do começo dele, do primeiro ao último quadradinho
func comeca(i:int,t:float)->void:
	var d=desl(t);of[i]=d;var c=jogo.cam.position;var w=Vector2(fposmod(t*VEL*.80*.848+c.x,REP),fposmod(t*VEL*.80*.53+c.z,REP));mt.set_shader_parameter("uV",Vector4(d.x,d.y,w.x-d.x,w.y-d.y));mt.set_shader_parameter("uMi",fposmod(t*2.2,772.727));mt.set_shader_parameter("uCob",cobre(t));mt.set_shader_parameter("uL",jogo.dia.sol)
func espelho()->void:pq.render_target_update_mode=SubViewport.UPDATE_ONCE
func poe(t:float)->void:
	var d=desl(t);var a=volta(d-of[A]);var b=volta(d-of[B]);var D=Vector4(a.x,a.y,b.x,b.y);var w=clampf(k/float(qds.size()),0,1)
	for m in[ceu,mr,ms]:
		if m==null:continue
		m.set_shader_parameter("uA",V[A].get_texture());m.set_shader_parameter("uB",V[B].get_texture());m.set_shader_parameter("uD",D);m.set_shader_parameter("uVt",d);m.set_shader_parameter("uW",w)
	# a sombra delas (somN): por onde o raio do sol (ou da lua) passa na altura das nuvens. O meio do mapa é a câmera, e só muda junto com o mapa
	var L:Vector3=jogo.dia.sol;var c=jogo.cam.position;ms.set_shader_parameter("uO",Vector3(L.x/maxf(L.y,.12)*1300,L.z/maxf(L.y,.12)*1300,220));ps.render_target_update_mode=SubViewport.UPDATE_ONCE
	RenderingServer.global_shader_parameter_set("g_nu",Vector4(c.x,c.z,lerpf(.6,.94,jogo.dia.luz),220))
	ceu.set_shader_parameter("uFi",Vector2(fposmod(t*.00030,1.0),fposmod(t*.00046,1.0)))
func quadro(dt:float)->void:
	if not on or parado:return
	var t=tempo()
	# o relógio pulou (caiu e voltou a rede, ou a pessoa foi para muito longe): os mapas não servem mais, e empurrar as nuvens até lá deixaria elas esticadas
	if volta(desl(t)-of[B]).length()>1400:liga(ceu,jogo.mar.material_override);return
	if rod:
		# o terceiro ficou pronto no quadro passado: passa a ser o novo, e o mais velho começa a ser refeito
		rod=false;var a=A;A=B;B=C;C=a;k=0;comeca(C,t)
	else:
		ac+=minf(dt*POR_S,1.0)
		# no celular o reflexo do mar é refeito um quadro sim, outro não: o quadradinho vai no quadro que sobra, para os dois não pesarem juntos
		if ac>=1.0 and not(jogo.cel and jogo.cfg.re and jogo.espN%2):
			ac-=1.0;R[C].position=qds[k];R[C].size=Vector2(QD,QD);V[C].render_target_update_mode=SubViewport.UPDATE_ONCE;k+=1;if k>=qds.size():rod=true
	poe(t);tR+=1;if tR%6==0:espelho()
