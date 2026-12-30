class_name Efeitos extends MultiMeshInstance3D
# os efeitos vivos (efeArmas, em jogo.js): a chama das armas especiais, o fogo e o veneno nos bichos atingidos, a coluna de luz e a poça no chão, de noite. Uma chamada de desenho, só quando há alguma coisa.
# Cada cartão são três vec4 (aA, aB, aD), guardados nas colunas e na origem da matriz da instância (sh/efeito.gdshader)
const NEF=60
# por arma: desenho (0 fogo, 1 água, 2 gelo, 3 raio, 4 fantasma, 5 fumaça, 6 veneno), começo e fim na mão, meia largura, força do clarão
const EFA={"espfogo":[0,Vector3(0,0,.17),Vector3(0,0,.94),.27,1.0],"martelof":[0,Vector3(0,-.20,.548),Vector3(0,.18,.548),.27,1.0],"arpao":[1,Vector3(0,0,.70),Vector3(0,0,1.62),.115,.55],"adaga":[2,Vector3(0,0,.13),Vector3(0,.03,.62),.20,.55],"machadog":[3,Vector3(0,-.16,.62),Vector3(0,.16,.62),.26,.6],"sabre":[4,Vector3(0,0,.14),Vector3(0,.04,.90),.17,.55],"lamina":[5,Vector3(0,0,.13),Vector3(0,.03,.94),.20,.35],"lancav":[6,Vector3(0,0,1.10),Vector3(0,0,1.66),.17,.45]}
const EFB={"fogo":0,"agua":1,"gelo":2,"raio":3,"fantasma":4,"fumaca":5,"veneno":6}
var jogo;var n_:=0;var colunas:=[];var bichos:=[];var mat:ShaderMaterial
func _ready()->void:
	var m=MultiMesh.new();m.transform_format=MultiMesh.TRANSFORM_3D;m.mesh=Agua.malha([Vector3(-1,0,0),Vector3(1,0,0),Vector3(1,1,0),Vector3(-1,1,0)],PackedInt32Array([0,1,2,0,2,3]));m.instance_count=NEF;m.visible_instance_count=0;multimesh=m
	mat=load("res://g/efeito.tres");material_override=mat;custom_aabb=Agua.LONGE;cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;visible=false
func limpa()->void:colunas=[];bichos=[];visible=false
func aquece(on:bool)->void:
	visible=on;multimesh.visible_instance_count=1 if on else 0
	if on:multimesh.set_instance_transform(0,Transform3D(Basis(jogo.cam.position+Vector3(0,-1,0),jogo.cam.position+Vector3(0,0,0),Vector3.UP),Vector3(0,.2,.5)))
# coluna de luz. c: 0 clara, 1 azul, 2 roxa, 3 dourada
func coluna(p:Vector3,h:float,w:float,c:int,d:float)->void:colunas.append({"p":p,"h":h,"w":w,"c":c,"t":0.0,"d":d})
func _poe(a:Vector3,k:float,b:Vector3,w:float,d:Vector3,s:float)->void:
	if n_>=NEF:return
	multimesh.set_instance_transform(n_,Transform3D(Basis(a,b,d),Vector3(k,w,s)));n_+=1
func _chao(x:float,z:float,y:float)->float:
	var M:Mundo=jogo.M;return maxf(M.chao(x,z),M.piso(x,z,y,y))
# a poça de luz deita na inclinação do chão
func _poca(x:float,y:float,z:float,r:float,k:float,s:float)->void:
	var M:Mundo=jogo.M;var h=M.chao(x,z);var a=0.0;var b=0.0;var e=0.0
	if absf(y-h)<.2:
		var q=r*.7;var x1=M.chao(x+q,z);var x0=M.chao(x-q,z);var z1=M.chao(x,z+q);var z0=M.chao(x,z-q);a=clampf((x1-x0)/q/2,-1.2,1.2);b=clampf((z1-z0)/q/2,-1.2,1.2);e=clampf(maxf(x1+x0,z1+z0)/2-h,0,.25)
	_poe(Vector3(x,y+.07+e,z),20+k,Vector3(a,b,0),r,Vector3.UP,s)
func _arma(p:Pessoa,d:float,dt:float,noite:bool,q:int)->void:
	if p==null or not p.visible or not EFA.has(p.fer) or p.fo<0 or d>55 or n_>NEF-4:return
	var e=EFA[p.fer];var T:Transform3D=p.sk.global_transform*p.sk.get_bone_global_pose(p.fo);var a:Vector3=T*e[1];var b:Vector3=T*e[2]
	# a chama fica para trás quando a arma corre: guarda onde a ponta estava
	if p.efA==null or p.efA.a.distance_to(b)>3:p.efA={"a":b,"d":Vector3.UP,"s":randf()*9}
	var o=p.efA;var v:Vector3=(o.a-b)*(clampf(.05/dt,0,4) if dt>0 else 0.0);if v.length()>3:v=Vector3.ZERO
	o.a=b;o.d=o.d.lerp((Vector3.UP+v*1.5).normalized(),Gente.firme(9,dt))
	var t:int=e[0];_poe(a,t,b,e[3]*(1+.22*minf(1,v.length()*2)),o.d,o.s)
	if not noite:return
	_poe(a,10+t,b,.45+.45*e[4],Vector3.UP,o.s)
	if q>0 and d<32:
		var py=p.global_position.y+.6
		if b.y-_chao(b.x,b.z,py)<2.6:var x=(a.x+b.x)/2;var z=(a.z+b.z)/2;_poca(x,_chao(x,z,py),z,1.0+1.1*e[4],t,o.s)
# bicho de quatro patas: o fogo corre pelas costas e pela barriga; gente e o resto: sobe pelo corpo. [x, y, z, rumo, altura, raio, fera, desenho, segundos que faltam, número, comprido]
func _bicho(e:Array,noite:bool,q:int)->void:
	if n_>NEF-2:return
	var c:Vector3=jogo.cam.position;var x=float(e[0]);var y=float(e[1]);var z=float(e[2]);var h=float(e[4]);var r=float(e[5]);var fera=int(e[6])!=0;var k:int=int(e[7]);var fo=minf(1,.35+float(e[8])*2.0);var L=float(e[10]);var se=fposmod(float(e[9])*.37,9.0)
	var sx=sin(float(e[3]));var cz=cos(float(e[3]));var dx=c.x-x;var dz=c.z-z;var dl=maxf(.001,Vector2(dx,dz).length())
	for i in 2:
		var a=((.30 if i else .62) if fera else .55)*r/dl;var px=x+dx*a;var pz=z+dz*a
		if fera:
			var Y=y+h*(.66 if i else .30);var l=L*(.75 if i else 1.0)
			_poe(Vector3(px-sx*l,Y,pz-cz*l),k,Vector3(px+sx*l,Y+(0.0 if i else h*.10),pz+cz*l),h*(.42 if i else .62)*fo,Vector3.UP,se+i*2.9)
		else:
			var f=(i-.5)*r*.8;var ox=dz/dl*f;var oz=-dx/dl*f
			_poe(Vector3(px+ox,y+h*(.22 if i else .10),pz+oz),k,Vector3(px+ox*.7,y+h*(.92 if i else .80),pz+oz*.7),r*1.05*fo,Vector3.UP,se+i*2.9)
	if noite and q>0:_poca(x,y,z,(1.6+r*1.4)*fo,k,se)
func quadro(dt:float)->void:
	n_=0;var q:=clampi(int(jogo.cfg.q),0,2);var noite:bool=jogo.dia.luz<.75;var c:Vector3=jogo.cam.position
	_arma(jogo.P,Vector2(c.x-jogo.pos.x,c.z-jogo.pos.z).length(),dt,noite,q)
	for P in jogo.gt.l.values():if P.p and P.on:_arma(P.p,Vector2(c.x-P.x,c.z-P.z).length(),dt,noite,q)
	var m=0
	for e in bichos:
		e[8]=float(e[8])-dt;if e[8]>0 and m<8:_bicho(e,noite,q);m+=1
	for e in jogo.pi.l.values():
		if e.efe==null:continue
		e.efe[1]-=dt;if e.efe[1]<=0 or e.cai:e.efe=null;continue
		if m<8 and e.y<1e8:_bicho([e.x,e.y,e.z,e.yaw,1.75,.5,0,e.efe[0],e.efe[1],e.id,0.0],noite,q);m+=1
	for i in range(colunas.size()-1,-1,-1):
		var o=colunas[i];o.t+=dt;if o.t>=o.d:colunas.remove_at(i);continue
		var k=7+o.c*.1;var p:Vector3=o.p;_poe(p,k,p+Vector3(0,o.h,0),o.w,Vector3.UP,o.t/o.d)
		if noite and q>0:_poca(p.x,p.y-.87,p.z,2.6*(1-o.t/o.d),k,0)
	visible=n_>0
	if n_:multimesh.visible_instance_count=n_;mat.set_shader_parameter("uQs",float(q))
