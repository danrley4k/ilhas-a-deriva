class_name Mundo extends RefCounted
# chão, água e obstáculos: as mesmas contas do jogo no navegador
var N:int;var x0:float;var CEL:float;var H:PackedFloat32Array;var X:float;var Z:float;var R:float
var pier;var nos:Array=[];var isl:Array=[];var uma:=0.82;var MH:=115.2;var c:=Vector2.ZERO
static func ss(a:float,b:float,v:float)->float:
	var t=clampf((v-a)/(b-a),0.0,1.0);return t*t*(3.0-2.0*t)
func dados(m:String)->Dictionary:
	var d=JSON.parse_string(FileAccess.get_file_as_string("res://g/%s.json"%m));N=int(d.N);x0=d.x0;CEL=d.CEL;H=PackedFloat32Array(d.H);X=d.x;Z=d.z;R=d.r;pier=d.pier
	for n in d.nos:
		if n.t!="arbusto" and not n.mao:nos.append(Vector3(n.x,n.r*0.85+0.38,n.z))
	for i in d.isl:isl.append(i)
	return d
func alt(x:float,z:float)->float:
	var gx=(x-X-x0)/CEL;var gz=(z-Z-x0)/CEL;var i=int(floor(gx));var j=int(floor(gz))
	if i<0 or j<0 or i>=N-1 or j>=N-1:return -12.0
	var u=gx-i;var v=gz-j;var q=j*N+i;var a=H[q];var b=H[q+1];var e=H[q+N];var d=H[q+N+1]
	return a+(b-a)*u+(e-a)*v if u+v<1.0 else d+(e-d)*(1.0-u)+(b-d)*(1.0-v)
func no_pier(x:float,z:float)->bool:
	var a=z-Z;return pier!=null and absf(x-X)<pier.w+0.1 and a>pier.z0-0.1 and a<pier.z1+0.1
func chao(x:float,z:float)->float:
	var h=alt(x,z);return maxf(h,pier.y) if no_pier(x,z) else h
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
		if q<s:s2=s;s=q;pox=u;poz=v;F=1.0
		elif q<s2:s2=q
	F*=ss(170,95,s)*ss(0,26,s2-s);var k=ss(11.9,8.5,d)
	if k>0.0:s=lerpf(minf(s,45.0),d/.3,k)
	ps=s;return maxf(F,k)
# altura da água num ponto. liso: sem a onda que quebra na praia
func onda(x:float,z:float,t:float,liso:=false)->float:
	var d=-alt(x,z);var D=Vector2(x,z).distance_to(c);var mf=1.0-ss(MH*1.4,MH*1.9,D);var k=clampf(d/4.0,.12,1.0)*lerpf(.35,1.0,ss(-.2,1.6,d))*mf;var f1=1.0-ss(MH*.6,MH*.92,D)
	var ws=praia(x,z,d);var s=ps;var ab=uma*ss(5,11.5,d)*sqrt(maxf(0.0,1.0-ws));var G=1.0+ab*(.5+.55*sin(x*.017+z*.013-t*.13));var y=0.0;var E=0.0;var qx=x;var qz=z
	if ab>0.0:
		var b0=x*.049+z*.049-t*.825;var b=b0-.28*sin(b0);var B=.80*ab*G;E=exp(1.5*sin(b)-1.5);var g=3.0*B*3.158*cos(b)*E*(1.0-.28*cos(b0));y=B*(E-.367)*2.105;qx-=g*.049;qz-=g*.049
	for i in 4:
		var o=OND[i];var A=o[0]*((f1 if i>1 else 1.0+.5*ab) if i else G)*(1.0-.8*ws)
		if A:y+=A*(exp(1.2*sin(qx*o[1]+qz*o[2]-t*o[3])-1.2)-.42)*2.2
	if ab>.01:
		var r=.55+.75*E
		for i in 3:
			var o=TEM[i];var A=o[0]*ab*r*(f1 if i else 1.0-ss(MH*.9,MH*1.5,D))
			if A:y+=A*(exp(1.5*sin(qx*o[2]+qz*o[3]-t*o[4])-1.5)-.367)*2.105
	y*=k;var li=ss(3,7,d) if liso else 1.0
	if ws>=.003 and d>-1.5 and li>0.0:
		var r=maxf(s,0.0);var ph=fasq(x-pox*r,z-poz*r);var lo=1.0+maxf(s-8.0,0.0)*.05;var sc=.42*(1.0-pow(maxf(d,0.0)/2.3,1.176)) if d<2.3 else (2.3-minf(s,8.0)*.3)/4.65-1.29*log(lo);var cc=t*.135+ph*.24;var q=cc-sc;var n=floorf(q+.5);var e=q-n;var fu=ss(10,27,s);var fo=ss(25,85,s);var sn=sin(n*2.4+ph*1.3);var R_=(3.8*uma)*lerpf(.6,1.0,ss(20,70,s));var L=minf(.2+.126*r,1.75*lo)
		var A=1.3*R_*L/(R_+L)*lerpf(.66+.34*sn,(.80+.20*sn)*(.78+.34*sin(ph*2.3+n*1.7)),fo)*ss(-.1,1,d)*sqrt(ws)*lerpf(1.0-ss(MH*.75,MH*1.1,D),mf,ss(30,60,s))
		var h=A*(exp(-e*e*(lerpf(lerpf(60,26,fu),17,fo) if e<0.0 else lerpf(lerpf(20,10,fu),9.5,fo)))-lerpf(.22,.48,ss(8,50,s)));var T_=.22*uma*ss(4,10,d)*ws*f1
		if T_:h+=T_*(exp(1.5*sin(6.2832*(t*.24+s*.037+ph*.31))-1.5)-.367)*2.105
		if not liso and d<1.6:
			var n0=floorf(cc);var s_=cc-n0;var b=clampf((s_-.57)/.43,0,1);h+=(-.07+.40*(.66+.34*sin(n0*2.4+ph*1.3))*sin(clampf((s_-.42)/.15,0,1)*PI/2)*(1.0-b*b*(3.0-2.0*b)))*ss(1.6,.1,d)
		y+=h*li
	return y
