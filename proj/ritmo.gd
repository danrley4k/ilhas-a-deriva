class_name Ritmo extends RefCounted
# Ritmo da Ultra (pedido do dono, 29/12: "Vamos usar o Vsync no ultra").
# No Android, com o motor Compatibility, a opção de vsync do Godot não faz nada: ele fica sempre ligado (display_server_android.cpp só trata o Vulkan). A tela de 120 Hz troca a cada 8,3 ms, e um quadro do jogo a 60
# devia ficar duas trocas. Sem hora marcada, o quadro que a placa termina perto da virada fica uma ou três: a média dá 60 e o movimento treme.
# Aqui cada quadro diz ao Android em que instante deve aparecer (eglPresentationTimeANDROID, o mesmo que o Swappy do Google usa), sempre a duas trocas do anterior.
var X:Object=null;var E:Object=null;var S:Object=null;var dpy:Object=null;var sup:Object=null
var p:=0.0;var alvo:=0.0;var pt:=0.0;var dif:=0.0;var ve:=0;var on:=false;var nao:=false;var diz:="desligado"
# trocas fora do lugar, para o medidor: quantas vezes a hora marcada precisou pular
var pulos:=0;var qs:=0
# segurança: se, com a hora marcada, 4 de cada 10 quadros demorarem mais de um quadro e meio, ela sai sozinha até o jogo abrir de novo
var ant:=0;var jan:=0;var ruim:=0
# folga entre começar o quadro e ele aparecer: 16,7 ms até ser entregue e mais 20 ms para a placa e a montagem da tela
const FOLGA:=36.7e6
func liga(v:bool)->void:
	if v==on or nao:return
	on=v;pt=0;ve=0;ant=0;jan=0;ruim=0;diz="ligado" if v else "desligado"
	if v and X==null:
		if not OS.has_feature("android") or not Engine.has_singleton("JavaClassWrapper"):nao=true;on=false;diz="não é Android";return
		var w=Engine.get_singleton("JavaClassWrapper");X=w.wrap("android.opengl.EGLExt");E=w.wrap("android.opengl.EGL14");S=w.wrap("java.lang.System")
		if X==null or E==null or S==null:nega("este aparelho não tem")
func nega(t:String)->void:nao=true;on=false;diz=t;dpy=null;sup=null
# período da tela e quantas trocas dura um quadro. Tela que não divide por 60 (90, 144) fica como estava
static func trocas(hz:float)->int:
	var n=roundi(hz/60.0);return n if n>=1 and absf(hz/60.0-n)<.03*n else 0
# próxima hora marcada: a anterior mais um quadro. Só muda de trilho quando saiu mais de 3/4 de troca do lugar
static func passo(pt_:float,quer:float,per:float,al:float)->float:
	if pt_<=0 or absf(quer-pt_-al)>1.0e8:return quer
	var q=pt_+al;var d=quer-q
	return q+roundf(d/per)*per if absf(d)>per*.75 else q
func quadro()->void:
	if not on:return
	var us=Time.get_ticks_usec();var hz=0.0
	# uma vez por segundo: a tela pode mudar de 120 para 60, a superfície muda quando o jogo volta do fundo, e os dois relógios se afastam devagar
	if us-ve>1000000 or ve==0:
		ve=us;hz=DisplayServer.screen_get_refresh_rate();var n=trocas(hz);if n==0:alvo=0;diz="tela de %d Hz"%roundi(hz);return
		p=1.0e9/hz;alvo=p*n;dpy=E.eglGetCurrentDisplay();sup=E.eglGetCurrentSurface(12377);dif=float(int(S.nanoTime())-Time.get_ticks_usec()*1000);diz="ligado, %d trocas"%n
		if dpy==null or sup==null:nega("sem tela");return
	if alvo<=0:return
	if ant>0:jan+=1;if us-ant>alvo*.0015:ruim+=1
	ant=us
	if jan>=300:
		if ruim>120:nega("desligou sozinho, quadros atrasando");return
		jan=0;ruim=0
	var quer=us*1000.0+FOLGA;var n_=passo(pt,quer,p,alvo);qs+=1;if pt>0 and absf(n_-pt-alvo)>1.0:pulos+=1
	pt=n_
	if not X.eglPresentationTimeANDROID(dpy,sup,int(pt)+int(dif)) and qs<5:nega("este aparelho não aceitou")
