class_name Mochila extends Control
# a janela de itens: a mochila de um lado; do outro o baú, uma caixa ou a mochila que alguém deixou cair. Aberta sozinha, tocar em um item mostra o que dá para fazer com ele. As mesmas regras do navegador
const AR=Color("ffe3ae");const TX=Color("fdf3e0");const CO=Color("f4744a")
var jogo;var ab:=false;var CX=null;var BQ:=0;var quanto:=20;var its:=[];var men=null;var cx:=Rect2();var diz:="";var tD:=0.0;var ap=null;var dr=null;var pE:=Vector2.ZERO
func ui()->Interface:return jogo.ui
func co()->Coleta:return jogo.co
func _init()->void:mouse_filter=Control.MOUSE_FILTER_IGNORE;visible=false
func abre()->void:
	if jogo.estado!="jogo" or jogo.carr:return
	if ab:fecha();return
	jogo.rd.manda({"a":"w"})
func abre_bau(q:int)->void:BQ=q;CX=null;og=false;mostra();jogo.som("bau")
func mostra()->void:cad=false;ab=true;men=null;dr=null;visible=true;jogo.vel=0;ui().joy=Vector2.ZERO;monta();ui().pai.queue_redraw();ui().med.queue_redraw()
func fecha()->void:
	if not ab:return
	ab=false;og=false;visible=false;men=null;dr=null;jogo.som("fechaJ");if CX:jogo.rd.manda({"a":"cf"})
	CX=null;ui().pai.queue_redraw();ui().med.queue_redraw()
# cadeado: o que está trancado não vai para o baú. cad: ligado, o toque tranca e destranca. A chave é a do servidor (servidor/cadeado.js): "madeira", "s:milho", "e12"
var cad:=false
func ch_cad(o:Dictionary)->String:return "e%d"%int(o.e.id) if o.get("e") else "s:"+str(o.m) if o.has("m") else str(o.get("k",""))
func preso(k:String)->bool:
	var l=jogo.J.get("cad");return l is Array and k in l
func troca_cad(k:String)->void:
	var v:=0 if preso(k) else 1;var l=jogo.J.get("cad");l=l.duplicate() if l is Array else [];if v:l.append(k)
	else:l.erase(k)
	jogo.J.cad=l;jogo.rd.manda({"a":"cad","k":k,"v":v});jogo.som("pega" if v else "fibra");monta()
# tem alguma coisa sem cadeado para o "Guardar tudo" levar? jb: no baú do barco só entram itens
func tem_guarda(jb:bool)->bool:
	var C=co();for k in Coleta.T.ITENS:if C.inv(k)>0 and not preso(k):return true
	if jb:return false
	var se=jogo.J.get("se");if se is Dictionary:for k in se:if int(Coleta.n1(se[k]))>0 and not preso("s:"+str(k)):return true
	var m=C.na_mao_e();for e in C.eq:if e!=m and not(e.on and Coleta.T.EQUIP[e.k].get("v")) and not preso("e%d"%int(e.id)):return true
	return false
# o servidor mostra o que há na caixa, no chão ou no baú do barco
func chega(d:Dictionary)->void:
	if d.get("x"):
		if ab and CX:CX=null;fecha()
		return
	if d.get("mo"):d.n="Chão";d.it={};d.erase("eq");d.erase("sm")
	d.eq=Coleta.eqs(d.get("eq"));if ab and CX==null:return
	var era=ab;CX=d;if era:monta()
	else:mostra();jogo.som("abreJ")
func so()->bool:return CX!=null and CX.n=="Chão"
func bs()->Dictionary:
	var l=jogo.J.get("bs");if l is Array:for b in l:if int(b[0])==BQ:return {"i":b[1],"s":b[2] if b.size()>2 and b[2] is Dictionary else {},"nv":int(Coleta.n1(b[3])) if b.size()>3 else 1}
	return {"i":{},"s":{},"nv":1}
# o baú de casa por nível (BAU_NV, em mundo.js): 20 quadrados no nível 1, mais 20 em cada um
const BAU_NV={2:[["tabua",30],["barra",10]],3:[["bordo",10],["barra",10],["barrao",5]],4:[["bordo",25],["aco",10],["r_meteoro",2]],5:[["bordo",50],["aco",20],["r_coracao",1]]}
func cabe_b()->int:return 20*maxi(1,bs().nv)
func usa_b()->int:return usados_(bs().i)+outro_e().size()
func cheio_b()->bool:return CX==null and usa_b()>=cabe_b()
var tNv:=0
func sobe_nivel()->void:
	var n:int=maxi(1,bs().nv)+1;if not BAU_NV.has(n):return
	if Time.get_ticks_msec()-tNv>6000:
		tNv=Time.get_ticks_msec();jogo.som("clique");fala("Nível %d, %d quadrados: %s. Toque de novo para subir."%[n,20*n,", ".join(PackedStringArray(BAU_NV[n].map(func(e):return Coleta.nome(e[0],e[1]))))]);tD=6.0;return
	tNv=0;jogo.rd.manda({"a":"bnv","b":BQ})
func outro()->Dictionary:return CX.it if CX else bs().i
func outro_e()->Array:return CX.eq if CX else be().filter(func(e):return e.b==BQ)
func be()->Array:
	var l=jogo.J.get("be");var r=Coleta.eqs(l);var bb=jogo.J.get("beb");if bb is Array:for i in mini(r.size(),bb.size()):r[i].b=int(bb[i])
	return r
static func soma(b:Dictionary)->int:
	var s=0;for k in b:s+=int(Coleta.n1(b[k]))
	return s
# ───────── os quadrados de cada lado
func casas_(q:Dictionary,l:int,tot:int,fer:Array)->Array:
	var v=[];for e in fer:v.append({"e":e,"l":l})
	for k in Coleta.T.ITENS:
		var n=int(Coleta.n1(q.get(k,0)))
		if tot==0:
			if n>0:v.append({"k":k,"n":n,"l":l})
			continue
		while n>0:v.append({"k":k,"n":mini(n,20),"l":l});n-=20
	return v
func sems(q,l:int)->Array:
	var v=[];if q is Dictionary:for k in Coleta.T.MUDA.keys()+Coleta.T.PLANTA.keys():if int(Coleta.n1(q.get(k,0)))>0:v.append({"m":k,"n":int(q[k]),"l":l})
	return v
static func nome_s(k:String,n:int)->String:return("%d %s de %s"%[n,"mudas" if n>1 else "muda",Coleta.T.MUDA[k]]) if Coleta.T.MUDA.has(k) else "%d %s de %s"%[n,"sementes" if n>1 else "semente",str(Coleta.T.PLANTA[k]).to_lower()]
const VES=[["cabeca","capacete","Capacete"],["corpo","colete","Armadura"],["maos","luvas","Luvas"],["escudo","escudo","Escudo"],["pernas","calca","Calça"],["pes","botas","Botas"]]
func defesa()->float:
	var f=co().F();var s=.87 if f.get("escudo") else 1.0;var P=Coleta.T.PROT;var rp=str(f.get("rp","")) if f.get("rp") else ""
	for i in P.size():var n=int(rp[i]) if rp.length()>i else(5 if f.get("armadura2") else 4 if f.get("armadura") else 1 if f.get("colete") else 0) if i==2 and rp=="" else 0;s*=float(P[i][n])
	return 1-s
# ───────── o desenho da janela: escolhe as colunas e o lado do quadrado para nada rolar
# "Organizar": os três jeitos do navegador (bauOg/ogL), com o baú aberto
const ORGANIZA=[["mochila","Guardar no lugar certo","Leva o que está na mochila para o baú que já tem aquilo."],["bau","Juntar iguais aqui","Traz dos outros baús tudo que este já tem."],["organiza","Separar tudo por tipo","Mexe em todos os baús da ilha: madeira em um, minério em outro, comida em outro."]]
var og:=false
func monta_og()->void:
	var u=ui();var w=minf(460.0,u.LW-16);var al:=84.0 if u.quebra(u.fr,ORGANIZA[2][2],13,w-100).size()>2 else 74.0;var h:=58.0+3*(al+8);cx=Rect2((u.LW-w)/2,maxf(4,(u.LH-h)/2),w,h);var x=cx.position.x+14;var y=cx.position.y+10
	its=[{"tp":"tit","r":Rect2(x,y,w-28,40),"t":"Organizar baús"},{"tp":"x","r":Rect2(cx.end.x-54,y,40,36),"f":func():og=false;jogo.som("clique");monta()}];y+=44
	for i in 3:
		var v:int=i+1;its.append({"tp":"og","r":Rect2(x,y,w-28,al),"i":ORGANIZA[i][0],"t":ORGANIZA[i][1],"s":ORGANIZA[i][2],"f":func():jogo.rd.manda({"a":"og","v":v,"b":BQ});jogo.som("pega");og=false;monta()});y+=al+8
	men=null;queue_redraw()
func abre_og()->void:og=true;jogo.som("abreJ");monta()
func monta()->void:
	if not ab:return
	var u=ui();var W=u.LW-12;var H=u.LH-12;var pe=W<H*.92;var g=5.0;var C=co();var so_=so();var f=C.F();its=[];if BQ!=0 and CX==null and not jogo.J.get("bs",[]).any(func(b):return int(b[0])==BQ):BQ=0
	var mE=C.na_mao_e();var ve=C.eq.filter(func(e):return e.on and Coleta.T.EQUIP[e.k].get("v"));var fer=C.eq.filter(func(e):return not e in ve and e!=mE);fer.sort_custom(func(a,b):return int(a.on)>int(b.on));var m=C.cabe();var inv=jogo.J.get("inv",{});var c=C.usados()
	var vM=casas_(inv,1,m,fer);var nM=maxi(vM.size(),m-(1 if mE and not f.get("mao") else 0));vM+=sems(jogo.J.get("se"),1);nM=maxi(nM,vM.size())
	var jb=CX!=null and CX.get("m")!=null;var vO=casas_(outro(),0,int(CX.m) if jb else 0 if CX else cabe_b(),outro_e())+sems(CX.get("sm") if CX else bs().s,0);var nO=0 if so_ else maxi(maxi(vO.size(),int(CX.m) if jb else 0 if CX else mini(cabe_b(),30)),5)
	var bai=H<=468;var pd=10.0 if pe else 14.0;var cab=38.0 if bai else 44.0;var PT=30.0;var qe=floorf(minf(44,(W-160)/4.6)) if pe else floorf(minf(44,(H-190)/3)) if bai else 56.0;var s0=lad_b(pe,bai);var bts=bot(jb)
	var rod=(s0+8+8+26+(44 if bts.size() else 0)) if pe else 62.0
	var fig:bool=not pe and not bai and qe*4+PT+33<=H-20-cab-rod and minf(W,1180.0)-pd*2-(qe*2+132+36)>=420;var ew=qe*2+132+36 if fig else qe*3+10+18;var lw=minf(W,620.0 if pe else 1180.0)-pd*2;var lh=H-20-cab-rod-(qe*2+g+16+8 if pe else 0.0);var MX=44.0 if so_ and bai else 50.0 if so_ else 62.0;var me=null
	for a in range(4,13):
		for b in([a] if pe else range(2,13)):
			if so_ and not pe and b>2:continue
			var ra=ceili(nM/float(a));var rb=ceili(nO/float(b)) if nO else 0;var s
			if pe:s=minf(minf(MX,(lw-18-(a-1)*g)/a),(lh-PT*(1 if so_ else 2)-26-(ra+rb-1)*g)/(ra+rb))
			elif so_:s=minf(minf(MX,(lw-ew-10-18-(a-1)*g)/a),(lh-PT-9-(ra-1)*g)/ra)
			else:s=minf(minf(MX,(lw-ew-20-36-(a-1)*g-(b-1)*g)/(a+b)),(lh-PT-9-(maxi(ra,rb)-1)*g)/maxi(ra,rb))
			var v=s-(ra+rb)*.01-(0.0 if pe else absi(ra-rb)*.05 if nO else absi(ra-3)*.05);if me==null or v>me[0]:me=[v,maxf(22,floorf(s*2)/2),a,b,ra,rb]
	var s=me[1];var wM=me[2]*s+(me[2]-1)*g+18;var wO=me[3]*s+(me[3]-1)*g+18 if nO else 0.0;var hM=PT+me[4]*(s+g)-g+9;var hO=PT+me[5]*(s+g)-g+9 if nO else 0.0
	var w=(lw if pe else maxf(ew+10+wM+(10+wO if nO else 0.0),560.0))+pd*2;w=minf(w,W);var hE=qe*4+PT+33 if fig else qe*3+g*2+PT+9;var hc=qe*2+g+16+8+hM+(8+hO if nO else 0.0) if pe else maxf(hE,maxf(hM,hO));var h=20+cab+hc+rod;var ex=0.0;cx=Rect2((u.LW-w)/2,maxf(4,(u.LH-h)/2),w,h);var x=cx.position.x+pd;var y=cx.position.y+10;var L=w-pd*2
	its.append({"tp":"tit","r":Rect2(x,y,L,cab),"t":"Mochila" if so_ else CX.n if CX else "Baú"});its.append({"tp":"x","r":Rect2(cx.end.x-pd-40,y,40,36),"f":fecha});its.append({"tp":"cdb","r":Rect2(cx.end.x-pd-(88.0 if so_ else 212.0),y,40,36),"f":func():cad=not cad;men=null;jogo.som("clique");monta()})
	if not so_:
		for i in 3:its.append({"tp":"q","t":str([1,5,20][i]),"on":quanto==[1,5,20][i],"r":Rect2(cx.end.x-pd-40-10-(3-i)*40,y+2,38,32),"f":func():quanto=[1,5,20][i];jogo.som("clique");monta()})
	# Organizar, no alto da janela (só no baú da ilha com dois ou mais)
	if not so_ and CX==null and jogo.J.get("bs",[]).size()>=2:
		var fim:float=cx.end.x-pd-220.0;var cheio:float=u.larg(u.fb,"Organizar",13)+36;var lb:=cheio if fim-cheio>=x+2+u.larg(u.ft,"Baú",23)+10 else 34.0
		its.append({"tp":"ogb","r":Rect2(fim-lb,y+3,lb,30),"t":lb>34,"f":abre_og})
	y+=cab
	# o que está vestido e o que está na mão
	var rE=Rect2(x,y,L,qe*2+g+16) if pe else Rect2(x,y,ew,hc);its.append({"tp":"pnE","r":rE});var bx=rE.end.x-8-(qe*3+g*2) if pe else x+9;var by=y+8 if pe else y+PT
	for i in 6:
		var e=null;for z in ve:if Coleta.fam(z)==VES[i][0]:e=z
		its.append({"tp":"ve","r":Rect2(x+9+(i%2)*(qe+132+18),by+(i/2)*(qe+8),qe,qe) if fig else Rect2(bx+(i%3)*(qe+g),by+(i/3)*(qe+g),qe,qe),"e":e,"i":VES[i][1],"d":VES[i]})
	# a foto: no meio das peças quando há altura; em pé, do lado esquerdo
	var lf:=minf(86.0,bx-x-8-g-90) if pe else 0.0
	if fig:its.append({"tp":"foto","r":Rect2(x+9+qe+9,by,132,qe*3+16)})
	elif pe and lf>=60:its.append({"tp":"foto","r":Rect2(x+8,y+8,lf,qe*2+g),"d":"%d%%"%roundi(defesa()*100)})
	else:lf=0.0
	its.append({"tp":"mao","r":Rect2(x+8+(lf+g if lf>0 else 0.0),y+8,bx-x-8-g-(lf+g if lf>0 else 0.0),qe*2+g) if pe else Rect2(x+9,by+3*(qe+8),ew-18,qe) if fig else Rect2(x+9,by+2*(qe+g),qe*3+g*2,qe),"e":mE,"pe":pe})
	if not pe:its.append({"tp":"rot","r":Rect2(x+9,y,ew-18,PT),"t":"Equipado","d":"%d%%"%roundi(defesa()*100)})
	if pe:y+=qe*2+g+16+8
	else:x+=ew+10
	var pn=func(px,py,pw,ph,l,t,d,v,n,cols,ch):
		its.append({"tp":"pn","r":Rect2(px,py,pw,ph),"l":l,"t":t,"d":d,"ch":ch,"e":clampf(c/float(m),0,1) if l else -1.0});var gx=px+(pw-(cols*(s+g)-g))/2
		for i in maxi(n,v.size()):
			var r=Rect2(gx+(i%cols)*(s+g),py+PT+(i/cols)*(s+g),s,s);if i<v.size():var o=v[i];o.tp="it";o.r=r;its.append(o)
			else:its.append({"tp":"vz","r":r})
	pn.call(x,y,L if pe else cx.end.x-pd-x-(10+wO if nO else 0.0),hM if pe else hc,1,"Mochila","%d de %d lugares"%[c,m],vM,nM,me[2],c>=m)
	if nO:
		var ox=x if pe else cx.end.x-pd-wO;var oy=y+hM+8 if pe else y;var sb=soma(outro());var t="Baú · %d de %d"%[usados_(outro()),int(CX.m)] if jb else ("Caixa" if CX.n=="Caixa" else "Mochila caída") if CX else nome_b()+" nível %d"%maxi(1,bs().nv);var cont="" if CX else "%d de %d"%[usa_b(),cabe_b()];pn.call(ox,oy,L if pe else wO,hO if pe else hc,0,t,cont,vO,ceili(maxf(nO,1)/float(me[3]))*me[3],me[3],cheio_b())
	# a barra, a dica e os botões
	x=cx.position.x+pd;y=cx.end.y-rod-2;var wb=s0*5+g*4+8;var bb=Rect2(cx.get_center().x-wb/2 if pe else x,y+(4 if pe else 5),wb,s0+8);its.append({"tp":"bb","r":bb});for i in 5:its.append({"tp":"sl","i":i,"r":Rect2(bb.position.x+4+i*(s0+g),bb.position.y+4,s0,s0)})
	var bw=0.0;for b in bts:bw+=u.larg(u.fb,b.t,14)+34
	var by_=bb.end.y+26+4 if pe else y+10;var bx_=cx.get_center().x-(bw-10)/2 if pe else cx.end.x-pd-bw+10;for b in bts:var z=u.larg(u.fb,b.t,14)+24;its.append({"tp":"bt","t":b.t,"on":b.on,"fo":b.fo,"f":b.f,"r":Rect2(bx_,by_,z,38)});bx_+=z+10
	if og and CX==null:monta_og();return
	its.append({"tp":"dz","r":Rect2(x,bb.end.y+3,L,24) if pe else Rect2(bb.end.x+12,y+4,cx.end.x-pd-bw-bb.end.x-20,54)});if men and op(men).is_empty():men=null
	queue_redraw()
	for o in its:
		if o.tp=="foto":
			if rt==null:rt=Retrato.new();rt.jogo=jogo;add_child(rt)
			rt.pinta(int(o.r.size.x*u.esc),int(o.r.size.y*u.esc));break
var rt:Retrato=null
func lad_b(pe:bool,bai:bool)->float:return minf(46,(ui().LW-78)/5.0) if pe else 42.0 if bai else 46.0
func usados_(q:Dictionary)->int:
	var s=0;for k in q:s+=ceili(Coleta.n1(q[k])/20.0)
	return s
func nome_b()->String:
	var l=jogo.J.get("bs",[]);if l.size()<2:return "Baú"
	for i in l.size():if int(l[i][0])==BQ:return "Baú %d"%(i+1)
	return "Baú"
func bot(jb:bool)->Array:
	var l=[];if so():return l
	var o=outro();var C=co();var ch=C.usados()>=C.cabe();var cb=false;for k in o:if int(Coleta.n1(o[k]))>0 and Coleta.T.ITENS.has(k) and C.cabe_mais(k)>0:cb=true
	cb=cb or outro_e().size()>0 and not ch or CX!=null and CX.get("sm")!=null;var tem=tem_guarda(jb)
	if CX==null or jb:l.append({"t":"Guardar tudo","fo":true,"on":tem and(CX!=null or not cheio_b()),"f":func():jogo.rd.manda({"a":"gj"} if jb else {"a":"g","b":BQ,"t":1});jogo.som("pega")})
	if CX==null:l.append({"t":"Pegar comida","fo":false,"on":cb and(o.get("coco") or o.get("fruta") or o.get("assada")),"f":func():jogo.rd.manda({"a":"r","b":BQ});jogo.som("pega")})
	if CX==null and BAU_NV.has(maxi(1,bs().nv)+1):l.append({"t":"Nível %d"%(maxi(1,bs().nv)+1),"fo":false,"on":true,"f":sobe_nivel})
	if CX!=null:l.append({"t":"Pegar o que couber","fo":not jb,"on":cb,"f":func():jogo.rd.manda({"a":"ct"});jogo.som("pega")})
	return l
func dica()->String:
	if tD>0:return diz
	if cad:return "Toque no que você quer trancar ou destrancar. O que tem cadeado não vai para o baú."
	if so():
		var cj=Coleta.conjunto(co().F());return (Coleta.CONJ[cj]+". " if cj!="" else "")+"Toque em um item para ver o que dá para fazer. Para jogar no chão, arraste para fora."
	if cheio_b():return "Este baú está cheio. Suba o nível dele ou use outro."
	return "Toque para passar de um lado para o outro." if CX==null else "Toque para usar. Arraste para guardar ou largar."
func fala(t:String)->void:diz=t;tD=2.6;queue_redraw()
func _process(dt:float)->void:
	if not ab:return
	if tD>0:tD-=dt;if tD<=0:queue_redraw()
# ───────── desenhar
func _draw()->void:
	if not ab:return
	var u=ui();draw_rect(Rect2(0,0,u.LW*u.esc,u.LH*u.esc),Color("04202c",.42));u.caixa(self,cx,Color("06303f",.94),22,Color(1,1,1,.17))
	for o in its:
		var r:Rect2=o.r;var c=r.get_center()
		match o.tp:
			"tit":u.texto(self,u.ft,r.position+Vector2(2,24),o.t,23,AR)
			"x":u.caixa(self,r,Color(1,1,1,.13),10);u.poe_ico(self,"fechar",Rect2(c-Vector2(9,9),Vector2(18,18)))
			"cdb":u.caixa(self,r,AR if cad else Color(1,1,1,.13),10);u.poe_ico(self,"trancado",Rect2(c-Vector2(11,11),Vector2(22,22)))
			"q":u.caixa(self,r,AR if o.on else Color(1,1,1,.11),9);u.texto(self,u.fb,c+Vector2(-u.larg(u.fb,o.t,15)/2,5.5),o.t,15,Color("2b1606") if o.on else TX)
			"pnE":u.caixa(self,r,Color("124e60"),17,Color("ffd35c",.32),1.5)
			"rot":u.texto(self,u.ft,r.position+Vector2(0,21),o.t,17,AR);var z=u.larg(u.fb,o.d,13)+30;u.caixa(self,Rect2(r.end.x-z,r.position.y+5,z,21),Color("00161f",.45),10);u.poe_ico(self,"escudo",Rect2(r.end.x-z+5,r.position.y+7.5,16,16));u.texto(self,u.fb,Vector2(r.end.x-z+23,r.position.y+20),o.d,13,AR)
			"pn":
				var al=dr!=null and dr.has("l") and dr.l!=o.l and r.has_point(pE) or cad and o.l==1;u.caixa(self,r,Color(1,1,1,.14 if al else .07),15,AR if al else Color(0,0,0,0),2);u.texto(self,u.ft,r.position+Vector2(9,21),o.t,17,Color("ff9d7a") if o.ch and not o.l else AR);u.texto(self,u.fb,Vector2(r.end.x-9-u.larg(u.fb,o.d,13),r.position.y+20),o.d,13,Color("ffb4a1") if o.ch else TX)
				if o.e>=0:u.caixa(self,Rect2(r.position.x+9,r.position.y+26,r.size.x-18,3),Color(1,1,1,.14),1.5);if o.e>.01:u.caixa(self,Rect2(r.position.x+9,r.position.y+26,(r.size.x-18)*o.e,3),CO if o.ch else Color("5fd0e6"),1.5)
			"vz":u.caixa(self,r,Color("00161f",.28),r.size.x*.21)
			"ogb":u.caixa(self,r,CO,9);u.poe_ico(self,"organiza",Rect2(r.position.x+8,c.y-9,18,18));if o.t:u.texto(self,u.fb,Vector2(r.position.x+29,c.y+5),"Organizar",13,TX)
			"og":
				u.caixa(self,r,Color(1,1,1,.09),16);u.poe_ico(self,o.i,Rect2(r.position.x+13,c.y-18,36,36));u.texto(self,u.fb,Vector2(r.position.x+62,r.position.y+25),o.t,17,AR)
				var l=u.quebra(u.fr,o.s,13,r.size.x-72).slice(0,3);for i in l.size():u.texto(self,u.fr,Vector2(r.position.x+62,r.position.y+43+i*14),l[i],13,TX)
			"it":quad(o,r)
			"ve":
				if o.e:quad({"e":o.e,"l":1,"v":1},r)
				else:u.caixa(self,r,Color("00161f",.30),r.size.x*.21,Color(1,1,1,.12),1.5);var k=r.size.x*.66;u.poe_ico(self,o.i,Rect2(c-Vector2(k,k)/2,Vector2(k,k)),.28)
			"mao":mao(o,r)
			"foto":
				u.caixa(self,r,Color("0e4a5b"),13,Color(1,1,1,.18),1.5)
				if rt:draw_texture_rect(rt.get_texture(),Rect2(r.position*u.esc,r.size*u.esc),false)
				if o.has("d"):var z=u.larg(u.fb,o.d,11)+22;u.caixa(self,Rect2(r.position.x+4,r.position.y+4,z,17),Color("00161f",.65),8);u.poe_ico(self,"escudo",Rect2(r.position.x+7,r.position.y+6,13,13));u.texto(self,u.fb,Vector2(r.position.x+21,r.position.y+16.5),o.d,11,Color("ffe3ae"))
			"bb":u.caixa(self,r,Color("00161f",.36),17)
			"sl":var k=co().BAR[o.i];u.pinta_sl(self,r,k,o.i,k!=null and k!="" and co().segura(k));if dr and r.has_point(pE):u.caixa(self,r,Color(0,0,0,0),r.size.x*.27,AR,3)
			"bt":u.caixa(self,r,(CO if o.fo else Color(1,1,1,.14)) if o.on else Color(1,1,1,.07),12);u.texto(self,u.fb,c+Vector2(-u.larg(u.fb,o.t,14)/2,5),o.t,14,Color(TX,1.0 if o.on else .45))
			"dz":
				var fs:=13;var lp:=16.0;var l=u.quebra(u.fr,dica(),fs,r.size.x);if l.size()>3 and r.size.y>40:fs=11;lp=13.0;l=u.quebra(u.fr,dica(),fs,r.size.x)
				l=l.slice(0,4 if r.size.y>40 else 1 if r.size.x>400 else 2);var pe=r.size.y<40;for i in l.size():u.texto(self,u.fr,Vector2(c.x-u.larg(u.fr,l[i],fs)/2 if pe else r.position.x,(r.position.y+12+i*14) if pe else c.y+4.5-(l.size()-1)*lp/2+i*lp),l[i],fs,Color(TX,.9))
	if men:pinta_men()
	if dr:var k=54.0;var r=Rect2(pE-Vector2(k,k)/2,Vector2(k,k));u.caixa(self,r,Color("0c4557"),14,AR,2);u.poe_ico(self,ico(dr),r.grow(-9))
func ico(o:Dictionary)->String:return Coleta.ico_e(o.e) if o.get("e") else("m"+o.m if Coleta.T.MUDA.has(o.m) else o.m) if o.has("m") else str(o.get("k",""))
func quad(o:Dictionary,r:Rect2)->void:
	var u=ui();var s=r.size.x;var ra=s*.21;var ap_=dr!=null and dr.get("o")==o;var esc=men!=null and mesmo(men,o);var c=r.get_center();var k=s*.68
	if o.get("e"):
		var e=o.e;var cor=[Color("ffcf6b"),Color("7fe07a"),Color("5fbcff")][clampi(e.r,0,2)];var bom=Coleta.inteiro(e);u.caixa(self,r,Color(cor,.22),ra,Color("ff6b4a") if not bom else Color(cor,.62),1.5);u.poe_ico(self,ico(o),Rect2(c-Vector2(k,k)/2,Vector2(k,k)),1.0 if bom and not ap_ else .42)
		if o.l==1 and e.on and not o.get("v"):draw_circle((r.position+Vector2(9,9))*u.esc,5.2*u.esc,Color("2b1606"));draw_circle((r.position+Vector2(9,9))*u.esc,4*u.esc,Color("ffcf6b"))
		if e.u>=0:u.barra_uso(self,r,e)
		var bq=Coleta.bn_q(e.get("bn"));if bq:var tq="★";u.texto(self,u.fb,Vector2(r.end.x-3-u.larg(u.fb,tq,13),r.position.y+(25 if e.m else 13)),tq,13,Color(Coleta.BN_COR[bq]))
		if e.m:var t="+%d"%e.m;u.texto(self,u.fb,Vector2(r.end.x-4-u.larg(u.fb,t,12),r.position.y+13),t,12,Color(["ffffff","ffffff","8fc7ff","7ff0d2","dba6ff","ffd84d"][mini(5,e.m)]))
	else:
		u.caixa(self,r,Color("7bc96a",.32) if o.has("m") else Color(1,1,1,.15),ra);u.poe_ico(self,ico(o),Rect2(c-Vector2(k,k)/2,Vector2(k,k)),.35 if ap_ else 1.0);var t="%dk"%(o.n/1000) if o.n>9999 else str(o.n);var z=clampf(s*.27,11,15);var w=u.larg(u.fb,t,z)+7;u.caixa(self,Rect2(r.end.x-2-w,r.end.y-3-z*1.15,w,z*1.15),Color("031d27",.65),5);u.texto(self,u.fb,Vector2(r.end.x-2-w+3.5,r.end.y-3-z*.24),t,z,Color.WHITE)
	if o.l==1 and preso(ch_cad(o)):var z2=s*.44;var q2=Rect2(r.position.x+1,r.end.y-z2-1,z2,z2);u.caixa(self,q2,Color("031d27",.8),5);u.poe_ico(self,"trancado",q2.grow(-1.5))
	if esc:u.caixa(self,r.grow(1),Color(0,0,0,0),ra+1,Color("ffcf6b"),3)
func mao(o:Dictionary,r:Rect2)->void:
	var u=ui();var c=r.get_center();var e=o.e;var C=co();var w=C.esp if C.esp!="" else C.arma();var t=Coleta.nome_e(e) if e else "Mãos livres";var d=dano(w)
	var fl_=int(Coleta.n1(jogo.J.get("fl",0)));var t2="Dano 48 · %d flecha%s"%[fl_,"" if fl_==1 else "s"] if w=="arco" else "Para pescar" if w=="vara" else "Dano %d"%d;u.caixa(self,r,Color(1,1,1,.10),10,Color("ffcf6b") if e else Color(1,1,1,.16),2 if e else 1.5);var k=minf(r.size.y,r.size.x)*(.5 if o.pe else .8);var i=Coleta.ico_e(e) if e else "mao"
	if o.pe:
		var l=u.quebra(u.fb,t,12,r.size.x-8).slice(0,2);var h=k+l.size()*13+13;var y=c.y-h/2;u.poe_ico(self,i,Rect2(c.x-k/2,y,k,k));y+=k+10
		for q in l:u.texto(self,u.fb,Vector2(c.x-u.larg(u.fb,q,12)/2,y),q,12,Color("ffe9bd"));y+=13
		u.texto(self,u.fr,Vector2(c.x-u.larg(u.fr,t2,11)/2,y),t2,11,TX)
	else:
		u.poe_ico(self,i,Rect2(r.position.x+5,c.y-k/2,k,k));var x=r.position.x+k+11;var l=u.quebra(u.fb,t,12.5,r.end.x-x-4).slice(0,2);var y=c.y-(l.size()*13+12)/2.0+(7 if e and e.u>=0 else 10);for q in l:u.texto(self,u.fb,Vector2(x,y),q,12.5,Color("ffe9bd"));y+=13
		u.texto(self,u.fr,Vector2(x,y),t2,11.5,TX)
	if e and e.u>=0:var b=Rect2(r.position.x+9,r.end.y-6,r.size.x-18,3);var p=clampf(e.u/maxf(1,Coleta.dur(e.k,e.r)),0,1);u.caixa(self,b,Color("00161f",.7),2);u.caixa(self,Rect2(b.position,Vector2(maxf(4,b.size.x*p),4)),Color("8fe06a") if p>.5 else Color("ffcf4a") if p>.2 else Color("ff6b4a"),2)
func dano(w:String)->int:
	var f=co().F();if w=="especial":return roundi(Coleta.T.ESPEC.get(str(f.get("especial")),{"d":[60,36]}).d[0]*(1.0+Coleta.bn_v(f,"especial","d")/100.0))
	if w in["arco","vara"]:return 48
	return roundi((95 if w=="espada" and f.get("espada2") else 30 if w=="machado" and f.get("machado2") else int(Coleta.T.DANO[w][0]))*(1.0+Coleta.bn_v(f,w,"d")/100.0))
# ───────── o quadro com o que dá para fazer com o item
static func mesmo(a:Dictionary,b:Dictionary)->bool:return a.get("k")==b.get("k") and a.get("m")==b.get("m") and(a.e.id==b.e.id if a.get("e") and b.get("e") else not a.get("e") and not b.get("e")) and a.l==b.l
func raro(o:Dictionary)->bool:return (o.e.r>1 or Coleta.T.ESPEC.has(o.e.k)) if o.get("e") else str(o.get("k","")).begins_with("r_")
# [título, detalhe, [[ação, texto, liberada, forte]…]]
func op(o:Dictionary)->Array:
	var r=op_(o);if r.size()>2 and not o.get("cf"):r[2]=r[2]+[["cad","Tirar o cadeado" if preso(ch_cad(o)) else "Pôr cadeado",true,false]]
	return r
func op_(o:Dictionary)->Array:
	var C=co();var J=jogo.J;var bar=func(k):return [["ba","Pôr na barra",true,false]] if not k in C.BAR and C.BAR.any(func(b):return b==null or b=="") else []
	if o.get("cf"):return [Coleta.nome_e(o.e) if o.get("e") else Coleta.nome(o.k,o.n),"Jogar um item raro? Vai para o chão: qualquer um pode pegar, e o mar leva em 10 minutos.",[["sim","Jogar fora mesmo assim",true,false],["nao","Ficar com ele",true,true]]]
	if o.has("m"):
		var n=int(Coleta.n1(J.get("se",{}).get(o.m,0)));if n<=0:return []
		var mu=Coleta.T.MUDA.has(o.m);return ["Muda de "+Coleta.T.MUDA[o.m] if mu else "Semente de "+str(Coleta.T.PLANTA[o.m]).to_lower(),"Você tem %d"%n,[["j1","Jogar 1 fora" if n>1 else "Jogar fora",true,false]]+([["jt","Jogar tudo fora",true,false]] if n>1 else [])]
	if o.get("e"):
		var e=null;for q in C.eq:if q.id==o.e.id:e=q
		if e==null:return []
		o.e=e;var bom=Coleta.inteiro(e);var f=Coleta.fam(e);var v=Coleta.T.EQUIP[e.k].get("v");var l
		if v:l=[["eu","Desequipar" if e.on else "Equipar",bom or e.on,true]]
		elif f=="cantil":l=[["mo","Beber",C.conta("cantil")>0,true]]
		elif f=="corda":l=[]
		else:l=[["sm","Desequipar",true,true]] if e.on and C.segura(f) else [["mo","Equipar",bom,true]]
		return [Coleta.nome_e(e),Coleta.usos(e)+("" if bom else ": conserte na bigorna")+("" if Coleta.bn_q(e.get("bn"))==0 else ". "+Coleta.bn_t(e.bn)),l+([] if v or not f in Coleta.T.FERRA else bar.call(f))+[["ed","Jogar fora",true,false]]]
	var n=C.inv(o.k);if n<=0:return []
	if o.k.begins_with("m_"):var k_=o.k;return [Coleta.maiusc(Coleta.T.nome.get(k_,k_)),"Você tem %d"%n+("" if jogo.ui.em_casa() else ". Coloque na sua ilha"),[["po","Colocar",jogo.ui.em_casa(),true]]+bar.call(k_)+[["j1","Jogar 1 fora" if n>1 else "Jogar fora",true,false]]+([["jt","Jogar tudo fora",true,false]] if n>1 else [])]
	var c=Coleta.T.COME.get(o.k);var cru=Coleta.T.CRU.has(o.k);var t=Coleta.maiusc(Coleta.nome(o.k,n).get_slice(" ",1)+Coleta.nome(o.k,n).substr(str(n).length()+1+Coleta.nome(o.k,n).get_slice(" ",1).length()));var d="Você tem %d"%n;var l=[]
	if cru:d+=". Asse antes de comer"
	elif c:
		var p=[];if c.f>0:p.append("+%d de comida"%c.f)
		if c.s>0:p.append("+%d de água"%c.s)
		d+=". "+", ".join(p);l.append(["co","Beber" if c.s>c.f else "Comer",(jogo.sede if c.s>c.f else jogo.fome)<=97 or c.v>=Coleta.T.CURA and jogo.hp<C.vida_max(),true]);l+=bar.call(o.k)
	return [t,d,l+[["j1","Jogar 1 fora" if n>1 else "Jogar fora",true,false]]+([["jt","Jogar tudo fora",true,false]] if n>1 else [])]
var menR:=Rect2();var menB:=[]
func pinta_men()->void:
	var u=ui();var o=op(men);if o.is_empty():men=null;return
	var w=236.0;var bai=u.LH<=480;var hb=36.0 if bai else 42.0;var l=u.quebra(u.fr,o[1],13,w-22-44);var hT=maxf(36,20+l.size()*16);var h=11+hT+7+o[2].size()*(hb+6)+5;var b=Rect2(cx.get_center(),Vector2.ZERO)
	for q in its:if q.tp in["it","ve","mao"] and q.get("e",q.get("k"))!=null and mesmo(men,{"k":q.get("k"),"m":q.get("m"),"e":q.get("e"),"l":q.get("l",1)} if q.tp!="it" or q.has("k") or q.has("e") else q):b=q.r;break
	var em=b.end.y+6+h<cx.end.y-4;var ci=b.position.y-h-6>cx.position.y+4;var x=b.get_center().x-w/2 if em or ci else b.position.x-w-8 if b.position.x-w-8>cx.position.x+4 else b.end.x+8;var y=b.end.y+6 if em else b.position.y-h-6 if ci else b.get_center().y-h/2
	menR=Rect2(clampf(x,cx.position.x+6,maxf(cx.position.x+6,cx.end.x-w-6)),clampf(y,6,maxf(6,u.LH-h-6)),w,h);u.caixa(self,menR,Color("0a4254"),16,Color("ffcf6b"),2);u.poe_ico(self,ico(men),Rect2(menR.position+Vector2(11,11),Vector2(34,34)));var tx=o[0];var z=16.0;while u.larg(u.fb,tx,z)>w-66 and z>11:z-=.5
	u.texto(self,u.fb,menR.position+Vector2(55,25),tx,z,AR);for i in l.size():u.texto(self,u.fr,menR.position+Vector2(55,41+i*16),l[i],13,TX)
	menB=[];var yb=menR.position.y+11+hT+7;for a in o[2]:
		var r=Rect2(menR.position.x+11,yb,w-22,hb);menB.append([r,a]);u.caixa(self,r,(CO if a[3] else Color(1,1,1,.14)) if a[2] else Color(1,1,1,.06),12);u.texto(self,u.fb,r.get_center()+Vector2(-u.larg(u.fb,a[1],15.5)/2,5.5),a[1],15.5,Color(TX,1.0 if a[2] else .4));yb+=hb+6
func escolhe(a:String)->void:
	var o=men;var C=co();var e=o.get("e");var k=Coleta.fam(e) if e else o.get("k","")
	if a=="nao":men=null;queue_redraw();return
	if a=="sim":
		a=o.cf;o.erase("cf");if a=="jq":larga(o);men=null;queue_redraw();return
	elif a in["j1","jt","ed"] and raro(o):o.cf=a;jogo.som("alerta");queue_redraw();return
	match a:
		"cad":men=null;troca_cad(ch_cad(o));return
		"co":C.come(k)
		"po":fecha();jogo.rg.faz(["po",k]);return
		"ba":
			for i in 5:if C.BAR[i]==null or C.BAR[i]=="":C.BAR[i]=k;C.NAB[k]=1;C.guarda();jogo.som("pega");break
			men=null
		"j1","jt":
			var n=1 if a=="j1" else 9999;if o.has("m"):jogo.rd.manda({"a":"sfo","k":o.m,"n":n})
			else:jogo.rd.manda({"a":"cd","k":k,"n":n})
			jogo.som("fibra");if a=="jt":men=null
		"ed":jogo.rd.manda({"a":"ed","id":e.id});jogo.som("fibra");men=null
		"eu":move_e(e,1);men=null
		"sm":C.solta_mao();men=null
		"mo":
			if not e.on:jogo.rd.manda({"a":"eu","id":e.id});jogo.som("pega")
			if not C.segura(k):
				if e.on or C.F().get(k):C.pega_fer(k)
				elif k in["arco","vara"]:C.esp=k
				else:C.esp="";C.MAO=k;C.guarda()
			men=null
	monta()
func larga(o:Dictionary)->void:
	if o.get("e"):jogo.rd.manda({"a":"ed","id":o.e.id})
	elif o.has("m"):jogo.rd.manda({"a":"sfo","k":o.m,"n":9999})
	else:jogo.rd.manda({"a":"cd","k":o.k,"n":quanto})
	jogo.som("fibra")
# tocar em um equipamento: pega do outro lado, veste, tira do corpo ou põe na mão
func move_e(e:Dictionary,l:int)->void:
	var R=jogo.rd;if l==0:R.manda({"a":"ep","id":e.id} if CX else {"a":"em","id":e.id,"d":0,"b":BQ});jogo.som("pega");return
	var v=Coleta.T.EQUIP[e.k].get("v");if CX==null and not(e.on and v):R.manda({"a":"em","id":e.id,"d":1,"b":BQ});jogo.som("pega");return
	if not Coleta.inteiro(e):jogo.som("erro");fala(Coleta.T.OBRAS[e.k].n+" "+Coleta.usos(e)+": conserte na bigorna.");return
	if not e.on or v:R.manda({"a":"eu","id":e.id});jogo.som("pega");return
	var f=Coleta.fam(e);if not f in["cantil","corda"] and not co().segura(f):co().pega_fer(f)
func move_i(o:Dictionary)->void:
	var C=co();if o.l==0 and C.cabe_mais(o.k)<=0:jogo.som("erro");fala("Mochila cheia");return
	if o.l==1 and cheio_b() and int(Coleta.n1(outro().get(o.k,0)))%20==0:jogo.som("erro");fala("Baú cheio");return
	jogo.rd.manda({"a":"cm","k":o.k,"d":o.l,"n":quanto} if CX else {"a":"mv","k":o.k,"d":o.l,"n":quanto,"b":BQ});jogo.som("pega")
# ───────── o dedo
func acha(p:Vector2):
	for i in range(its.size()-1,-1,-1):if its[i].tp in["x","q","it","ve","mao","sl","bt","ogb","og","cdb"] and its[i].r.has_point(p):return its[i]
	return null
func desce(p:Vector2)->void:
	pE=p;ap={"p":p,"o":acha(p),"men":men!=null};if men:
		if menR.has_point(p):ap.o=null;ap.m=true;return
		men=null;queue_redraw()
func move(p:Vector2)->void:
	pE=p;if ap==null or ap.get("m"):return
	if dr==null and not cad and ap.o!=null and ap.p.distance_to(p)>8:
		var o=ap.o;if o.tp=="it" or o.tp in["ve","mao"] and o.e:dr={"o":o,"k":o.get("k",""),"l":o.get("l",1),"v":o.tp=="ve","mo":o.tp=="mao"};if o.get("e"):dr.e=o.e
		if o.tp=="it" and o.has("m"):dr.m=o.m
		if o.tp=="sl" and co().BAR[o.i]:dr={"o":o,"k":co().BAR[o.i],"bar":o.i}
	if dr:queue_redraw()
func sobe(p:Vector2)->void:
	var a=ap;ap=null;if a==null:return
	if dr:var d=dr;dr=null;solta_(d,p);monta();return
	if a.get("m"):
		for b in menB:if b[0].has_point(p) and b[1][2]:escolhe(b[1][0]);return
		return
	var o=a.o;if o==null:
		if not cx.grow(6).has_point(p):fecha()
		return
	if not o.r.grow(4).has_point(p):return
	if cad and o.tp in["it","ve","mao"]:
		if o.tp=="it" and o.l==1:troca_cad(ch_cad(o))
		return
	match o.tp:
		"x","q","ogb","og","cdb":o.f.call()
		"bt":if o.on:o.f.call()
		"sl":var k=co().BAR[o.i];if k:fala(("Ferramenta" if k in Coleta.T.FERRA else Coleta.nome(k,co().inv(k)))+": arraste para fora para tirar da barra")
		"ve","mao":
			if o.e:
				if so() and o.tp=="mao":men={"e":o.e,"l":1}
				elif o.tp=="ve":move_e(o.e,1)
				queue_redraw()
			elif o.tp=="ve":
				var m=null;for e in co().eq:if Coleta.fam(e)==o.d[0] and Coleta.inteiro(e) and(m==null or int(Coleta.T.EQUIP[e.k].get("nv",0))*10+e.r>int(Coleta.T.EQUIP[m.k].get("nv",0))*10+m.r):m=e
				if m:jogo.rd.manda({"a":"eu","id":m.id});jogo.som("pega")
				else:jogo.som("erro");fala(o.d[2]+": faça na página Criar.")
			else:fala("Toque em uma arma da mochila e escolha Equipar.")
		"it":
			if so() and o.l==1:
				men={"l":1}
				for k in["k","e","m","n"]:
					if o.has(k):men[k]=o[k]
			elif o.has("m"):
				if CX and o.l==0:jogo.rd.manda({"a":"sfp","k":o.m});jogo.som("fibra")
				elif CX==null:jogo.rd.manda({"a":"ms","k":o.m,"d":o.l,"n":quanto,"b":BQ});jogo.som("fibra")
			elif o.get("e"):move_e(o.e,o.l)
			else:move_i(o)
			if men:jogo.som("clique");queue_redraw()
func solta_(d:Dictionary,p:Vector2)->void:
	var C=co();var bk=Coleta.fam(d.e) if d.get("e") else d.k;var s=-1;for o in its:if o.tp=="sl" and o.r.has_point(p):s=o.i
	if s>=0:
		if d.has("m") or d.get("e") and not bk in Coleta.T.FERRA:return
		var j=C.BAR.find(bk);if j>=0:C.BAR[j]=C.BAR[s] if C.BAR[s] else ""
		C.BAR[s]=bk;C.NAB[bk]=1;C.guarda();if d.get("e") and d.get("l")==0:move_e(d.e,0)
		jogo.som("pega");C.arruma();return
	if d.has("bar"):C.BAR[d.bar]="";C.guarda();jogo.som("fibra");C.arruma();return
	var q=-1;for o in its:if o.tp=="pn" and o.r.has_point(p):q=o.l
	var fora=not cx.has_point(p);var noV=false;for o in its:if o.tp=="pnE" and o.r.has_point(p):noV=true
	if d.has("m"):
		if d.l==1 and(fora or q==0 and CX):larga(d)
		elif d.l==0 and q==1:jogo.rd.manda({"a":"sfp","k":d.m} if CX else {"a":"ms","k":d.m,"d":0,"n":quanto,"b":BQ})
		elif q==0:jogo.rd.manda({"a":"ms","k":d.m,"d":1,"n":quanto,"b":BQ})
		return
	if fora and d.l==1:
		if raro(d):men={"l":1,"cf":"ed" if d.get("e") else "jq","n":mini(quanto,C.inv(d.k)) if not d.get("e") else 1};men["e" if d.get("e") else "k"]=d.e if d.get("e") else d.k
		else:larga(d)
		return
	if d.get("e"):
		if d.l==0:
			if q==1 or noV:move_e(d.e,0)
		elif noV and not d.v and not d.mo:
			if not d.e.on:jogo.rd.manda({"a":"eu","id":d.e.id})
			if bk in Coleta.T.FERRA and not Coleta.T.EQUIP[d.e.k].get("v") and not bk in["cantil","corda"]:
				if bk in["arco","vara"]:C.esp=bk
				else:C.esp="";C.MAO=bk;C.guarda()
				C.arruma()
			jogo.som("pega")
		elif q==1 and d.v:jogo.rd.manda({"a":"eu","id":d.e.id});jogo.som("pega")
		elif q==1 and d.mo:C.solta_mao()
		elif q==0:
			if CX and CX.get("m")!=null:jogo.som("erro");fala("O baú do barco só guarda itens.");return
			jogo.rd.manda({"a":"ed","id":d.e.id} if CX else {"a":"em","id":d.e.id,"d":1,"b":BQ});jogo.som("pega")
		return
	if q>=0 and q!=d.l:move_i(d)
