class_name Conta extends RefCounted
# de onde vêm os triângulos da vista de agora (pedido do dono, 30/12): esconde um tipo de cada vez por alguns quadros e vê quanto a conta do medidor caiu, sombra junto. O Exame completo usa.
# Esconde por `layers`, e não por visível: o motor não diz o que a poda e a troca suave esconderam por fora do nó, e mostrar de volta desenharia os dois modelos
const NOMES:={"baixa":"mato","arv":"árvores e coqueiros","casa":"casas, muralha e obras","casaF":"casas, muralha e obras","pedra":"pedras","moita":"moitas","horta":"horta","folha":"folhas","mar":"mar","chao0":"chão","chao1":"chão","chao2":"chão","pessoa":"gente e bichos","sombra":"modelos de sombra"}

static func tipo(n:GeometryInstance3D)->String:
	var m=n.material_override
	if m==null and n is MeshInstance3D and n.mesh and n.mesh.get_surface_count():m=n.mesh.surface_get_material(0)
	if m==null and n is MultiMeshInstance3D and n.multimesh and n.multimesh.mesh and n.multimesh.mesh.get_surface_count():m=n.multimesh.mesh.surface_get_material(0)
	var k:=""
	if m is ShaderMaterial and m.shader:k=str(m.resource_path if m.resource_path!="" else m.shader.resource_path).get_file().get_basename()
	for p in NOMES:
		if k==p or k.begins_with(p+"_"):return NOMES[p]
	return "resto"

static func junta(n:Node,G:Dictionary)->void:
	if n is GeometryInstance3D and n.layers and n.is_visible_in_tree():
		var k:=tipo(n)
		if not G.has(k):G[k]=[]
		G[k].append(n)
	for c in n.get_children():junta(c,G)

# [triângulos vistos, triângulos da sombra], depois de a mudança chegar à tela
static func le(jogo:Node)->Array:
	for i in 3:await jogo.get_tree().process_frame
	await RenderingServer.frame_post_draw
	var vp:=jogo.get_viewport()
	return [vp.get_render_info(Viewport.RENDER_INFO_TYPE_VISIBLE,Viewport.RENDER_INFO_PRIMITIVES_IN_FRAME),vp.get_render_info(Viewport.RENDER_INFO_TYPE_SHADOW,Viewport.RENDER_INFO_PRIMITIVES_IN_FRAME)]

static func texto(jogo:Node)->String:
	var G:={};junta(jogo,G)
	var a:Array=await le(jogo);var l:=[]
	for k in G:
		var guarda:=[]
		for n in G[k]:
			if is_instance_valid(n):guarda.append([n,n.layers]);n.layers=0
		var b:Array=await le(jogo)
		for g in guarda:
			if is_instance_valid(g[0]):g[0].layers=g[1]
		l.append([a[0]+a[1]-b[0]-b[1],k])
	l.sort_custom(func(x,y):return x[0]>y[0])
	var s:=PackedStringArray()
	for x in l:
		if x[0]>=5000:s.append("%s %d"%[x[1],roundi(x[0]/1000.0)])
	return " Triângulos na tela, em milhares: %d, sendo %d da sombra. Por tipo: %s."%[roundi((a[0]+a[1])/1000.0),roundi(a[1]/1000.0),", ".join(s)]
