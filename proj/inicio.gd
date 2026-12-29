extends Control
# A primeira tela do aplicativo. Confere se existe versão nova do jogo, baixa, confere a assinatura e entra sozinha.
# Este arquivo mora no APK e é o único que uma atualização não troca: manter simples e sem usar as classes do jogo.
#   res://versao.json            { n, nome, base }: a versão que está rodando. base muda só quando é preciso um APK novo
#   SITE + versao.json           { n, nome, base, arq, tam, sha, ass, p, livre, txt }: a versão mais nova publicada (atualiza.sh)
#   user://atualiza/estado.json  { n, arq, tam, tent, ruim, novo }: o pacote baixado. tent conta as aberturas que não chegaram à tela inicial
const SITE="https://raw.githubusercontent.com/danrley4k/ilhas-a-deriva/app/"
const RESERVA="https://216-128-172-27.sslip.io/app/"      # se o GitHub não responder. Ainda não existe no servidor: fica pronto para o dia em que precisar
const PASTA="user://atualiza/"
const CHAVE="""-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAzzbVHBjX+fhZ8vli14kg
faXGNIk7Ctww6NBolG0OEmw90NYuvQOeF5TS9lP0pv5x+e1K9GKfTF6T0wOfj05f
YyeZxvVPxfWRVvVyAIj6VS6DIWPUiQAz68orYYM3Ila6FZOM8j4V9PIL9q+6VxxK
Kb/Mts9KK50ZS8qjoRSSszE8h7BP3g6XSo17HEg9TaPD0TTZ2AKFh0LzYX3OudOV
EPXmrF/QqntUKdlTw2996GBSGlB9NS3B1vxGemWrnB+cBoQGjcAQx5Qwshg7tRDQ
4iB+WtNRqGePUmmsj5Qt5fS0lBJEIe/rh7q19Op26g7o4e/dl3b+Hr6jvd2MFeyT
8QIDAQAB
-----END PUBLIC KEY-----
"""
var args={};var est={};var eu={};var txt="Abrindo o jogo";var sub="";var k=0.0;var alvo=.02;var t=0.0;var botoes=[];var escolha=-1
var il:Texture2D=load("res://ui/c_ilha.png");var ja:Texture2D=load("res://ui/c_jangada.png");var lg:Texture2D=load("res://ui/c_logo.png");var ll:Texture2D=load("res://ui/c_logo2.png");var fb:Font=load("res://ui/nunito.woff2");var ft:Font=load("res://ui/deriva.woff2");var gr=GradientTexture2D.new()
static func le(p:String):return JSON.parse_string(FileAccess.get_file_as_string(p)) if FileAccess.file_exists(p) else null
func guarda()->void:
	var f=FileAccess.open(PASTA+"estado.json",FileAccess.WRITE);if f:f.store_string(JSON.stringify(est))
func _ready()->void:
	set_anchors_preset(PRESET_FULL_RECT);texture_filter=TEXTURE_FILTER_LINEAR_WITH_MIPMAPS;var g=Gradient.new();g.offsets=PackedFloat32Array([0,.32,.53]);g.colors=PackedColorArray([Color("22809e"),Color("7ccfd6"),Color("ffe3ae")]);gr.gradient=g;gr.fill_to=Vector2(0,1);gr.width=4;gr.height=512
	for a in OS.get_cmdline_user_args():
		var q=a.split("=",true,1);args[q[0]]=q[1] if q.size()>1 else "1"
	eu=le("res://versao.json");DirAccess.make_dir_recursive_absolute(PASTA);var e=le(PASTA+"estado.json");est=e if e is Dictionary else {}
	if not OS.has_feature("editor") or args.has("at"):
		confere();await procura()
	aplica();get_tree().change_scene_to_file.call_deferred("res://main.tscn")
func tem()->bool:return est.get("n") and est.get("arq")
func apaga(ruim:bool)->void:
	if est.get("arq"):DirAccess.remove_absolute(PASTA+str(est.arq))
	if ruim:est.ruim=est.get("n",0)
	for q in["n","arq","tam","tent"]:est.erase(q)
	guarda()
# o pacote guardado ainda vale? Veio um APK mais novo, o arquivo sumiu, ou o jogo não abriu com ele duas vezes: volta ao que está no APK
func confere()->void:
	if not tem():return
	if int(est.n)<=int(eu.n) or int(est.get("base",0))!=int(eu.base):apaga(false);return
	var f=FileAccess.open(PASTA+str(est.arq),FileAccess.READ);if f==null or f.get_length()!=int(est.tam):apaga(false);return
	if float(est.get("tent",0))>=2:apaga(true)
func pede(url:String,arq:="",espera:=6.0):
	var r=HTTPRequest.new();r.use_threads=true;r.timeout=0.0 if arq!="" else espera;r.download_file=arq;add_child(r);var fim=[];r.request_completed.connect(func(a,c,_h,b):fim.append([a,c,b]))
	if r.request(url)!=OK:r.queue_free();return null
	var foi=0;var parado=0.0
	while fim.is_empty():
		await get_tree().process_frame
		if arq!="":
			var n=r.get_downloaded_bytes();parado=0.0 if n!=foi else parado+get_process_delta_time();foi=n;var tot=float(novo.tam);alvo=.04+.9*clampf(n/tot,0,1);sub="%s de %s MB"%[mb(n),mb(tot)] if tot>1e6 else "%d de %d KB"%[n/1024,tot/1024]
			if parado>20:r.cancel_request();r.queue_free();return null
	r.queue_free();var x=fim[0];return x[2] if x[0]==HTTPRequest.RESULT_SUCCESS and x[1]==200 else null
static func mb(v:float)->String:return("%.1f"%(v/1048576.0)).replace(".",",")
var novo={}
func procura()->void:
	txt="Procurando atualização";alvo=.03;var site=args.get("at","1");var res=site=="1";if res:site=SITE
	var b=await pede(site+"versao.json")
	if b==null and res:site=RESERVA;b=await pede(site+"versao.json","",3.0)
	var d=JSON.parse_string(b.get_string_from_utf8()) if b is PackedByteArray else null
	if not d is Dictionary or not d.get("n"):return
	Engine.set_meta("versao",d);var meu=maxi(int(eu.n),int(est.get("n",0)));if int(d.n)<=meu or int(d.n)==int(est.get("ruim",0)):return
	if int(d.base)!=int(eu.base):
		# mudou algo que só um APK novo traz
		if int(d.base)>int(eu.base) and d.get("apk"):
			txt="Versão nova do aplicativo";sub="Desta vez é preciso instalar o APK novo.";botoes=["Baixar o APK","Entrar assim mesmo"];escolha=-1
			while escolha<0:await get_tree().process_frame
			if escolha==0:OS.shell_open(str(d.apk))
			botoes=[];sub=""
		return
	novo=d;var tmp=PASTA+"baixando.pck"
	for v in 3:
		txt="Versão desatualizada. Baixando a nova" if v==0 else "Tentando baixar de novo";sub="";b=await pede(str(d.arq) if str(d.arq).begins_with("https://") else site+str(d.arq),tmp)
		if b!=null and vale(tmp,d):
			if tem():DirAccess.remove_absolute(PASTA+str(est.arq))
			var nome="%d.pck"%int(d.n);DirAccess.rename_absolute(tmp,PASTA+nome);est={"n":int(d.n),"base":int(d.base),"arq":nome,"tam":int(d.tam),"tent":0,"novo":int(d.n)};guarda();txt="Pronto! Entrando";sub="";alvo=1.0
			while k<.985:await get_tree().process_frame
			return
		DirAccess.remove_absolute(tmp);await get_tree().create_timer(1.5).timeout
	txt="Não deu para baixar agora";sub="";await get_tree().create_timer(1.6).timeout
# só entra pacote inteiro e assinado com a chave do jogo
func vale(p:String,d:Dictionary)->bool:
	var sha=FileAccess.get_sha256(p);if sha=="" or sha!=str(d.sha):return false
	var c=CryptoKey.new();if c.load_from_string(CHAVE,true)!=OK:return false
	return Crypto.new().verify(HashingContext.HASH_SHA256,("%d|%d|%s"%[int(d.n),int(d.base),sha]).sha256_buffer(),Marshalls.base64_to_raw(str(d.ass)),c)
func aplica()->void:
	if not tem() or OS.has_feature("editor") and not args.has("at"):return
	est.tent=float(est.get("tent",0))+1;guarda()
	if not ProjectSettings.load_resource_pack(PASTA+str(est.arq),true):apaga(true);return
	# valores globais dos materiais que o APK ainda não conhecia: { nome: ["vec3", x, y, z] }
	var g=le("res://g/globais.json");if g is Dictionary:
		for n in g:
			if ProjectSettings.has_setting("shader_globals/"+n):continue
			var v=g[n];match v[0]:
				"float":RenderingServer.global_shader_parameter_add(n,RenderingServer.GLOBAL_VAR_TYPE_FLOAT,float(v[1]))
				"vec2":RenderingServer.global_shader_parameter_add(n,RenderingServer.GLOBAL_VAR_TYPE_VEC2,Vector2(v[1],v[2]))
				"vec3":RenderingServer.global_shader_parameter_add(n,RenderingServer.GLOBAL_VAR_TYPE_VEC3,Vector3(v[1],v[2],v[3]))
				"vec4":RenderingServer.global_shader_parameter_add(n,RenderingServer.GLOBAL_VAR_TYPE_VEC4,Vector4(v[1],v[2],v[3],v[4]))
# ───────── o desenho: o mesmo da tela de carregamento
func _process(dt:float)->void:dt=minf(dt,.05);t+=dt;k=lerpf(k,alvo,1.0-exp(-dt*9.0));queue_redraw()
func tam()->Vector2:return get_viewport_rect().size
func medida()->float:var s=tam();return minf(s.x/360.0,s.y/600.0) if s.x<s.y*1.05 else minf(s.y/360.0,s.x/640.0) if OS.has_feature("mobile") else minf(s.y/720.0,s.x/1100.0)
func onda(top:float,y0:float,amp:float,des:float,cor:Color,W:float,H:float,e:float)->void:
	var p=PackedVector2Array();var x=-10.0
	while x<=W+10:p.append(Vector2(x,top+y0-amp*sin((x+240-des)*TAU/240.0))*e);x+=8
	p.append(Vector2(W+20,H+10)*e);p.append(Vector2(-10,H+10)*e);draw_colored_polygon(p,cor)
func cx(r:Rect2,c:Color,e:float,raio:float)->void:var s=StyleBoxFlat.new();s.bg_color=c;s.set_corner_radius_all(int(raio*e));draw_style_box(s,Rect2(r.position*e,r.size*e))
var rb=[]
func _draw()->void:
	var e=maxf(medida(),.1);var W=tam().x/e;var H=tam().y/e;if W<10:return
	var b=H<=480;draw_texture_rect(gr,Rect2(Vector2.ZERO,tam()),false);var c=Vector2(W*.58,H*.40)*e;var r=(30.0 if b else 46.0)*e;draw_circle(c,r+22*e*(.7 if b else 1.0),Color("fff2c9",.25));draw_circle(c,r,Color("fff2c9"))
	var pe=W<H*1.05;var w=minf(W*.78,H*.52) if pe else minf(minf(W*.84,H*1.2),760);var h=w*(780.0/1552 if pe else 399.0/2495);draw_texture_rect(lg if pe else ll,Rect2(Vector2(W/2-w/2,H*(.06 if b else .09))*e,Vector2(w,h)*e),false)
	var m=H*.54;var bd=maxf(8,W*.05);w=140.0 if b else clampf(W*.26,120,230);h=w*.75;draw_texture_rect(il,Rect2(Vector2(W-bd-w,m-.86*h)*e,Vector2(w,h)*e),false);onda(m-20,20,13,fposmod(t/9.0,1)*240,Color("2b9fb0"),W,H,e)
	var x0=maxf(10,W*.05);var lx=W-x0-bd-clampf(W*.34,170,320);w=78.0 if b else clampf(W*.15,74,124);h=w*116.0/124;var a=.5-.5*cos(t/2.6*PI);draw_set_transform(Vector2(x0+lx*k+w*.5,m-w*.83+h*.9+lerpf(-2,4,a))*e,deg_to_rad(lerpf(-3,3,a)));draw_texture_rect(ja,Rect2(Vector2(-w*.5,-h*.9)*e,Vector2(w,h)*e),false);draw_set_transform(Vector2.ZERO)
	onda(m-2,14,10,fposmod(t/6.5,1)*240,Color("17849b"),W,H,e);onda(m+26,14,9,240-fposmod(t/12.0,1)*240,Color("0f6379"),W,H,e)
	w=minf(520,W*.86);var x=W/2-w/2;var y=m+(34.0 if b else 46.0);var s1=15.0 if b else 17.0;var s2=20.0 if b else 24.0;var n="%d%%"%roundi(k*100);var ln=ft.get_string_size(n,0,-1,int(s2*e)).x;var s_=s1*e;var lt=fb.get_string_size(txt,0,-1,int(s_)).x;if lt>w*e-ln-10*e:s_*=(w*e-ln-10*e)/lt
	draw_string(fb,Vector2(x,y+s2*.85)*e,txt,0,-1,int(s_),Color("fdf3e0"));draw_string(ft,Vector2((x+w)*e-ln,(y+s2*.85)*e),n,0,-1,int(s2*e),Color("ffe3ae"));y+=s2+(6 if b else 9);h=9.0 if b else 12.0;cx(Rect2(x,y,w,h),Color("062835",.4),e,h/2);cx(Rect2(x,y,maxf(h,w*k),h),Color("f5b861"),e,h/2);y+=h+(9 if b else 16)
	if sub!="":draw_string(fb,Vector2(x,y+13)*e,sub,HORIZONTAL_ALIGNMENT_CENTER,w*e,int((14.0 if b else 15.5)*e),Color("fdf3e0"));y+=26
	rb=[];for i in botoes.size():
		var q=Rect2(x+(w/botoes.size())*i+4,y,w/botoes.size()-8,46);rb.append(Rect2(q.position*e,q.size*e));cx(q,Color("f0693f") if i==0 else Color("0b2a35"),e,14);draw_string(fb,Vector2(q.position.x,q.position.y+29)*e,botoes[i],HORIZONTAL_ALIGNMENT_CENTER,q.size.x*e,int(15.5*e),Color.WHITE)
func _input(ev:InputEvent)->void:
	if (ev is InputEventScreenTouch or ev is InputEventMouseButton) and ev.pressed:
		for i in rb.size():if rb[i].has_point(ev.position):escolha=i
