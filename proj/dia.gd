class_name Dia extends RefCounted
# a luz de cada hora: as mesmas cores e contas de clima(), do jogo no navegador
const POR=.672;const NASCE=.935
# [hora, alto do céu, horizonte, cor da luz, força da luz, luz geral, claridade]
const CEUS=[[0,"3f9fe0","ffdca6","ffc98a",2.1,1,.9],[.05,"2c92de","e6e6cc","ffdca8",3,1.12,1],[.12,"1f86dc","c9eef7","ffeccb",3.05,1.25,1],[.42,"1c80d8","bfeaf6","fff0d8",3.15,1.28,1],[.56,"4568bd","ffb070","ffa45c",3,.95,.86],[.64,"3a3685","f0787a","ff7f50",1.1,.8,.5],[.67,"182468","75609f","9db0ff",.3,.75,.22],[.74,"081a4c","254a86","a8c4ff",1.3,1.25,.1],[.88,"0b1f58","2f5894","a8c4ff",1.2,1.25,.12],[.935,"1f3a80","80699c","d8a8b0",.55,1.02,.27],[.965,"3560ac","e39a92","ffb47c",1.15,.92,.56],[1,"3f9fe0","ffdca6","ffc98a",2.1,1,.9]]
static var C:=[]
var d:=.3;var luz:=1.0;var sol:=Vector3(0,1,0);var fundo:=Color.BLACK;var noite:=false
var aceso:=false
# o tempo (clima.gd põe antes de chamar poe): céu fechado, tempestade e o clarão do relâmpago. nevoa: quanto ficou de neblina de manhã
var cal:=0.0;var nu:=0.0;var tp:=0.0;var clarao:=0.0;var nevoa:=0.0
static func ss(a:float,b:float,v:float)->float:
	var t=clampf((v-a)/(b-a),0.0,1.0);return t*t*(3.0-2.0*t)
static func lin(h:String)->Vector3:
	var c=Color(h).srgb_to_linear();return Vector3(c.r,c.g,c.b)
func _init()->void:
	if C.is_empty():
		for k in CEUS:C.append([k[0],lin(k[1]),lin(k[2]),lin(k[3]),k[4],k[5],k[6]])
# h: hora de 0 a 1. visual: a luz da tela de criar o personagem, que clareia o boneco de noite. nb: quanto a neblina da borda do mapa já cobriu
func poe(h:float,visual:=false,nb:=0.0)->void:
	d=fposmod(h,1.0);var i=0
	while C[i+1][0]<d:i+=1
	var a=C[i];var b=C[i+1];var k=(d-a[0])/(b[0]-a[0]);var top:Vector3=a[1].lerp(b[1],k);var hor:Vector3=a[2].lerp(b[2],k);var cor:Vector3=a[3].lerp(b[3],k);var fo=lerpf(a[4],b[4],k)*ss(0,.016,absf(d-POR))*ss(0,.016,absf(d-NASCE));var he=lerpf(a[5],b[5],k);luz=lerpf(a[6],b[6],k)
	var um=Vector3.ONE;var cz=(.1+.9*luz)*(1-.60*tp)
	# tempo fechado: o céu fica cinzento e o sol fraco
	if nu>0:top=top.lerp(lin("5f7688")*cz*(1-.25*tp),nu*.86);hor=hor.lerp(lin("a3b5c0")*cz,nu*(.82+.14*tp));cor=cor.lerp(um,nu*.5);fo*=1-.78*nu;he*=(1-.2*nu*luz)*(1-.30*tp)
	if cal>0:hor=hor.lerp(lin("ffdf9c"),.42*cal);top=top.lerp(lin("7fc0e8"),.22*cal);cor=cor.lerp(lin("ffca7a"),.40*cal);fo*=1+.12*cal      # calor: horizonte amarelado e sol mais forte
	if clarao>0:hor=hor.lerp(um,clarao*.3);top=top.lerp(um,clarao*.16);he+=clarao*1.7
	var ceu=top.lerp(um,.55*luz+.12)*he;var chao=lin("33508a").lerp(lin("cdb98c"),ss(.1,.7,luz))*(.85+.15*luz)*he;var solu=cor*minf(1,fo/2.5)*(1-.8*nu)
	noite=d>POR and d<NASCE;var lua=ss(POR,POR+.028,d)*ss(NASCE,NASCE-.028,d) if noite else 0.0;var an=lerpf(.45,PI-.45,(d-POR)/(NASCE-POR)) if noite else lerpf(.16,PI-.12,fposmod(d-NASCE+1.0,1.0)/(1.0-NASCE+POR));sol=Vector3(cos(an)*.85,sin(an)*lerpf(.9,.52,lua)+.08,-.42).normalized()
	var A=sol;var dn=d-1.0 if d>=NASCE else d;var q=lerpf(.62,1,ss(POR,.75,d)*ss(NASCE,.86,d)) if noite else ss(NASCE-.997,.09,dn) if dn<.2 else 1.0-ss(.47,.652,dn);A.y=A.y*q if noite else lerpf(-.045,A.y,q);A=A.normalized()
	var po=ss(NASCE-1,NASCE-.955,dn)*(1.0-ss(.02,.11,dn)) if dn<.2 else ss(.47,.60,dn)*(1.0-ss(.655,.70,dn));po*=1-.9*nu;var pe=Vector2(-.895 if d<.8 else .894,-.447) if noite else Vector2(A.x,A.z).normalized()
	var mn=(ss(.920,.962,d)+(1.0-ss(.028,.105,d) if d<.5 else 0.0))*(1-.75*nu);nevoa=mn;var n0=lerpf(lerpf(90,26,mn)-50*nu*(1-mn),3,nb);var n1=lerpf(lerpf(560,450,mn)-190*nu-90*tp,48,sqrt(nb));var uPe=lerpf(.6,.16,ss(.1,.7,luz)) if visual else lerpf(.2,.05,luz)
	var g=RenderingServer.global_shader_parameter_set
	g.call("g_sol",sol);g.call("g_ace",1.0-ss(.3,.84,luz));aceso=ss(.3,.84,luz)<.98;g.call("g_solc",cor*fo);g.call("g_solu",solu);g.call("g_ceuc",ceu);g.call("g_chaoc",chao);g.call("g_hor",hor);g.call("g_top",top);g.call("g_ast",A);g.call("g_luz",Vector4(luz,po,mn,(1.12 if visual else 1.12+.125*ss(.6,.15,luz))/.6));g.call("g_poe",Vector4(pe.x,pe.y,lua,0.0 if noite else 1.0));g.call("g_nev",Vector4(n0,n1,uPe,lerpf(.55,.15,luz)))
	var f=lin("58a79c")*(.10+.72*luz*(1-.45*nu));fundo=Color(f.x,f.y,f.z).linear_to_srgb()
# dentro da caverna (climaCava, no navegador): sem sol, a luz do céu fraca e azulada, o escuro fechando dos 9 aos 40 m e a claridade de 1,25
# h: a hora de verdade, que o relógio do alto continua mostrando
func cava(h:float)->void:
	d=fposmod(h,1.0);luz=.12;noite=true;aceso=true;sol=Vector3(0,1,0);var f:=Vector3(.008,.010,.018)
	var g=RenderingServer.global_shader_parameter_set
	g.call("g_sol",sol);g.call("g_ace",1.0);g.call("g_solc",Vector3.ZERO);g.call("g_solu",Vector3.ZERO);g.call("g_ceuc",lin("8fa2d8")*.62);g.call("g_chaoc",lin("4a3c38")*.62);g.call("g_hor",f);g.call("g_top",f);g.call("g_ast",sol);g.call("g_luz",Vector4(luz,0,0,1.25/.6));g.call("g_poe",Vector4(1,0,0,0));g.call("g_nev",Vector4(9,40,lerpf(.2,.05,luz),lerpf(.55,.15,luz)))
	fundo=Color(f.x,f.y,f.z).linear_to_srgb()
# a hora em palavras: 06:00 quando clareia, 19:00 quando escurece
func relogio()->String:
	var h=fmod(6.0+d/.67*13.0 if d<.67 else 19.0+(d-.67)/.33*11.0,24.0);return "%02d:%d0"%[int(h),int(fmod(h,1.0)*6)]
