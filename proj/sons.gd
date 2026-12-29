class_name Sons extends Node
var S={};var T:Array[AudioStreamPlayer]=[];var i:=0;var mar:=AudioStreamPlayer.new();var vento:=AudioStreamPlayer.new();var u={}
func _ready()->void:
	var d=JSON.parse_string(FileAccess.get_file_as_string("res://som/sons.json"))
	for k in d:
		var l=[];for j in int(d[k].n):l.append(load("res://som/%s_%d.mp3"%[k,j]))
		S[k]={"l":l,"v":d[k].v}
	for j in 8:var a=AudioStreamPlayer.new();add_child(a);T.append(a)
	for a in[[mar,"l_praia"],[vento,"l_vento"]]:
		var s=S[a[1]].l[0];s.loop=true;a[0].stream=s;a[0].volume_db=-60;add_child(a[0]);a[0].play()
func toca(k:String,v:=1.0)->void:
	if not S.has(k):return
	var l=S[k].l;var n=randi()%l.size();if l.size()>1 and u.get(k,-1)==n:n=(n+1)%l.size()
	u[k]=n;var a=T[i];i=(i+1)%T.size();a.stream=l[n];a.volume_db=linear_to_db(maxf(.001,S[k].v*v));a.pitch_scale=randf_range(.94,1.06);a.play()
func ambiente(praia:float,dt:float)->void:
	var w=1.0-exp(-dt*2.0);mar.volume_db=linear_to_db(lerpf(db_to_linear(mar.volume_db),maxf(.001,praia*.9),w));vento.volume_db=linear_to_db(lerpf(db_to_linear(vento.volume_db),.06,w))
