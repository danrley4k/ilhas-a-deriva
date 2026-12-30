class_name Queda extends RefCounted
# a minha queda (minhaQueda e acabaQueda do navegador): o boneco tomba onde estava e o aviso vai aparecendo.
# O servidor já mandou acordar em casa, mas a mudança de lugar ("tp") espera o corpo chegar ao chão.
var jogo
var t:=-1.0
var tp=null
var ms:=0

# chamado antes de a morte limpar o barco etc.
func comeca()->void:
	var g=jogo
	if t>=0 or g.br.bordo or g.nada or g.br.sb!=null or g.br.car!=null or not g.chao or g.ui.em_casa() or g.M.alt(g.pos.x,g.pos.z)<.05:return
	t=0.0;tp=null;ms=Time.get_ticks_msec();g.ui.pn.modulate.a=0.0

# sem andar até lá: outro mar, por exemplo
func larga()->void:
	t=-1.0;tp=null;jogo.ui.pn.modulate.a=1.0

func guarda(d:Dictionary)->bool:
	if t<0:return false
	tp=d;return true

func acaba()->void:
	var d=tp;larga()
	if d!=null:jogo.volta(d)

func pose(P:Pessoa,dt:float)->bool:
	if t<0:return false
	t+=dt
	var g=jogo
	g.ui.pn.modulate.a=Mundo.ss(1.6,2.0,t)
	if t>=1.95 or g.ui.pn.modo!="msg" or Time.get_ticks_msec()-ms>4500:
		acaba();return false
	P.rotation=Vector3(0,g.yaw,0);P.position=g.pos;P.mao("",false);P.amostra("cai",t/1.3,false);P.poe(Gente.firme(14,dt))
	return true
