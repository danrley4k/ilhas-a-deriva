class_name Oficina extends Node
# roda, em uma linha separada, o código do jogo do navegador que monta as casas (js/), com o motor de JavaScript (motor/). Assim elas saem iguais e nada trava na tela
var th:Thread=null;var sem:=Semaphore.new();var mu:=Mutex.new();var fila:=[];var prontos:=[];var fim:=false;var ok:=false;var falha:="";var msI:=0;var msU:=0
static func tem()->bool:return ClassDB.class_exists("Motor")
# volta(r): r é o que a função devolveu, já com os pedaços em listas do Godot. Outro pedido com o mesmo id toma o lugar do que ainda não começou
func pede(id:String,fn:String,arg,volta:Callable)->void:
	if not tem():return
	mu.lock();for i in range(fila.size()-1,-1,-1):if fila[i].id==id:fila.remove_at(i)
	fila.append({"id":id,"fn":fn,"a":arg,"v":volta});mu.unlock();sem.post()
	if th==null:th=Thread.new();th.start(roda,Thread.PRIORITY_LOW)
func esquece()->void:mu.lock();fila.clear();prontos.clear();mu.unlock()
func ocupada()->bool:mu.lock();var n=fila.size()+prontos.size();mu.unlock();return n>0 or fazendo
var fazendo:=false
func liga():
	var m=ClassDB.instantiate("Motor");var t0=Time.get_ticks_msec()
	for f in["base","three","mundo","horta","jogo","app"]:
		var r:String=m.call("roda",FileAccess.get_file_as_string("res://js/%s.js"%f))
		if r.begins_with("\u0001"):falha=f+": "+r.substr(1);printerr("motor: ",falha);break
	ok=falha=="";msI=Time.get_ticks_msec()-t0;return m
# a casa pronta fica guardada no aparelho: enquanto as peças não mudarem, a próxima vez é só ler o arquivo, sem fazer a conta de novo. Guarda as 30 últimas
const PASTA="user://casas/"
const BICHOS="user://bichos/"      # os corpos dos bichos: são poucos e só mudam com o jogo. Os da versão anterior saem quando o primeiro novo é guardado
var marca:=""
func chave(j:Dictionary)->String:
	if marca=="":for f in["jogo","mundo","horta","app"]:marca+=FileAccess.get_md5("res://js/%s.js"%f)
	var a:Dictionary=j.a.duplicate();a.erase("i");a.erase("c");return (BICHOS if j.fn=="app_bicho" else PASTA)+(j.fn+JSON.stringify(a)+marca).sha1_text()+".z"
func le(c:String):
	if not FileAccess.file_exists(c):return null
	var f=FileAccess.open_compressed(c,FileAccess.READ,FileAccess.COMPRESSION_ZSTD);var o=f.get_var() if f else null;return o if o is Dictionary and(o.has("p") or o.has("arr")) else null
func grava(c:String,o:Dictionary)->void:
	DirAccess.make_dir_recursive_absolute(c.get_base_dir());var f=FileAccess.open_compressed(c+"n",FileAccess.WRITE,FileAccess.COMPRESSION_ZSTD);if f==null:return
	f.store_var(o);f.close();DirAccess.rename_absolute(c+"n",c)
	if c.begins_with(BICHOS):
		var v=BICHOS+"versao";if FileAccess.get_file_as_string(v)!=marca:
			for n in DirAccess.get_files_at(BICHOS):if BICHOS+n!=c:DirAccess.remove_absolute(BICHOS+n)
			var g=FileAccess.open(v,FileAccess.WRITE);if g:g.store_string(marca);g.close()
		return
	var l=Array(DirAccess.get_files_at(PASTA));if l.size()<=30:return
	l=l.map(func(n):return [FileAccess.get_modified_time(PASTA+n),n]);l.sort();for i in l.size()-30:DirAccess.remove_absolute(PASTA+l[i][1])
func roda()->void:
	var m=null
	while true:
		sem.wait();if fim:break
		mu.lock();var j=fila.pop_front();fazendo=j!=null;mu.unlock();if j==null:continue
		var t0=Time.get_ticks_msec();var c=chave(j) if j.a is Dictionary else "";var o=le(c) if c!="" else null
		if o==null and(m!=null or j.a is Dictionary):
			if m==null:m=liga()
			var r:String=m.call("chama",j.fn,JSON.stringify(j.a) if j.a is Dictionary else str(j.a)) if ok else "\u0001desligado"
			if r.begins_with("\u0001"):printerr("motor: ",j.id," ",r.substr(1).left(300))
			elif r!="":
				o=JSON.parse_string(r)
				if o.has("b"):o.arr=corpo(m)
				for p in(o.p if o.has("p") else [o]):if p.has("i"):p.arr=listas(m,p)
				if o.get("so") is Array:
					o.soa=o.so.map(func(i):var a=[];a.resize(Mesh.ARRAY_MAX);a[Mesh.ARRAY_VERTEX]=v3(m.call("pega",int(i)));return a)
					if o.has("cl"):var a=[];a.resize(Mesh.ARRAY_MAX);a[Mesh.ARRAY_VERTEX]=v3(m.call("pega",int(o.cl)));a[Mesh.ARRAY_CUSTOM0]=m.call("pega",int(o.cl)+1);a[Mesh.ARRAY_INDEX]=m.call("pega",int(o.cl)+2).to_byte_array().to_int32_array();o.cla=a
				elif o.has("so") and int(o.so)>=0:var a=[];a.resize(Mesh.ARRAY_MAX);a[Mesh.ARRAY_VERTEX]=v3(m.call("pega",int(o.so)));o.sa=a
				m.call("roda","SAI=[];''");if c!="":grava(c,o)
		msU=Time.get_ticks_msec()-t0;mu.lock();prontos.append([j,o]);fazendo=false;mu.unlock()
	if m:m.call("para");m.free()
# corpo com ossos (app_bicho)
static func corpo(m)->Array:
	var a=[];a.resize(Mesh.ARRAY_MAX);a[Mesh.ARRAY_VERTEX]=v3(m.call("pega",0));a[Mesh.ARRAY_NORMAL]=v3(m.call("pega",1));a[Mesh.ARRAY_COLOR]=m.call("pega",2).to_byte_array().to_color_array();a[Mesh.ARRAY_CUSTOM0]=m.call("pega",3);a[Mesh.ARRAY_TEX_UV]=m.call("pega",4).to_byte_array().to_vector2_array();a[Mesh.ARRAY_INDEX]=m.call("pega",5).to_byte_array().to_int32_array();return a
static func v3(f:PackedFloat32Array)->PackedVector3Array:return f.to_byte_array().to_vector3_array()
static func listas(m,p:Dictionary)->Array:
	var a=[];a.resize(Mesh.ARRAY_MAX);var i=int(p.i);a[Mesh.ARRAY_VERTEX]=v3(m.call("pega",i));if int(p.get("t",0))==5:return a
	if p.has("w"):a[Mesh.ARRAY_TEX_UV]=m.call("pega",int(p.w)).to_byte_array().to_vector2_array()
	a[Mesh.ARRAY_NORMAL]=v3(m.call("pega",i+1));a[Mesh.ARRAY_COLOR]=m.call("pega",i+2).to_byte_array().to_color_array();a[Mesh.ARRAY_INDEX]=m.call("pega",i+4).to_byte_array().to_int32_array()
	if int(p.s):a[Mesh.ARRAY_CUSTOM0]=m.call("pega",i+3)
	return a
static func malha(a:Array,m:ArrayMesh=null,c4:=false)->ArrayMesh:
	if m==null:m=ArrayMesh.new()
	m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,a,[],{},(Mesh.ARRAY_CUSTOM_RGBA_FLOAT if c4 else Mesh.ARRAY_CUSTOM_RGB_FLOAT)<<Mesh.ARRAY_FORMAT_CUSTOM0_SHIFT if a[Mesh.ARRAY_CUSTOM0]!=null else 0);return m
func _process(_dt:float)->void:
	if th==null:return
	mu.lock();var l=prontos;prontos=[];mu.unlock();for e in l:if e[0].v.is_valid():e[0].v.call(e[1])
func _exit_tree()->void:
	if th==null:return
	fim=true;sem.post();th.wait_to_finish();th=null
