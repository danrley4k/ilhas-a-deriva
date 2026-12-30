class_name Mundo extends RefCounted
# as ilhas do mar, o chão, a água e os obstáculos: as mesmas contas do jogo no navegador
const CEL=1.5;const W=1550.0;const TX=2480;const NEBLINA=1475.0
static var ML:={};static var LG:=[]       # moldes de ilha (o número do servidor; de 100 em diante, os das ilhas onde mora mais gente) e os lugares do mar
class Ilha extends RefCounted:
	var i:=0;var x:=0.0;var z:=0.0;var id:=-1;var m=null;var d=null;var est:=0;var t:=0.0;var sink:=0.0;var df=null;var vivo:=PackedByteArray();var det:=false;var nos:=PackedVector3Array();var no:Node3D=null;var lar:Lar=null;var co:=[];var coT:=0.0;var sol:=[];var seg:=[];var deq=null;var qd:=[];var coc=null;var cq=null;var chg:=[];var cxs:=[];var ofi:={};var fgo:={};var qb:=[];var mq:=[];var trs=null;var lg:={};var gr:=[];var cap:={};var capS:="[]";var bauL=null;var mu:={};var mua:={};var mur:=[];var rm:=0;var rg:=0;var sl=null;var sv:=0;var cvN:={};var cvH:={};var cvS:={};var pmS:="";var pmN:=false      # pm…: as árvores plantadas (mudas.gd). sl e cv…: os buracos (cava.gd). lar: a casa montada por peças. rm e rg: molde e tamanho, como vêm do servidor
	var tor=null      # o farol que dá para entrar (farol.gd)
	# quanto a pá baixou o chão neste ponto, contado do meio da ilha (os mesmos triângulos da malha)
	func fundo(px:float,pz:float)->float:
		if sl==null:return 0.0
		var gx=px/.5+160;var gz=pz/.5+160;var a=floori(gx);var b=floori(gz);if a<0 or b<0 or a>=320 or b>=320:return 0.0
		var k=b*321+a;var A=int(sl.get(k,0))&255;var B=int(sl.get(k+1,0))&255;var C=int(sl.get(k+321,0))&255;var D=int(sl.get(k+322,0))&255;if A+B+C+D==0:return 0.0
		var u=gx-a;var v=gz-b;return .05*(A+(B-A)*u+(C-A)*v if u+v<1 else D+(C-D)*(1-u)+(B-D)*(1-v))
	func altura(px:float,pz:float)->float:
		var gx=(px-x-m.x0)/CEL;var gz=(pz-z-m.x0)/CEL;var a=int(floor(gx));var b=int(floor(gz));var N:int=m.N
		if a<0 or b<0 or a>=N-1 or b>=N-1:return -12.0
		var u=gx-a;var v=gz-b;var q=b*N+a;var H:PackedFloat32Array=m.H;var A=H[q];var B=H[q+1];var C=H[q+N];var D=H[q+N+1]
		return A+(B-A)*u+(C-A)*v if u+v<1.0 else D+(C-D)*(1.0-u)+(B-D)*(1.0-v)
	# o que está perto de quem anda: listas curtas, refeitas a cada 2 m. Percorrer a ilha inteira em todo quadro custava um décimo do tempo do jogo
	var nV:=0;var pV:=-1;var pX:=1e9;var pZ:=1e9;var pN:=PackedVector3Array();var oR:=[null,null,null];var oX:=1e9;var oZ:=1e9;var oS:=[];var oG:=[];var oM:=[]
	func pega_perto(p:Vector3)->void:
		pV=nV;pX=p.x;pZ=p.z;pN.clear()
		for n in nos:var d=n.y+3.0;if absf(n.x-p.x)<d and absf(n.z-p.z)<d:pN.append(n)
	# as obras, cercas e muralha (contadas do meio da ilha)
	func obras_perto(p:Vector3)->void:
		if absf(p.x-oX)+absf(p.z-oZ)<2.0 and is_same(oR[0],sol) and is_same(oR[1],seg) and is_same(oR[2],mur):return
		oX=p.x;oZ=p.z;oR=[sol,seg,mur];oS=[];oG=[];oM=[]
		for s in sol:var d=s[2]+3.0;if absf(s[0]-p.x)<d and absf(s[1]-p.z)<d:oS.append(s)
		for g in seg:if p.x>minf(g[0],g[2])-3.5 and p.x<maxf(g[0],g[2])+3.5 and p.z>minf(g[1],g[3])-3.5 and p.z<maxf(g[1],g[3])+3.5:oG.append(g)
		for t in mur:var g=t.t;if absf(p.x-(g[0]+g[2])/2)<11.5 and absf(p.z-(g[1]+g[3])/2)<11.5:oM.append(t)
	# o que não deixa passar: árvores e pedras de pé, e os obstáculos do molde
	func junta()->void:
		nV+=1;nos.clear()
		for k in m.pl.size():
			var p=m.pl[k];if vivo[k] and not p[0] in SOLTO:nos.append(Vector3(x+p[1],p[6]*.85+.38,z+p[3]))
		for o in m.obst:nos.append(Vector3(x+o[0],o[2]+.38,z+o[1]))
const SOLTO=["arbusto","graveto","pedrinha","cenouraM","batataM"]
static func le()->void:
	if ML.size():return
	var f=FileAccess.open_compressed("res://g/mundo.bin",FileAccess.READ,FileAccess.COMPRESSION_ZSTD);var B=f.get_buffer(f.get_length())
	for m in JSON.parse_string(FileAccess.get_file_as_string("res://g/ilhas.json")):
		m.N=int(m.N);m.H=B.slice(int(m.H),int(m.H)+m.N*m.N*4).to_float32_array();m.ml=int(m.ml);m.mn=int(m.mn);m.D=B.slice(int(m.D),int(m.D)+m.ml*m.ml*2);m.i=int(m.i);m.casa=str(m.id).begins_with("casa");ML[m.i]=m
	LG=JSON.parse_string(FileAccess.get_file_as_string("res://g/lugares.json"))
	# as cavernas (monta_cava.gd): H é o chão com a parede, CD a distância até ela e Y o chão sem a parede
	var fc=FileAccess.open_compressed("res://g/cavas.bin",FileAccess.READ,FileAccess.COMPRESSION_ZSTD);var C=fc.get_buffer(fc.get_length());var J=JSON.parse_string(FileAccess.get_file_as_string("res://g/cavas.json"))
	for m in J.cavas:
		m.i=int(m.i);m.N=int(m.N)
		for k in ["H","CD","Y"]:m[k]=C.slice(int(m[k]),int(m[k])+m.N*m.N*4).to_float32_array()
		ML[m.i]=m
	for b in J.bocas:if ML.has(int(b[0])):ML[int(b[0])].boca=b[1]
static func ss(a:float,b:float,v:float)->float:
	var t=clampf((v-a)/(b-a),0.0,1.0);return t*t*(3.0-2.0*t)
# hora do dia, de 0 a 1, pelo relógio do servidor em segundos (a noite começa em .67)
static func dia(s:float)->float:
	var k=fposmod(s/3600.0,1.0);return k/.75*.67 if k<.75 else .67+(k-.75)/.25*.33
var L:Array=[];var viz:Array=[];var isl:Array=[];var uma:=0.82;var MH:=115.2;var c:=Vector2.ZERO;var vx:=1e9;var vz:=1e9
func _init()->void:
	le()
	for i in LG.size():var I=Ilha.new();I.i=i;I.x=LG[i][0];I.z=LG[i][1];L.append(I)
# o molde da receita que o servidor manda
static func molde(r)->int:
	var m=int(r.m);if m<0:return -1
	var g=mini(3,int(r.get("g",0)));if g>0 and ML.has(m) and ML[m].casa:m=100+m*4+g
	return m if ML.has(m) else -1
func poe(r)->Ilha:
	var I:Ilha=L[int(r.i)];var id=molde(r);if id!=I.id:I.id=id;I.co=[];I.sol=[];I.seg=[];I.deq=null;I.qd=[];I.gr=[];I.coc=null;I.cq=null;I.chg=[];I.cxs=[];I.ofi={};I.fgo={};I.pmS="";I.sl=null;I.sv+=1;I.cvN={};I.cvH={};I.cvS={};I.qb=[];I.mq=[];I.trs=null;I.lg={};I.tor=null;I.cap={};I.capS="[]";I.bauL=null;I.mu={};I.mua={};I.mur=[];I.m=ML.get(id);I.det=false;I.vivo=PackedByteArray();I.nos.clear();if I.m:I.vivo.resize(I.m.pl.size());I.vivo.fill(1);I.junta();if I.m.pier:I.sol=Obras.postes(I.m.pier)
	I.rm=int(r.m);I.rg=int(r.get("g",0));if I.m==null:I.lar=null
	Mudas.poe(I,r.get("pm"))
	# lugar vazio vem sem o "e"
	var e=r.get("e");if e==null:e=[0,0,0]
	I.d=r.get("d");I.df=r.get("df");I.est=int(e[0]);I.t=e[1];I.sink=e[2];vx=1e9;return I
# as ilhas que importam para quem está em (x, z)
func perto(x:float,z:float)->void:
	if absf(x-vx)+absf(z-vz)<8.0:return
	vx=x;vz=z;viz=L.filter(func(I):return I.m and absf(I.x-x)<I.m.r*1.76+60 and absf(I.z-z)<I.m.r*1.76+60)
# as quatro costas mais perto do meio da malha do mar, para as ondas
func costas(x:float,z:float)->void:
	var l=[]
	for I in L:
		if I.m and not I.m.get("cava",false):
			var D=Vector2(I.x-x,I.z-z).length()-I.m.forma[0];if D<430:l.append([D,I])
	l.sort_custom(func(a,b):return a[0]<b[0]);isl=[]
	for k in mini(4,l.size()):var I=l[k][1];isl.append([I.x,I.z,I.m.forma,1.0-ss(.5,I.m.topo*.7+1.0,I.sink)])
func alt(x:float,z:float)->float:
	var h=-12.0
	for I in viz:
		var r=I.m.r*1.76
		if absf(x-I.x)<r and absf(z-I.z)<r:h=maxf(h,I.altura(x,z)-I.sink-(I.fundo(x-I.x,z-I.z) if I.sl!=null else 0.0))
	return h
func ilha(x:float,z:float,q:=1.15)->Ilha:
	for I in viz:
		if Vector2(x-I.x,z-I.z).length()<I.m.r*q:return I
	return null
func deque(x:float,z:float)->float:
	for I in viz:
		var p=I.m.pier;if p==null:continue
		# do nível 3 em diante o píer tem plataforma na ponta, e com mais moradores, as passarelas dos barcos
		if I.deq:
			var a=x-I.x;var b=z-I.z;if b>p.z1+.1:continue
			for q in I.deq:if a>q[0]-.1 and a<q[1]+.1 and b>q[2]-.1 and b<q[3]+.1:return q[4]
		elif absf(x-I.x)<p.w+.1 and z-I.z>p.z0-.1 and z-I.z<p.z1+.1:return p.y
	return -99.0
func no_pier(x:float,z:float)->bool:return deque(x,z)>-50.0
func chao(x:float,z:float)->float:return maxf(maxf(alt(x,z),deque(x,z)),Mercante.piso(x,z))
# o píer tem dois lados. Quem está com os pés na altura dele (ou acima) pisa nele; quem está mais baixo está embaixo, e a madeira é o teto. GROSSA: do piso até a parte de baixo das vigas
const GROSSA=.18;const SOBE_P=.62
func em_cima(x:float,z:float,y:float)->bool:return y>deque(x,z)-SOBE_P
func chao_de(x:float,z:float,y:float,yc:=1e9)->float:return maxf(chao(x,z) if em_cima(x,z,y) else alt(x,z),piso(x,z,minf(y,yc),y))
# as casas: o piso, a escada ou o telhado em que se pisa em (x, z), para quem está na altura y1 e pisou por último em y0; -99 fora delas
func piso(x:float,z:float,y0:float,y1:float)->float:
	var m=-99.0
	for I in viz:
		if I.lar and absf(x-I.x)<56 and absf(z-I.z)<56:m=maxf(m,I.lar.piso(x-I.x,z-I.z,y0+I.sink,y1+I.sink,I.altura(x,z))-I.sink)
		if I.tor and absf(x-I.x)<56 and absf(z-I.z)<56:
			var u=Farol.pra(I.tor,x-I.x,z-I.z);if absf(u.x)<11 and absf(u.y)<11:var h=Farol.piso(I.tor.T,u.x,u.y,y1+I.sink-I.tor.y,int(I.tor.deg));if h>Farol.NADA:m=maxf(m,I.tor.y+h-I.sink)
	return m
# o que está em cima da cabeça: piso de outro andar, escada ou telhado. 99: nada
func forro(x:float,z:float,y0:float)->float:
	var m=99.0
	for I in viz:
		if I.lar and absf(x-I.x)<56 and absf(z-I.z)<56:m=minf(m,I.lar.teto(x-I.x,z-I.z,y0+I.sink,I.altura(x,z))-I.sink)
		if I.tor and absf(x-I.x)<56 and absf(z-I.z)<56:
			var u=Farol.pra(I.tor,x-I.x,z-I.z);var h=Farol.teto(I.tor.T,u.x,u.y,y0+I.sink-I.tor.y);if h<99:m=minf(m,I.tor.y+h-.1-I.sink)
	return m
# a parte de baixo da madeira em cima deste ponto, para quem está embaixo. 99: não há nada
func teto(x:float,z:float,y:float)->float:
	var d=deque(x,z);return 99.0 if d<-50 or y>d-SOBE_P else d-GROSSA
# o fundo do mar em volta das ilhas, em uma imagem só: é dela que a água tira a profundidade
var im:Image=null;var tx:ImageTexture=null
func tile(I:Ilha)->Array:var n=I.m.mn;return [roundi((I.x/W*.5+.5)*TX)-n,roundi((I.z/W*.5+.5)*TX)-n,I.m.ml]
func fundo()->ImageTexture:
	if im==null:im=Image.create_empty(TX,TX,false,Image.FORMAT_RH)
	im.fill(Color(-12,0,0));var F=[]
	for I in L:
		if I.m and not I.m.get("cava",false):
			var t=tile(I);var b=Image.create_from_data(t[2],t[2],false,Image.FORMAT_RH,I.m.D);im.blit_rect(b,Rect2i(0,0,t[2],t[2]),Vector2i(t[0],t[1]))
			for f in F:      # duas ilhas com as beiradas uma por cima da outra: vale a mais alta
				var x0=maxi(t[0],f[0]);var x1=mini(t[0]+t[2],f[0]+f[2]);var z0=maxi(t[1],f[1]);var z1=mini(t[1]+t[2],f[1]+f[2])
				if x0<x1 and z0<z1:
					for z in range(z0,z1):
						for x in range(x0,x1):
							var v=f[3].get_pixel(x-f[0],z-f[1]);if v.r>im.get_pixel(x,z).r:im.set_pixel(x,z,v)
			t.append(b);F.append(t)
	if tx==null:tx=ImageTexture.create_from_image(im)
	else:tx.update(im)
	return tx
func fasq(x:float,z:float)->float:return sin(x*.047+1.7*sin(z*.033))+sin(z*.053-x*.019)
const OND=[[.30,.100,.046,1.04],[.19,-.052,.129,1.17],[.11,.205,.163,1.60],[.06,.36,-.33,2.19]]
const TEM=[[.32,.45,.1333,.0679,1.211],[.17,.20,.0834,.2172,1.511],[.05,.08,.2912,.2276,1.904]]
var ps:=999.0;var pox:=0.0;var poz:=0.0
func praia(x:float,z:float,d:float)->float:
	var s=999.0;var s2=999.0;var F=0.0;pox=0.0;poz=0.0
	for I in isl:
		var a=x-I[0];var b=z-I[1];var D=sqrt(a*a+b*b)+.01;var f=I[2]
		if D>f[0]+215.0:continue
		var u=a/D;var v=b/D;var cc=u*u-v*v;var e=2.0*u*v;var q=D-f[0]-f[1]*u-f[2]*v-f[3]*cc-f[4]*e-f[5]*(cc*u-e*v)-f[6]*(cc*v+e*u)
		if q<s:s2=s;s=q;pox=u;poz=v;F=I[3]
		elif q<s2:s2=q
	F*=ss(170,95,s)*ss(0,26,s2-s);var k=ss(11.9,8.5,d)
	if k>0.0:s=lerpf(minf(s,45.0),d/.3,k)
	ps=s;return maxf(F,k)
# altura da água num ponto. liso: sem a onda que quebra na praia
# calmo: 1 com o Navio Mercante no mar. Em volta dele a onda do mar aberto some
static var calmo:=0.0
func onda(x:float,z:float,t:float,liso:=false)->float:
	var d=-alt(x,z);var D=Vector2(x,z).distance_to(c);var mf=1.0-ss(MH*1.4,MH*1.9,D);var k=clampf(d/4.0,.12,1.0)*lerpf(.35,1.0,ss(-.2,1.6,d))*mf;var f1=1.0-ss(MH*.6,MH*.92,D)
	var ws=praia(x,z,d);var s=ps;var ab=uma*lerpf(1.0,ss(45,110,Vector2(x,z).length()),calmo)*ss(5,11.5,d)*sqrt(maxf(0.0,1.0-ws));var G=1.0+ab*(.5+.55*sin(x*.017+z*.013-t*.13));var y=0.0;var E=0.0;var qx=x;var qz=z
	if ab>0.0:
		var b0=x*.049+z*.049-t*.825;var b=b0-.28*sin(b0);var B=.80*ab*G;E=exp(1.5*sin(b)-1.5);var g=3.0*B*3.158*cos(b)*E*(1.0-.28*cos(b0));y=B*(E-.367)*2.105;qx-=g*.049;qz-=g*.049
	# as mesmas de OND e TEM, uma por uma: em laço custava quase o dobro
	var am=2.2*(1.0-.8*ws);y+=am*(.30*G*(exp(1.2*sin(qx*.1+qz*.046-t*1.04)-1.2)-.42)+.19*(1.0+.5*ab)*(exp(1.2*sin(qx*-.052+qz*.129-t*1.17)-1.2)-.42))
	if f1>0.0:y+=am*f1*(.11*(exp(1.2*sin(qx*.205+qz*.163-t*1.6)-1.2)-.42)+.06*(exp(1.2*sin(qx*.36-qz*.33-t*2.19)-1.2)-.42))
	if ab>.01:
		var tp:=clampf((ab-1.4)/.6,0.0,1.0);var r=(.55+.75*E)*2.105;y+=r*(.32*ab+.45*tp)*(1.0-ss(MH*.9,MH*1.5,D))*(exp(1.5*sin(qx*.1333+qz*.0679-t*1.211)-1.5)-.367)
		if f1>0.0:y+=r*f1*((.17*ab+.20*tp)*(exp(1.5*sin(qx*.0834+qz*.2172-t*1.511)-1.5)-.367)+(.05*ab+.08*tp)*(exp(1.5*sin(qx*.2912+qz*.2276-t*1.904)-1.5)-.367))
	y*=k;var li=ss(3,7,d) if liso else 1.0
	if ws>=.003 and d>-1.5 and li>0.0:
		var r=maxf(s,0.0);var ph=fasq(x-pox*r,z-poz*r);var lo=1.0+maxf(s-8.0,0.0)*.05;var sc=.42*(1.0-pow(maxf(d,0.0)/2.3,1.176)) if d<2.3 else (2.3-minf(s,8.0)*.3)/4.65-1.29*log(lo);var cc=t*.135+ph*.24;var q=cc-sc;var n=floorf(q+.5);var e=q-n;var fu=ss(10,27,s);var fo=ss(25,85,s);var sn=sin(n*2.4+ph*1.3);var W_:=uma*lerpf(1.0,ss(45,110,Vector2(x,z).length()),calmo);var tp:=clampf((W_-1.4)/.6,0.0,1.0);var R_=(3.8*W_+11.0*tp)*lerpf(.6,1.0,ss(20,70,s));var L=minf(.2+.126*r,1.75*lo)
		var A=1.3*R_*L/(R_+L)*lerpf(.66+.34*sn,(.80+.20*sn)*(.78+.34*sin(ph*2.3+n*1.7)),fo)*ss(-.1,1,d)*sqrt(ws)*lerpf(1.0-ss(MH*.75,MH*1.1,D),mf,ss(30,60,s))
		var h=A*(exp(-e*e*(lerpf(lerpf(60,26,fu),17,fo) if e<0.0 else lerpf(lerpf(20,10,fu),9.5,fo)))-lerpf(.22,.48,ss(8,50,s)));var T_:float=(.22*W_+.38*tp)*ss(4,10,d)*ws*f1
		if T_:h+=T_*(exp(1.5*sin(6.2832*(t*.24+s*.037+ph*.31))-1.5)-.367)*2.105
		if not liso and d<1.6:
			var n0=floorf(cc);var s_=cc-n0;var b=clampf((s_-.57)/.43,0,1);h+=(-.07+.40*(.66+.34*sin(n0*2.4+ph*1.3))*sin(clampf((s_-.42)/.15,0,1)*PI/2)*(1.0-b*b*(3.0-2.0*b)))*ss(1.6,.1,d)
		y+=h*li
	return y
