class_name Luta extends Node3D
# o que uma briga mostra: o risco da lâmina, a estocada, o anel de quem levou o golpe e o círculo vermelho de onde um golpe vai cair (mRis e avisoCh, em jogo.js). Duas chamadas de desenho, só quando há alguma coisa
const NR=18;const NA=14
var jogo;var ris:=MultiMeshInstance3D.new();var avi:=MultiMeshInstance3D.new();var imp:=[];var av:=[]
func _ready()->void:
	var p=[];var x=PackedInt32Array();for i in 15:p.append(Vector3(i/14.0,0,0));p.append(Vector3(i/14.0,1,0))
	for i in 14:x.append_array([i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2])
	for e in[[ris,Agua.malha(p,x),NR,"luta"],[avi,Agua.malha([Vector3(-1,0,-1),Vector3(1,0,-1),Vector3(1,0,1),Vector3(-1,0,1)],PackedInt32Array([0,1,2,0,2,3])),NA,"aviso"]]:
		var mm=MultiMesh.new();mm.transform_format=MultiMesh.TRANSFORM_3D;mm.use_custom_data=true;mm.mesh=e[1];mm.instance_count=e[2];mm.visible_instance_count=0;var n=e[0];n.multimesh=mm;n.custom_aabb=Agua.LONGE;n.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;n.material_override=load("res://g/%s.tres"%e[3]);n.visible=false;add_child(n)
func limpa()->void:imp=[];av=[];ris.visible=false;avi.visible=false
func aquece(on:bool)->void:
	for n in[ris,avi]:
		n.visible=on;n.multimesh.visible_instance_count=1 if on else 0
		if on:n.multimesh.set_instance_transform(0,Transform3D(Basis.IDENTITY,jogo.cam.position+Vector3(0,-1,0)));n.multimesh.set_instance_custom_data(0,Color(2,.9,.1,0))
# anel de impacto. cor: 0 claro, 1 dano em gente, 2 gelo
func impacto(x:float,y:float,z:float,tam:=.7,cor:=0)->void:if imp.size()<9:imp.append([Vector3(x,y,z),tam,cor,0.0])
# um golpe vai cair aqui, daqui a T segundos: quem sai do círculo escapa
func aviso(x:float,z:float,r:float,T:float,longe:=45.0)->void:
	if Vector2(x-jogo.pos.x,z-jogo.pos.z).length()>longe or av.size()>=NA:return
	var M:Mundo=jogo.M;var c=func(a,b):return maxf(M.chao(a,b),0.0)
	var h=M.chao(x,z);var o=M.onda(x,z,jogo.uT);var N=Vector3((c.call(x-.7*r,z)-c.call(x+.7*r,z))/(1.4*r),1,(c.call(x,z-.7*r)-c.call(x,z+.7*r))/(1.4*r)).normalized()
	av.append({"p":Vector3(x,maxf(h,o)+.12,z),"N":N,"r":r,"T":maxf(.15,T),"t":0.0,"ag":o>h})
static func deita(N:Vector3,r:float)->Basis:var x=N.cross(Vector3.BACK).normalized();return Basis(x*r,N,x.cross(N)*r)
# o rastro da lâmina: g a fase do golpe, gn o gesto
var n_:=0
func risco(g:float,gn:String,p:Vector3,yaw:float,cor:=0)->void:
	if n_>=NR or g<.34 or g>=.74:return
	var es=gn=="estoca";var lu=gn.begins_with("lutaE") or gn.begins_with("lutaM");if not es and not lu and gn!="lenha":return
	var v=int(gn.right(1)) if lu else 0;var b=Basis.from_euler(Vector3(.04 if es else .06,yaw,0.0 if es else .10 if v==1 else -1.42 if v==2 else -.42),EULER_ORDER_YXZ);if v==1:b.x=-b.x
	ris.multimesh.set_instance_transform(n_,Transform3D(b,p+Vector3(0,1.22 if es else 1.12,0)));ris.multimesh.set_instance_custom_data(n_,Color(1.0 if es else 0.0,(g-.34)/.4,.5 if gn=="lenha" else 1.15 if cor else .95,cor));n_+=1
# a cor do rastro de cada arma especial (CORR)
const CORR={"espfogo":3,"martelof":3,"sabre":6,"arpao":4,"adaga":2,"machadog":5,"lancav":6,"lamina":7}
func quadro(dt:float)->void:
	n_=0;if jogo.golpe>=0 and not jogo.br.bordo and not jogo.nada:risco(jogo.golpe,jogo.co.gn,jogo.P.position,jogo.yaw,CORR.get(jogo.P.fer,0))
	for P in jogo.gt.l.values():if P.golpe>=0 and P.modo==0 and P.p and P.p.visible and P.dc<60:risco(P.golpe,P.gn,P.p.position,P.yaw,CORR.get(P.p.fer,0))
	for i in range(imp.size()-1,-1,-1):
		var q=imp[i];q[3]+=dt/.26;if q[3]>=1:imp.remove_at(i);continue
		if n_<NR:ris.multimesh.set_instance_transform(n_,Transform3D(Basis.IDENTITY,q[0]));ris.multimesh.set_instance_custom_data(n_,Color(2,q[3],q[1],q[2]));n_+=1
	ris.visible=n_>0;if n_:ris.multimesh.visible_instance_count=n_
	var n=0;for i in range(av.size()-1,-1,-1):
		var o=av[i];o.t+=dt;if o.t>=o.T:av.remove_at(i);continue
		if o.ag:var M:Mundo=jogo.M;var t=jogo.uT;var x=o.p.x;var z=o.p.z;o.p.y=M.onda(x,z,t)+.22;o.N=Vector3((M.onda(x-2.4,z,t)-M.onda(x+2.4,z,t))/4.8,1,(M.onda(x,z-2.4,t)-M.onda(x,z+2.4,t))/4.8).normalized()
		avi.multimesh.set_instance_transform(n,Transform3D(deita(o.N,o.r),o.p));avi.multimesh.set_instance_custom_data(n,Color(o.t/o.T,sin(o.t*22),0,0));n+=1
	var S=jogo.tu.SEL;if S!=null and S.p and S.p.visible and n<NA:avi.multimesh.set_instance_transform(n,Transform3D(deita(Vector3.UP,.95*(1+.05*sin(jogo.uT*4))),S.p.position+Vector3(0,.1,0)));avi.multimesh.set_instance_custom_data(n,Color(0,0,3 if S.n in jogo.grupo else 2 if jogo.tu.eh_am(S.n) else 1,0));n+=1
	avi.visible=n>0;if n:avi.multimesh.visible_instance_count=n
