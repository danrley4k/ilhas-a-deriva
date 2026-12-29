class_name Ritmo extends RefCounted
# O limite de 60 e o ritmo da tela.
# O limite do Godot (Engine.max_fps) dorme DEPOIS de desenhar e ANTES de entregar o quadro: o quadro pronto fica parado, segurando uma das três folhas em que a placa desenha, e com a cena pesada falta folha e o jogo cai de 60 para 50
# (vídeo do dono, 0.8.9). Aqui se dorme no começo do quadro: ele é feito e entregue na hora, e ainda responde mais rápido ao dedo.
# Ritmo (só Ultra, só Android): com o motor Compatibility a opção de vsync do Godot não faz nada, ele fica sempre ligado (display_server_android.cpp só trata o Vulkan). A tela de 120 Hz troca a cada 8,3 ms, e um quadro a 60 devia ficar
# duas trocas. O que a placa termina perto da virada fica uma ou três, e o movimento treme mesmo marcando 60. Cada quadro diz em que instante deve aparecer (eglPresentationTimeANDROID, o mesmo que o Swappy do Google usa).
var X:Object=null;var E:Object=null;var S:Object=null;var dpy:Object=null;var sup:Object=null
var p:=0.0;var alvo:=0.0;var pt:=0.0;var dif:=0.0;var ve:=0;var on:=false;var nao:=false;var diz:="desligado"
var trava:=false;var tg:=0.0;var dormiu:=0.0          # ms que o último quadro esperou no limite: o que sobra de folga
var pulos:=0;var qs:=0      # quantas vezes a hora marcada precisou pular, de quantos quadros
# a prova: 4 segundos com a hora marcada e, se passou de 5% do tempo, 4 sem. Ficou melhor sem: não usa mais até o jogo abrir de novo
var usa:=true;var ant:=0;var jt:=0.0;var jn:=0;var com:=0.0;var pausa:=0.0
# do começo do quadro até ele aparecer: três trocas de 120 Hz. Mais que isso falta folha
const FOLGA:=25.0e6
func limita(v:bool,ritmo:bool)->void:trava=v;tg=0;dormiu=0;Engine.max_fps=0;liga(v and ritmo)
func liga(v:bool)->void:
	if v==on or nao:return
	on=v;pt=0;ve=0;ant=0;jt=0;jn=0;com=0;usa=true;pausa=0;diz="ligado" if v else "desligado"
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
# no começo de cada quadro
func quadro()->void:
	dormiu=0
	if not trava:return
	var us=Time.get_ticks_usec()
	# quem atrasou até um quadro recupera; mais que isso, recomeça a contar
	tg=maxf(tg+1.0e6/60.0,us-1.0e6/60.0) if tg>0 else float(us)
	if us<tg:var d=int(tg-us);OS.delay_usec(d);dormiu=d/1000.0;us=Time.get_ticks_usec()
	if on:marca(us)
func marca(us:int)->void:
	# uma vez por segundo: a tela pode mudar de 120 para 60, a superfície muda quando o jogo volta do fundo, e os dois relógios se afastam devagar
	if us-ve>1000000 or ve==0:
		ve=us;var hz=DisplayServer.screen_get_refresh_rate();var n=trocas(hz);if n==0:alvo=0;diz="tela de %d Hz"%roundi(hz);return
		p=1.0e9/hz;alvo=p*n;dpy=E.eglGetCurrentDisplay();sup=E.eglGetCurrentSurface(12377);dif=float(int(S.nanoTime())-Time.get_ticks_usec()*1000)
		if com==0:diz="ligado, %d trocas"%n
		if dpy==null or sup==null:nega("sem tela");return
	if alvo<=0:return
	prova(us);if not on or not usa:return
	var n_=passo(pt,us*1000.0+FOLGA,p,alvo);qs+=1;if pt>0 and absf(n_-pt-alvo)>1.0:pulos+=1
	pt=n_
	if not X.eglPresentationTimeANDROID(dpy,sup,int(pt)+int(dif)) and qs<5:nega("este aparelho não aceitou")
func prova(us:int)->void:
	var dt=(us-ant)/1000.0;ant=us;if dt>100 or dt<=0:return
	if pausa>0:pausa-=dt;return
	jt+=dt;jn+=1;if jt<4000:return
	var m=jt/jn;jt=0;jn=0
	if usa:
		if m>17.5:com=m;usa=false;pt=0
	else:
		usa=true;var t="com %d fps, sem %d"%[roundi(1000/com),roundi(1000/m)]
		if m<com*.97:nega("desligou sozinho: "+t)
		else:diz="ligado: "+t;pausa=60000
