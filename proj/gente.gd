class_name Gente extends Node3D
# os outros jogadores: chegam posições umas 12 vezes por segundo, e cada um é desenhado um pouquinho no passado, entre duas posições conhecidas, para deslizar em vez de pular
const ATRASO=190.0;const LNOME=45.0
var jogo;var M:Mundo;var l:={};var vq:=0
class Par extends RefCounted:
	var id:=0;var p:Pessoa=null;var buf:=[];var clk:=0.0;var n:="";var slot:=0;var fem:=0;var vis:=[];var sabe:=false;var nv:=1;var h:=100;var fu:=0;var f:=0;var ml:="";var rub:=0.0;var imu:=0.0;var st:=false;var lv:=false
	var x:=0.0;var y:=0.0;var z:=0.0;var yaw:=0.0;var vel:=0.0;var modo:=0;var passo:=0.0;var fn:=0.0;var golpe:=-1.0;var gc:=-1;var gn:="soco";var gT:=.48;var gu:=-1.0;var gf:="";var no=null;var comb:=0;var tG:=-9.0;var ini:=false;var vy:=0.0;var yA:=0.0;var tem:=false;var on:=false;var dc:=0.0;var rk:=0;var bar=null;var na:=0;var vj:=0.0;var pl=null;var em:={};var jv:=false;var cr=null;var bh=null;var sb=null;var pul:={};var mA:=-1;var cu=null;var cg:=0.0;var ch:=0.0;var vy_:=0.0;var po:=true;var k:=0.0;var acum:=0.0
	var nado:=false;var alto:=Vector3.ZERO;var mv:=Vector2.ZERO
func limpa()->void:for id in l.keys():sai(id)
func sai(id:int)->void:
	if l.has(id):
		var P=l[id];if P.p:P.p.queue_free()
		if P.bar:jogo.br.tira(P.bar)
		if jogo.br.car==P:jogo.br.car=null
		if jogo.tu.SEL==P:jogo.tu.SEL=null
		l.erase(id)
func de(id:int)->Par:
	if not l.has(id):var P=Par.new();P.id=id;P.vis=Pessoa.vis_ok(null,0);l[id]=P
	return l[id]
# quem é: nome, cor, homem ou mulher, visual
func quem(d:Dictionary)->void:
	var P=de(int(d.id));P.n=Rede.limpa(str(d.get("n","")));if P.n=="":P.n="Náufrago"
	P.slot=clampi(int(d.get("s",0)),0,3);P.fem=1 if int(d.get("fe",0)) else 0;P.vis=Pessoa.vis_ok(d.get("vi"),P.slot);P.nv=int(d.get("v",1));P.h=int(d.get("h",100));P.fu=int(d.get("fu",0));P.st=d.get("st")!=null;P.lv=d.get("lv")!=null;var t=Time.get_unix_time_from_system();P.rub=t+float(d.rb) if d.get("rb") else 0.0;P.imu=t+float(d.im) if d.get("im") else 0.0;P.ini=(true if d.get("c") else false);P.sabe=true
	if P.p:veste(P)
	else:pronto(P)
func lugares(v:Array)->void:
	var ag=jogo.rd.ms()
	for e in v:
		if not e is Array or e.size()<4 or not e[1] is Array or e[1].size()<12:continue
		var a=e[1];var bom=true
		for k in 12:if not(a[k] is float or a[k] is int):bom=false
		if not bom:continue
		var P=de(int(e[0]));P.f=int(e[2]);P.na=int(e[4]) if e.size()>4 and e[4]!=null else 0;P.ml=str(e[7]) if e.size()>7 and e[7]!=null else "";var pl=e[8] if e.size()>8 else null
		if pl is Array and pl.size()==6:
			if P.pl==null or P.pl.id!=int(pl[5]):P.pl=Barcos.novo_tr(int(pl[5]))
			jogo.br.poe_tr(P.pl,pl)
		else:P.pl=null
		var u=P.buf[-1] if P.buf.size() else null
		if u==null or a[0]>u.a[0] or a[0]<u.a[0]-4000:
			if u and a[0]<u.a[0]:P.buf=[]
			var bh=e[5] if e.size()>5 else null;P.buf.append({"a":a,"r":ag,"c":e[3] if e[3] is Array and e[3].size()==4 else null,"h":bh if bh is Array and bh.size()>0 else null})
			if P.buf.size()>24:P.buf.pop_front()
# a malha do corpo já foi junta? Se não foi, começa agora, fora do quadro
func pronto(P:Par)->bool:var a=Pessoa.tem("L" if P.dc>jogo.gente_d() else str(jogo.cfg.q),P.fem,P.vis[2]);return Pessoa.tem("L",P.fem,P.vis[2]) and a
func veste(P:Par)->void:
	if not pronto(P):return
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
		# o barco: quem conduz pode ser o dono, eu ou outra pessoa
		var br:Barcos=jogo.br;var pi=br.pil!=null and br.pil.P==P;var ql=2 if pi else 1 if P.pl and P.pl.l.size() else 0;var bq=[br.pil.b.x,br.pil.b.z,br.pil.b.yaw,br.pil.b.v] if pi else br.le_tr(P.pl,dt) if ql else [a[8],a[9],a[10],a[11]]
		P.jv=a[11]>-90;if P.jv:var e=Barcos.emenda(P.em,ql,bq[0],bq[1],bq[2],dt);bq[0]=e[0];bq[1]=e[1];bq[2]=e[2]
		else:P.em={}
		if bh!=null and cr==null and P.jv and int(a[6])==0:var q=Casco.em(a[8],a[9],a[10],a[1],a[3]);cr=[P.id,q.x,q.y,dif(a[10],a[4])]
		P.vj=bq[3] if P.jv else 0.0;P.cr=cr;P.bh=bh
		P.x=a[1];P.z=a[3];P.y=a[2];P.yaw=a[4];P.vel=a[5];P.modo=int(a[6]);P.on=true;var dc=Vector2(P.x-cam.x,P.z-cam.z).length();P.dc=dc
		var db=Vector2(bq[0]-cam.x,bq[1]-cam.z).length() if P.jv else 1e9;var longe=br.car!=P and dc>330.0
		if P.jv and(db<330 or br.car==P):br.outro(P,P.na,(1 if P.f&1 else 0)|(2 if P.f&16 else 0)|(4 if P.f&32 else 0),4 if P.f&32768 else P.slot,bq[0],bq[1],bq[2],bq[3],dt,P.modo==1 or ql>0,pi)
		elif P.bar:P.bar.on=false;P.bar.raiz.visible=false
		if longe:
			if P.p:P.p.visible=false
			continue
		if P.p==null:
			if not pronto(P):continue
			P.p=Pessoa.new();add_child(P.p);veste(P)
		elif vq%12==P.id%12:veste(P)
		P.p.visible=true;P.acum+=dt
		if P.modo!=P.mA:
			if P.modo==1 and P.mA==0 and P.tem and P.jv:P.pul=Barcos.comeca_pul(P.p,1 if P.cu!=null else 0)
			else:P.pul={}
			P.mA=P.modo
		if P.gc>=0 and int(a[7])!=P.gc:bateu(P)
		P.gc=int(a[7]);P.gu-=dt;if P.golpe>=0:
			P.golpe+=dt/P.gT;if P.golpe>=1:P.golpe=-1.0
		var pn_=floori(P.passo/PI);P.passo+=dt*Pessoa.cadencia(P.vel)*(1.0+.26*(P.p.agac if P.p else 0.0))
		if P.on and P.modo==0 and P.vel>.6 and floori(P.passo/PI)!=pn_ and Vector2(P.x-jogo.pos.x,P.z-jogo.pos.z).length()<24:jogo.sn.em("passo_"+("madeira" if jogo.M.no_pier(P.x,P.z) and P.y>.9 or jogo.M.piso(P.x,P.z,P.y,P.y)>-50 else jogo.chao_som(P.x,P.z)),P.x,P.z,24,.9)
		var vy=(P.y-P.yA)/maxf(dt,.004) if P.tem else 0.0;P.yA=P.y;P.tem=true;P.vy=lerpf(P.vy,vy,1-exp(-dt*14))
		P.po=P.rk<RP[1] or(vq+P.id)%2==0 or dc>60 and(vq+P.id)%4==0;P.k=P.acum;if P.po:P.acum=0.0
		P.nado=P.modo==2;if P.sb:
			var s=P.sb;s.t+=dt/s.T;if s.e>0:s.e-=dt
			elif s.a==null:s.a=Vector3(P.x,P.y,P.z);s.t=0.0
			if s.a!=null:
				if s.t<1:
					var o=Barcos.cam_sb(s.t,s.a,s.b);P.p.position=Vector3(o[0],o[1],o[2]);P.p.basis=Basis(Vector3.UP,atan2(s.b.x-s.a.x,s.b.z-s.a.z));if P.po:Barcos.pose_sobe(P.p,s.b.y-s.a.y,s.t,firme(40,P.k))
					P.alto=P.p.position+Vector3(0,2.32,0);continue
				P.sb=null
		if P.modo!=0 and P.p.fer!="":P.p.mao("")
		if P.modo==1 and P.jv and P.bar.mod:no_barco(P,P.bar,P.vel>.1,dt)
		elif P.modo==2:
			P.fn=fposmod(P.fn+dt*Pessoa.ritmo(P.vel),1.0);if P.po:P.p.nado(M,Vector3(P.x,0,P.z),P.yaw,P.vel,P.fn,t,P.k*30/(1+P.k*30))
			else:P.p.position.x=P.x;P.p.position.z=P.z
		else:
			var y=P.y
			if cr!=null or bh!=null:y=M.onda(P.x,P.z,t)+(float(bh[0]) if bh!=null else .5)
			else:y=maxf(P.y,M.chao_de(P.x,P.z,P.y+.3)-.4) if M.viz.size() else P.y
			var av=0.0;if P.golpe>=0 and P.no:av=clampf(Vector2(P.no.x-P.x,P.no.z-P.z).length()-(.98+P.no.r*.4 if P.gn=="lenha" else P.no.r*.84+1.2 if P.gn=="pedra" else P.no.r*.75+.62),-.3,.95)*Mundo.ss(.04,.42,P.golpe)*(1-Mundo.ss(.68,1,P.golpe))
			P.p.position=Vector3(P.x+sin(P.yaw)*av,y,P.z+cos(P.yaw)*av);P.p.basis=Basis(Vector3.UP,P.yaw);var nm=(P.gf if P.gu>0 else na_mao(P)) if P.dc<70 and not jogo.cn.arts.has(P.id) and not jogo.so.ocupa(P.id) else "";P.p.mao(nm,P.f&1024>0 and P.dc<70 and nm!="arco");P.p.aljava(P.f&8>0 and P.dc<70);if P.p.fo==17:P.p.corda(P.golpe if P.gn=="arco" else -1.0,false)
			P.p.aprimora(P.ml)
			if P.po and leme_de(P)==null:
				var ar=(bool(bh[1]) if bh.size()>1 else false) if bh!=null else cr==null and P.y-M.chao_de(P.x,P.z,P.y+.3)>.3 and M.chao(P.x,P.z)>-5.0;P.p.passada(P.vel,P.passo,t,P.vy,ar)
				P.p.agac=lerpf(P.p.agac,1.0 if P.fu and not ar else 0.0,firme(8,P.k));P.p.furtivo(P.passo,t,P.vel)
				if P.golpe>=0:P.p.gesto(P.gn,P.golpe,P.vel)
				elif jogo.psc.os.has(P.id):var o=jogo.psc.os[P.id];jogo.psc.gesto(P.p,o.c,o.fis,P.vel)
				P.mv=jogo.cn.pose(P.p,P.id)
				jogo.so.pose(P.p,P.id)
				P.p.poe(firme(40.0,P.k))
		P.alto=P.p.position+Vector3(0,2.32,0) if P.modo!=2 else Vector3(P.x,M.onda(P.x,P.z,t)-1.45+2.32,P.z)
	jogo.br.leva();carona(dt)
# ───────── o que a pessoa leva na mão, pelo que o servidor conta dela (os mesmos números do navegador)
const ESPK=["espfogo","martelof","sabre","arpao","adaga","machadog","lancav","lamina"]      # as armas dos chefes, na ordem de Mundo.ESPK
func na_mao(P:Par)->String:
	var f=P.f;if f&8:return "arco"
	if f&16777216:return ""
	var e=(f>>16)&255;if e>0 and e<=ESPK.size():return ESPK[e-1]
	return "enxada" if f&8192 else "pa" if f&16384 else("espada2" if f&512 else "espada") if f&256 else "machado" if f&64 else ""
# bateu: em uma planta ou pedra que está na frente dela, ou no ar
func bateu(P:Par)->void:
	P.golpe=0.0;P.no=null;var q=1e9;var fx=sin(P.yaw);var fz=cos(P.yaw);if P.dc<60:
		for I in M.viz:
			if Vector2(P.x-I.x,P.z-I.z).length()>I.m.r*1.5:continue
			for k in I.m.pl.size():
				var p=I.m.pl[k];var dx=I.x+p[1]-P.x;var dz=I.z+p[3]-P.z;if absf(dx)>5 or absf(dz)>5 or Coleta.T.TIPOS[p[0]].get("mao"):continue
				var d=sqrt(dx*dx+dz*dz);if d>p[6]+2.1 or not I.vivo[k] and not jogo.co.indo(I,k):continue
				var s=d-(dx*fx+dz*fz)/maxf(d,.01)*1.8;if s<q:q=s;P.no=jogo.co.de(I,k)
	if P.no:P.gn=Coleta.GOL[Coleta.T.TIPOS[P.no.t].item];P.gT=.85;P.gf="machado" if P.gn=="lenha" else "picareta" if P.gn=="pedra" else ""
	else:
		P.gf=na_mao(P);P.gT=.96 if P.gf=="pa" else .48;var o=Pessoa.OF.get(P.gf,-1);P.comb=(P.comb+1)%3 if jogo.uT-P.tG<1.7 else 0;P.tG=jogo.uT;P.gn="estoca" if o==15 else "cava" if P.gf=="pa" else "pedra" if P.gf=="enxada" else "lutaM%d"%P.comb if P.gf.begins_with("machado") or P.gf in Coleta.PESADAS else "lutaE%d"%P.comb if o>=0 else["soco","soco1","soco2"][P.comb]
		if P.dc<28:jogo.sn.em("golpe_espada" if P.gf in Coleta.ESPADAS else "golpe_pesado" if o>=0 else "golpe_leve",P.x,P.z,28)
	P.gu=2.2
# no leme ou no remo do barco b
func no_barco(P:Par,b,rema:bool,dt:float)->void:
	if P.pul.size():
		Barcos.no_leme(P.p,b,rema,false,jogo.uT,0,false);if Barcos.pula(P.pul,P.p,dt,firme(40,dt)):return
	Barcos.no_leme(P.p,b,rema,false,jogo.uT,1.0-exp(-P.k*20),P.po)
# o barco que esta pessoa, de carona, está conduzindo: o meu ou o de outra
func leme_de(P:Par):
	if P.cr==null:return null
	var i=int(P.cr[0]);if i==jogo.rd.eu:return jogo.br.meu if jogo.br.pilm and jogo.br.pilm.id==P.id else null
	var o=l.get(i);return o.bar if o and o.pl and o.pl.id==P.id else null
# quem está em pé em um barco é desenhado a partir do barco que aparece aqui, não da posição que chegou: assim não escorrega
func carona(dt:float)->void:
	var f=firme(12,dt)
	for P in l.values():
		if P.p==null or not P.p.visible or P.sb or P.modo!=0:P.cu=null;continue
		var c=P.cr;var b=null;if c!=null:b=jogo.br.meu if int(c[0])==jogo.rd.eu else l[int(c[0])].bar if l.has(int(c[0])) else null
		if b==null or not b.on or not b.raiz.visible:P.cu=null;continue
		if leme_de(P)==b:P.cu=null;no_barco(P,b,P.vel>.1,dt);P.x=P.p.position.x;P.z=P.p.position.z;P.alto=P.p.position+Vector3(0,2.32,0);continue
		if P.cu==null:var q=b.u(P.p.position.x,P.p.position.z);P.cu=Vector2(clampf(q.x,-14,14),clampf(q.y,-14,14));P.cg=float(c[3]);P.ch=float(P.bh[0]) if P.bh!=null else 0.0
		P.cu.x=lerpf(P.cu.x,float(c[1]),f);P.cu.y=lerpf(P.cu.y,float(c[2]),f);P.cg+=dif(P.cg,float(c[3]))*f;var p=b.ponto(P.cu.x,P.cu.y);var inc=-P.cu.y*sin(b.rx)+P.cu.x*sin(b.rz);var y=b.y+b.K.a+inc;if P.bh!=null:P.ch=lerpf(P.ch,float(P.bh[0]),firme(20,dt))
		P.x=p.x;P.z=p.y;P.p.position=Vector3(p.x,b.y+P.ch+inc if P.bh!=null else P.y if P.y-y>.45 else y,p.y);if P.mv!=Vector2.ZERO:var y_=b.yaw+P.cg;P.p.position+=Vector3(P.mv.x*cos(y_)+P.mv.y*sin(y_),0,-P.mv.x*sin(y_)+P.mv.y*cos(y_))
		jogo.br.de_pe(P.p,b,P.p.position,b.yaw+P.cg,P.vel,P.po);jogo.cn.mao(P.p,P.id);P.alto=P.p.position+Vector3(0,2.32,0)
static func firme(k:float,dt:float)->float:return k*dt/(1.0+k*dt)
