class_name Linhas extends RefCounted
# quem está usando o processador: uma vez por segundo lê quanto cada linha do programa andou e a velocidade de cada núcleo. Quem lê é um comando do próprio sistema, em outra linha; o Godot no Android não abre /proc
var th:Thread=null;var fim:=false;var mu:=Mutex.new();var uso:=[];var vel:=[];var gpu:=[];var pid:=-1;var deu:=false;var maxi_:=[];var no:="";var tent:=false
const NOME={"poses":"poses dos bichos","roda":"montagem","godot":"jogo","GLThread":"jogo","AudioTrack":"som","AudioOut":"som","RenderThread":"tela do Android"}
func liga()->void:
	if tent:return
	tent=true;th=Thread.new();th.start(le,Thread.PRIORITY_LOW)
func desliga()->void:
	if th==null:return
	fim=true;if pid>0:OS.kill(pid)
	th.wait_to_finish();th=null;tent=false;fim=false;uso=[];pid=-1
func le()->void:
	var p=OS.get_process_id();var r=OS.execute_with_pipe("/system/bin/sh" if OS.has_feature("android") else "/bin/sh",["-c","cat /sys/devices/system/cpu/cpu[0-9]*/cpufreq/cpuinfo_max_freq 2>/dev/null;echo M;while :;do cat /proc/%d/task/*/stat 2>/dev/null;echo F;cat /sys/devices/system/cpu/cpu[0-9]*/cpufreq/scaling_cur_freq 2>/dev/null;echo G;cat /sys/class/kgsl/kgsl-3d0/gpu_busy_percentage /sys/class/kgsl/kgsl-3d0/gpuclk 2>/dev/null;echo FIM;sleep 1;done"%p])
	if r.is_empty():return
	pid=int(r.pid);var f:FileAccess=r.stdio;var ant={};var novo={};var fase=-1;var nu={};var fr=[];var gp=[];var t0=Time.get_ticks_usec()
	while not fim:
		var l=f.get_line();if l=="":
			if f.eof_reached() or f.get_error()!=OK:break
			continue
		if l=="M":fase=0;maxi_=fr;fr=[]
		elif l=="F":fase=1
		elif l=="G":fase=2
		elif l=="FIM":
			var t1=Time.get_ticks_usec();var s=(t1-t0)/1e6;t0=t1;var u={}
			for k in novo:
				var d=novo[k][1]-(ant[k][1] if ant.has(k) else novo[k][1]);var n=novo[k][0];u[n]=u.get(n,0.0)+d/s
			var L=[];for n in u:if u[n]>=.5:L.append([u[n],n])
			L.sort();L.reverse();var mk="";for k in novo:if ant.has(k) and(mk=="" or novo[k][1]-ant[k][1]>novo[mk][1]-ant[mk][1]):mk=k
			mu.lock();if mk!="" and nu.has(mk) and nu[mk]<fr.size():no="%s no núcleo %d, a %s de %s GHz"%[novo[mk][0],nu[mk]+1,("%.1f"%fr[nu[mk]]).replace(".",","),("%.1f"%maxi_[nu[mk]]).replace(".",",") if nu[mk]<maxi_.size() else "?"]
			if ant.size():uso=L
			vel=fr;gpu=gp;deu=true;mu.unlock();ant=novo;novo={};fr=[];gp=[];fase=0
		elif fase==0:
			var a=l.find("(");var b=l.rfind(")");if a<0 or b<0:continue
			var c=l.substr(b+2).split(" ");if c.size()<13:continue
			var n=l.substr(a+1,b-a-1);for q in NOME:if n.begins_with(q):n=NOME[q];break
			novo[l.substr(0,a)]=[n,int(c[11])+int(c[12])];nu[l.substr(0,a)]=int(c[36]) if c.size()>36 else 0
		elif fase==1 or fase==-1:
			if l.is_valid_int():fr.append(int(l)/1e6)
		else:gp.append(l.strip_edges())
# em palavras. n: quantas linhas do programa mostrar
func texto(n:=8)->String:
	mu.lock();var L=uso.slice(0,n);var v=vel;var g=gpu;mu.unlock();if L.is_empty():return ""
	var s=", ".join(L.map(func(e):return "%s %d%%"%[e[1],roundi(e[0])]))
	if no!="":s+="; "+no
	if v.size():s+="; núcleos em "+" ".join(v.map(func(x):return ("%.1f"%x).replace(".",",")))+" GHz"
	if g.size():s+="; placa "+g[0].replace(" ","")+(" a %d MHz"%int(int(g[1])/1e6) if g.size()>1 else "")
	return s
