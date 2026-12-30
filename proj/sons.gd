class_name Sons extends Node
# o som do jogo: as mesmas gravações do navegador (public/sons.pac, guardado em som/sons.bin) e as mesmas regras de public/som.js.
# Cada som vai para um grupo (efeitos, botões e avisos, animais, ambiente, música), cada grupo com o seu volume, e tudo para o geral, com um limitador.
# toca(nome): no centro. em(nome, x, z, alcance): vem de um lugar, mais baixo de longe e do lado certo. ambiente({...}): 4 vezes por segundo, quanto de cada som contínuo deve estar tocando.
const GR=["fx","ui","ani","amb","mus"]
const UI_="clique abreJ fechaJ erro aviso msg chama alerta conta meta fisga sino moeda raro vence nivel"
const BICHO="cacareja grunhe bale muge grasna uivo rosna urra silva abocanha patas gaivota passarinho coruja tubarao"
var I:={};var D:=PackedByteArray();var A:={};var ult:={};var gr:={}
var T:Array[AudioStreamPlayer]=[];var i:=0;var T3:Array[AudioStreamPlayer3D]=[];var i3:=0
var LA:={};var ouv:=Vector3.ZERO;var quieto_:=-1e9
var tG:=9.0;var tP:=4.0;var tC:=3.0;var tR:=2.0
func _ready()->void:
	var f=FileAccess.open("res://som/sons.bin",FileAccess.READ);var n=f.get_32();I=JSON.parse_string(f.get_buffer(n).get_string_from_utf8());D=f.get_buffer(f.get_length()-4-n)
	for k in UI_.split(" "):gr[k]="ui"
	for k in BICHO.split(" "):gr[k]="ani"
	for g in GR:
		if AudioServer.get_bus_index(g)<0:AudioServer.add_bus();var b=AudioServer.bus_count-1;AudioServer.set_bus_name(b,g);AudioServer.set_bus_send(b,"Master")
	if AudioServer.get_bus_effect_count(0)==0:var c=AudioEffectCompressor.new();c.threshold=-13;c.ratio=7;c.attack_us=3000;c.release_ms=180;AudioServer.add_bus_effect(0,c)
	for j in 12:var a=AudioStreamPlayer.new();add_child(a);T.append(a)
	for j in 10:var a=AudioStreamPlayer3D.new();a.attenuation_model=AudioStreamPlayer3D.ATTENUATION_DISABLED;a.attenuation_filter_db=0;a.panning_strength=1.4;add_child(a);T3.append(a)
# v: de 0 a 100, como no menu do navegador. 70 é o normal
func volume(g:String,v:float)->void:
	var b=AudioServer.get_bus_index(g);if b>0:AudioServer.set_bus_volume_db(b,linear_to_db(maxf(.0001,clampf(pow(v/70.0,1.6),0,1.5)*(.8 if g=="ui" else 1.0))))
func st(k:String,j:int)->AudioStreamMP3:
	var c="%s %d"%[k,j]
	if not A.has(c):var r=I[k].l[j];var s=AudioStreamMP3.new();s.data=D.slice(int(r[0]),int(r[0])+int(r[1]));A[c]=s
	return A[c]
# uma variação, nunca a mesma duas vezes seguidas
func qual(k:String)->AudioStreamMP3:
	var n=I[k].l.size();var j=randi()%n;if n>1 and ult.get(k,-1)==j:j=(j+1)%n
	ult[k]=j;return st(k,j)
# v: volume; t: velocidade (1 normal); d: quanto ela varia; g: o grupo, se não for o de costume
func toca(k:String,v:=1.0,t:=1.0,d:=.05,g:="")->bool:
	if k=="fechaJ":k="abreJ";t=.84;v*=.8;d=0;g="ui"
	if not I.has(k) or v<.002:return false
	if g=="":g=gr.get(k,"fx")
	if g=="ui":d=0.0
	var a=T[i]
	for q in T.size():
		var b=T[(i+q)%T.size()];if not b.playing:a=b;i=(i+q)%T.size();break
	i=(i+1)%T.size();a.stream=qual(k);a.bus=g;a.volume_db=linear_to_db(v*float(I[k].get("v",1)));a.pitch_scale=maxf(.05,t*(1+(randf()*2-1)*d));a.play();if not k.begins_with("passo_"):quieto_=Time.get_ticks_msec()
	return true
func quieto(ms:float)->bool:return Time.get_ticks_msec()-quieto_>ms
func em(k:String,x:float,z:float,alc:=40.0,v:=1.0,t:=1.0)->bool:
	if not I.has(k):return false
	var q=Vector2(x-ouv.x,z-ouv.z).length();if q>=alc:return false
	v*=pow(1-q/alc,1.5);if v<.002:return false
	var a=T3[i3]
	for j in T3.size():
		var b=T3[(i3+j)%T3.size()];if not b.playing:a=b;i3=(i3+j)%T3.size();break
	i3=(i3+1)%T3.size();a.stream=qual(k);a.bus=gr.get(k,"fx");a.position=Vector3(x,ouv.y+1,z);a.volume_db=linear_to_db(v*float(I[k].get("v",1)));a.pitch_scale=maxf(.05,t*randf_range(.95,1.05));a.play();quieto_=Time.get_ticks_msec();return true
# ───────── sons contínuos: cada um liga quando precisa e desliga de verdade quando fica em zero
func laco(k:String,v:float)->void:
	if not I.has(k):return
	v*=float(I[k].get("v",1));var l=LA.get(k)
	if l==null:
		if v<.001:return
		var s=st(k,0);if not s.loop:
			s.loop=true;s.loop_offset=.1
			# a volta é do décimo de segundo até o fim marcado no pacote: o começo e o fim do mp3 têm silêncio
			if I[k].has("L"):var F=.1+float(I[k].L);s.beat_count=16;s.bpm=60.0*16/F
		var a=AudioStreamPlayer.new();a.stream=s;a.bus="amb";a.volume_db=-80;add_child(a);a.play(randf()*maxf(0,float(I[k].get("L",1))-.5));l={"a":a,"v":0.0,"x":0.0,"t":0};LA[k]=l
	l.x=v
	if v<.001:
		l.t+=1;if l.t>14:l.a.stop();l.a.queue_free();LA.erase(k)
	else:l.t=0
func _process(dt:float)->void:
	_musica(dt)
	var w=1-exp(-dt*2.0)
	for l in LA.values():
		if absf(l.v-l.x)>.0005:l.v=lerpf(l.v,l.x,w);l.a.volume_db=linear_to_db(maxf(.0001,l.v))
func cala()->void:
	muQ=false
	for k in LA.keys():laco(k,0)
# o: praia (0 a 1), aberto (no mar), vento, alto, chuva, abrigo, fogo, forja, fritura, casco (barco andando), vulcao, noite, mata (0 a 2), vivo (tem bicho cantando), vida (0 a 1)
func ambiente(o:Dictionary,dt:float)->void:
	var g=func(k):return float(o.get(k,0))
	var ab=.5 if g.call("abrigo")>0 else 1.0;var ch=g.call("chuva");var no=g.call("noite")>0;var vi=g.call("vivo")>0
	laco("l_praia",(.06+.94*g.call("praia"))*(.4 if g.call("aberto")>0 else 1.0)*ab);laco("l_mar",g.call("aberto")*ab);laco("l_vento",minf(1,.08+.8*g.call("vento")+.5*g.call("alto"))*ab);laco("l_chuva",ch*(.2 if ab<1 else 1.0));laco("l_teto",ch if ab<1 else 0.0)
	laco("l_fogo",maxf(g.call("fogo"),g.call("forja")*.8));laco("l_fritura",g.call("fritura"));laco("l_casco",g.call("casco"));laco("l_vulcao",g.call("vulcao"));laco("l_noite",ab if no and vi and ch<.3 else 0.0)
	var q=quieto_
	if g.call("casco")>.1:
		tR-=dt;if tR<=0:tR=1.4+randf()*3.2;toca("range" if randf()<.7 else "pano",1,1,.05,"amb")
	if not no and ch<.35:
		if g.call("praia")>.15 or g.call("aberto")>0:
			tG-=dt;if tG<=0:tG=9+randf()*22;toca("gaivota")
		if vi and g.call("mata")>0:
			tP-=dt;if tP<=0:tP=2.5+randf()*(4 if g.call("mata")>1 else 9);toca("passarinho")
	elif no and vi and ch<.3:
		tP-=dt;if tP<=0:tP=24+randf()*45;toca("coruja")
	quieto_=q;var vd=float(o.get("vida",1))
	if vd<.28 and vd>0:
		tC-=dt;if tC<=0:tC=.75+vd*1.4;toca("coracao",.5+(.28-vd)*1.8)
	else:tC=.2
# ───────── a música de perigo (só ela: sem perigo não toca nenhuma). Os pedaços do navegador, já juntados numa volta só (ferramentas/musica.py)
var mu:AudioStreamPlayer=null;var muQ:=false;var muV:=0.0
func musica(q:bool)->void:
	muQ=q
	if not q or mu!=null and mu.playing:return
	if mu==null:
		var s:=AudioStreamOggVorbis.load_from_buffer(FileAccess.get_file_as_bytes("res://som/tensa.bin"));if s==null:return
		s.loop=true;mu=AudioStreamPlayer.new();mu.stream=s;mu.bus="mus";add_child(mu)
	muV=0.0;mu.volume_db=-80.0;mu.play()
# entra em 1,2 s e sai em 4 s
func _musica(dt:float)->void:
	if mu==null or not mu.playing:return
	muV=move_toward(muV,1.0 if muQ else 0.0,dt/(1.2 if muQ else 4.0))
	if muV<=0.0:mu.stop()
	else:mu.volume_db=linear_to_db(muV*.52)
