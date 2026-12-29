extends "res://ens_base.gd"
# a troca de modelo das árvores deixa algum lugar sem nenhuma? compara o meio das caixas dos três modelos de cada grupo
func faz()->void:
	for i in 4:await s(1)
	var L={0:[],1:[],2:[]}
	var T=[]
	if J.cena:T+=J.cena.get_children()
	for x in J.il.nos.values():
		if x.perto:T+=x.perto.get_children()
	for n in T:
		if n is MultiMeshInstance3D and n.has_meta("lo") and n.get_meta("lo")[0]=="arv" and n.multimesh and n.multimesh.mesh and n.multimesh.mesh.resource_path.contains("palma") and n.cast_shadow!=3:
			var b=n.global_transform*n.get_aabb();L[int(n.get_meta("lo")[1])].append([b.get_center(),n.visibility_range_begin,n.visibility_range_end,n.multimesh.instance_count])
	print("[e] grupos ",L[0].size()," ",L[1].size()," ",L[2].size());var pior=0.0
	for a in L[0]:
		for k in[1,2]:
			var m=1e9
			for b in L[k]:m=minf(m,a[0].distance_to(b[0]))
			pior=maxf(pior,m)
	print("[e] maior distância entre os meios: %.3f m"%pior," ",L[0][0]," ",L[1][0]," ",L[2][0]);print("[e] ritmo ",J.rit.diz," trava ",J.rit.trava," dormiu ",J.rit.dormiu," fps ",Engine.get_frames_per_second())
