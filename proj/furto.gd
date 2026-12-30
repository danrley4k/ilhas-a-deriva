class_name Furto extends Control
# andar furtivo (agacha, furVivo e chegaCostas, em jogo.js): agachado e devagar. Bicho e pirata não veem quem vem por trás, e o golpe nas costas vale mais.
# Quem decide é o servidor (servidor/golpes.js); aqui ficam o botão, o aviso em cima da barra e a festa do golpe
const V:=1.9
const AVISO={"e":["olhoF","Escondido","8fe3a8","d6f7dd"],"q":["olho","Cuidado: quase viram você","ffd23f","ffe9a8"],"v":["olho","Viram você!","ff6a4a","ffd0c2"]}
var jogo;var on:=false;var s:="";var t:=0.0
func _ready()->void:mouse_filter=Control.MOUSE_FILTER_IGNORE
func pode()->bool:return jogo.estado=="jogo" and not jogo.so.caido() and not jogo.br.bordo and jogo.br.pil==null and not jogo.nada and jogo.br.sb==null and not jogo.cn.M
# entrou no mar de novo: o servidor começa com a pessoa em pé
func zera()->void:on=false;s="";queue_redraw()
func agacha(v=null)->void:
	var q:bool=not on if v==null else bool(v)
	q=q and pode()
	if q==on:return
	on=q;t=0.0;jogo.rd.manda({"a":"fu","v":1 if on else 0});jogo.som("pega");jogo.ui.pai.queue_redraw()
# o golpe nas costas pegou
func costas(d:Dictionary)->void:
	jogo.som("vence");var id=int(d.get("e",0));var a=jogo.fr.l.get(id)
	if a==null:a=jogo.pi.l.get(id)
	if a!=null:jogo.br.ag.solta(a.x,a.y+1.2,a.z,Color("ffd84d"),14 if int(jogo.cfg.q) else 7,{"f":3.4,"vy":3.4,"s":.06})
	jogo.ui.ganha("furto","Golpe nas costas! %dx"%int(d.get("x",3)),1.9,"ffd84d")
# quanto da visão do bicho vale para quem está agachado, pelo lado em que a pessoa está (veFur, em mundo.js): 70% na frente, 35% de lado, nada nas costas
static func ve(yaw:float,dx:float,dz:float)->float:
	var a=absf(wrapf(atan2(dx,dz)-yaw,-PI,PI));return .7 if a<1.05 else .35 if a<1.75 else 0.0
# o que um inimigo faz com quem está agachado: "v" viu, "q" quase
static func olha(dx:float,dz:float,yaw:float,ag:float,v:float,vf:float,golpe:bool)->String:
	var d=sqrt(dx*dx+dz*dz);if d>ag*2:return ""
	var k=ve(yaw,dx,dz)
	if golpe and k>.5 and d<5 or d<ag*1.8 and k>.5 and v>vf*.6:return "v"
	return "q" if d<ag*k*1.35 else ""
func _conta()->String:
	var r="e";var p=jogo.pos
	for id in jogo.fr.l:
		var a=jogo.fr.l[id];if a.cai or a.esc or a.F.get("mol"):continue
		var u=jogo.fr.ult.get(id);var q=olha(p.x-a.x,p.z-a.z,a.yaw,float(a.F.get("ag",9)),float(u[7]) if u!=null else 0.0,float(a.F.get("v",3)),u!=null and u[6]>=0)
		if q=="v":return q
		if q!="":r=q
	for a in jogo.pi.l.values():
		if a.cai>0:continue
		var q=olha(p.x-a.x,p.z-a.z,a.yaw,float(a.F.get("ag",9)),a.v,float(a.F.get("v",3)),a.golpe>=0)
		if q=="v":return q
		if q!="":r=q
	return r
func _process(dt:float)->void:
	if on and not pode():agacha(false)
	t-=dt;if t>0:return
	t=.15;var n=_conta() if on else ""
	visible=n!=""
	if n!=s:s=n
	if visible:queue_redraw()
func _draw()->void:
	if s=="" or jogo.ui.janela() or jogo.ct.on():return
	var u=jogo.ui;var A=AVISO[s];var w=u.larg(u.fb,A[1],13)+46;var b=u.LH-(188.0 if u.fmt=="pe" else 64.0 if u.fmt=="deitado" else 112.0)
	var r=Rect2(u.LW/2+(48.0 if u.fmt=="pc" else -w/2),b-28,w,28)
	u.caixa(self,r,Color("04202c",.79),14,Color(A[2]),2);u.poe_ico(self,A[0],Rect2(r.position.x+9,r.position.y+3,22,22));u.texto(self,u.fb,Vector2(r.position.x+36,r.position.y+19),A[1],13,Color(A[3]))
