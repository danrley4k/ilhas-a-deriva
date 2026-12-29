extends "res://ens_base.gd"
func faz()->void:
	print("[t] %d comecou"%(Time.get_unix_time_from_system()*1000));var ja={}
	for I in J.M.L:
		if I.m==null:continue
		var k=str(I.m.get("b"))+"_"+str(I.i<100 and I.d is Dictionary)
		if ja.get(k,0)>=2 or ja.size()>16:continue
		ja[k]=ja.get(k,0)+1;vai(Vector3(I.x+3,J.M.alt(I.x+3,I.z+3)+1,I.z+3));for i in 4:J.cy=i*PI/2;await s(.8)
		print("[t] %d ilha %d %s"%[Time.get_unix_time_from_system()*1000,I.i,k])
	J.hora=.66;await s(1.5);print("[t] %d anoitece"%(Time.get_unix_time_from_system()*1000));J.hora=.9;await s(1.5);print("[t] %d noite"%(Time.get_unix_time_from_system()*1000));J.hora=.01;await s(1.5);print("[t] %d nasce"%(Time.get_unix_time_from_system()*1000))
	for i in 3:J.br.ag.cai_agua(J.pos.x,J.pos.z+3,1.0);J.br.ag.solta(J.pos.x,2,J.pos.z,Color("ffcc55"),12,{"c":2.0});await s(.5)
	print("[t] %d agua"%(Time.get_unix_time_from_system()*1000))
