extends SceneTree
# que materiais as ilhas usam em cada qualidade, e como (um ou muitos, na tela e no reflexo, com sombra): vira proj/g/aquece.json, que casa_teste() (main.gd) mostra uma vez atrás da tela de carregar. Rodar de novo quando g/il mudar:
# godot --headless --path proj --script ../ferramentas/orig/aquece.gd
func _init():
	var R={};for f in DirAccess.get_files_at("res://g/il"):
		if not f.ends_with(".scn"):continue
		var r=load("res://g/il/"+f).instantiate();var pi=[r]
		while pi.size():
			var x=pi.pop_back();pi.append_array(x.get_children());if not(x is GeometryInstance3D) or x.material_override==null:continue
			var k=[x.material_override.resource_path.get_file().get_basename(),1 if x is MultiMeshInstance3D else 0,x.cast_shadow];R[k]=R.get(k,0)|x.layers
		r.free()
	var O={}
	for q in 3:
		var l=[]
		for k in R:var n:String=k[0];if n.ends_with("_%d"%q) or not n.right(2) in["_0","_1","_2"]:l.append([n,k[1],R[k],k[2]])
		l.sort();O[str(q)]=l
	var f=FileAccess.open("res://g/aquece.json",FileAccess.WRITE);f.store_string(JSON.stringify(O));f.close();print(JSON.stringify(O));quit()
