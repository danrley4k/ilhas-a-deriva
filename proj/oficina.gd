class_name Oficina extends Node
# roda, em uma linha separada, o código do jogo do navegador que monta as casas (js/), com o motor de JavaScript (motor/). Assim elas saem iguais e nada trava na tela
var ths:=[];var sem:=Semaphore.new();var mu:=Mutex.new();var fila:=[];var prontos:=[];var fim:=false;var ok:=true;var falha:="";var msI:=0;var msU:=0;static var fala:=false      # fala: diz no registro quanto cada pedido demorou (teste)
const LONGE=440.0;const LARGOS=["app_casa","app_obra","app_muro"];var quer:=1;var fez:=0;var fazendo:=[];var novo_ate:=1e9;var espera:=[];var oque:=""      # quer: quantas linhas trabalham juntas (mais, atrás da tela de carregar). fazendo: o que cada uma está montando agora (o quão longe é, ou -1). novo_ate: até que distância pode fazer a conta do que ainda não está guardado; o resto fica em espera
static func tem()->bool:return ClassDB.class_exists("Motor")
# volta(r): r é o que a função devolveu, já com os pedaços em listas do Godot. Outro pedido com o mesmo id toma o lugar do que ainda não começou. pr: a quantos metros está; o de menor número vem primeiro. so_guar: só se já estiver guardado no aparelho; senão devolve nulo, sem fazer a conta
func pede(id:String,fn:String,arg,volta:Callable,pr:=0.0,so_guar:=false)->void:
	if not tem():return
	mu.lock();for L in[fila,espera]:for i in range(L.size()-1,-1,-1):if L[i].id==id:L.remove_at(i)
	fila.append({"id":id,"fn":fn,"a":arg,"v":volta,"pr":pr,"g":so_guar});mu.unlock();sem.post();abre_linhas()
func abre_linhas()->void:
	for i in quer:
		if i<ths.size():
			if ths[i].is_alive():continue
			ths[i].wait_to_finish()
		else:ths.append(null);fazendo.append(-1.0)
		ths[i]=Thread.new();ths[i].start(roda.bind(i),Thread.PRIORITY_LOW)
# atrás da tela de carregar, até três linhas: ninguém está jogando, e o que é montado agora não atrapalha depois. Com o jogo andando, uma só
func turbo(on:bool)->void:
	quer=(3 if OS.get_processor_count()>7 else 2 if OS.get_processor_count()>4 or fala else 1) if on else 1
	if on and fila.size():abre_linhas()
	for i in ths.size():sem.post()
# quem está na própria ilha não paga a conta da casa dos vizinhos: ela só é montada quando a pessoa sai para o mar (pedido do dono, 29/12). O que já está guardado no aparelho entra sempre
func limite(d:float)->void:
	if d==novo_ate:return
	mu.lock();novo_ate=d;var n=0
	for i in range(espera.size()-1,-1,-1):if espera[i].pr<=d:fila.append(espera[i]);espera.remove_at(i);n+=1
	mu.unlock();if n:abre_linhas();for i in n:sem.post()
func trabalha()->bool:
	if oque!="":return true
	return false
func esquece()->void:mu.lock();espera.clear();fila.clear();prontos.clear();mu.unlock()
func ocupada()->bool:return falta(1e9)>0
# quantos pedidos até essa distância ainda não chegaram
func falta(ate:float)->int:
	mu.lock();var n=prontos.size()
	for j in fila:if j.pr<=ate:n+=1
	for v in fazendo:if v>=0 and v<=ate:n+=1
	mu.unlock();return n
# mundo.js calcula o relevo das 22 ilhas assim que é lido, e aqui só interessa a que está sendo montada: cada uma passa a ser calculada na primeira vez que alguém pede. Sai igual (conferido) e poupa mais de um segundo por linha
static func codigo(f:String)->String:
	var t=FileAccess.get_file_as_string("res://js/%s.js"%f);if f!="mundo":return t
	var a="MOLDES.forEach(monta);";var b="function grande(i, g) { const b = MOLDES[i];";if not t.contains(a) or not t.contains(b):printerr("mundo.js mudou: o relevo das ilhas é calculado todo de uma vez");return t
	return t.replace(a,"MOLDES.forEach((m, i) => { m.i = i; });").replace(b,b+" if (b && !b.H) monta(b, i);")
func liga():
	var m=ClassDB.instantiate("Motor");var t0=Time.get_ticks_msec();var err=""
	for f in["base","three","mundo","horta","jogo","app"]:
		var r:String=m.call("roda",codigo(f))
		if r.begins_with("\u0001"):err=f+": "+r.substr(1);printerr("motor: ",err);break
	if err!="":ok=false;falha=err
	msI=Time.get_ticks_msec()-t0;return m
# o que já foi montado fica guardado no aparelho: na próxima vez é só ler o arquivo. A marca é a do código de que cada função depende (ferramentas/marcas.js): uma atualização que não mexe nas casas não faz as casas de novo
const PASTA="user://casas/";const LIM_N=400;const LIM_B=160000000      # quantos arquivos e quantos bytes ficam; passando disso, saem os que há mais tempo não são usados
const BICHOS="user://bichos/"      # corpos de bichos e barcos: são poucos e não saem
var marcas=null;var mP:=Mutex.new()
func marca(fn:String)->String:
	mP.lock()
	if marcas==null:
		marcas=JSON.parse_string(FileAccess.get_file_as_string("res://g/marcas.json"));var t="";for f in["mundo","horta","jogo","app"]:t+=FileAccess.get_md5("res://js/%s.js"%f)
		if not marcas is Dictionary or marcas.get("de")!=t.md5_text():marcas={"de":t};printerr("marcas.json é de outra versão do código: rode ferramentas/marcas.js")
	var r=str(marcas.get(fn,marcas.de));mP.unlock();return r
func chave(j:Dictionary)->String:
	var a:Dictionary=j.a.duplicate();a.erase("i");a.erase("c");return (BICHOS if j.fn in["app_bicho","app_barco"] else PASTA)+(j.fn+JSON.stringify(a)+marca(j.fn)).sha1_text()+".z"
func le(c:String):
	if not FileAccess.file_exists(c):return null
	var f=FileAccess.open_compressed(c,FileAccess.READ,FileAccess.COMPRESSION_ZSTD);var o=f.get_var() if f else null
	if not o is Dictionary or not(o.has("p") or o.has("arr") or o.has("sa") or o.has("cv")):return null
	if f:f.close()
	# usado: fica entre os novos (o arquivo é copiado de vez em quando só para mudar a data)
	if Time.get_unix_time_from_system()-FileAccess.get_modified_time(c)>86400 and DirAccess.copy_absolute(c,c+"u")==OK:DirAccess.rename_absolute(c+"u",c)
	return o
func grava(c:String,o:Dictionary)->void:
	DirAccess.make_dir_recursive_absolute(c.get_base_dir());var f=FileAccess.open_compressed(c+"n",FileAccess.WRITE,FileAccess.COMPRESSION_ZSTD);if f==null:return
	f.store_var(o);f.close();DirAccess.rename_absolute(c+"n",c)
	var d=c.get_base_dir()+"/";mP.lock();var l=[];var tot=0
	for n in DirAccess.get_files_at(d):var g=FileAccess.open(d+n,FileAccess.READ);var t=g.get_length() if g else 0;tot+=t;l.append([FileAccess.get_modified_time(d+n),n,t])
	l.sort();var i=0
	while i<l.size() and(l.size()-i>LIM_N or tot>LIM_B):DirAccess.remove_absolute(d+l[i][1]);tot-=l[i][2];i+=1
	mP.unlock()
func roda(k:int)->void:
	var m=null
	while true:
		sem.wait();if fim:break
		# sobrou linha: ela acaba e larga o motor dela, que ocupa memória
		if k>=quer:
			if fila.size():sem.post()
			break
		mu.lock();var i=-1;for e in fila.size():if i<0 or fila[e].pr<fila[i].pr:i=e
		var j=null;if i>=0:j=fila[i];fila.remove_at(i);fazendo[k]=j.pr
		mu.unlock();if j==null:continue
		var t0=Time.get_ticks_msec();var c=chave(j) if j.a is Dictionary and not j.a.has("nc") else "";var o=le(c) if c!="" else null;var guar=o!=null;if guar:mede(o)
		if o==null and not j.g and j.fn in LARGOS and j.pr>novo_ate:mu.lock();espera.append(j);fazendo[k]=-1.0;mu.unlock();continue
		if o==null and not j.g and(m!=null or j.a is Dictionary):
			oque={"app_casa":"uma casa","app_obra":"obras","app_muro":"muralha","app_barco":"um barco","app_bicho":"um animal"}.get(j.fn,"uma peça")+(" a %d m"%int(j.pr) if j.pr>60 else "")
			if m==null:m=liga()
			var r:String=m.call("chama",j.fn,JSON.stringify(j.a) if j.a is Dictionary else str(j.a)) if ok else "\u0001desligado"
			if r.begins_with("\u0001"):printerr("motor: ",j.id," ",r.substr(1).left(300))
			elif r!="":
				o=JSON.parse_string(r)
				if o.has("b"):o.arr=corpo(m)
				if o.has("cv"):for p in o.cv:if p.has("i"):p.ar=chao(m,p)
				for p in(o.p if o.has("p") else [o]):if p.has("i"):p.arr=listas(m,p)
				if o.get("so") is Array:
					o.soa=o.so.map(func(e):var a=[];a.resize(Mesh.ARRAY_MAX);a[Mesh.ARRAY_VERTEX]=v3(m.call("pega",int(e)));return a)
				elif o.has("so") and int(o.so)>=0:var a=[];a.resize(Mesh.ARRAY_MAX);a[Mesh.ARRAY_VERTEX]=v3(m.call("pega",int(o.so)));o.sa=a
				if o.has("cl"):var a=[];a.resize(Mesh.ARRAY_MAX);a[Mesh.ARRAY_VERTEX]=v3(m.call("pega",int(o.cl)));a[Mesh.ARRAY_CUSTOM0]=m.call("pega",int(o.cl)+1);a[Mesh.ARRAY_INDEX]=m.call("pega",int(o.cl)+2).to_byte_array().to_int32_array();o.cla=a
				m.call("roda","SAI=[];''");mede(o);if c!="":grava(c,o)
		if o is Dictionary:monta(o,j.fn=="app_bicho",1 if quer==1 else 0)
		msU=Time.get_ticks_msec()-t0;if fala:print("[of%d] %d %s %d ms%s"%[k,Time.get_ticks_msec(),j.id,msU," guardado" if guar else ""])
		mu.lock();prontos.append([j,o]);fazendo[k]=-1.0;fez+=1;oque="";mu.unlock()
	if m:m.call("para");m.free()
# corpo com ossos (app_bicho)
static func corpo(m)->Array:
	var a=[];a.resize(Mesh.ARRAY_MAX);a[Mesh.ARRAY_VERTEX]=v3(m.call("pega",0));a[Mesh.ARRAY_NORMAL]=v3(m.call("pega",1));a[Mesh.ARRAY_COLOR]=m.call("pega",2).to_byte_array().to_color_array();a[Mesh.ARRAY_CUSTOM0]=m.call("pega",3);a[Mesh.ARRAY_TEX_UV]=m.call("pega",4).to_byte_array().to_vector2_array();a[Mesh.ARRAY_INDEX]=m.call("pega",5).to_byte_array().to_int32_array();return a
# o chão cortado e o buraco (app_cava): CUSTOM0 a mata; no buraco, CUSTOM1 a fundura e a luz, CUSTOM2 a cor do minério
static func chao(m,p:Dictionary)->Array:
	var a=[];a.resize(Mesh.ARRAY_MAX);var i=int(p.i);a[Mesh.ARRAY_VERTEX]=v3(m.call("pega",i));a[Mesh.ARRAY_NORMAL]=v3(m.call("pega",i+1));a[Mesh.ARRAY_COLOR]=m.call("pega",i+2).to_byte_array().to_color_array();a[Mesh.ARRAY_CUSTOM0]=m.call("pega",i+3).to_byte_array();a[Mesh.ARRAY_INDEX]=m.call("pega",i+4).to_byte_array().to_int32_array()
	if p.tp=="p":a[Mesh.ARRAY_CUSTOM1]=m.call("pega",i+5);a[Mesh.ARRAY_CUSTOM2]=m.call("pega",i+6)
	return a
static func v3(f:PackedFloat32Array)->PackedVector3Array:return f.to_byte_array().to_vector3_array()
static func listas(m,p:Dictionary)->Array:
	var a=[];a.resize(Mesh.ARRAY_MAX);var i=int(p.i);a[Mesh.ARRAY_VERTEX]=v3(m.call("pega",i));if int(p.get("t",0))==5:return a
	if p.has("w"):a[Mesh.ARRAY_TEX_UV]=m.call("pega",int(p.w)).to_byte_array().to_vector2_array()
	if int(p.get("so",0)):a[Mesh.ARRAY_INDEX]=m.call("pega",i+4).to_byte_array().to_int32_array();return a
	a[Mesh.ARRAY_NORMAL]=v3(m.call("pega",i+1));a[Mesh.ARRAY_COLOR]=m.call("pega",i+2).to_byte_array().to_color_array();a[Mesh.ARRAY_INDEX]=m.call("pega",i+4).to_byte_array().to_int32_array()
	if int(p.s):a[Mesh.ARRAY_CUSTOM0]=m.call("pega",i+3)
	return a
# o tamanho de cada pedaço é medido aqui, na linha separada: na do jogo, a lista de uma ilha cheia tomava 40 ms de uma vez
static func caixa(v:PackedVector3Array)->AABB:
	var a=Vector3.INF;var b=-Vector3.INF
	for p in v:a=a.min(p);b=b.max(p)
	return AABB(a,b-a) if v.size() else AABB()
static func mede(o:Dictionary)->void:
	for p in(o.p if o.has("p") else [o]):if p.has("arr") and not p.has("ab"):p.ab=caixa(p.arr[Mesh.ARRAY_VERTEX])
	if o.has("soa") and not o.has("soab"):o.soab=o.soa.map(func(a):return caixa(a[Mesh.ARRAY_VERTEX]))
	# os brilhos: a caixa cresce com o tamanho deles, e o facho do farol vai longe. clv: há facho ou chama, que aparecem também de dia
	if o.has("cla") and not o.has("clv"):
		var ab=caixa(o.cla[Mesh.ARRAY_VERTEX]).grow(9);var w=o.cla[Mesh.ARRAY_CUSTOM0];o.clv=false
		for i in range(3,w.size(),4):
			if w[i]>3.5:o.clv=true
			elif w[i]>2.5 and ab.size.x<200:ab=ab.grow(140)
		o.clab=ab
# as malhas prontas para desenhar, feitas nesta linha: na do jogo só resta pendurar na cena
# aos: com o jogo andando, manda para a placa um pouco por quadro. De uma vez, a casa de um vizinho travava a tela por mais de um décimo de segundo
static func pesa(a:Array)->int:return a[Mesh.ARRAY_VERTEX].size()*(44 if a[Mesh.ARRAY_CUSTOM0]!=null else 32 if a[Mesh.ARRAY_NORMAL]!=null else 12)+(a[Mesh.ARRAY_INDEX].size()*4 if a[Mesh.ARRAY_INDEX]!=null else 0)
static func monta(o:Dictionary,c4:bool,aos:=0)->void:
	var n=0
	for p in(o.p if o.has("p") else [o]):if p.has("arr"):
		if aos:
			n+=pesa(p.arr);if n>250000:OS.delay_usec(mini(60000,9000*(n/250000)));n=0
		p.malha=malha(p.arr,null,c4);p.erase("arr")
	if o.has("cv"):
		for p in o.cv:if p.has("ar"):
			p.malha=ArrayMesh.new();p.malha.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,p.ar,[],{},Mesh.ARRAY_CUSTOM_RGBA8_UNORM<<Mesh.ARRAY_FORMAT_CUSTOM0_SHIFT|(Mesh.ARRAY_CUSTOM_RGBA_FLOAT<<Mesh.ARRAY_FORMAT_CUSTOM1_SHIFT|Mesh.ARRAY_CUSTOM_RGBA_FLOAT<<Mesh.ARRAY_FORMAT_CUSTOM2_SHIFT if p.tp=="p" else 0));p.erase("ar")
	if o.has("soa"):
		o.som=[]
		for a in o.soa:
			if aos:OS.delay_usec(3000)
			o.som.append(malha(a))
		o.erase("soa")
	if o.has("sa"):o.sam=malha(o.sa);o.erase("sa")
	if o.has("cla"):o.clm=malha(o.cla,null,true);o.erase("cla")
static func malha(a:Array,m:ArrayMesh=null,c4:=false)->ArrayMesh:
	if m==null:m=ArrayMesh.new()
	m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,a,[],{},(Mesh.ARRAY_CUSTOM_RGBA_FLOAT if c4 else Mesh.ARRAY_CUSTOM_RGB_FLOAT)<<Mesh.ARRAY_FORMAT_CUSTOM0_SHIFT if a[Mesh.ARRAY_CUSTOM0]!=null else 0);return m
func _process(_dt:float)->void:
	if ths.is_empty():return
	mu.lock();var l=prontos;prontos=[];mu.unlock();for e in l:if e[0].v.is_valid():e[0].v.call(e[1])
func _exit_tree()->void:
	fim=true;for t in ths:sem.post()
	for t in ths:t.wait_to_finish()
	ths=[]
