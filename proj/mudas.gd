class_name Mudas extends Node
# as árvores que a pessoa plantou. O servidor manda pm na receita da ilha: [qual, x, z, giro, tamanho, segundos que faltam, já regada]. Elas entram no fim da lista de plantas da ilha (I.m.pl, com um oitavo campo), então cortar, bater e desviar funcionam como nas outras.
# Enquanto cresce aparece a muda, em três fases; pronta, é a mesma árvore das ilhas
var jogo;var t:=0.0
const TI=["palma","arvore","pinheiro","bordo"];const R={"palma":.42,"arvore":.5,"pinheiro":.5,"bordo":.55};const DUR={"palma":2400.0,"arvore":3000.0,"pinheiro":3000.0,"bordo":7200.0}
# a mancha no chão: força e raio de perto, e de longe (com a altura que joga a sombra), por metro de tamanho
const MAN={"palma":[.5,.72,.34,2.5,1.7],"arvore":[.55,1.3,.46,2.35,1.5],"bordo":[.55,1.3,.46,2.35,1.5],"pinheiro":[.5,1.0,.42,1.65,1.2]}
static func falta(p:Array)->float:return (float(p[7].ate)-Time.get_ticks_msec())/1000.0
static func jovem(p:Array)->bool:return p.size()>7 and p[7].jov
static func fase(p:Array)->int:var k=1-falta(p)/DUR[p[0]];return 0 if k<.2 else 1 if k<.6 else 2
static func poe(I,pm)->void:
	var l=pm if pm is Array else [];var s="";for q in l:s+=str(q.slice(0,5))
	var base=Mundo.ML.get(I.id);if base==null:I.pmS="";return
	var ag=Time.get_ticks_msec();var n0=base.pl.size()
	if s==I.pmS:
		for i in l.size():var o=I.m.pl[n0+i][7];o.ate=ag+float(l[i][5])*1000;o.w=bool(l[i][6])
		return
	var era={};for k in range(n0,I.m.pl.size()):var p=I.m.pl[k];era[str(p[0],p[1],",",p[3])]=[I.vivo[k],p[7].jov]
	I.pmS=s;I.pmN=true;I.m=base
	if l.size():
		I.m=base.duplicate();I.m.pl=base.pl.duplicate()
		for q in l:var k=TI[int(q[0])];var x=float(q[1]);var z=float(q[2]);var e=era.get(str(k,x,",",z));var f=float(q[5]);I.m.pl.append([k,x,I.altura(I.x+x,I.z+z)-.05,z,float(q[3]),float(q[4]),R[k]*float(q[4]),{"ate":ag+f*1000,"w":bool(q[6]),"jov":f>0 if e==null else e[1] and f>0}])
	I.vivo.resize(n0);for k in range(n0,I.m.pl.size()):var p=I.m.pl[k];I.vivo.append(era.get(str(p[0],p[1],",",p[3]),[1])[0])
	I.junta()
static func cor(k:String,x:float,z:float)->Color:
	var h=func(a,b):var s=sin(a*127.1+b*311.7)*43758.5453;return s-floorf(s)
	if k=="bordo":return Color(1,.80+.42*h.call(x*3.1,z*1.7),.9)
	var a=(h.call(x,z)-.5)*.3;var b=(h.call(z,x)-.5)*.21;return Color(1+a+b,1+a,1+a-b)
static func arq(n:String)->Mesh:return load("res://g/il/%s.res"%n)
func um(pa:Node,m:Mesh,mt:Material,T:Transform3D,c:Color,lo=null,cd=null)->MultiMeshInstance3D:
	var k=MultiMeshInstance3D.new();var b=MultiMesh.new();b.transform_format=MultiMesh.TRANSFORM_3D;b.use_colors=true;b.use_custom_data=true;b.mesh=m;b.instance_count=1;b.set_instance_transform(0,T);b.set_instance_color(0,c);b.set_instance_custom_data(0,cd if cd else Color(0,0,0,0));k.multimesh=b;k.material_override=mt;k.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;k.set_meta("muda",1);if lo:k.set_meta("lo",lo)
	pa.add_child(k);return k
# refaz as árvores plantadas de uma ilha que está na cena
func monta(I)->void:
	I.pmN=false;var n=jogo.il.nos.get(I.i);if n==null or I.m==null:return
	var n0=Mundo.ML[I.id].pl.size()
	for g in[n.perto,n.longe.get_node_or_null("M"),n.longe.get_node_or_null("F")]:if g:for k in g.get_children():if k.has_meta("muda"):g.remove_child(k);k.queue_free()
	for p in n.mapa.keys():if p>=n0:n.mapa.erase(p)
	if I.m.pl.size()==n0:jogo.il.pdV=true;return
	var q=int(jogo.cfg.q);var C=Node3D.new()
	for p in range(n0,I.m.pl.size()):
		var P=I.m.pl[p];var k=str(P[0]);var T=Transform3D(Basis(Vector3.UP,float(P[4])).scaled(Vector3.ONE*float(P[5])),Vector3(P[1],P[2],P[3]))
		if P[7].jov:
			if n.perto:broto(I,n.perto,P)
			continue
		var c=cor(k,P[1],P[3]);var pa=k=="palma";var b=q*(3 if pa else 4);var nm=func(i):return k if i==0 else "%s_%d"%[k,i]
		var mt=load("res://g/folha_2.tres") if q==2 else load("res://g/%s_%d.tres"%["alta" if pa else "alta0",q])
		for g in["M","F"]:var G=n.longe.get_node_or_null(g);if G:um(G,arq(nm.call(b+(2 if pa or g=="M" else 3))),mt,T,c).layers=3
		if n.perto==null:continue
		var l=[um(C,arq(nm.call(b)),mt,T,c,["arv",0,0]),um(C,arq(nm.call(b+1)),mt,T,c,["arv",1,0])]
		var s=um(C,arq(k+"S"),load("res://g/sombra.tres"),T,c);s.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_SHADOWS_ONLY
		if pa:um(C,arq("cocos"),load("res://g/alta_%d.tres"%q),T,Color.WHITE,["arv",0,0])
		if q==2:um(C,arq(nm.call(b+2)),mt,T,c).layers=2
		var a=[Vector2(I.altura(I.x+P[1]+.7,I.z+P[3])-I.altura(I.x+P[1]-.7,I.z+P[3]),I.altura(I.x+P[1],I.z+P[3]+.7)-I.altura(I.x+P[1],I.z+P[3]-.7))/1.4,MAN[k],float(P[5])]
		for i in 2:
			var e=um(C,load("res://g/il/quad.res"),load("res://g/mancha.tres"),Transform3D(Basis.IDENTITY,Vector3(P[1],P[2]+.05,P[3])),Color(1,1,1,a[1][i*2]),null,Color(a[1][1]*a[2] if i==0 else a[1][3]*a[2],0.0 if i==0 else a[1][4]*a[2],a[0].x,a[0].y));e.name="manchas%s_%d"%["S" if i==0 else "L",p];e.extra_cull_margin=4
		jogo.il.arvores(C);jogo.lod_de(C);var m=[]
		for e in C.get_children():C.remove_child(e);n.perto.add_child(e);e.set_meta("muda",1);m.append([e,0])
		n.mapa[p]=m;if not I.vivo[p]:jogo.il.mostra(n,p,false)
	C.free();if n.perto:jogo.il.sombras(n.perto)
	jogo.il.pdV=true
var BR:={}
func broto(I,pa:Node3D,P:Array)->void:
	var q=int(jogo.cfg.q);var nd=Node3D.new();nd.set_meta("muda",1);nd.position=Vector3(P[1],I.altura(I.x+P[1],I.z+P[3]),P[3]);nd.rotation.y=float(P[4]);pa.add_child(nd);P[7].fa=fase(P)
	for nv in([q,0] if q else [0]):
		var k="muda%s%d"%[P[0],P[7].fa];var ch="%s.%d"%[k,nv];var m=MeshInstance3D.new();m.material_override=Obras.ht(nv);m.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_ON if nv==q else GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		if q:
			if nv==q:m.visibility_range_end=28.0 if jogo.ultra() else 17.0
			else:m.visibility_range_begin=28.0 if jogo.ultra() else 17.0
		m.visibility_range_end=110.0 if nv==0 else m.visibility_range_end;nd.add_child(m)
		if BR.has(ch):m.mesh=BR[ch]
		else:jogo.cs.of.pede("broto"+ch,"app_muda",{"k":k,"nv":nv},func(r):if r is Dictionary and r.has("malha"):BR[ch]=r.malha;for g in jogo.il.nos.values():if g.perto:refaz(g))
func refaz(g)->void:
	for k in g.perto.get_children():if k is Node3D and k.has_meta("muda") and not k is GeometryInstance3D and k.get_child_count() and k.get_child(0).mesh==null:monta(g.I);return
func quadro(dt:float)->void:
	t-=dt;if t>0:return
	t=2.0
	for I in jogo.M.viz:
		if I.pmS=="":continue
		var n0=Mundo.ML[I.id].pl.size();var mu=false
		for p in range(n0,I.m.pl.size()):
			var P=I.m.pl[p];if not P[7].jov:continue
			if falta(P)<=0:
				P[7].jov=false;mu=true;var d=Vector2(I.x+P[1]-jogo.pos.x,I.z+P[3]-jogo.pos.z).length();jogo.co.an.append({"m":"nas","t":.42,"a":jogo.co.de(I,p)})
				if d<45:jogo.co.folhas(I.x+P[1],P[2]-I.sink+2.2,I.z+P[3],12,1.4,1);jogo.sn.em("fibra",I.x+P[1],I.z+P[3],30)
			elif fase(P)!=int(P[7].get("fa",-1)):mu=true
		if mu:monta(I)
