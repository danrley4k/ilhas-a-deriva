extends "res://ens_base.gd"
# Navio Mercante: programas preparados depois da tela de carregar
func t(n:String)->void:print("[t] %d %s"%[Time.get_unix_time_from_system()*1000,n])
func faz()->void:
	t("comecou");for k in 80:
		if J.nm.f==2 and J.nm.g and J.nm.perto_.size():break
		await s(.4)
	t("modelo %d"%J.nm.perto_.size());vai(Vector3(100,-.6,75));J.cy=atan2(-100,-75);J.cp=.1;await s(3);t("longe");vai(Vector3(40,-.6,30));await s(3);t("perto")
	var n=Mercante.fora(-3.2,-6.5);vai(Vector3(n.x,4.3,n.y));for i in 4:J.cy=i*PI/2;await s(1.2)
	t("a bordo %d"%J.nm.gente.filter(func(e):return e.on).size());var a=J.co.acao();if a:a.f.call();await s(2);t("loja %s"%J.cr.ab);J.cr.fecha();J.nm.efeito({"ok":1,"n":5});J.nm.efeito({"ok":0,"n":1});await s(2);J.hora=.8;await s(4);t("noite")
