class_name Poses extends Node
# o motor das poses: roda js/bichos.js em outra linha durante a partida. Entra o que cada bicho está fazendo e sai uma imagem com as matrizes dos ossos de todos (uma linha por bicho); a tela nunca espera por ele
const LARG=96;const LINS=48
var th:Thread=null;var sem:=Semaphore.new();var mu:=Mutex.new();var fila:=[];var saiu=null;var fim:=false;var livre:=true;var ok:=false;var us:=0
var tx:=[];var vez:=0;var mats:=[]
var arq:="bichos";var mais:=0;var ex:=[]      # arq: o código em js/; mais: quantas listas além das matrizes voltam a cada quadro (ficam em ex)
func _ready()->void:
	for i in 3:tx.append(ImageTexture.create_from_image(Image.create_empty(LARG,LINS,false,Image.FORMAT_RGBAF)))
# materiais que usam as matrizes: recebem a imagem nova em cada volta
func usa(m:ShaderMaterial)->void:
	if not m in mats:mats.append(m);m.set_shader_parameter("ossos",tx[vez])
func manda(fn:String,t:String)->void:
	if not Oficina.tem():return
	mu.lock();fila.append([fn,t]);mu.unlock();sem.post();if th==null:th=Thread.new();th.start(poses,Thread.PRIORITY_NORMAL)
# um quadro novo de poses. Só quando o anterior já voltou
func pede(d:String)->void:livre=false;manda("app_quadro",d)
# o que ficou pronto: vai para a placa em uma de três imagens, para ela nunca esperar a que ainda está desenhando. Devolve a lista do que aconteceu, ou nada
func pega():
	if livre or saiu==null:return null
	mu.lock();var s=saiu;saiu=null;mu.unlock();livre=true;if s[1].size()<LARG*LINS*4:return null
	ex=s[2];vez=(vez+1)%3;tx[vez].update(Image.create_from_data(LARG,LINS,false,Image.FORMAT_RGBAF,s[1].to_byte_array()));for m in mats:m.set_shader_parameter("ossos",tx[vez])
	return JSON.parse_string(s[0]) if s[0]!="" else []
func codigo()->String:
	var L=func(f):return FileAccess.get_file_as_string("res://js/%s.js"%f)
	if arq=="feras":return L.call("feras").replace("//MONSTROS",L.call("monstros_")).replace("//POSE",L.call("feras_"))
	return L.call("bichos").replace("//POSE",L.call("pose"))
func poses()->void:
	var m=ClassDB.instantiate("Motor");var r:String=m.call("roda",codigo());ok=not r.begins_with("\u0001");if not ok:printerr("poses: ",r.substr(1).left(300))
	while true:
		sem.wait();if fim:break
		mu.lock();var j=fila.pop_front();mu.unlock();if j==null or not ok:continue
		var t0=Time.get_ticks_usec();r=m.call("chama",j[0],j[1]);if r.begins_with("\u0001"):printerr("poses: ",j[0]," ",r.substr(1).left(300));r=""
		if j[0]=="app_quadro":
			var f=m.call("pega",0);var e=[];for i in mais:e.append(m.call("pega",i+1))
			mu.lock();saiu=[r,f,e];mu.unlock();us=Time.get_ticks_usec()-t0
	m.call("para");m.free()
func _exit_tree()->void:
	if th==null:return
	fim=true;sem.post();th.wait_to_finish();th=null
