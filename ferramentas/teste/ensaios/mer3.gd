extends "res://ens_base.gd"
func faz()->void:
	for k in 60:
		if J.nm.f==2:break
		await s(.4)
	var b=br.meu;br.pega_remo();await s(1);var q=Mercante.fora(27,-3);b.x=q.x;b.z=q.y;b.yaw=atan2(-q.x,-q.y);b.v=0;await s(1.5)
	J.ui.joy=Vector2(0,1);for k in 9:await s(1);var e=Mercante.dentro(b.x,b.z);print("[e] barco u %.1f w %.1f v %.1f bordo %s ep"%[e.x,e.y,b.v,br.bordo])
	J.ui.joy=Vector2.ZERO;await s(1);var a=J.co.acao();print("[e] ac ",ac());br.solta_remo() if br.has_method("solta_remo") else J.co.usa();await s(2);print("[e] fora ",J.pos," bordo ",br.bordo," ",Mercante.dentro(J.pos.x,J.pos.z)," ac ",ac());await foto()
