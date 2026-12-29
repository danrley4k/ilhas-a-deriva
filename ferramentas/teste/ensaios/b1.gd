extends "res://ens_base.gd"
func faz()->void:
	var I=J.M.L[J.minha];var P=I.m.pier;print("[e] ilha ",I.x," ",I.z," r ",I.m.r," pier ",P," nv ",br.nv_cais(I)," vaga ",br.vaga," vb ",I.d.get("vb"))
	print("[e] feitos ",br.feitos()," barcos ",J.J.get("barcos")," pronto ",br.pronto())
	var z=I.z+P.z0+4;vai(Vector3(I.x,1.2,z));cam(0.0);await s(1.5);await foto();cam(PI/2);await s(1);await foto();cam(-PI/2);await s(1);await foto();cam(PI);await s(1);await foto()
	print("[e] todos ",br.todos().map(func(b):return [b.meu,b.x,b.z,b.K.n,b.raiz.visible,b.mod!=null]))
