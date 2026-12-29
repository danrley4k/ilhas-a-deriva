class_name Reforco extends RefCounted
# diz ao Android quanto tempo o jogo tem para cada quadro e quanto está levando (PerformanceHintManager, Android 12 em diante), para ele acelerar o núcleo em que o jogo está. No medidor da 0.6.5 (Adreno 825, parado na ilha, a mesma cena), o núcleo ia de 2,1 a 0,6 GHz sozinho, e a mesma conta que tomava 1,8 ms passava a tomar 2,9
const MARCA="user://reforco.tentando"
var s=null;var alvo:=0;var on:=false;var diz:="";var n:=0;var pior:=0.0
static func pode()->bool:return OS.has_feature("android")
func liga(hz:float)->bool:
	if diz!="":return s!=null
	if not pode():diz="só existe no Android";return false
	# se o jogo fechou no meio da tentativa, esta versão não tenta de novo
	var v=str(JSON.parse_string(FileAccess.get_file_as_string("res://versao.json")).get("n",0))
	if FileAccess.file_exists(MARCA) and FileAccess.get_file_as_string(MARCA)==v:diz="desligado, porque o jogo fechou na tentativa";return false
	var f=FileAccess.open(MARCA,FileAccess.WRITE);if f:f.store_string(v);f.close()
	diz="este aparelho não tem";var rt=Engine.get_singleton("AndroidRuntime") if Engine.has_singleton("AndroidRuntime") else null;var jw=Engine.get_singleton("JavaClassWrapper") if Engine.has_singleton("JavaClassWrapper") else null
	if rt==null or jw==null:solta();return false
	var c=rt.getApplicationContext();var m=c.getSystemService("performance_hint") if c else null;var pr=jw.wrap("android.os.Process");if m==null or pr==null:solta();return false
	alvo=int(1e9/maxf(60,hz)*.6);s=m.createHintSession(PackedInt32Array([int(pr.myTid())]),alvo);diz="ligado" if s!=null else "este aparelho não aceitou";if s==null:solta()
	return s!=null
func solta()->void:if FileAccess.file_exists(MARCA):DirAccess.remove_absolute(MARCA)
# ms: quanto o jogo e o desenho tomaram do processador neste quadro. Vai o pior de cada dois
func quadro(ms:float)->void:
	if s==null or not on:return
	pior=maxf(pior,ms);n+=1;if n%2:return
	s.reportActualWorkDuration(int(clampf(pior,.5,60.0)*1e6));pior=0.0;if n==600:solta()
