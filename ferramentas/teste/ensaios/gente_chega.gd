extends "res://ens_base.gd"
# chegam oito pessoas de uma vez, cada uma com um cabelo: quanto o quadro segura?
var ids=[];var n0=0
func anda()->void:
	var t=J.rd.ms()
	for i in ids.size():J.gt.lugares([[ids[i],[t,J.pos.x-6+i*1.6,J.M.alt(J.pos.x-6+i*1.6,J.pos.z+5),J.pos.z+5,PI,0.0,0,0,0,0,0,-100],0,null]])
func faz()->void:
	print("[e] AR ",Pessoa.AR.size()," folga ",J.folga_mem()," ram ",J.ramT," mem ",(Performance.get_monitor(Performance.MEMORY_STATIC)+Performance.get_monitor(Performance.RENDER_VIDEO_MEM_USED))/1048576.0)
	J.get_tree().process_frame.connect(anda);await s(2);var l=[]
	for r in 3:
		for i in 8:var id=900+r*8+i;ids.append(id);J.gt.quem({"id":id,"n":"T%d"%i,"s":i%4,"fe":i%2,"vi":[i%4,i%4,(i%8)+32*r,i%4,1,2]})
		var mx=0.0;var t=Time.get_ticks_usec()
		for i in 40:await J.get_tree().process_frame;var v=Time.get_ticks_usec();mx=maxf(mx,(v-t)/1000.0);t=v
		var ok=0;for id in ids:if J.gt.l.has(id) and J.gt.l[id].p:ok+=1
		l.append([mx,ok]);if r<2:for id in ids:J.gt.sai(id)
		if r<2:ids=[];await s(.5)
	print("[e] maior quadro ms e quantas apareceram ",l);cam(0.0,.25,8);await s(.5);await foto()
