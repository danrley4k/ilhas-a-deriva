class_name Gente extends Node3D
# os outros jogadores: chegam posições umas 12 vezes por segundo, e cada um é desenhado um pouquinho no passado, entre duas posições conhecidas, para deslizar em vez de pular
const ATRASO=190.0;const LNOME=45.0
var jogo;var M:Mundo;var l:={};var vq:=0
class Par extends RefCounted:
	var id:=0;var p:Pessoa=null;var buf:=[];var clk:=0.0;var n:="";var slot:=0;var fem:=0;var vis:=[];var sabe:=false;var nv:=1;var h:=100;var fu:=0;var f:=0;var rub:=0.0;var imu:=0.0;var st:=false;var lv:=false
	var x:=0.0;var y:=0.0;var z:=0.0;var yaw:=0.0;var vel:=0.0;var modo:=0;var passo:=0.0;var fn:=0.0;var golpe:=-1.0;var gc:=-1;var vy:=0.0;var yA:=0.0;var tem:=false;var on:=false;var dc:=0.0;var rk:=0;var jang:MeshInstance3D=null;var jv:=false;var cr=null;var acum:=0.0
	var nado:=false;var alto:=Vector3.ZERO
func limpa()->void:for id in l.keys():sai(id)
func sai(id:int)->void:
	if l.has(id):
		var P=l[id];if P.p:P.p.queue_free()
		if P.jang:P.jang.queue_free()
		l.erase(id)
func de(id:int)->Par:
	if not l.has(id):var P=Par.new();P.id=id;P.vis=Pessoa.vis_ok(null,0);l[id]=P
	return l[id]
# quem é: nome, cor, homem ou mulher, visual
func quem(d:Dictionary)->void:
	var P=de(int(d.id));P.n=Rede.limpa(str(d.get("n","")));if P.n=="":P.n="Náufrago"
	P.slot=clampi(int(d.get("s",0)),0,3);P.fem=1 if int(d.get("fe",0)) else 0;P.vis=Pessoa.vis_ok(d.get("vi"),P.slot);P.nv=int(d.get("v",1));P.h=int(d.get("h",100));P.fu=int(d.get("fu",0));P.st=d.get("st")!=null;P.lv=d.get("lv")!=null;var t=Time.get_unix_time_from_system();P.rub=t+float(d.rb) if d.get("rb") else 0.0;P.imu=t+float(d.im) if d.get("im") else 0.0;P.sabe=true
	if P.p:veste(P)
func lugares(v:Array)->void:
	var ag=jogo.rd.ms()
	for e in v:
		if not e is Array or e.size()<4 or not e[1] is Array or e[1].size()<12:continue
		var a=e[1];var bom=true
		for k in 12:if not(a[k] is float or a[k] is int):bom=false
		if not bom:continue
		var P=de(int(e[0]));P.f=int(e[2]);var u=P.buf[-1] if P.buf.size() else null
		if u==null or a[0]>u.a[0] or a[0]<u.a[0]-4000:
			if u and a[0]<u.a[0]:P.buf=[]
			var bh=e[5] if e.size()>5 else null;P.buf.append({"a":a,"r":ag,"c":e[3] if e[3] is Array and e[3].size()==4 else null,"h":bh if bh is Array and bh.size()>0 else null})
			if P.buf.size()>24:P.buf.pop_front()
func veste(P:Par)->void:
	var lg=P.dc>jogo.gente_d();P.p.veste(P.fem,P.vis,P.slot,jogo.cfg.q,lg);P.p.sombra(jogo.sombra and P.dc<60)
static func dif(a:float,b:float)->float:return wrapf(b-a,-PI,PI)
static func mist(a:Array,b:Array,k:float)->Array:
	var r=[];for i in 12:r.append(a[i]+dif(a[i],b[i])*k if i==4 or i==10 else b[i] if i==6 or i==7 else lerpf(a[i],b[i],k))
	return r
func quadro(dt:float)->void:
	var ag=jogo.rd.ms();var cam=jogo.cam.position;var t=jogo.uT;vq+=1
	if vq%10==1:
		var o=l.values().filter(func(P):return P.on);o.sort_custom(func(a,b):return a.dc<b.dc);for i in o.size():o[i].rk=i
	var RP=[6,7] if jogo.cel else[12,14]
	for P in l.values():
		var b=P.buf;if b.is_empty():continue
		var u=b[-1];var alvo=u.a[0]+(ag-u.r)-ATRASO;if absf(alvo-P.clk)>700:P.clk=alvo
		else:P.clk+=dt*1000+(alvo-P.clk-dt*1000)*minf(1,dt*2)
		var a=u.a
		if P.clk<=b[0].a[0]:a=b[0].a
		elif P.clk<u.a[0]:
			for i in range(b.size()-1,0,-1):
				if b[i-1].a[0]<=P.clk:a=mist(b[i-1].a,b[i].a,(P.clk-b[i-1].a[0])/maxf(1,b[i].a[0]-b[i-1].a[0]));break
		elif b.size()>1:
			var v=b[b.size()-2].a;var q=u.a[0]-v[0];if q<400:a=mist(v,u.a,1.0+minf(220,P.clk-u.a[0])/maxf(40,q))
		var bh=b[0].h;var cr=b[0].c;for e in b:if e.a[0]<=P.clk+60:bh=e.h;cr=e.c
		P.x=a[1];P.z=a[3];P.y=a[2];P.yaw=a[4];P.vel=a[5];P.modo=int(a[6]);P.on=true;var dc=Vector2(P.x-cam.x,P.z-cam.z).length();P.dc=dc;P.jv=a[11]>-90
		var longe=dc>330.0;if longe:
			if P.p:P.p.visible=false
			if P.jang:P.jang.visible=false
			continue
		if P.p==null:P.p=Pessoa.new();add_child(P.p);veste(P)
		elif vq%12==P.id%12:veste(P)
		P.p.visible=true;P.acum+=dt
		if P.gc>=0 and int(a[7])!=P.gc:P.golpe=0.0
		P.gc=int(a[7]);if P.golpe>=0:P.golpe+=dt/.48;if P.golpe>=1:P.golpe=-1.0
		P.passo+=dt*Pessoa.cadencia(P.vel);var vy=(P.y-P.yA)/maxf(dt,.004) if P.tem else 0.0;P.yA=P.y;P.tem=true;P.vy=lerpf(P.vy,vy,1-exp(-dt*14))
		# o barco dela (a forma simples; os navios vêm na parte 5)
		var by=0.0
		if P.jv:
			if P.jang==null:P.jang=MeshInstance3D.new();P.jang.material_override=load("res://g/lambert_%d.tres"%jogo.cfg.q);P.jang.layers=3;add_child(P.jang)
			var m="res://g/jang_%d_%d.res"%[4 if P.f&32768 else P.slot,P.f&1];if P.jang.get_meta("m","")!=m:P.jang.set_meta("m",m);P.jang.mesh=load(m)
			P.jang.visible=true;var bx=a[8];var bz=a[9];var s=sin(a[10]);var c=cos(a[10]);var f=M.onda(bx+s*2,bz+c*2,t);var r=M.onda(bx-s*2,bz-c*2,t);var e=M.onda(bx+c*1.4,bz-s*1.4,t);var d=M.onda(bx-c*1.4,bz+s*1.4,t);by=(f+r+e+d)/4.0+.2;P.jang.position=Vector3(bx,by,bz);P.jang.basis=Basis.from_euler(Vector3(clampf(-atan2(f-r,4.0),-.5,.5),a[10],clamp(atan2(e-d,2.8),-.45,.45)),EULER_ORDER_YXZ)
		elif P.jang:P.jang.visible=false
		var po=P.rk<RP[1] or(vq+P.id)%2==0 or dc>60 and(vq+P.id)%4==0;var k=P.acum;if po:P.acum=0.0
		P.nado=P.modo==2
		if P.modo==1 and P.jv:
			var v=P.jang.basis*Vector3(0,.2,-1.38);P.p.position=P.jang.position+v;P.p.basis=P.jang.basis;if po:P.p.amostra("rema",t*4.0/TAU);P.p.poe(1.0-exp(-k*20))
		elif P.modo==2:
			P.fn=fposmod(P.fn+dt*Pessoa.ritmo(P.vel),1.0);if po:P.p.nado(M,Vector3(P.x,0,P.z),P.yaw,P.vel,P.fn,t,k*30/(1+k*30))
			else:P.p.position.x=P.x;P.p.position.z=P.z
		else:
			var y=P.y
			if bh!=null and P.jv:y=by+float(bh[0])
			elif cr!=null or bh!=null:y=M.onda(P.x,P.z,t)+(float(bh[0]) if bh!=null else .5)
			else:y=maxf(P.y,M.chao_de(P.x,P.z,P.y+.3)-.4) if M.viz.size() else P.y
			P.p.position=Vector3(P.x,y,P.z);P.p.basis=Basis(Vector3.UP,P.yaw)
			if po:
				var ar=(bool(bh[1]) if bh.size()>1 else false) if bh!=null else cr==null and P.y-M.chao_de(P.x,P.z,P.y+.3)>.3 and M.chao(P.x,P.z)>-5.0;P.p.passada(P.vel,P.passo,t,P.vy,ar)
				if P.golpe>=0:P.p.mistura("soco",P.golpe,1.0-Mundo.ss(1.0,3.5,P.vel)*.5,false)
				P.p.poe(firme(40.0,k))
		P.alto=P.p.position+Vector3(0,2.32,0) if P.modo!=2 else Vector3(P.x,M.onda(P.x,P.z,t)-1.45+2.32,P.z)
static func firme(k:float,dt:float)->float:return k*dt/(1.0+k*dt)
