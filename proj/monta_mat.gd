extends SceneTree
# materiais novos da parte 1: o céu em três versões e o monte de neve
func _init()->void:
	for q in 3:
		var m=ShaderMaterial.new();m.shader=load("res://sh/ceu_%d.gdshader"%q);m.set_shader_parameter("uN",load("res://g/uN.res"));m.render_priority=-10;ResourceSaver.save(m,"res://g/ceu_%d.tres"%q)
	for n in["pessoa_0","pessoa_1","pessoa_2"]:print(load("res://g/%s.tres"%n).shader.resource_path)
	print("ok");quit()
