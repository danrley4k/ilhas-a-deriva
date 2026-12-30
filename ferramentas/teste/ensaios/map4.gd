extends "res://ens_base.gd"
func faz()->void:
	J.hora=.4;vai(J.pos+Vector3(0,0,-22));await s(3);await foto();br.pega_remo();await s(.5);var a=J.M.L[J.minha];br.meu.x=700;br.meu.z=0;br.meu.yaw=PI;await s(1);J.mp.vai_so(a)
	for k in 90:
		await s(1);if k%6==0:print("[e] barco (%.0f %.0f) v %.1f yaw %.2f falta %d dist %.0f av %s"%[br.meu.x,br.meu.z,br.meu.v,br.meu.yaw,J.mp.AU.p.size() if J.mp.AU else -1,Vector2(br.meu.x-a.x,br.meu.z-a.z).length(),J.ui.av])
		if k>4 and J.mp.AU==null:break
	print("[e] vaga ",br.vaga," av ",J.ui.av);await foto()
