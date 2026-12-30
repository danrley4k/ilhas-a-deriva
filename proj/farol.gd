class_name Farol extends RefCounted
# o farol por dentro (níveis 2 em diante), como no navegador: em que altura se pisa, o teto, a parede redonda, a porta, a sacada, a escada em caracol
# e o que some para quem está dentro. São pisoFarol, tetoFarol e paredeFarol (mundo.js) e noTorre e torreAnda (jogo.js).
# I.tor (vem de app_obra): {x, z, r: onde ele está, contado do meio da ilha; y: altura do chão de dentro; deg: degraus da porta; T: as medidas}
const PISADA=.42;const ESPELHO=.3;const INI=.6;const PLAT=.4;const VAO=.7;const EIXO=.28;const ABRE=1.16;const R=.34;const NADA=-999.0
var jogo;var na=null;var ta:=0.0      # a ilha do farol em que a pessoa está, e a altura dela contada do chão de dentro
static func pra(l,X:float,Z:float)->Vector2:
	var s=sin(l.r);var c=cos(l.r);var a:float=X-l.x;var b:float=Z-l.z;return Vector2(a*c-b*s,a*s+b*c)
static func de(l,a:float,b:float)->Vector2:
	var s=sin(l.r);var c=cos(l.r);return Vector2(l.x+a*c+b*s,l.z+b*c-a*s)
static func na_sacada(T,a:float,b:float)->bool:
	if T.get("sac"):return b>0 and absf(a)<=T.sac and b<=T.Rg
	return Vector2(a,b).length()<=T.Rg
# as alturas de piso em cima do ponto (a, b) de dentro da torre: o chão, cada volta da escada e o piso de cima
static func andares(T,a:float,b:float)->PackedFloat32Array:
	var v:float=volta((atan2(a,b)-INI)/TAU);var l=PackedFloat32Array([0.0]);var k=0
	while k<T.voltas:
		if k+v<=T.voltas:l.append(T.passo*(k+v))
		k+=1
	if volta(v-T.voltas)<PLAT:l.append(T.H)
	return l
static func volta(v:float)->float:return v-floorf(v)
# a altura em que se pisa (contada do chão de dentro) para quem está na altura y. NADA: fora do farol
static func piso(T,a:float,b:float,y:float,deg:int)->float:
	var d=Vector2(a,b).length()
	if d>T.Ri:
		if y>T.H-1 and na_sacada(T,a,b):return T.H
		if d<=T.B:return 0.0
		var k=ceili((b-T.B+.08)/PISADA) if absf(a)<.95 and b>0 else 0
		return -k*ESPELHO if k>0 and k<=deg else NADA
	var h=0.0
	for q in andares(T,a,b):if q<=y+.6 and q>h:h=q
	return h
# o que está logo acima da cabeça dentro da torre (99: nada)
static func teto(T,a:float,b:float,y:float)->float:
	var h=99.0
	if Vector2(a,b).length()<T.Ri:
		for q in andares(T,a,b):if q>y+.6 and q<h:h=q
	return h
# parede redonda, coluna do meio, porta, colunas de fora e grade da sacada: de (a0, b0) para (a, b). Devolve onde a pessoa fica
static func parede(T,a0:float,b0:float,a:float,b:float,y:float)->Vector2:
	var d0=Vector2(a0,b0).length();var cima:bool=y>T.H-1;var Ro:float=T.Re+.4*(1-clampf(y/T.H,0,1));var d=Vector2(a,b).length()
	if y<-1.4 or d>T.Rg+1 and not cima:return Vector2(a,b)
	if d<EIXO+R:
		var n=(EIXO+R)/(d if d>0 else 1.0);a=a*n if d>0 else EIXO+R;b*=n;d=EIXO+R
	# no alto dos faróis redondos (3 em diante), o lado que tem piso é aberto; a mureta só fecha a volta do buraco da escada
	if cima and not T.get("sac"):
		if d>T.Ri-R and d<T.Re+R:
			var L:float=ABRE-R/d;var an=atan2(a,b)
			if absf(an)>L:
				if d0>T.Ri-R+.02 and d0<T.Re+R-.02 and absf(atan2(a0,b0))<ABRE:a=signf(an)*sin(L)*d;b=cos(L)*d
				else:var n=(T.Ri-R if d0<(T.Ri+T.Re)/2 else T.Re+R)/d;a*=n;b*=n
	elif d>T.Ri-R and d<Ro+R:
		if b>0 and(cima or y<1.7) and(absf(a)<VAO or absf(a0)<VAO and b0>0 and d0>T.Ri-R+.02 and d0<Ro+R-.02):a=clampf(a,R-VAO-.06,VAO-R+.06)
		else:var n=(T.Ri-R if d0<(T.Ri+T.Re)/2 else Ro+R)/d;a*=n;b*=n
	# colunas de fora: quem vem de lado para no lado; quem vem de frente, na frente
	var cf=T.get("cf")
	if cf and not cima and d0>T.Re and y<float(cf[3]):
		var q=int(cf[0]);var w:float=cf[1];var fu:float=cf[2];var h:float=cf[3];var L=w+R;var F:float=T.Re+.4+fu*(1.0 if y<h*.55 else .62)+R
		for i in q:
			var g=1.12+(TAU-2.24)*i/(q-1);var s=sin(g);var c=cos(g);var u=a*c-b*s;var v=a*s+b*c
			if v<=0 or v>=F or absf(u)>=L:continue
			var u0=a0*c-b0*s;var v0=a0*s+b0*c;var U=u;var V=v
			if v0>F-.03 and absf(u0)<L or F-v<L-absf(u):V=F
			else:U=-L if(u0 if absf(u0)>.01 else u)<0 else L
			a=U*c+V*s;b=V*c-U*s;break
	if cima and Vector2(a,b).length()>T.Re:
		if T.get("sac"):a=clampf(a,.28-T.sac,T.sac-.28);b=minf(b,T.Rg-.28)
		else:var n=minf(1,(T.Rg-.28)/Vector2(a,b).length());a*=n;b*=n
	return Vector2(a,b)
# ───────── no jogo
func alto()->bool:return na!=null and ta>2.2      # dentro do farol, longe do chão: não se colhe o que está lá embaixo
# 0 fora, 1 dentro (ou nos degraus da porta), 2 no alto
func modo()->int:
	if na==null or na.tor==null:return 0
	return 2 if ta>na.tor.T.H-.6 else 1 if ta>-.5 else 0
func onde()->void:
	var q=null;var P:Vector3=jogo.pos
	for I in jogo.M.viz:
		if I.tor==null or absf(P.x-I.x)>62 or absf(P.z-I.z)>62:continue
		var l=I.tor;var T=l.T;var u=pra(l,P.x-I.x,P.z-I.z);var d=u.length();var y:float=P.y+I.sink-l.y
		if d<T.Rg+1 and(d<T.Rg+.3 if y>T.H-1.4 else y>-.7 and d<(T.Re+.35 if na==I else T.Ri+.05)):q=I;ta=y
	na=q
# depois de andar: a parede segura; na escada a câmera vira junto e a pessoa é levada para o meio dela, então é só andar para a frente que se sobe
func anda(o:Vector3,dt:float)->void:
	var P:Vector3=jogo.pos
	for I in jogo.M.viz:
		if I.tor==null or absf(P.x-I.x)>62 or absf(P.z-I.z)>62:continue
		var l=I.tor;var T=l.T;var n=pra(l,P.x-I.x,P.z-I.z);if n.length()>T.Rg+1.2:continue
		var v=pra(l,o.x-I.x,o.z-I.z);var y:float=P.y+I.sink-l.y;var u=parede(T,v.x,v.y,n.x,n.y,y)
		if u!=n:var x=de(l,u.x,u.y);P.x=I.x+x.x;P.z=I.z+x.y
		if na==I and y>.12 and y<T.H-.05 and u.length()<T.Ri:
			var g=wrapf(atan2(u.x,u.y)-atan2(v.x,v.y),-PI,PI);if absf(g)<.9:jogo.cy+=g
			var tg=wrapf(atan2(u.x,u.y)+l.r+(1.0 if g>0 else -1.0)*PI/2-jogo.yaw,-PI,PI);if jogo.olhou<=0 and absf(g)>.002 and absf(tg)<1.1:jogo.cy+=tg*minf(.2,.07*dt*60)
			var d=u.length();var an=Vector2(P.x-o.x,P.z-o.z).length();var k=clampf(T.Ri*.5-d,-an*.4,an*.4)
			if d>.1 and an>.004:var x=de(l,u.x*(d+k)/d,u.y*(d+k)/d);P.x=I.x+x.x;P.z=I.z+x.y
	jogo.pos=P
# o que se vê de cada farol: a casca some para quem está dentro (no alto fica só o fuste), e o de dentro é o simples de longe
func quadro()->void:
	var O=jogo.cs.ob_;var P:Vector3=jogo.pos
	for c in O.ob.values():
		var I=c.I;if I.tor==null:continue
		var no:bool=na==I;var em:bool=no and ta>I.tor.T.H-.6;var D=Vector2(P.x-I.x-I.tor.x,P.z-I.z-I.tor.z).length()
		for r in[c.no,c.velho]:
			if r==null or not is_instance_valid(r):continue
			var tf=r.get_node_or_null("tf");if tf==null:continue
			tf.visible=not no;var tu=r.get_node_or_null("tu");if tu:tu.visible=em
			var s=r.get_node_or_null("tso");if s:s.visible=jogo.sombra and not no
			var td=r.get_node_or_null("td");var t0=r.get_node_or_null("td0");var perto:bool=no or D<24 or t0==null
			if td:td.visible=perto and D<120
			if t0:t0.visible=not perto and D<120
