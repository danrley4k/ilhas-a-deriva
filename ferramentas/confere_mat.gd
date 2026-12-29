extends SceneTree
# os materiais do pacote têm os mesmos valores dos arquivos do projeto?
func _init():
	var n=0;var ruim=[]
	for f in DirAccess.get_files_at("res://g"):
		f=f.trim_suffix(".remap");if not f.ends_with(".tres"):continue
		var m=load("res://g/"+f);if not m is ShaderMaterial:continue
		n+=1;var t=FileAccess.get_file_as_string(OS.get_environment("PROJ")+"/g/"+f)
		for l in t.split("\n"):
			if l.begins_with("shader_parameter/") and not l.ends_with("= null"):
				var k=l.split(" = ")[0].trim_prefix("shader_parameter/");if m.get_shader_parameter(k)==null:ruim.append(f+":"+k)
	print("[m] PERDEU " if ruim.size() else "[m] tudo certo ");print("[m] materiais ",n," com valor perdido ",ruim.size()," ",ruim);quit()
