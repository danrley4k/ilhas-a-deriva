class_name Casco extends RefCounted
# as medidas de cada barco, vistas de dentro: u para o lado, w para a frente (+w é a proa), em metros. As mesmas contas de casco(), pisoB(), noCasco() e ESCADA (public/mundo.js)
var n:=0;var nau:=0;var e:=1.0;var tipo:=0;var l:=2.05;var c:=2.45;var a:=.2;var raio:=3.4;var rb:=2.35;var ass:=Vector3(0,0,-1.38);var bau:=Vector2.ZERO;var mastros:=[];var can:=[];var cab=null;var por=null;var esc=null;var vaga:=Vector3(0,-3.7,PI);var contorno:=PackedVector2Array();var mv={}
# ass: x para o lado, y quanto acima do convés, z para a frente. cab {l,w0,w1,h,ud,dh}; por {u,l,a,b,f,r,v}; esc {u0,u1,a,b}
static var T={}
static func de(k:int)->Casco:
	k=mini(20,k) if k>=5 else 1 if k else 0
	if T.has(k):return T[k]
	var K=Casco.new();K.n=k
	if k<5:
		var f=1.22 if k else 1.0;K.e=f;K.l=2.05*f;K.c=2.45*f;K.a=.2*f;K.raio=3.4*f;K.rb=2.35*f;K.ass=Vector3(0,0,-1.38*f);K.bau=Vector2(1.42*f,-1.5*f);K.mastros=[Vector3(0,.5*f,.13*f)] if k else [];K.vaga=Vector3(0,-3.7,PI)
	else:
		var cc=(7.3+(k-5)*.513)/2;var ll=2.2+(k-5)*.055;var t=0 if k<7 else 1 if k<8 else 2 if k<9 else 3;var A=1.5+(k-13)*.01 if k>=13 else [.42,.7,.45,.85][t]+((k-9)*.018 if t>2 else 0.0)
		K.nau=k;K.tipo=t;K.c=cc;K.l=ll;K.a=A;K.raio=cc+.9;K.rb=cc*.62;var s=ll-.95
		if k>=11:K.cab={"l":ll*.72,"w0":-cc+.45,"w1":-cc+(3.6 if k>=18 else 3.0),"h":2.05,"ud":-.3 if k>=18 else 0.0,"dh":.55}
		var C=K.cab;var pa=C.w1+3.8 if k>=18 else -.12*cc+.95 if k>=16 else C.w1+1.35 if k>=13 else 0.0
		if k>=13:K.por={"u":ll*.42,"l":.65,"a":pa,"b":pa+2.4,"f":-.5,"r":-.78*cc,"v":.70*cc}
		K.ass=(Vector3(0,C.h+.1,C.w1-1.1) if k>=18 else Vector3(0,0,C.w1+.75)) if C else Vector3(0,0,-cc+1.25)
		K.bau=Vector2(-(C.l-.45),C.w1+.5) if k>=18 else Vector2(-(ll-.72),C.w1+.55) if C else Vector2(ll-.72,-cc+1.9)
		K.mastros=[Vector3(0,.10*cc,.15)] if k<16 else [Vector3(0,.36*cc,.15),Vector3(0,-.12*cc,.17)]
		# canhões: [para o lado, para a frente] e, no porão, a altura do berço
		var cp=[K.meia(pa-1.35)*.97-.55,pa-1.35,.02] if k>=13 else null;K.can=[[0.0,cc-1.3 if t<2 else cc*.60],cp if cp else [s,.06*cc],[-cp[0],cp[1],cp[2]] if cp else [-s,.06*cc],[-s,-.25*cc]]
		K.vaga=Vector3(.24*cc,-(ll+.55),PI/2)
		if k>=18:K.esc={"u0":C.l-1.4,"u1":C.l,"a":C.w1+2.7,"b":C.w1+.15}
		if C:var L=C.l;var al=k>17;var dx=.62 if al else .60;var dz=C.w0+(.98 if al else .40);K.mv=[[-L,C.w0,-L+.92,C.w0+2.0],[dx-.66,dz-.34,dx+.66,dz+.34],[L-.34,C.w0+(1.30 if al else .95),L,C.w0+(2.5 if al else 1.95)],[L-.62,C.w0,L,C.w0+.62]]
	K.contorno=PackedVector2Array([Vector2(0,K.c*.97),Vector2(0,-K.c)])
	for t in[-.97,-.7,-.35,0,.35,.62,.82]:var m=K.meia(t*K.c);K.contorno.append(Vector2(m,t*K.c));K.contorno.append(Vector2(-m,t*K.c))
	T[k]=K;return K
# o número que vem do servidor: navio (até 4095, o nível nos 5 primeiros) ou jangada (4096 + melhorias)
static func cod(v:int)->Casco:return de(v&31 if v<4096 else v&1)
static func feitos(f)->Casco:return de(int(f.get("nau",0)) if f.get("nau") else 1 if f.get("vela") else 0)
# o mesmo número, a partir do que está feito no barco (codN)
static func codN(f)->int:
	if not f.get("nau"):return 0
	return int(f.nau)|int(f.get("nc",0) if f.get("nc") else 0)<<5|(256 if f.get("nl") else 0)|(512 if f.get("na") else 0)|(1024 if f.get("nh") else 0)|(2048 if f.get("pj") else 0)
func meia(w:float)->float:
	if nau==0 or tipo<2:return l
	var t=w/c;return l*(1.0-.24*pow(minf(1,(-.5-t)/.5),1.6) if t<-.5 else 1.0 if t<.28 else sqrt(maxf(.012,1.0-pow(minf(1,(t-.28)/.72),2))))
func dentro(u:float,w:float,q:=0.0)->bool:return absf(w)<c+q and absf(u)<meia(w)+q
func no_porao(i:int)->bool:return can[i].size()>2
# escada do casco, dos dois lados, do 8 em diante. -99: não tem
func escada()->float:return -99.0 if n<8 else .30*c if n<16 else -.14 if n==18 else -.05*c
func meia_p(w:float)->float:return meia(w)*.56
# onde se pisa, com os pés na altura y (contada da base do barco): convés, escada e alto da cabine, buraco e fundo do porão. Sem y (1e9), o convés. -99 fora do barco
func piso(u:float,w:float,y:=1e9)->float:
	if not dentro(u,w):return -99.0
	if nau==0 or y>1e8:return a
	if por:
		var t=(w-por.a)/(por.b-por.a);var r=a+(por.f-a)*t
		if absf(u-por.u)<por.l and t>0 and t<1 and r<=y+.8:return r
		if y<a-.7:return por.f
	if esc:
		var top=a+cab.h+.08
		if y>top-.85 and absf(u)<cab.l+.16 and w>cab.w0-.16 and w<cab.w1+.16:return top
		if u>esc.u0-.05 and u<esc.u1+.05 and w<esc.a and w>esc.b-.1:
			var r=a+(top-a)*minf(1,(esc.a-w)/(esc.a-esc.b));if r<=y+.8:return r
	return a
# de fora para dentro do barco, e o contrário. p: x e z do barco
static func em(px:float,pz:float,yaw:float,x:float,z:float)->Vector2:var dx=x-px;var dz=z-pz;var s=sin(yaw);var k=cos(yaw);return Vector2(dx*k-dz*s,dx*s+dz*k)
static func do(px:float,pz:float,yaw:float,u:float,w:float)->Vector2:var s=sin(yaw);var k=cos(yaw);return Vector2(px+u*k+w*s,pz-u*s+w*k)
# a roda ou a cana do leme: {roda, y, z}
func leme():
	if nau==0:return null
	if n>11:return {"roda":true,"y":a+ass.y+.98,"z":ass.z+.54}
	return null if cab else {"roda":false,"y":a+(.78 if tipo<2 else .98)+.19,"z":-c+.10}
