class_name Ondas extends RefCounted
# as ondas miúdas do mar da Ultra (sh/ondasG.gdshader): uma textura de três dimensões, 128 x 128 x 64 momentos, que se repete no espaço e no tempo
const LADO=128;const N=64
static var tex:ImageTexture3D=null
# as ondas: quantas voltas em x e z cabem no pedaço, quantas vezes ela passa em uma volta do tempo, e onde começa. O pedaço vale 24 m e 8 s; em outro tamanho, o tempo anda com a raiz dele
static func lista()->PackedVector4Array:
	var L=PackedVector4Array();var r=RandomNumberGenerator.new();r.seed=11;var us={}
	while L.size()<56:
		var k=pow(2.0,lerpf(.55,3.75,(L.size()+r.randf())/56.0));var a=PI/4+r.randfn(0,.62);var x=roundi(cos(a)*k);var y=roundi(sin(a)*k);var c=x*1000+y
		if x==0 and y==0 or us.has(c):
			if r.randf()<.7:continue
		us[c]=1;var K=Vector2(x,y).length();if K<.9:continue
		L.append(Vector4(x,y,maxi(1,roundi(2.04*sqrt(K))),r.randf()))
	return L
# o desenho da espuma (ferramentas/orig/espuma.py): uma foto webp, com outra extensão para o Godot não mexer nela
static var esp:ImageTexture=null
static func espuma()->ImageTexture:
	if esp==null:var im=Image.new();im.load_webp_from_buffer(FileAccess.get_file_as_bytes("res://g/espuma.bin"));im.generate_mipmaps();esp=ImageTexture.create_from_image(im)
	return esp
static var luaT:ImageTexture=null
static func lua()->ImageTexture:
	if luaT==null:var im=Image.new();im.load_webp_from_buffer(FileAccess.get_file_as_bytes("res://g/lua.bin"));im.generate_mipmaps();luaT=ImageTexture.create_from_image(im)
	return luaT
static func faz(pai:Node)->void:
	if tex:return
	var m=ShaderMaterial.new();m.shader=load("res://sh/ondasG.gdshader");var L=lista();var s=0.0;for o in L:s+=.5*pow(Vector2(o.x,o.y).length(),-.30)
	m.set_shader_parameter("uO",L);m.set_shader_parameter("uS",1.0/sqrt(s))
	var v=SubViewport.new();v.size=Vector2i(LADO*8,LADO*8);v.disable_3d=true;v.transparent_bg=true;v.render_target_update_mode=SubViewport.UPDATE_ONCE;var r=ColorRect.new();r.material=m;r.size=Vector2(LADO*8,LADO*8);v.add_child(r);pai.add_child(v)
	await RenderingServer.frame_post_draw;await pai.get_tree().process_frame;await RenderingServer.frame_post_draw
	var im=v.get_texture().get_image();v.queue_free();im.convert(Image.FORMAT_RGBA8);var l:Array[Image]=[]
	for i in N:l.append(im.get_region(Rect2i(i%8*LADO,i/8*LADO,LADO,LADO)))
	# as versões menores, para longe: a metade em x, em z e no tempo, até um ponto só
	var ant=l.duplicate();var w=LADO;var d=N
	while w>1 or d>1:
		w=maxi(1,w/2);var d2=maxi(1,d/2);var nv:Array[Image]=[]
		for i in d2:
			var a:Image=ant[i*2 if d>1 else i].duplicate()
			a.resize(w,w,Image.INTERPOLATE_BILINEAR);nv.append(a)
		l.append_array(nv);ant=nv;d=d2
	var t=ImageTexture3D.new();t.create(Image.FORMAT_RGBA8,LADO,LADO,N,true,l);tex=t
