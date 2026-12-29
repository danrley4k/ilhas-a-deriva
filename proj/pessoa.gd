class_name Pessoa extends Node3D
# o boneco: os mesmos ossos e as mesmas poses do jogo, guardadas quadro a quadro
var sk:=Skeleton3D.new();var C={};var mex:PackedInt32Array;var qA:Array[Quaternion]=[];var hA:=Vector3.ZERO
var cad:Array
func _init()->void:
	var d=JSON.parse_string(FileAccess.get_file_as_string("res://g/pose.json"));mex=PackedInt32Array(d.mex);cad=d.cad
	for i in 37:sk.add_bone("o%d"%i)
	var skin=Skin.new()
	for i in 37:
		var pa=int(d.pais[i])
		if pa>=0:sk.set_bone_parent(i,pa)
		sk.set_bone_pose_position(i,Vector3(d.pos[i*3],d.pos[i*3+1],d.pos[i*3+2]));sk.set_bone_pose_rotation(i,Quaternion(d.q0[i*4],d.q0[i*4+1],d.q0[i*4+2],d.q0[i*4+3]).normalized());sk.set_bone_pose_scale(i,Vector3.ONE*maxf(d.esc[i],.0001))
		var m=d.inv[i];skin.add_bind(i,Transform3D(Vector3(m[0],m[1],m[2]),Vector3(m[4],m[5],m[6]),Vector3(m[8],m[9],m[10]),Vector3(m[12],m[13],m[14])))
	for n in d.clipes:
		var k=d.clipes[n];var q:Array[Quaternion]=[];var h=PackedVector3Array()
		for f in k.q:
			for i in mex.size():q.append(Quaternion(f[i*4],f[i*4+1],f[i*4+2],f[i*4+3]).normalized())
		for f in k.h:h.append(Vector3(f[0],f[1],f[2]))
		C[n]={"q":q,"h":h,"n":h.size(),"per":k.per}
	for i in mex.size():qA.append(sk.get_bone_pose_rotation(mex[i]))
	hA=sk.get_bone_pose_position(0);add_child(sk)
	for j in 2:
		var m=MeshInstance3D.new();m.skin=skin;sk.add_child(m);m.skeleton=NodePath("..");m.extra_cull_margin=1.0;m.layers=3;ms.append(m)
var ms:=[]
func veste(a:Mesh,b:Mesh,mt:Material)->void:
	ms[0].mesh=a;ms[1].mesh=b;for m in ms:m.material_override=mt
var _q:Array[Quaternion]=[];var _h:=Vector3.ZERO
# lê o clipe n na fase f (0 a 1); cic: dá a volta
func amostra(n:String,f:float,cic:=true)->void:
	var k=C[n];var t=(fposmod(f,1.0)*k.n) if cic else clampf(f,0.0,.9999)*(k.n-1);var a=int(t);var b=(a+1)%k.n if cic else mini(a+1,k.n-1);var w=t-a;var m=mex.size();var q=k.q;_q.resize(m)
	for i in m:_q[i]=q[a*m+i].slerp(q[b*m+i],w)
	_h=k.h[a].lerp(k.h[b],w)
func mistura(n:String,f:float,w:float,cic:=true)->void:
	if w<.002:return
	var g=_q.duplicate();var h=_h;amostra(n,f,cic)
	for i in _q.size():_q[i]=g[i].slerp(_q[i],w)
	_h=h.lerp(_h,w)
func cadencia(v:float)->float:
	var i=0
	while i<cad.size()-2 and v>cad[i+1][0]:i+=1
	return lerpf(cad[i][1],cad[i+1][1],clampf((v-cad[i][0])/(cad[i+1][0]-cad[i][0]),0,1))
# põe a pose, chegando nela depressa em vez de pular
func poe(k:float)->void:
	for i in mex.size():
		qA[i]=qA[i].slerp(_q[i],k);sk.set_bone_pose_rotation(mex[i],qA[i])
	hA=hA.lerp(_h,k);sk.set_bone_pose_position(0,hA)
