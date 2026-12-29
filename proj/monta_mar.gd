extends SceneTree
# corta a malha do mar em fatias, em volta da câmera: só as que aparecem na tela vão para a placa. A malha inteira (marM e marP) continua guardada para refazer
# cd proj && ../godot --headless --path . --script monta_mar.gd
const ANEIS=[7.0,60.0,99999.0];const N=12
func _init():
	for nm in["marM","marP"]:
		var a=load("res://g/%s.res"%nm).surface_get_arrays(0);var V:PackedVector3Array=a[Mesh.ARRAY_VERTEX];var X:PackedInt32Array=a[Mesh.ARRAY_INDEX] if a[Mesh.ARRAY_INDEX] else PackedInt32Array(range(V.size()))
		var F={};var R=Node3D.new();R.name="mar"
		for i in range(0,X.size(),3):
			var c=(V[X[i]]+V[X[i+1]]+V[X[i+2]])/3.0;var r=Vector2(c.x,c.z).length();var k=0
			if r>ANEIS[0]:k=1+int(fposmod(atan2(c.z,c.x),TAU)/TAU*N)+(N if r>ANEIS[1] else 0)
			if not F.has(k):F[k]=[]
			F[k].append_array([X[i],X[i+1],X[i+2]])
		for k in F:
			var de={};var v=PackedVector3Array();var ix=PackedInt32Array();var b=AABB()
			for i in F[k]:
				if not de.has(i):
					de[i]=v.size();if v.is_empty():b=AABB(V[i],Vector3.ZERO)
					v.append(V[i]);b=b.expand(V[i])
				ix.append(de[i])
			var ar=[];ar.resize(Mesh.ARRAY_MAX);ar[Mesh.ARRAY_VERTEX]=v;ar[Mesh.ARRAY_INDEX]=ix;var m=ArrayMesh.new();m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,ar)
			# as ondas da tempestade sobem e descem alguns metros
			m.custom_aabb=AABB(b.position-Vector3(1,9,1),b.size+Vector3(2,18,2));var o=MeshInstance3D.new();o.mesh=m;o.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;o.name="f%d"%k;R.add_child(o);o.owner=R
		var ps=PackedScene.new();ps.pack(R);ResourceSaver.save(ps,"res://g/%s.scn"%nm,ResourceSaver.FLAG_COMPRESS);print(nm," ",F.size()," fatias");R.free()
	quit()
