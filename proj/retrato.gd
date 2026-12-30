class_name Retrato extends SubViewport
# a pessoa no painel Equipado (fotoEu, em jogo.js): ela mesma, com a roupa e o que tem na mão, desenhada em uma imagem à parte. Só é refeita quando a roupa, a arma ou o tamanho mudam.
# A luz é sempre a mesma, para a foto não escurecer de noite
var jogo;var P2:Pessoa=null;var cam:=Camera3D.new();var sig:="";var MTF:ShaderMaterial=null
func _ready()->void:
	own_world_3d=true;transparent_bg=true;render_target_update_mode=SubViewport.UPDATE_DISABLED;msaa_3d=Viewport.MSAA_2X;positional_shadow_atlas_size=0;add_child(cam);cam.fov=23
func pinta(w:int,h:int)->void:
	var P:Pessoa=jogo.P;if w<8 or h<8 or P.Q<0:return
	var s:="%s%d%d%s%s%s%d,%d"%[str(P.vis),P.fem,P.slot,P.fer,P.esc,P.alj,w,h]
	if s==sig:return
	sig=s;size=Vector2i(w,h)
	if P2==null:P2=Pessoa.new();add_child(P2);MTF=ShaderMaterial.new();MTF.shader=load("res://sh/pessoa_foto.gdshader")
	P2.veste(P.fem,P.vis,P.slot,P.Q);P2.sombra(false);P2.mao(P.fer,P.esc);P2.aljava(P.alj)
	P2.passada(0.0,0.0,0.0,0.0,false);P2.poe(1.0)
	var m=P2.ms[0].material_override
	if m is ShaderMaterial and m!=MTF:MTF.set_shader_parameter("pal",m.get_shader_parameter("pal"))
	for n in P2.sk.get_children():
		if n is MeshInstance3D and n!=P2.ms[1]:n.material_override=MTF
	# de frente, um pouco de lado; numa foto estreita, mais de longe para caber a ferramenta
	var az:=.38;var rz:=float(w)/h;var D:=4.85 if rz>.9 else 5.35 if rz>.62 else 5.9
	cam.look_at_from_position(Vector3(sin(az)*D,1.25,cos(az)*D),Vector3(0,.97,0),Vector3.UP);render_target_update_mode=SubViewport.UPDATE_ONCE
