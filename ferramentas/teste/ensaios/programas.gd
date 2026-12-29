extends "res://ens_base.gd"
# programas da placa preparados depois da tela de carregar
func anda(p:Vector3,t:float,n:String)->void:
	vai(p);for i in 4:J.cy=i*PI/2;await s(t/4)
	print("[t] %d %s"%[Time.get_unix_time_from_system()*1000,n])
func faz()->void:
	var I=J.M.L[J.minha];var zp=I.z+I.m.pier.z0;print("[t] %d comecou"%(Time.get_unix_time_from_system()*1000))
	await anda(J.pos,3,"parado");await anda(Vector3(I.x,1.5,I.z+5),2,"meio");await anda(Vector3(I.x,1.5,I.z-20),2,"norte");await anda(Vector3(I.x,1.2,zp+10),2,"perto do pier");await anda(Vector3(I.x,1.2,zp+2),3,"pier")
	var b=br.meu;var q=b.ponto(0,1.0);await anda(Vector3(q.x,b.y+b.K.a+.1,q.y),3,"no barco")
	br.pega_remo();J.ui.joy=Vector2(0,1);await s(8);print("[t] %d remando"%(Time.get_unix_time_from_system()*1000));J.ui.joy=Vector2(.5,1);await s(6);J.ui.joy=Vector2.ZERO;print("[t] %d virou"%(Time.get_unix_time_from_system()*1000));J.co.usa();await s(2)
	await anda(Vector3(br.meu.x+9,-1,br.meu.z),5,"nadando");await anda(Vector3(I.x-60,-1,I.z),4,"lado");await anda(Vector3(I.x,3,I.z+25),3,"volta")
	J.hora=.8;await s(4);print("[t] %d noite"%(Time.get_unix_time_from_system()*1000))
