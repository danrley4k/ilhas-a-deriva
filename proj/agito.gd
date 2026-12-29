class_name Agito extends Node
# a água que reage da Ultra: em volta da pessoa, o casco, as estacas do píer e quem anda na água fazem onda e espuma de verdade (sh/agito.gdshader). O mar (mar_3) soma isto nas ondas dele
const N=256;const NE=40;const NG=12;const NB=5
var jogo;var V:=[];var MM:=[];var mar:ShaderMaterial=null;var on:=false;var k:=0;var L:=40.0;var cen:=Vector2i.ZERO;var ac:=0.0;var dtA:=.0167;var novo:=true
var ant:={};var est:=[];var estT:=0.0;var iE:=0;var ex:=[];var exE:=[];var viva:=0.0;var fs:=0.0      # ant: onde cada um estava; est: as estacas perto; ex: batidas de uma vez só
func _ready()->void:process_mode=Node.PROCESS_MODE_ALWAYS
func liga(m:ShaderMaterial)->void:
	mar=m
	if V.is_empty():
		for i in 2:
			var a=ShaderMaterial.new();a.shader=load("res://sh/agito.gdshader");a.set_shader_parameter("uN",load("res://g/uN.res"));MM.append(a);var v=SubViewport.new();v.use_hdr_2d=true;v.size=Vector2i(N,N);v.disable_3d=true;v.transparent_bg=true;v.gui_disable_input=true;v.positional_shadow_atlas_size=0;v.render_target_clear_mode=SubViewport.CLEAR_MODE_NEVER;v.render_target_update_mode=SubViewport.UPDATE_DISABLED
			var r=ColorRect.new();r.material=a;r.size=Vector2(N,N);v.add_child(r);add_child(v);V.append(v)
		for i in 2:MM[i].set_shader_parameter("uA",V[1-i].get_texture())
	novo=true;on=true;ant={}
	for i in 2:MM[i].set_shader_parameter("uZ",1.0);V[i].render_target_update_mode=SubViewport.UPDATE_ONCE
	mar.set_shader_parameter("uAg",V[0].get_texture());mar.set_shader_parameter("uAg0",Vector4.ZERO)
func desliga()->void:
	on=false;if mar:mar.set_shader_parameter("uAg0",Vector4.ZERO)
	for v in V:v.queue_free()
	V=[];MM=[];mar=null
# uma batida na água: alguém pulou, um golpe, um peixe. F: força
func bate(x:float,z:float,r:float,F:float)->void:if on:ex.append([x,z,r,F])
# espuma em um ponto, sem mexer na altura. m: de 0 a 1
func espuma(x:float,z:float,r:float,m:float)->void:if on:exE.append([x,z,r,m])
func dentro(x:float,z:float)->bool:return on and fs>0 and maxf(absf(x-cen.x*L/N),absf(z-cen.y*L/N))<L*.42
# as estacas do píer que estão dentro da água, contadas do mundo
func estacas(p:Vector3)->void:
	est=[];var M:Mundo=jogo.M
	for I in M.L:
		if I.m==null or I.sink>0 or Vector2(I.x-p.x,I.z-p.z).length()>110:continue
		var P=I.m.pier;if P==null:continue
		# as mesmas do modelo: nos cantos de cada deque e a cada três metros e pouco
		for q in I.deq if I.deq else [[-P.w,P.w,P.z0,P.z1,P.y]]:
			var nx=maxi(1,roundi((q[1]-q[0])/3.4));var nz=maxi(1,roundi((q[3]-q[2])/3.3))
			for a in nx+1:for b in nz+1:
				if a>0 and a<nx and b>0 and b<nz:continue
				var x=I.x+lerpf(q[0]+.15,q[1]-.15,a/float(nx));var z=I.z+lerpf(q[2]+.2,q[3]-.2,b/float(nz));var d=Vector2(x-p.x,z-p.z).length()
				if d>L*.5 or M.alt(x,z)>-.05:continue
				var tem=false;for e in est:if absf(e[1]-x)<.7 and absf(e[2]-z)<.7:tem=true;break
				if not tem:est.append([d,x,z,.14,0.0,0.0,-1.0])
	est.sort_custom(func(a,b):return a[0]<b[0]);if est.size()>NE-8:est.resize(NE-8)
func quadro(dt:float)->void:
	if not on:return
	ac+=dt;if ac<.0132:return
	var h=minf(ac,.0334);ac=0.0;var br=jogo.br;var M:Mundo=jogo.M;var bd=br.bordo;var p:Vector3=jogo.pos;var t=jogo.uT
	# em barco grande o pedaço é maior
	var c=Vector2(p.x,p.z);var L2=40.0
	if bd:c=Vector2(br.meu.x,br.meu.z);L2=clampf(br.meu.K.c*9.0 if br.meu.K.nau else 60.0,60.0,96.0)
	if L2!=L:L=L2;novo=true
	var dx=L/N;var cn=Vector2i(roundi(c.x/dx),roundi(c.y/dx));var de=cn-cen
	if absi(de.x)>N or absi(de.y)>N:novo=true
	cen=cn;var C=Vector2(cn.x*dx,cn.y*dx);var B=[];var Ba=[];var Bt=[];var Bv=[];var G=[];var Ga=[];var E=[];var nv={};var ativo=false
	for b in br.tds:
		if B.size()>=NB:break
		var K=b.K;var me=K.c if K.nau else br.JCO*K.e
		if not b.on or Vector2(b.x-C.x,b.z-C.y).length()>L*.55+me or M.alt(b.x,b.z)>-.2:continue
		var a=Vector4(b.x,b.z,sin(b.yaw),cos(b.yaw));var id=b.get_instance_id();var y=M.onda(b.x,b.z,t);var o=ant.get(id,[a,y,b.y]);nv[id]=[a,y,b.y]
		if Vector2(a.x-o[0].x,a.y-o[0].y).length()>3.0:o=nv[id]
		var v=absf(b.v);var q=Mundo.ss(.5,8.0,v);var vy=clampf(((y-o[1])-(b.y-o[2]))/h,-1.2,1.2)
		B.append(a);Ba.append(o[0]);Bt.append(Vector4(K.l*.97,me*.98,1.0 if K.nau and K.tipo>1 else 0.0,(.20 if K.nau else .13)*lerpf(1.0,.55,Mundo.ss(5,12,v))));Bv.append(Vector4(clampf(vy*.22,-.3,.3),clampf(b.vp*me*.16,-.35,.35),clampf(b.vr*K.l*.22,-.35,.35),q));ativo=true
	# a pessoa e os outros: nadando é o corpo e os pés batendo; andando no raso, uma perna de cada vez
	var gen=func(id,x:float,z:float,yaw:float,v:float,nd:bool,no_ch:bool):
		if G.size()>=NG-1 or Vector2(x-C.x,z-C.y).length()>L*.48:return
		var f=M.alt(x,z);if f>.06:return
		var s=sin(yaw);var c_=cos(yaw);var o=ant.get(id,null);var fa=(o[2] if o else 0.0)+v*h*3.6
		if nd:
			var w=lerpf(0.0,.30,Mundo.ss(.3,1.2,v));var a=Vector2(x+s*w,z+c_*w);if o==null or o[0].distance_to(a)>2.0:o=[a,a,fa]
			G.append(Vector4(a.x,a.y,.27,.17));Ga.append(Vector4(o[0].x,o[0].y,.08+.20*Mundo.ss(1,3.5,v),0));nv[id]=[a,a,fa]
			var pe=Mundo.ss(.4,1.5,v);E.append(Vector4(x-s*.62*pe,z-c_*.62*pe,.17,(sin(t*13.0)*.95+.2)*pe+(1-pe)*sin(t*3.1)*.28));ativo=true
		elif no_ch and f<-.03:
			var pr=minf(1.0,-f/.35);var q=sin(fa)*.30*minf(1,v/2.0);var A=Vector2(x+c_*.13+s*q,z-s*.13+c_*q);var D=Vector2(x-c_*.13-s*q,z+s*.13-c_*q);if o==null or o[0].distance_to(A)>1.5:o=[A,D,fa]
			var fo=pr*(.10+.05*minf(1,v/4.0));G.append(Vector4(A.x,A.y,.13,fo));Ga.append(Vector4(o[0].x,o[0].y,.5*Mundo.ss(1,4,v),0));G.append(Vector4(D.x,D.y,.13,fo));Ga.append(Vector4(o[1].x,o[1].y,.5*Mundo.ss(1,4,v),0));nv[id]=[A,D,fa]
			if v>.2:ativo=true
	if not bd and br.car==null and jogo.vis==null:gen.call(0,p.x,p.z,jogo.yaw,jogo.vel,jogo.nada and br.sb==null,jogo.chao and br.aqui()==null and p.y<M.alt(p.x,p.z)+.3)
	for P in jogo.gt.l.values():if P.on and P.p and P.p.visible:gen.call(P.get_instance_id() if P is Object else P.p.get_instance_id(),P.x,P.z,P.yaw,P.vel,P.modo==2,P.modo!=2 and P.y<M.alt(P.x,P.z)+.3)
	# estacas: a onda do mar sobe e desce nelas, e devolve um anel
	if estT<=0 or novo:
		estT=1.5;var ve={};for s in est:ve[Vector2(s[1],s[2])]=s
		estacas(Vector3(c.x,0,c.y));for i in est.size():var s=ve.get(Vector2(est[i][1],est[i][2]));if s:s[0]=est[i][0];est[i]=s
	estT-=h;var ne=est.size()
	for i in mini(6,ne):
		iE=(iE+1)%ne;var s=est[iE];var y=M.onda(s[1],s[2],t);if s[6]>=0 and t>s[6]+.001:
			var vy=(y-s[4])/(t-s[6]);var va=s[5];s[5]=clampf(vy,-1.6,1.6)
			if vy<.42 and va>=.62 and s[0]<26:espirra(s[1],y,s[2],minf(1.0,va-.35))
		s[4]=y;s[6]=t
	for i in ne:var s=est[i];if E.size()<NE-4:E.append(Vector4(s[1],s[2],s[3]+.17,s[5]*1.8+sin(t*(2.1+fmod(i*.37,1.0))+i*2.4)*.24))
	if ne:ativo=true
	for e in ex:if E.size()<NE:E.append(Vector4(e[0],e[1],e[2],-e[3]/h*.12));ativo=true
	var F=[];for e in exE:if F.size()<8:F.append(Vector4(e[0],e[1],e[2],e[3]));ativo=true
	ex=[];exE=[];ant=nv
	# ninguém mexe na água há 8 s: a placa descansa
	viva=8.0 if ativo else viva-h;if viva<=0 and not novo:
		if fs>0:fs=0.0;mar.set_shader_parameter("uAg0",Vector4.ZERO)
		novo=true;return
	k=1-k;var m:ShaderMaterial=MM[k];if novo:for a in MM:a.set_shader_parameter("uH",mar.get_shader_parameter("uH"))
	for x in[["uB",B,NB],["uBa",Ba,NB],["uBt",Bt,NB],["uBv",Bv,NB],["uG",G,NG],["uGa",Ga,NG],["uE",E,NE],["uF",F,8]]:
		if x[1].size():var l=PackedVector4Array(x[1]);l.resize(x[2]);m.set_shader_parameter(x[0],l)
	m.set_shader_parameter("uNB",B.size());m.set_shader_parameter("uNG",G.size());m.set_shader_parameter("uNE",E.size());m.set_shader_parameter("uNF",F.size());m.set_shader_parameter("uZ",1.0 if novo else 0.0);m.set_shader_parameter("uDe",Vector2(de) if not novo else Vector2.ZERO)
	m.set_shader_parameter("uP",Vector4(C.x,C.y,dx,0));m.set_shader_parameter("uT_",Vector2(h,h/dtA));dtA=h;novo=false;V[k].render_target_update_mode=SubViewport.UPDATE_ONCE
	fs=1.0;mar.set_shader_parameter("uAg",V[k].get_texture());mar.set_shader_parameter("uAg0",Vector4(C.x,C.y,1.0/L,dx))
# a crista bateu na estaca: respingo
func espirra(x:float,y:float,z:float,F:float)->void:
	var ag=jogo.br.ag;ag.lencol(x,z,randf()*TAU,.16+.10*F,.35*F,0,0,1);ag.solta(x,y+.08,z,Color("f2fbff"),2+int(4*F),{"k":1,"e":.22,"f":.45+.5*F,"vy":1.0+1.5*F,"g":-8.0,"s":.026,"v":.55})
