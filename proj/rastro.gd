class_name Rastro extends Node3D
# a linha no chão do tutorial: vai da pessoa até o lugar do passo, contornando árvores e pedras, com luzes que correm para o alvo e um círculo de luz nele (caminhoR, poeLinha e rastro do jogo no navegador). No barco, a linha vai na água
var mt:=ShaderMaterial.new();var im:=ImmediateMesh.new();var linha:=MeshInstance3D.new();var anel:=MeshInstance3D.new();var RAP:=[];var tRa:=0.0
func _ready()->void:
	mt.shader=load("res://sh/rastro.gdshader");mt.render_priority=6
	linha.mesh=im;anel.mesh=_anel()
	for m in[linha,anel]:m.material_override=mt;m.custom_aabb=Agua.LONGE;m.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;m.visible=false;add_child(m)
static func _anel()->ArrayMesh:
	var p:=PackedVector3Array();var u:=PackedVector2Array();var t:=PackedVector2Array();var x:=PackedInt32Array([0,2,1,0,3,2]);const N=20
	for q in[[-1,-1],[1,-1],[1,1],[-1,1]]:p.append(Vector3(q[0],0,q[1]));u.append(Vector2(q[0],q[1]));t.append(Vector2(1,0))
	for i in N+1:
		var a=i/float(N)*TAU
		for y in 2:p.append(Vector3(cos(a)*(.72+.05*y),y*2.5,sin(a)*(.72+.05*y)));u.append(Vector2(i/float(N),y));t.append(Vector2(2,0))
		if i<N:var b=4+i*2;x.append_array([b,b+1,b+2,b+2,b+1,b+3])
	var A=[];A.resize(Mesh.ARRAY_MAX);A[Mesh.ARRAY_VERTEX]=p;A[Mesh.ARRAY_TEX_UV]=u;A[Mesh.ARRAY_TEX_UV2]=t;A[Mesh.ARRAY_INDEX]=x
	var m=ArrayMesh.new();m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,A);return m
# na tela de carregar o material novo é desenhado uma vez, para não engasgar na primeira vez que a linha aparece
func aquece(cam)->void:
	if cam==null:im.clear_surfaces();some();return
	var p:Vector3=cam.position+Vector3(0,-1,0);RAP=[];im.clear_surfaces();im.surface_begin(Mesh.PRIMITIVE_TRIANGLES,mt)
	for v in[Vector3(-.1,0,0),Vector3(.1,0,0),Vector3(0,.1,0)]:im.surface_set_uv(Vector2.ZERO);im.surface_set_uv2(Vector2(-1,0));im.surface_add_vertex(p+v)
	im.surface_end();linha.visible=true;anel.position=p;anel.scale=Vector3.ONE;anel.visible=true
func some()->void:linha.visible=false;anel.visible=false;tRa=0
func quadro(jogo,A,dt:float)->void:
	var p:Vector3=jogo.pos
	if A==null or Vector2(A.x-p.x,A.z-p.z).length()<1.6:some();return
	var d=Vector2(A.x-p.x,A.z-p.z).length();var b:bool=jogo.br.bordo or jogo.br.pil!=null
	tRa-=dt;var novo=tRa<=0
	if novo:tRa=.12;RAP=caminho(jogo,A,b)
	if novo or b or jogo.nada:_poe(jogo,b)
	mt.set_shader_parameter("uQs",float(jogo.cfg.q))
	var h:float=jogo.M.chao_de(A.x,A.z,A.y);var a:float=jogo.M.onda(A.x,A.z,jogo.uT)
	anel.visible=d<75;var e=4.0 if b else .9;anel.transform=Transform3D(Basis.from_scale(Vector3(e,2.0 if b else .9,e)),Vector3(A.x,a+.12 if h<a else h+.14,A.z))
# os pontos da linha: [x, z, altura (nulo: água), quanto falta até o alvo]
func caminho(jogo,A:Vector3,b:bool)->Array:
	var p:Vector3=jogo.pos;var I=jogo.M.L[jogo.minha] if jogo.minha>=0 else null;if I!=null and I.m==null:I=null
	var L=[Vector2(p.x,p.z)];var X=A.x;var Z=A.z
	# o píer: entra por terra e segue pelo deque
	if not b and I!=null and I.m.pier:
		var P=I.m.pier;var x0:float=I.x;var z0:float=I.z;var tx=X-x0;var tz=Z-z0;var px=p.x-x0;var pz=p.z-z0
		var la=absf(tx)<9 and tz<float(P.z1)-1.5;var eu=absf(px)<float(P.w)+.4 and pz<float(P.z1)-.4;var boca=Vector2(x0,z0+float(P.z1)+.8)
		if la:
			if not eu:L.append(boca)
			X=x0+clampf(tx,-float(P.w)*.6,float(P.w)*.6);Z=z0+maxf(tz,float(P.z0)+.4)
		elif eu and Vector2(tx,tz-float(P.z1)).length()>2:L.append(boca)
	# no mar, a linha contorna a própria ilha em vez de passar por cima dela
	if b and I!=null:
		var c=Vector2(I.x,I.z);var B_=Vector2(X,Z)-c;var R:float=I.m.r*1.3;var a_=Vector2(p.x,p.z)-c;var ang=atan2(a_.y,a_.x);var passo=-.3 if wrapf(atan2(B_.y,B_.x)-ang,-PI,PI)<0 else .3
		for i in 11:
			var v=B_-a_;var t=clampf(-a_.dot(v)/maxf(v.length_squared(),1.0),0,1)
			if (a_+v*t).length()>=minf(I.m.r*1.15,minf(a_.length()-.5,B_.length()-.5)):break
			ang+=passo;a_=Vector2(cos(ang),sin(ang))*R;L.append(c+a_)
	L.append(Vector2(X,Z))
	var st:=3.6 if b else 1.3;var mx:=12 if b else 24;var o=[];var ac:=6.5 if b else 1.15;var tot:=0.0
	for i in range(1,L.size()):tot+=L[i-1].distance_to(L[i])
	var pa:=0.0
	for i in range(1,L.size()):
		var l=maxf(.01,L[i-1].distance_to(L[i]))
		while ac<l and o.size()<mx and pa+ac<tot-(7.0 if b else 1.0):var q=L[i-1].lerp(L[i],ac/l);o.append([q.x,q.y,0.0,tot-pa-ac]);ac+=st
		ac-=l;pa+=l
	if not b and I!=null and o.size():
		var P=I.m.pl;var T=Coleta.T.TIPOS;var cx0:=1e9;var cx1:=-1e9;var cz0:=1e9;var cz1:=-1e9;var perto_=[]
		for pt in o:cx0=minf(cx0,pt[0]-I.x);cx1=maxf(cx1,pt[0]-I.x);cz0=minf(cz0,pt[1]-I.z);cz1=maxf(cz1,pt[1]-I.z)
		for k in P.size():
			var n=P[k]
			if n[1]<cx0-4 or n[1]>cx1+4 or n[3]<cz0-4 or n[3]>cz1+4 or not I.vivo[k] or n[0]=="arbusto" or T.get(n[0],{}).get("mao"):continue
			perto_.append(n)
		for pt in o:
			for n in perto_:
				var dx=pt[0]-I.x-float(n[1]);var dz=pt[1]-I.z-float(n[3]);if absf(dx)>4 or absf(dz)>4:continue
				var d=Vector2(dx,dz).length();var r=float(n[6])*.85+.8
				if d<r:
					var u=Vector2(dx,dz)/d if d>.05 else Vector2(1,0);pt[0]=I.x+float(n[1])+u.x*r;pt[1]=I.z+float(n[3])+u.y*r
		var s=[]
		for i in range(1,o.size()-1):s.append(Vector2((o[i-1][0]+o[i+1][0]+o[i][0]*2)/4.0,(o[i-1][1]+o[i+1][1]+o[i][1]*2)/4.0))
		for i in s.size():o[i+1][0]=s[i].x;o[i+1][1]=s[i].y
	var y:float=p.y
	for pt in o:
		var h:float=-9.0 if b else jogo.M.chao_de(pt[0],pt[1],y+.6);var a:float=jogo.M.onda(pt[0],pt[1],jogo.uT)
		pt[2]=null if h<a-.05 else h;if pt[2]!=null:y=h
	return o
# a fita: três pedaços entre um ponto e outro, em curva. Na água ela sobe e desce com a onda, por isso é refeita a cada quadro
func _poe(jogo,b:bool)->void:
	var n=RAP.size();im.clear_surfaces();if n<2:linha.visible=false;return
	var e:=2.6 if b else 1.0;const L=.24;var agua:bool=b or jogo.nada
	var al=func(i:int)->float:
		if i<0 or i>=n or RAP[i][2]==null and not agua:return 0.0
		return minf(1,i/1.2+.25)*(minf(1,(n-1-i)/4.0) if RAP[n-1][3]>(11.0 if b else 2.6) else 1.0)
	im.surface_begin(Mesh.PRIMITIVE_TRIANGLE_STRIP,mt)
	for i in n-1:
		var p0=RAP[maxi(0,i-1)];var p1=RAP[i];var p2=RAP[i+1];var p3=RAP[mini(n-1,i+2)];var a1:float=al.call(i);var a2:float=al.call(i+1)
		for q in(4 if i==n-2 else 3):
			var t=q/3.0;var t2=t*t;var t3=t2*t;var c=[0.0,0.0];var v=[0.0,0.0]
			for j in 2:
				c[j]=.5*(2*p1[j]+(p2[j]-p0[j])*t+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t2+(3*p1[j]-p0[j]-3*p2[j]+p3[j])*t3)
				v[j]=.5*(p2[j]-p0[j]+2*(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t+3*(3*p1[j]-p0[j]-3*p2[j]+p3[j])*t2)
			var x=c[0];var z=c[1];var l=maxf(.0001,Vector2(v[0],v[1]).length());var lado=Vector3(-v[1]/l*L*e,0,v[0]/l*L*e)
			var onda:float=jogo.M.onda(x,z,jogo.uT)+.24 if p1[2]==null or p2[2]==null else 0.0
			var y=lerpf(onda if p1[2]==null else p1[2],onda if p2[2]==null else p2[2],t)+.12;var falta=lerpf(p1[3],p2[3],t)/e;var vis=-lerpf(a1,a2,t);var m=Vector3(x,y,z)
			im.surface_set_uv(Vector2(-L,falta));im.surface_set_uv2(Vector2(vis,0));im.surface_add_vertex(m-lado)
			im.surface_set_uv(Vector2(L,falta));im.surface_set_uv2(Vector2(vis,0));im.surface_add_vertex(m+lado)
	im.surface_end();linha.visible=true
