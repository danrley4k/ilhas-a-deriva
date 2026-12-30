class_name Troca extends RefCounted
# troca suave entre os modelos das plantas (pedido do dono, 30/12: "as coisas ficam trocando de visual na cara dura"). Na Alta e na Ultra, quem faz a troca é este arquivo,
# no lugar das distâncias do motor: durante DUR segundos os dois modelos aparecem juntos, um ganhando os pontos que o outro perde (TROCA_CORTE em comum.gdshaderinc).
# Só nesse meio segundo o material é a cópia que corta pontos; o resto do tempo é o mesmo de antes e não custa nada
const TIPOS=["arv","coco","pedra","mao","arbusto","flor"]
const FEITOS=["arv_3","pedra_2","moita_2","baixa_2"]      # os materiais que sabem cortar
const DUR:=.45
const H:=.75      # folga na distância, para não ficar indo e voltando na beirada
static var VAR:={}
var l:=[]      # quem é cuidado daqui: [nó, meio, de, até]
var i_:=0
var indo:={}   # nó -> [material de antes, cópia, andamento, se está entrando]
var antes:=Vector3(1e9,0,0)

static func variante(s:Shader)->Shader:
	if not VAR.has(s):
		var n:=Shader.new()
		# o material novo não tem pasta: os includes vão com o caminho inteiro
		n.code=s.code.replace("shader_type spatial;","shader_type spatial;\n#define TROCA").replace("#include \"res://sh/","#include \"").replace("#include \"","#include \"res://sh/")
		VAR[s]=n
	return VAR[s]
static func copia(m:ShaderMaterial)->ShaderMaterial:
	var d:ShaderMaterial=m.duplicate();d.shader=variante(m.shader);return d
# para a placa preparar as cópias atrás da tela de carregar
static func aquece()->Array:
	return FEITOS.map(func(n):return copia(load("res://g/%s.tres"%n)))
static func serve(k:Node)->bool:
	if not k is GeometryInstance3D or not k.has_meta("lo"):return false
	var o=k.get_meta("lo");if not o[0] in TIPOS or int(o[1])<0:return false
	var m=k.material_override;return m is ShaderMaterial and m.shader!=null and m.shader.resource_path.get_file().get_basename() in FEITOS
static func ve(n:GeometryInstance3D,on:bool)->void:
	RenderingServer.instance_set_visible(n.get_instance(),on and n.is_visible_in_tree())
# o jogo mexeu nas distâncias deste nó (lod_de): ele volta ao normal e é pego de novo depois
static func solta(n:GeometryInstance3D)->void:
	n.remove_meta("tr");if n.has_meta("li"):n.remove_meta("li")
	ve(n,true)
# toma conta: tira as distâncias do motor (antes de il.poda, que assim não mexe nestes)
func toma(il:Ilhas,liga:bool)->void:
	l=[];i_=0
	for no in il.nos.values():
		if no.perto==null or no.fase!=0:continue
		for k in no.perto.get_children():
			if not liga or not serve(k):continue
			if k.visibility_range_end>0 or k.visibility_range_begin>0:
				k.set_meta("tr",Vector2(k.visibility_range_begin,k.visibility_range_end if k.visibility_range_end>0 else 1e9))
				k.visibility_range_begin=0.0;k.visibility_range_end=0.0
			if not k.has_meta("tr"):continue
			var t:Vector2=k.get_meta("tr");l.append([k,k.global_transform*k.get_aabb().get_center(),t.x,t.y])
func acaba(n)->void:
	var f=indo[n];indo.erase(n);if not is_instance_valid(n):return
	if n.material_override==f[1]:n.material_override=f[0]
	if n.has_meta("li"):ve(n,n.get_meta("li"))
# novo: a lista acabou de ser refeita (o motor mostra de novo tudo o que era escondido daqui)
func quadro(c:Vector3,dt:float,novo:bool)->void:
	var salto:=c.distance_to(antes)>6.0;antes=c
	for n in indo.keys():
		if not is_instance_valid(n) or not n.has_meta("li"):acaba(n);continue
		var f=indo[n];f[2]+=dt/DUR
		if f[2]>=1.0 or salto:acaba(n);continue
		f[1].set_shader_parameter("troca",maxf(.001,f[2]) if f[3] else -maxf(.001,f[2]))
	if l.is_empty():return
	var tudo:=novo or salto;var q:int=l.size() if tudo else l.size()/8+1
	for x in q:
		if i_>=l.size():i_=0
		var e=l[i_];i_+=1;var n=e[0];if not is_instance_valid(n):continue
		var tem:bool=n.has_meta("li");var on:bool=tem and n.get_meta("li");var d:=c.distance_to(e[1]);var h:=H if on else -H
		var v:bool=d>=e[2]-h and d<e[3]+h
		if not tem or salto:
			n.set_meta("li",v);if indo.has(n):acaba(n)
			ve(n,v and n.visible);continue
		if v!=on:
			n.set_meta("li",v)
			if indo.has(n):var f=indo[n];f[2]=1.0-f[2];f[3]=v
			elif n.is_visible_in_tree():
				var m:ShaderMaterial=n.material_override;var cp:=copia(m);cp.set_shader_parameter("troca",.001 if v else -.001)
				indo[n]=[m,cp,0.0,v];n.material_override=cp;ve(n,true)
			else:ve(n,v and n.visible)
		elif novo:ve(n,n.visible and(v or indo.has(n)))
# saindo do jogo (tela inicial): tudo volta a ser do motor
func larga()->void:
	for n in indo.keys():acaba(n)
	for e in l:
		var n=e[0]
		if is_instance_valid(n) and n.has_meta("tr"):
			n.visibility_range_begin=e[2];n.visibility_range_end=0.0 if e[3]>=1e8 else e[3];solta(n)
	l=[]
