class_name Peixes extends Node3D
# os peixes de verdade no mar raso: o cardume vem do servidor, igual para todos, e cada peixe fica no lugar que a conta do jogo diz (Mundo.peixeNo). Aqui ele só desvia do corpo de quem está na água e passa por baixo do barco (peixesVivos, em jogo.js). Uma chamada de desenho por espécie que está perto
const ESP=["sardinha","robalo","baiacu","atum","dourado"];const N=[9,5,3,6,4];const R=[1.0,1.25,1.1,2.6,2.2];const TAM=[1.05,1.15,.95,1.6,1.45];const C=[.46,.80,.62,.98,.98];const NPX=16
var jogo;var l:={};var mm:=[];var vq:=0;var perto=null
class Card extends RefCounted:
	var id:=0;var e:=0;var x:=0.0;var z:=0.0;var y:=0.0;var p:=0.0;var tx:=0.0;var tz:=0.0;var ty:=0.0;var tp:=0.0;var tv:=0.0;var viv:=0;var f:=[];var en:=0.0;var tS:=3.0;var tem:=true;var fora:=false;var sa=null
class Px extends RefCounted:
	var ox:=0.0;var oz:=0.0;var oy:=0.0;var ph:=0.0;var yw:=0.0;var r:=0.0;var vv:=1.0;var X=null;var Y:=0.0;var Z:=0.0;var fc=null
func _ready()->void:
	for i in 5:
		var m=MultiMesh.new();m.transform_format=MultiMesh.TRANSFORM_3D;m.use_custom_data=true;var n=MultiMeshInstance3D.new();n.multimesh=m;n.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;n.custom_aabb=Agua.LONGE;n.visible=false;add_child(n);mm.append(n)
func limpa()->void:l={};perto=null;for n in mm:n.visible=false
func chega(d:Dictionary)->void:
	var v={}
	for q in d.get("l",[]):
		var id=int(q[0]);v[id]=1;var s=l.get(id);if s==null:s=Card.new();s.id=id;s.e=int(q[1]);s.x=float(q[2]);s.z=float(q[3]);s.y=float(q[4]);s.p=float(q[6]);s.tS=3+randf()*7;l[id]=s
		s.tx=float(q[2]);s.tz=float(q[3]);s.ty=float(q[4]);s.viv=int(q[5]);s.tp=float(q[6]);s.tv=float(q[7]);s.tem=true
	for id in l:if not v.has(id):l[id].tem=false
static func sorte(q:float)->float:var v=sin(q*12.9898)*43758.5453;return v-floorf(v)
# onde está o peixe i, contado do meio do cardume: [x, z, fundura de 0 a 1]
static func lugar(s:Card,i:int,t:float)->Vector3:
	var b=s.id*12.9898+i*78.233
	var h=func(q):
		var v=sin(b+q*37.719)*43758.5453;return v-floorf(v)
	var a=h.call(1)*6.283+t*(.34+.34*h.call(2))*(1 if s.id&1==0 else -1);var r=R[s.e]*(.35+1.05*h.call(3))*(1+.9*s.p)*(1+.12*sin(t*.7+i));var S=sin(s.y);var K=cos(s.y);var u=cos(a)*r*.8;var w=sin(a)*r*1.25;return Vector3(u*K+w*S,h.call(4),-u*S+w*K)
func naagua(x:float,z:float,y:float)->bool:return y<-.1 and jogo.M.alt(x,z)<-.25
func quadro(dt:float)->void:
	perto=null;if l.is_empty():return
	var M:Mundo=jogo.M;var p:Vector3=jogo.pos;var t=jogo.uT;var cam:Camera3D=jogo.cam;var cp=cam.position;var cz=-cam.basis.z;var ss=Mundo.ss;vq+=1;var Q=int(jogo.cfg.q);var ct=[0,0,0,0,0];var G=[];var G_=Gente
	var eu=not jogo.br.bordo and jogo.br.pil==null and(jogo.nada or naagua(p.x,p.z,p.y));if eu:G.append([p.x,p.z,.30,.85+.17*jogo.vel])
	for P in jogo.gt.l.values():if P.on and P.modo!=1 and Vector2(P.x-p.x,P.z-p.z).length()<50 and(P.modo==2 or naagua(P.x,P.z,P.y)):G.append([P.x,P.z,.30,.85+.17*P.vel])
	for q in jogo.tub:G.append([float(q[1]),float(q[2]),.7,4.0])
	for id in l.keys():
		var s:Card=l[id];s.en=clampf(s.en+(dt if s.tem else -dt)*1.6,0,1);if not s.tem and s.en<=0:l.erase(id);continue
		# o meio do cardume segue o servidor, sem pular
		s.tx+=sin(s.ty)*s.tv*dt;s.tz+=cos(s.ty)*s.tv*dt;var k=G_.firme(5,dt);s.x=lerpf(s.x,s.tx,k);s.z=lerpf(s.z,s.tz,k);s.y+=G_.dif(s.y,s.ty)*k;s.p=lerpf(s.p,s.tp,G_.firme(4,dt));if Vector2(s.x-p.x,s.z-p.z).length()>58:continue
		# o que a câmera não vê não é calculado; na volta, os peixes recomeçam virados para onde ele vai
		var v=Vector3(s.x,0,s.z)-cp;var dc=v.length();if dc>9 and v.dot(cz)<dc*.35:s.fora=true;continue
		if s.fora:
			s.fora=false;for f in s.f:if f:f.X=null;f.yw=s.y;f.r=0.0
		var e=s.e;var m=mm[e];var nv=1 if Q and dc<40*maxf(.45,jogo.pxd()) else 0;var g=jogo.cs.ob_.item("card:"+ESP[e],nv);if g==null:g=jogo.cs.ob_.item("card:"+ESP[e],0)
		if g==null:continue
		if ct[e]==0 and m.multimesh.mesh!=g:
			m.multimesh.instance_count=0;m.multimesh.mesh=g;m.multimesh.instance_count=NPX;m.material_override=Pesca.mt(mini(Q,1))
		var Bs=[];for b in jogo.br.todos():if b.on and Vector2(b.x-s.x,b.z-s.z).length()<b.K.l+7:Bs.append(b)
		var X=m.multimesh;var ra=s.id<4000;var n=N[e];while s.f.size()<n:var f=Px.new();f.ph=randf()*6;f.yw=s.y;s.f.append(f)
		for i in n:
			if ct[e]>=NPX:break
			var f:Px=s.f[i];f.vv=clampf(f.vv+(dt*.7 if s.viv&(1<<i) else -dt*5),0,1);if f.vv<=0:continue
			var o=lugar(s,i,t);var x0=s.x+o.x;var z0=s.z+o.z;var ax=0.0;var az=0.0;var ay=0.0
			for q in G:
				var u=x0+f.ox-q[0];var w=z0+f.oz-q[1];var d=maxf(.01,sqrt(u*u+w*w));if d<q[3]:var j=(q[3]-d)/d*1.15;ax+=u*j;az+=w*j;ay-=.4*(q[3]-d)/q[3]
			var su=1.0 if ax or az else 0.0;var qf=G_.firme(7 if su else 1.3,dt);f.ox+=(clampf(f.ox*.6+ax,-3,3)*su-f.ox)*qf;f.oz+=(clampf(f.oz*.6+az,-3,3)*su-f.oz)*qf;var x=x0+f.ox;var z=z0+f.oz
			# por último, uma parede: dentro do corpo de alguém, nunca
			for q in G:
				var u=x-q[0];var w=z-q[1];var d=maxf(.01,sqrt(u*u+w*w));var a=q[2]+C[e]*.45;if d<a:x=q[0]+u/d*a;z=q[1]+w/d*a;f.ox=x-x0;f.oz=z-z0
			for b in Bs:
				var d=Vector2(x-b.x,z-b.z).length();if d<b.K.c+.6:ay-=(1.1 if b.K.nau else .75)*(1-ss.call(b.K.l*.8,b.K.c+.6,d))
			if f.fc==null or(vq+i)%3==0:f.fc=M.alt(x,z)
			var fu=f.fc;var raso=1-ss.call(-.62,-.35,fu);f.oy=lerpf(f.oy,ay,G_.firme(4,dt));var y=maxf(M.onda(x,z,t)-(.17+.42*o.y if ra else .40+o.y)-.22*s.p+f.oy,fu+C[e]*.24)+.02*sin(t*1.3+i*2)
			var D=maxf(dt,.004);var vx=0.0;var vy=0.0;var vz=0.0;if f.X!=null:vx=(x-f.X)/D;vy=(y-f.Y)/D;vz=(z-f.Z)/D
			var ve=sqrt(vx*vx+vz*vz);f.X=x;f.Y=y;f.Z=z;var gi=0.0;if ve>.05:gi=G_.dif(f.yw,atan2(vx,vz))*G_.firme(8,dt);f.yw+=gi
			f.r=lerpf(f.r,clampf(-gi/D*.16,-.55,.55),G_.firme(6,dt));f.ph=fmod(f.ph+dt*(5+minf(ve,6)*4.2/(C[e]+.35)),TAU*50);var es=TAM[e]*(.88+.24*sorte(s.id*31+i))*f.vv*s.en*raso;if es<.02:continue
			X.set_instance_transform(ct[e],Transform3D(Basis.from_euler(Vector3(clampf(-vy*.35/(ve+.4),-.6,.6),f.yw,f.r*.5),EULER_ORDER_YXZ)*Basis.from_scale(Vector3.ONE*es),Vector3(x,y,z)));X.set_instance_custom_data(ct[e],Color(-f.ph,.055+.035*minf(1,ve/3),clampf(f.r*.9,-.5,.5),C[e]));ct[e]+=1
			if eu and s.viv&(1<<i):
				var d=Vector2(x-p.x,z-p.z).length();if d<2.2 and(perto==null or d<perto[0]):perto=[d,s,i,x,y,z]
		# de vez em quando um salta para fora da água
		if ra and s.p<.2:
			s.tS-=dt;if s.tS<0:
				s.tS=7+randf()*11;var a=Vector2(s.x+(randf()-.5)*2,s.z+(randf()-.5)*2);if M.alt(a.x,a.y)<=-.9:s.sa=[0.0,a.x,a.y,randf()*TAU];espirra(a.x,a.y,6)
		if s.sa!=null and ct[e]<NPX:
			var a=s.sa;a[0]+=dt/.85;var k_=a[0];var x=a[1]+sin(a[3])*k_*1.7;var z=a[2]+cos(a[3])*k_*1.7;if k_>=1:s.sa=null;espirra(x,z,9);jogo.sn.em("agua",x,z,18)
			else:X.set_instance_transform(ct[e],Transform3D(Basis.from_euler(Vector3(lerpf(-1.05,1.05,k_),a[3],.5*sin(k_*5)),EULER_ORDER_YXZ)*Basis.from_scale(Vector3.ONE*TAM[e]),Vector3(x,M.onda(x,z,t)-.1+sin(PI*k_)*.85,z)));X.set_instance_custom_data(ct[e],Color(k_*22,.10,0,C[e]));ct[e]+=1
	for e in 5:var m=mm[e];m.visible=ct[e]>0;if ct[e]:m.multimesh.visible_instance_count=ct[e]
func espirra(x:float,z:float,n:int)->void:jogo.agt.bate(x,z,.4,.35);jogo.br.ag.solta(x,jogo.M.onda(x,z,jogo.uT)+.05,z,Color("eefbff"),n,{"e":.13,"f":1.0,"vy":1.9,"g":-8,"s":.023,"v":.42})
# pegar com a mão: quem decide se deu certo é o servidor
func pega()->void:
	var q=perto;var co=jogo.co;if q==null or co.cd>0:return
	co.cd=.6;jogo.yaw=atan2(q[3]-jogo.pos.x,q[5]-jogo.pos.z);jogo.rd.manda({"a":"pp","i":q[1].id,"f":q[2]});jogo.som("braca");var h=jogo.M.onda(q[3],q[5],jogo.uT);jogo.agt.bate(q[3],q[5],.5,.5);jogo.br.ag.solta(q[3],h+.05,q[5],Color("eefbff"),12 if jogo.cfg.q else 7,{"e":.3,"f":1.2,"vy":2.4,"g":-9,"s":.032,"v":.5});co.colhi=[Vector3(q[3],q[4]+.5,q[5]),q[4]+.3,jogo.uT]
