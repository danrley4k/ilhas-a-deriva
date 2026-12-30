class_name Rede extends Node
# a conversa com o servidor: entrar, voltar quando cai, a conta guardada neste aparelho e o relógio
const PROTOCOLO=74;const CASA="216-128-172-27.sslip.io"
const ATU="https://raw.githubusercontent.com/danrley4k/ilhas-a-deriva/app/versao.json"      # a versão mais nova do aplicativo (inicio.gd baixa e entra)
var jogo;var url:="wss://"+CASA+"/ws";var site:="https://"+CASA
var ws:WebSocketPeer=null;var ligado:=false;var parou:=true;var esp:=.8;var tR:=0.0;var foi:=false;var t0:=0.0
var conta:="";var nome:="";var fem:=0;var vis=null;var cor:=0;var muda:=false       # muda: a pessoa mexeu no personagem e o servidor ainda não sabe
# entrada com o Google: gs é o segredo que só este aplicativo conhece, gN diz que já se sabe que a ilha é nova e falta o apelido, gc é o código que a página mostra
var gOn:=false;var gs:="";var gc:="";var gN:=false;var gEsp:=0.0;var gT:=0.0;var gLig:=false
var proto:=PROTOCOLO;var difH:=0.0;var ep:=0;var eu:=0;var pausa:=0.0;var tP:=0.0;var rtt:=[];var tEnv:=0.0;var ult:="";var quieto:=0;var ngolpe:=0;var on:=-1;var tOn:=0.0
func _ready()->void:
	if jogo.args.has("serv"):var s=jogo.args.serv;url="ws://%s/ws"%s;site="http://%s"%s
	le()
	# o número que o servidor pede pode ter andado sem que nada mude para o aplicativo: vale o maior que já deu certo
	var v=Engine.get_meta("versao",{});if v is Dictionary:proto=maxi(proto,int(v.get("p",0)))
	if FileAccess.file_exists("user://proto"):proto=maxi(proto,int(FileAccess.get_file_as_string("user://proto")))
# ───────── a conta: o código abre a ilha da pessoa. Fica só na pasta do aplicativo, que os outros aplicativos não leem, e nunca aparece na tela
func arq()->String:return "user://conta%s.json"%jogo.args.get("conta","")
func le()->void:
	if not FileAccess.file_exists(arq()):return
	var d=JSON.parse_string(FileAccess.get_file_as_string(arq()))
	if d is Dictionary:conta=str(d.get("c",""));nome=str(d.get("n",""));fem=int(d.get("f",0));vis=d.get("v");cor=int(d.get("s",0));gLig=bool(d.get("g",false))
func guarda()->void:
	var a=arq();var f=FileAccess.open(a+".novo",FileAccess.WRITE);if f==null:return
	f.store_string(JSON.stringify({"c":conta,"n":nome,"f":fem,"v":vis,"s":cor,"g":gLig}));f.close();DirAccess.rename_absolute(a+".novo",a)
func agora()->float:return Time.get_unix_time_from_system()+difH      # segundos, no relógio do servidor
func ms()->float:return Time.get_ticks_usec()/1000.0
# ───────── ligar e cair
func liga()->void:
	parou=false;ligado=false;tR=0;ws=WebSocketPeer.new();ws.inbound_buffer_size=1<<22;ws.outbound_buffer_size=1<<18;ws.max_queued_packets=4096;foi=false;t0=ms()
	if ws.connect_to_url(url)!=OK:ws=null;caiu(-1)
func desliga()->void:
	parou=true;ligado=false;if ws:ws.close();ws=null
func manda(o:Dictionary)->void:if ws and ws.get_ready_state()==WebSocketPeer.STATE_OPEN:ws.send_text(JSON.stringify(o))
func _process(dt:float)->void:jogo.pb();passo(dt);jogo.pa("mensagens do servidor")
func passo(dt:float)->void:
	if tR>0:
		tR-=dt;if tR<=0 and not parou:liga()
	tOn-=dt;if tOn<=0:tOn=20.0;quantos()
	espera_g(dt)
	if ws==null:return
	ws.poll();var s=ws.get_ready_state()
	if s==WebSocketPeer.STATE_OPEN:
		if not foi:
			foi=true;var o={"a":"oi","v":proto,"fn":fem};if conta!="":o.c=conta
			if gs!="":o.ga=gs;if gc!="":o.gc=gc
			# com o Google, a ilha que já existe vem com o apelido e o visual dela: os daqui só vão quando ela é nova
			if gs=="" or gN:
				if nome!="":o.n=nome
				if vis:o.vi=vis
				if muda:o.f=fem
			manda(o)
		while ws and ws.get_available_packet_count()>0:
			var b=ws.get_packet();if not ws.was_string_packet():continue
			var d=JSON.parse_string(b.get_string_from_utf8());if d is Dictionary:recebe(d)
		tP-=dt;if ligado and tP<=0:tP=5.0;manda({"q":ms()})
	elif s==WebSocketPeer.STATE_CLOSED:var c=ws.get_close_code();ws=null;caiu(c)
	elif s==WebSocketPeer.STATE_CONNECTING and ms()-t0>12000:ws=null;caiu(-1)
func caiu(c:int)->void:
	var era=ligado;ligado=false;if parou:return
	match c:
		4003:parou=true;jogo.velho();return
		4005:parou=true;jogo.fora("O jogo está fechado","O jogo está fechado por enquanto. Sua ilha e seus itens estão guardados. Volte mais tarde.","Tentar de novo");return
		4001:parou=true;jogo.fora("Você ficou parado","Para dar lugar a quem está jogando, você saiu do mar depois de alguns minutos sem se mexer. Está tudo guardado.","Voltar ao jogo");return
		4002:parou=true;jogo.fora("Ilha aberta em outro lugar","Alguém entrou na sua ilha em outro aparelho.","Jogar aqui");return
	jogo.sem_rede(c==1012);tR=esp*(.8+randf()*.4) if c!=1012 and pausa<=0 else .5;esp=minf(12.0,esp*1.7)
# recusas na entrada: param a tentativa e dizem por quê
func recusa(t:String)->void:desliga();jogo.recusou(t)
func recebe(d:Dictionary)->void:
	var t=str(d.get("t",""))
	match t:
		"conta":
			# trocou para a ilha do Google e havia outra aqui: guarda a de antes, para a pessoa poder voltar
			if d.get("o") and conta!="" and gs!="":DirAccess.copy_absolute(arq(),arq()+".antes")
			conta=str(d.c);muda=false;gLig=gs!="";guarda()
		"semconta":conta="";nome="";guarda();recusa("A ilha guardada neste aparelho não existe mais. Comece outra.")
		"semnome":desliga();gN=gs!="";jogo.sem_nome(d)
		"appcod":desliga();jogo.pede_codigo(bool(d.get("e",0)))
		"semgoogle":larga_g();recusa("O Google não confirmou a entrada, ou passou de 10 minutos. Tente de novo.")
		"cheio":recusa("Os mares estão cheios agora. Tente de novo em instantes.")
		"espera":recusa("Muitas ilhas novas saíram desta internet. Tente de novo mais tarde.")
		"fechado","versao","eis","amigo":pass
		"pg":
			var x=ms()-float(d.q);if x>=0 and x<5000:rtt.append(x);if rtt.size()>30:rtt.pop_front()
		"mar":
			jogo.tentv=0;			difH=float(d.s)/1000.0-Time.get_unix_time_from_system();ep=int(d.ep);eu=int(d.eu);esp=.8;ligado=true;pausa=0;muda=false;gLig=gLig or gs!="";larga_g();cor=int(d.get("cor",0));fem=int(d.get("fe",0));var v=d.get("vi");vis=v if v is Array else null;guarda();ult="";jogo.chega("mar",d)
		_:jogo.chega(t,d)
# ───────── entrar com o Google. O Google não aceita o login dentro de aplicativo: a página /app do jogo faz isso no navegador do celular, e o servidor só entrega a ilha a quem tem o segredo sorteado aqui
func google()->void:
	desliga();gs=Crypto.new().generate_random_bytes(32).hex_encode();gc="";gN=false;gEsp=600.0;gT=2.0
	var f=FileAccess.open("user://google.json",FileAccess.WRITE);if f:f.store_string(JSON.stringify({"s":gs,"a":Time.get_unix_time_from_system()+600}))
	abre_g()
func abre_g()->void:OS.shell_open(site+"/app#"+gs.sha256_text())
func larga_g()->void:
	gs="";gc="";gN=false;gEsp=0;if FileAccess.file_exists("user://google.json"):DirAccess.remove_absolute("user://google.json")
# o Android pode fechar o aplicativo enquanto a pessoa está no navegador: ao abrir de novo, continua esperando
func retoma_g()->bool:
	var d=JSON.parse_string(FileAccess.get_file_as_string("user://google.json")) if FileAccess.file_exists("user://google.json") else null
	if not d is Dictionary or float(d.get("a",0))<Time.get_unix_time_from_system():return false
	gs=str(d.s);gEsp=float(d.a)-Time.get_unix_time_from_system();gT=.2;return true
func espera_g(dt:float)->void:
	if gEsp<=0:return
	gEsp-=dt;gT-=dt;if gEsp<=0:larga_g();jogo.fecha_msg();recusa("O tempo do Google acabou. Tente de novo.");return
	if gT>0:return
	gT=1e9;var s=gs;var t=await busca(site+"/app/ver?k="+gs.sha256_text(),6.0);gT=1.5
	if s!=gs or gEsp<=0 or t==null:return
	var d=JSON.parse_string(t);if d is Dictionary and d.get("ok"):gEsp=0;jogo.chegou_google()
func tem_antes()->bool:return FileAccess.file_exists(arq()+".antes")
func volta_antes()->void:
	var a=arq();DirAccess.rename_absolute(a,a+".troca");DirAccess.rename_absolute(a+".antes",a);DirAccess.rename_absolute(a+".troca",a+".antes");le()
func ping()->int:
	if rtt.is_empty():return -1
	var o=rtt.duplicate();o.sort();return roundi(o[o.size()/2])
# ───────── onde estou: 12 vezes por segundo, e só quando algo mudou
static func r2(v:float)->float:return roundf(v*100.0)/100.0
func transmite(dt:float,pos:Vector3,yaw:float,vel:float,nada:bool,menu:bool)->void:
	if not ligado:return
	tEnv-=dt;if tEnv>0:return
	tEnv=1.0/12.0;var a=[0,r2(pos.x),r2(pos.y),r2(pos.z),r2(wrapf(yaw,-PI,PI)),r2(vel),2 if nada else 0,ngolpe,r2(pos.x),r2(pos.z),0,-99];var h=1 if menu else 0;var o={"h":h,"e":ep,"w":1 if jogo.co.esp=="arco" else 0 if jogo.co.esp!="" else {"enxada":2,"pa":3,"especial":4,"soco":5}.get(jogo.co.arma(),0)};jogo.br.manda_pos(a,o);var k=str(a)+str(o)
	if k==ult:
		quieto+=1;if quieto>4:return
	else:quieto=0
	ult=k;a[0]=roundf(ms());o.p=a;manda(o)
# espera a resposta de um endereço; null quando não deu
func busca(u:String,seg:=8.0):
	var r=HTTPRequest.new();r.timeout=seg;r.use_threads=true;add_child(r);if r.request(u)!=OK:r.queue_free();return null
	var x=await r.request_completed;r.queue_free();return x[3].get_string_from_utf8() if x[0]==HTTPRequest.RESULT_SUCCESS and x[1]==200 else null
func busca_versao():
	var a=str(jogo.args.get("at","1"));var t=await busca(ATU if a=="1" else a+"versao.json");return JSON.parse_string(t) if t!=null else null
# o número do protocolo que o jogo do navegador está usando agora
func busca_proto()->int:
	var t=await busca(site+"/jogo.js",20.0);if t==null:return 0
	var m=RegEx.create_from_string("PROTOCOLO\\s*=\\s*(\\d+)").search(t);return int(m.get_string(1)) if m else 0
func novo_proto(n:int)->void:
	proto=n;var f=FileAccess.open("user://proto",FileAccess.WRITE);if f:f.store_string(str(n))
# ───────── pedidos soltos ao site: quantos estão jogando e se o apelido está livre
func pede(cam:String,f:Callable)->void:
	var r=HTTPRequest.new();r.timeout=8;add_child(r);r.request_completed.connect(func(_a,c,_h,b):
		r.queue_free();var d=JSON.parse_string(b.get_string_from_utf8()) if c==200 else null;f.call(d))
	if r.request(site+cam)!=OK:r.queue_free();f.call(null)
func quantos()->void:pede("/saude",func(d):if d is Dictionary:on=int(d.get("jogadores",0));gOn=bool(d.get("app",0));jogo.ui.pai.queue_redraw())
static func limpa(t:String)->String:
	var r="";for ch in t:
		if ch in " _.-" or ch.to_upper()!=ch.to_lower() or ch in "0123456789":r+=ch
	return r.strip_edges().substr(0,14)
