class_name Oficio extends Control
# as janelas de Criar: o livro, a bancada, a forja, o carpinteiro, a pedra, a cozinha, a bigorna e a Ajuda. O que aparece e o que cada botão faz vem das regras (regras.gd); aqui é o desenho e o dedo
const AR=Color("ffe3ae");const TX=Color("fdf3e0");const CO=Color("f4744a");const OU=Color("ffcf6b");const ES=Color("2b1606");const VR=Color("ffb4a1")
var jogo;var ab:=false;var v:={};var fx:=[];var rl:=[];var cx:=Rect2();var rol:=Rect2();var rY:=0.0;var rH:=0.0;var vel:=0.0;var ap=null;var dr=null;var pE:=Vector2.ZERO;var tV:=0;var qual:="";var alvo:=[Rect2(),Rect2()];var lis:=Control.new();var tC:=0.0;var esp:=0
# dono: quem manda na janela no lugar das regras (turma.gd: amigos, perfil…)
var dono=null
func mostra(n:Dictionary,d)->void:
	if ab and dono!=d:some()
	dono=d;poe(n)
func ui()->Interface:return jogo.ui
func _init()->void:mouse_filter=Control.MOUSE_FILTER_IGNORE;visible=false;lis.mouse_filter=Control.MOUSE_FILTER_IGNORE;lis.clip_contents=true;add_child(lis);lis.draw.connect(func():for o in rl:if o.r.end.y-rY>-20 and o.r.position.y-rY<rol.size.y+20:pinta(lis,o,Vector2(0,-rY)))
func abre(q:String)->void:
	if jogo.estado!="jogo" or jogo.carr or ab:return
	jogo.rg.faz(["abre",q]);esp=Time.get_ticks_msec()
func fecha()->void:
	if not ab:return
	var d=dono;some();jogo.som("fechaJ")
	if d!=null:d.fechou()
	else:jogo.rg.faz(["fecha"])
# fecha sem a pessoa pedir (caiu, saiu do jogo): as regras também ficam sabendo
func corta()->void:
	if ab:some();jogo.rg.faz(["fecha"])
func some()->void:dono=null;ab=false;visible=false;dr=null;ap=null;v={};qual="";ui().pai.queue_redraw();ui().med.queue_redraw()
func ac(a:Array)->void:
	if dono!=null:dono.ac(a)
	else:jogo.rg.faz(a)
func chega(n)->void:
	if dono==null:poe(n)
func poe(n)->void:
	if n==null:
		if ab:some()
		return
	if jogo.estado!="jogo":return
	var era=ab;v=n;tV=Time.get_ticks_msec();var q=str(n.tela,n.get("t",""),n.get("a",""),n.get("o",""));for a in n.get("ab",[]):if a[-1]:q+=str(a[0])
	if q!=qual:qual=q;rY=0;vel=0
	if not era:ab=true;visible=true;jogo.vel=0;ui().joy=Vector2.ZERO;jogo.som("abreJ");ui().pai.queue_redraw();ui().med.queue_redraw()
	monta()
# ───────── a montagem: listas do que aparece, com o lugar de cada coisa. fx: parado; rl: na parte que rola
func pe()->bool:return ui().fmt=="pe"
func bai()->bool:return ui().fmt=="deitado"
func lin(f:Font,t:String,z:float,w:float,mx:=99)->Array:
	if t=="":return []
	var l=ui().quebra(f,t,z,w);if l.size()>mx:l=l.slice(0,mx);l[-1]=l[-1].trim_suffix(".")+"…"
	return l
# um texto em várias linhas: devolve onde ele acaba
func tex(L:Array,f:Font,t:String,z:float,p:Vector2,w:float,cor:Color,mx:=99,meio:=false,el:=1.34)->float:
	var l=lin(f,t,z,w,mx);if l.size():L.append({"tp":"tx","r":Rect2(p,Vector2(w,l.size()*z*el)),"f":f,"l":l,"z":z,"c":cor,"m":meio,"e":z*el})
	return p.y+l.size()*z*el
func monta()->void:
	if not ab:return
	var u=ui();fx=[];rl=[];rol=Rect2();rH=0;alvo=[Rect2(),Rect2()];var W=u.LW;var H=u.LH;var big=v.tela=="big";if dono!=null and dono.tec>1:H=maxf(170,H-dono.tec)
	var w=minf(float(v.get("w",820.0 if big else 780.0)),W-(12.0 if bai() else 20.0));var h=minf(660,H-(12.0 if bai() else 20.0));if dono!=null:h=minf(h,dono.alt(w-(28.0 if not bai() else 24.0))+(78.0 if not bai() else 65.0))
	cx=Rect2((W-w)/2,(H-h)/2,w,h);var pd=14.0 if not bai() else 12.0
	var x=cx.position.x+pd;var y=cx.position.y+pd;var L=w-pd*2;var hb=34.0 if bai() else 40.0;var dir=cx.end.x-pd
	fx.append({"tp":"x","r":Rect2(dir-hb,y,hb,hb),"ac":["fecha"]});dir-=hb+8
	if v.get("mv"):var t="Mudar" if pe() else "Mudar de lugar";var z=u.larg(u.fb,t,15)+44;fx.append({"tp":"bt","r":Rect2(dir-z,y,z,hb),"t":t,"z":15.0,"i":"mover","e":2,"ac":["mudar"]});dir-=z+8
	var abas=v.get("ab",[]);var esq=x
	if v.get("volta"):var z=u.larg(u.fb,"Voltar",14.5)+26;fx.append({"tp":"bt","r":Rect2(x,y,z,hb),"t":"Voltar","z":14.5,"e":2,"ac":["volta"]});esq+=z+12
	if v.has("moe"):
		var t=str(int(v.moe));var X=dir-u.larg(u.fb,t,18)-36 if not pe() else esq;if v.has("po"):X=X-60 if not pe() else X
		if v.has("po"):fx.append({"tp":"ic","r":Rect2(X,y+hb/2-12,24,24),"i":"r_po"});fx.append({"tp":"tx","r":Rect2(X+28,y+hb/2-9,30,20),"f":u.fb,"l":[str(int(v.po))],"z":17.0,"c":TX,"m":false,"e":20.0});X+=60
		fx.append({"tp":"ic","r":Rect2(X,y+hb/2-12,24,24),"i":"moeda"});fx.append({"tp":"tx","r":Rect2(X+30,y+hb/2-9,60,20),"f":u.fb,"l":[t],"z":18.0,"c":TX,"m":false,"e":20.0})
	var seg=abas.size() and v.tela!="livro"
	if not seg and not v.has("moe"):
		var z=23.0 if not bai() else 20.0;while u.larg(u.ft,v.t,z)>dir-esq and z>12:z-=1
		fx.append({"tp":"tx","r":Rect2(esq,y+hb/2-z*.62,dir-esq,z*1.3),"f":u.ft,"l":[v.t],"z":z,"c":AR,"m":false,"e":z*1.2})
	if v.tela=="livro" and not pe() and dir-esq>330:var t="Dá para fazer agora";var z=u.larg(u.fr,t,14)+26;fx.append({"tp":"leg","r":Rect2(dir-z,y,z,hb),"t":t})
	if seg:
		# as abas da bigorna: em cima, do lado do título; em pé, na linha de baixo
		var wb=L if pe() else minf(L-(cx.end.x-pd-dir)-(100.0 if v.has("moe") else 0.0),420);var hs=46.0 if pe() else hb;var ys=y+hb+10 if pe() else y;fx.append({"tp":"cx","r":Rect2(x,ys,wb,hs),"c":Color("00161f",.42),"ra":13.0});var tot=0.0;for a in abas:tot+=u.larg(u.fb,a[1],15)
		var za=15.0*minf(1,(wb-8-10*abas.size())/maxf(1,tot));tot*=za/15.0
		var X=x+4;var fo=(wb-8-tot)/abas.size();for a in abas:var z=u.larg(u.fb,a[1],za)+fo;fx.append({"tp":"seg","z":za,"r":Rect2(X,ys+4,z,hs-8),"t":a[1],"on":a[2],"ac":["aba",a[0]]});X+=z
		if pe():y+=hs+10
	y+=hb+(10 if not bai() else 7)
	var q=Rect2(x,y,L,cx.end.y-pd-y)
	match str(v.tela):
		"livro":livro(q)
		"mesa":mesa(q)
		"forno":forno(q)
		"recs":recs(q)
		"big":lista(q)
		"aj":ajuda(q)
		"sem":sementes(q)
		"tu":dono.monta(self,q)
	rY=clampf(rY,0,maxf(0,rH-rol.size.y));lis.position=rol.position*u.esc;lis.size=rol.size*u.esc;lis.visible=rol.size.y>4;queue_redraw();lis.queue_redraw()
func livro(q:Rect2)->void:
	var u=ui();var ab_=v.ab;var y=q.position.y;var x=q.position.x
	if ab_.size() and pe():
		var g=7.0;var w=(q.size.x-g*3)/4;var h=57.0;for i in ab_.size():var a=ab_[i];fx.append({"tp":"ab","r":Rect2(x+(i%4)*(w+g),y+(i/4)*(h+g),w,h),"i":a[1],"t":a[2],"n":a[3],"on":a[4],"ac":["aba",a[0]]})
		y+=ceili(ab_.size()/4.0)*(h+g)+4;rol=Rect2(x,y,q.size.x,q.end.y-y)
	elif ab_.size():
		var w=clampf(cx.size.x*.23,138,176);var g=3.0 if bai() else 6.0;var h=minf(44,(q.size.y-g*(ab_.size()-1))/ab_.size());for i in ab_.size():var a=ab_[i];fx.append({"tp":"abd","r":Rect2(x,y+i*(h+g),w,h),"i":a[1],"t":a[2],"n":a[3],"on":a[4],"ac":["aba",a[0]]})
		rol=Rect2(x+w+14,y,q.size.x-w-14,q.size.y)
	else:rol=q
	var mi=92.0 if not bai() else 80.0;var g=8.0 if not bai() else 6.0;var W=rol.size.x-4;var n=maxi(1,int((W+g)/(mi+g)));var w=(W-g*(n-1))/n;var ic=38.0 if pe() else 34.0 if bai() else 42.0;var z=13.0 if not bai() else 12.0;var Y=0.0
	for s in v.sec:
		Y+=8 if Y>0 else 0;rl.append({"tp":"tx","r":Rect2(2,Y,W,18),"f":u.fb,"l":[s[0]],"z":14.5 if not bai() else 13.0,"c":AR,"m":false,"e":18.0});Y+=18+g
		var l=s[1];for i in range(0,l.size(),n):
			var hm=0.0;var ls=[];for k in range(i,mini(i+n,l.size())):var t=lin(u.fb,l[k][2],z,w-8);ls.append(t);hm=maxf(hm,8+ic+5+t.size()*z*1.12+(z*.95 if l[k][3]!="" else 0.0)+8)
			for k in range(i,mini(i+n,l.size())):var o=l[k];rl.append({"tp":"ti","r":Rect2((k-i)*(w+g),Y,w,hm),"i":o[1],"l":ls[k-i],"s":o[3],"e":int(o[4]),"ic":ic,"z":z,"ac":["ver",o[0]]})
			Y+=hm+g
	rH=Y
# as linhas de baixo da bancada e das oficinas: quadradinhos do que combina, o que é, os botões e os itens da pessoa
func partes(q:Rect2,alt:Callable)->void:
	var u=ui();var g=8.0 if pe() else 7.0 if bai() else 9.0;var a:Rect2;var b:Rect2
	if pe():a=Rect2(q.position,Vector2(q.size.x,alt.call(q.size.x,true)));b=Rect2(q.position.x,a.end.y+g,q.size.x,q.end.y-a.end.y-g)
	else:var w=(q.size.x-12)/2.08;a=Rect2(q.position,Vector2(w,q.size.y));b=Rect2(q.position.x+w+12,q.position.y,q.size.x-w-12,q.size.y)
	var bt=v.get("bt",[]);var ch=v.get("ch",[]);var hbt=0.0;var B=[];var wb=b.size.x if pe() else a.size.x
	if bt.size():
		var z=16.0 if not bai() else 14.5;var w=(wb-8*(bt.size()-1))/bt.size();hbt=46.0 if not bai() else 38.0;for i in bt.size():var ls=lin(u.fb,bt[i][0],z,w-10);if ls.size()>1:hbt=maxf(hbt,ls.size()*z*1.1+14)
		for i in bt.size():B.append([i*(w+8),w,bt[i],z])
	var hch=(44.0 if not bai() else 36.0) if ch.size() else 0.0;var yb=0.0;var yc=0.0
	if not pe():
		yb=a.end.y-hbt;yc=(yb-g if hbt>0 else a.end.y)-hch;a.size.y=(yc-g if hch>0 else yb-g if hbt>0 else a.end.y)-a.position.y
	v.a_=a;var y=b.position.y
	if pe() and hch>0:yc=y;y+=hch+g
	# o nome, o texto e o que falta
	var za=21.0 if not bai() else 18.0;var xj=0.0;var ym=y
	if str(v.get("aj",""))!="":xj=92.0;ym=y+33;fx.append({"tp":"aj","r":Rect2(b.end.x-88,y-2,88,32),"ac":["aj",v.aj]})
	var zt=za;while u.larg(u.ft,v.tit,zt)>b.size.x-xj-4 and zt>13:zt-=.5
	fx.append({"tp":"tx","r":Rect2(b.position.x,y+2,b.size.x-xj,za*1.25),"f":u.ft,"l":[v.tit],"z":zt,"c":AR,"m":false,"e":za*1.2});y=maxf(y+za*1.25+(4 if not bai() else 1),ym)
	var z=14.0 if not bai() else 12.5;y=tex(fx,u.fr,v.d,z,Vector2(b.position.x,y),b.size.x,TX,3 if pe() else 2 if bai() else 6);if v.nota!="":y=tex(fx,u.fr,v.nota,z,Vector2(b.position.x,y+3),b.size.x,Color("ffd9a8"),2 if not bai() else 1)
	y+=g
	if pe() and hbt>0:yb=y;y+=hbt+g
	var ox=b.position.x if pe() else a.position.x
	for o in B:var t=o[2];fx.append({"tp":"bt","r":Rect2(ox+o[0],yb,o[1],hbt),"t":t[0],"z":o[3],"e":int(t[3]),"bt":t})
	if hch>0:
		var s=hch;var w=ch.size()*(s+6)-6;var X=ox+maxf(0,(wb-w)/2);var k=minf(1,wb/w);for i in ch.size():fx.append({"tp":"ch","r":Rect2(X+i*(s+6)*k,yc,s*k,s*k),"i":ch[i][1],"da":ch[i][2],"on":ch[i][3],"ac":["chip",ch[i][0]]})
	# o que a pessoa tem que serve aqui
	var it=v.it;var r=Rect2(b.position.x,y,b.size.x,b.end.y-y);alvo[1]=r;fx.append({"tp":"cx","r":r,"c":Color(1,1,1,.07),"ra":16.0,"al":1});var hh=36.0 if not bai() else 30.0;var y0=r.position.y+(8 if not bai() else 5);var X=r.end.x-9;var tz=14.5 if not bai() else 13.0
	var zr=u.larg(u.fb,"Receitas",tz)+48;fx.append({"tp":"bt","r":Rect2(X-zr,y0,zr,hh),"t":"Receitas","z":tz,"i":"livro","e":3,"ac":["livro",1]});X-=zr+8
	if it.limpa:var zl=u.larg(u.fb,"Limpar",tz)+26;fx.append({"tp":"bt","r":Rect2(X-zl,y0,zl,hh),"t":"Limpar","z":tz,"e":2,"ac":["limpa"]})
	fx.append({"tp":"tx","r":Rect2(r.position.x+10,y0+hh/2-10,120,22),"f":u.ft,"l":["Seus itens"],"z":17.0 if not bai() else 15.5,"c":AR,"m":false,"e":20.0});var y1=y0+hh+7;var gr=Rect2(r.position.x+9,y1,r.size.x-18,r.end.y-8-y1);var n=it.l.size()
	if n==0:tex(fx,u.fr,it.vz,14.0 if not bai() else 12.5,Vector2(gr.position.x,y1),gr.size.x,TX,3)
	else:
		var m=0.0;var c=5;for k in range(4,15):
			var li=ceili(n/float(k));var s=minf(58,minf((gr.size.x-(k-1)*5)/k,(gr.size.y-(li-1)*5)/li));if s>m:m=s;c=k
		m=maxf(24,floorf(m*2)/2);var X0=gr.position.x+(gr.size.x-(c*(m+5)-5))/2;for i in n:var o=it.l[i];fx.append({"tp":"q","r":Rect2(X0+(i%c)*(m+5),y1+(i/c)*(m+5),m,m),"k":o[0],"n":o[1],"fa":0,"gh":0,"xx":o[2],"em":"i"})
func lado()->float:return 48.0 if pe() else 41.0 if bai() else 54.0
func quadros(x:float,y:float,c:int,n:int,l:Array,s:float,g:float,vz:="vz")->void:
	for i in n:
		var r=Rect2(x+(i%c)*(s+g),y+(i/c)*(s+g),s,s);if i<l.size():var o=l[i];fx.append({"tp":"q","r":r,"k":o[0],"n":o[1],"fa":o[2],"gh":o[3],"xx":o[4],"em":"m"})
		else:fx.append({"tp":vz,"r":r})
func mesa(q:Rect2)->void:
	var s=lado();var g=5.0;var h=s*3+g*2;partes(q,func(_w,_p):return h+18 if v.grade else 0.0);var a:Rect2=v.a_
	if not v.grade:return
	alvo[0]=a;fx.append({"tp":"cx","r":a,"c":Color("00161f",.36),"ra":17.0,"al":0});var R=s*1.5;var w=h+10+38+10+R;var x=a.get_center().x-w/2;var y=a.get_center().y
	quadros(x,y-h/2,3,9,v.q,s,g);var da=v.res!=null and v.res[2]>0;fx.append({"tp":"se","r":Rect2(x+h+10,y-14,38,28),"p":1.0 if da else 0.0});var r=Rect2(x+h+58,y-R/2,R,R)
	if v.res:fx.append({"tp":"res","r":r,"i":v.res[0],"n":v.res[1],"da":da,"gh":not da,"ac":["faz",v.res[3],v.res[4]] if da else null})
	else:fx.append({"tp":"res","r":r,"i":"","n":"","da":false,"gh":true,"ac":null})
func forno(q:Rect2)->void:
	var u=ui()
	if v.has("longe"):tex(fx,u.fr,v.longe,15,q.position,q.size.x,TX);return
	var s=lado();var g=5.0
	if v.get("roubo"):
		fx.append({"tp":"cx","r":q,"c":Color("00161f",.36),"ra":17.0});var c=q.get_center();fx.append({"tp":"ic","r":Rect2(c.x-70,c.y-70,48,48),"i":v.ob,"o":1.0 if v.on else .35});fx.append({"tp":"res","r":Rect2(c.x+4,c.y-82,72,72),"i":v.pr[0] if v.pr else "","n":str(int(v.pr[1])) if v.pr else "","da":false,"pr":v.pr!=null,"gh":v.pr==null,"ac":["pega"] if v.pr else null});var y=tex(fx,u.fr,v.l,14.0,Vector2(q.position.x+16,c.y+4),q.size.x-32,TX,4,true)
		if v.bt.size():var z=u.larg(u.fb,v.bt[0][0],16)+40;fx.append({"tp":"bt","r":Rect2(c.x-z/2,y+12,z,46),"t":v.bt[0][0],"z":16.0,"e":3,"ac":["pega"]})
		return
	var n=int(v.vg);var c=2 if n>1 else 1;var li=ceili(n/float(c));var ic=26.0 if not bai() else 20.0;var h1=li*(s+g)-g+4+ic+(4+s if v.le!=null else 0.0);var fr_=func(w):return lin(u.fr,v.l.replace("§","Falta 00:00, e tudo em 00:00."),13.5 if not bai() else 12.0,w-20,3).size()*(13.5 if not bai() else 12.0)*1.3
	partes(q,func(w,_p):return h1+18+6+fr_.call(w));var a:Rect2=v.a_;alvo[0]=a;fx.append({"tp":"cx","r":a,"c":Color("00161f",.36),"ra":17.0,"al":0});var ht=fr_.call(a.size.x);if h1+ht+20>a.size.y:var k=(a.size.y-ht-20-(li*g+ic))/(li+(1 if v.le!=null else 0));s=clampf(k,26,s);h1=li*(s+g)-g+4+ic+(4+s if v.le!=null else 0.0)
	var R=minf(72,s*1.5);var wq=c*(s+g)-g;var W=wq+11+38+11+R;var x=a.get_center().x-W/2;var y=a.position.y+(a.size.y-h1-6-ht)/2
	quadros(x,y,c,n,v.q,s,g);var yi=y+li*(s+g)-g+4;fx.append({"tp":"ic","r":Rect2(x+wq/2-ic/2,yi,ic,ic),"i":v.ob,"o":1.0 if v.on else .35});if v.le!=null:quadros(x+wq/2-s/2,yi+ic+2,1,1,[v.le] if v.le.size() else [],s,g,"vl")
	var ym=y+h1/2;fx.append({"tp":"se","r":Rect2(x+wq+11,ym-14,38,28),"p":0.0,"rel":v.rel});var r=Rect2(x+wq+60,ym-R/2,R,R)
	if v.pr:fx.append({"tp":"res","r":r,"i":v.pr[0],"n":str(int(v.pr[1])),"da":false,"pr":true,"gh":false,"ac":["pega"]})
	elif v.res:fx.append({"tp":"res","r":r,"i":v.res[0],"n":"","da":false,"gh":true,"ac":["frn",v.res[2],1] if v.res[1] else null})
	else:fx.append({"tp":"res","r":r,"i":"","n":"","da":false,"gh":true,"ac":null})
	fx.append({"tp":"rel","r":Rect2(a.position.x+10,y+h1+6,a.size.x-20,ht)})
func recs(q:Rect2)->void:
	var u=ui();fx.append({"tp":"tx","r":Rect2(q.position.x,q.position.y+7,120,24),"f":u.ft,"l":["Receitas"],"z":18.0,"c":AR,"m":false,"e":22.0});var z=u.larg(u.fb,"Voltar",14.5)+26;fx.append({"tp":"bt","r":Rect2(q.end.x-z,q.position.y,z,34),"t":"Voltar","z":14.5,"e":2,"ac":["livro",0]})
	rol=Rect2(q.position.x,q.position.y+42,q.size.x,q.size.y-42);var n=1 if rol.size.x<560 else 2;var g=8.0;var w=(rol.size.x-4-g*(n-1))/n;var h=64.0 if not bai() else 54.0
	for i in v.l.size():var o=v.l[i];rl.append({"tp":"rec","r":Rect2((i%n)*(w+g),(i/n)*(h+g),w,h),"i":o[1],"t":o[2],"cu":o[3],"da":o[4],"ac":["rec",o[0]]})
	rH=ceili(v.l.size()/float(n))*(h+g)
# que semente ou muda plantar
func sementes(q:Rect2)->void:
	var hz=0.0
	if int(v.todos)>=0:hz=38.0 if bai() else 46.0;fx.append({"tp":"mc","r":Rect2(q.position.x,q.end.y-hz+6,q.size.x,hz-6),"on":int(v.todos)>0,"t":v.n,"ac":["todos"]})
	rol=Rect2(q.position.x,q.position.y,q.size.x,q.size.y-hz);var g=8.0 if not bai() else 6.0;var n=maxi(1,int((rol.size.x-4+g)/(230+g)));var w=(rol.size.x-4-g*(n-1))/n;var h=60.0 if not bai() else 50.0;var u=ui();var z=12.5 if not bai() else 11.5
	for o in v.l:h=maxf(h,(20.0 if not bai() else 18.0)+lin(u.fr,o[3],z,w-(105 if not bai() else 92),3).size()*z*1.3+16)
	for i in v.l.size():var o=v.l[i];var tem=int(o[4])>0;rl.append({"tp":"sm","r":Rect2((i%n)*(w+g),(i/n)*(h+g),w,h),"i":o[1],"t":o[2],"s":lin(u.fr,o[3],z,w-(105 if not bai() else 92),3),"z":z,"n":str(int(o[4])) if tem else "","tem":tem,"ac":["planta",o[0]] if tem else null})
	rH=ceili(v.l.size()/float(n))*(h+g)-g
func lista(q:Rect2)->void:
	var u=ui();var y0=q.position.y
	# qual dos dois barcos, e os níveis dele
	if v.has("sg"):
		var hs=38.0 if not bai() else 32.0;var ws=minf(q.size.x,440.0);fx.append({"tp":"cx","r":Rect2(q.position.x,y0,ws,hs),"c":Color("00161f",.42),"ra":12.0});var w_=(ws-8)/v.sg.size();for i in v.sg.size():var s=v.sg[i];fx.append({"tp":"seg","r":Rect2(q.position.x+4+i*w_,y0+4,w_,hs-8),"t":s[1],"on":s[2],"ac":["nn",s[0]]})
		y0+=hs+8
	if v.has("dg"):
		var nn=int(v.dg[1]);var g_=4.0;var cl=10 if q.size.x<560 else nn;var w_=(q.size.x-g_*(cl-1))/cl;var hd=24.0 if not bai() else 20.0;for i in nn:fx.append({"tp":"dg","r":Rect2(q.position.x+(i%cl)*(w_+g_),y0+(i/cl)*(hd+4),w_,hd),"t":str(i+1),"e":2 if i<int(v.dg[0]) else 1 if i==int(v.dg[0]) else 0})
		y0+=ceili(nn/float(cl))*(hd+4)+4
	var y=tex(fx,u.fr,v.f,14.0 if not bai() else 12.5,Vector2(q.position.x,y0),q.size.x,TX)+(8 if v.f!="" else 0);rol=Rect2(q.position.x,y,q.size.x,q.end.y-y);if v.vz!="":tex(rl,u.fr,v.vz,14.0,Vector2(10,10),rol.size.x-20,Color(TX,.8),4,true);return
	var n=1 if rol.size.x<600 else 3 if v.get("c3") else 2;var g=8.0;var w=(rol.size.x-4-g*(n-1))/n;var Y=0.0
	var ini=0
	# o primeiro de todos pode tomar a largura inteira
	if v.l.size() and v.l[0].get("la"):
		var o=v.l[0];var m=cartao(o,rol.size.x-4);rl.append({"tp":"art","r":Rect2(0,0,rol.size.x-4,m.h),"ra":int(o.r)});rl.append_array(m.l);Y=m.h+g;ini=1
	for i in range(ini,v.l.size(),n):
		var hm=0.0;var P=[];for k in range(i,mini(i+n,v.l.size())):var o=v.l[k];var m=cartao(o,w);P.append(m);hm=maxf(hm,m.h)
		for k in P.size():
			var m=P[k];var X=k*(w+g);var o=v.l[i+k];rl.append({"tp":"art","r":Rect2(X,Y,w,hm),"ra":int(o.r)});for e in m.l:var b=e.duplicate();b.r=Rect2(e.r.position+Vector2(X,Y),e.r.size);rl.append(b)
		Y+=hm+g
	rH=Y
func custo_h(c:Array,w:float)->int:
	var u=ui();var x=0.0;var n=1
	for e in c:
		var z=20+u.larg(u.fb,str(int(e[1])),12.5)+8
		if x+z>w and x>0:n+=1;x=0
		x+=z
	return n if c.size() else 0
func cartao(o:Dictionary,w:float)->Dictionary:
	var u=ui();var L=[]
	# em linha (a loja): o botão fica do lado, e cabem mais coisas na tela
	if o.get("li")==2:
		var k=40.0 if not bai() else 32.0;var X=k+23;var wn=u.larg(u.fb,str(int(o.q)),19)+22;var ap=.6 if o.qb else 1.0;var y=tex(L,u.fb,o.n,15.5 if not bai() else 14.0,Vector2(X,8),w-X-wn,Color(AR,ap),2,false,1.2);y=tex(L,u.fr,o.s,12.5 if not bai() else 11.5,Vector2(X,y+1),w-X-wn,Color(TX,.88*ap),6,false,1.28)+9;var h=maxf(y,k+16)
		L.append({"tp":"ic","r":Rect2(12,h/2-k/2,k,k),"i":o.i,"o":.35 if o.qb else 1.0});L.append({"tp":"tx","r":Rect2(w-wn+8,h/2-12,wn-20,24),"f":u.fb,"l":[str(int(o.q))],"z":19.0,"c":Color("ffd23f") if not o.qb else Color(TX,.5),"m":true,"e":24.0});return {"l":L,"h":h}
	if o.get("li"):
		var k=40.0 if not bai() else 34.0;var wb=92.0;var X=k+23;var y=tex(L,u.fb,o.n,15.5 if not bai() else 14.5,Vector2(X,8),w-X-wb-16,TX,2,false,1.16);y=tex(L,u.fr,o.s,12.5,Vector2(X,y+1),w-X-wb-16,Color(TX,.85),3,false,1.22)+9;var h=maxf(y,58);L.append({"tp":"ic","r":Rect2(12,h/2-k/2,k,k),"i":o.i,"o":.5 if o.get("qb") else 1.0});var b=o.bt[0];L.append({"tp":"bc","r":Rect2(w-wb-8,h/2-22,wb,44),"l":[b[0]],"cu":b[3],"nc":1,"e":int(b[2]),"ac":b[1].split(":") if b[1]!="" else null,"nao":b[4]});return {"l":L,"h":h}
	# a etiqueta da dificuldade e o prêmio, em cima (missões)
	var Y0=0.0;if o.has("hd"):
		var wt=u.larg(u.fb,o.hd[0],13.5)+22;Y0=30.0;L.append({"tp":"cx","r":Rect2(12,10,wt,24),"c":Color(str(o.hd[1])),"ra":9.0});L.append({"tp":"tx","r":Rect2(12,13,wt,18),"f":u.fb,"l":[o.hd[0]],"z":13.5,"c":Color("06303f"),"m":true,"e":18.0});var X=w-12.0;for e in([["r_po",o.hd[3]]] if o.hd[3] else[])+[["moeda",o.hd[2]]]:var t=str(int(e[1]));var z=u.larg(u.fb,t,15);X-=z;L.append({"tp":"tx","r":Rect2(X,13,z+2,18),"f":u.fb,"l":[t],"z":15.0,"c":TX,"m":false,"e":18.0});X-=25;L.append({"tp":"ic","r":Rect2(X,11.5,21,21),"i":e[0]});X-=7
	var ic=44.0 if not bai() else 36.0;var x=14+ic+10;var i=str(o.get("i","")) if not o.has("e") else Coleta.ico_e({"k":o.e[0],"r":int(o.e[1])});L.append({"tp":"ic","r":Rect2(12,11+Y0,ic,ic),"i":i,"o":.5 if o.get("qb") else 1.0});var y=tex(L,u.fb,o.n,16.0,Vector2(x,8+Y0),w-x-10,TX,2,false,1.2)
	y=tex(L,u.fr,o.s,13.0,Vector2(x,y+1),w-x-10,Color(TX,.85),4,false,1.25);var wq=u.larg(u.fb,o.pt,13)+9 if o.has("pt") else 0.0;if o.has("pt"):y=maxf(y,11+Y0+ic)+4;x=12;L.append({"tp":"tx","r":Rect2(w-wq-3,y,wq,17),"f":u.fb,"l":[o.pt],"z":13.0,"c":TX,"m":false,"e":17.0})
	if o.has("p"):L.append({"tp":"us","r":Rect2(x,y+5,w-x-12-wq,7),"p":float(o.p[0]),"c":int(o.p[1])});y+=14
	y=maxf(y,11+Y0+ic)+8;var n=o.bt.size();if n==0:return {"l":L,"h":y+4}
	var wb=(w-24-8*(n-1))/n;var hb=38.0;var M=[]
	for b in o.bt:var ls=lin(u.fb,b[0],14.5,wb-14);var lc=custo_h(b[3],wb-12);M.append([ls,lc]);hb=maxf(hb,10+ls.size()*16.7+(lc*19+2 if lc else 0))
	for k in n:var b=o.bt[k];L.append({"tp":"bc","r":Rect2(12+k*(wb+8),y,wb,hb),"l":M[k][0],"cu":b[3],"nc":M[k][1],"e":int(b[2]),"ac":b[1].split(":") if b[1]!="" else null,"nao":b[4]})
	return {"l":L,"h":y+hb+10}
func ajuda(q:Rect2)->void:
	var u=ui();rol=q;var W=q.size.x-6;var Y=0.0;var P=passos(v.k)
	# no material, o texto de cima seria o mesmo da foto
	if v.tem or P.is_empty():Y=tex(rl,u.fr,v.d,15.5 if not bai() else 14.0,Vector2(0,0),W,TX,99,false,1.42)+14
	var n=1 if W<552 else mini(3 if W>830 else 2,maxi(1,P.size()));var g=12.0;var w=(W-g*(n-1))/n if P.size()>1 else minf(W,440);var z=15.0 if not bai() else 14.0
	for i in range(0,P.size(),n):
		var hm=0.0;for k in range(i,mini(i+n,P.size())):var t=lin(u.fr,P[k][1],z,w-26-(33 if P.size()>1 else 0));hm=maxf(hm,(w*9/16 if P[k][0] else 0.0)+t.size()*z*1.4+24)
		for k in range(i,mini(i+n,P.size())):
			var X=(k-i)*(w+g);var o=P[k];var hi=w*9/16 if o[0] else 0.0;rl.append({"tp":"cx","r":Rect2(X,Y,w,hm),"c":Color("00161f",.36),"ra":15.0});if o[0]:rl.append({"tp":"img","r":Rect2(X,Y,w,hi),"i":o[0]})
			var x=X+13;if P.size()>1:rl.append({"tp":"num","r":Rect2(x,Y+hi+10,24,24),"t":str(k+1)});x+=33
			tex(rl,u.fr,o[1],z,Vector2(x,Y+hi+11),w-26-(33 if P.size()>1 else 0),TX,99,false,1.4)
		Y+=hm+g
	if v.c.size():
		rl.append({"tp":"tx","r":Rect2(0,Y+2,W,24),"f":u.ft,"l":["O que precisa"],"z":17.0,"c":OU,"m":false,"e":22.0});Y+=32;var m=1 if W<588 else 2;var wb=(W-8*(m-1))/m
		for i in range(0,v.c.size(),m):
			var hm=58.0;for k in range(i,mini(i+m,v.c.size())):hm=maxf(hm,38+lin(u.fr,v.c[k][2],13.0,wb-110).size()*17)
			for k in range(i,mini(i+m,v.c.size())):var o=v.c[k];rl.append({"tp":"mat","r":Rect2((k-i)*(wb+8),Y,wb,hm),"i":o[0],"t":o[1],"s":lin(u.fr,o[2],13.0,wb-110),"n":o[3],"fa":o[4],"ac":["aj",o[0]]})
			Y+=hm+8
	rH=Y
# os passos com foto da Ajuda (ferramentas/ajuda.js)
static var AJ=null;static var FO:={}
static func passos(k:String)->Array:
	if AJ==null:AJ=JSON.parse_string(FileAccess.get_file_as_string("res://g/ajuda.json"))
	return AJ.t.get(k,[]) if AJ is Dictionary else []
static func foto(k:String)->Texture2D:
	if not FO.has(k):
		passos("");var r=AJ.f.get(k);var im=Image.new();if r==null:return null
		var f=FileAccess.open("res://g/ajuda.bin",FileAccess.READ);f.seek(int(r[0]));if im.load_webp_from_buffer(f.get_buffer(int(r[1])))!=OK:return null
		if FO.size()>8:FO.clear()
		FO[k]=ImageTexture.create_from_image(im)
	return FO[k]
# ───────── desenhar
func _draw()->void:
	if not ab:return
	var u=ui();draw_rect(Rect2(0,0,u.LW*u.esc,u.LH*u.esc),Color("04202c",.42));u.caixa(self,cx,Color("07313f",.96),22,Color(1,1,1,.17));for o in fx:pinta(self,o,Vector2.ZERO)
	if rH>rol.size.y+2:var h=maxf(26,rol.size.y*rol.size.y/rH);var y=rol.position.y+(rol.size.y-h)*rY/maxf(1,rH-rol.size.y);u.caixa(self,Rect2(rol.end.x+3,y,3.5,h),Color(1,1,1,.28),1.7)
	if dr:var k=50.0;var r=Rect2(pE-Vector2(k,k)/2,Vector2(k,k));u.caixa(self,r,Color("0c4557"),14,AR,2);u.poe_ico(self,dr.k,r.grow(-8))
func aperta(o:Dictionary)->bool:return ap!=null and ap.o==o and dr==null and not ap.get("rola")
func pinta(c:Control,o:Dictionary,d:Vector2)->void:
	var u=ui();var r=Rect2(o.r.position+d,o.r.size);var m=r.get_center();var ape=aperta(o)
	match o.tp:
		"tx":
			var y=r.position.y+o.z*.98+(o.e-o.z*1.2)/2;for i in o.l.size():u.texto(c,o.f,Vector2(m.x-u.larg(o.f,o.l[i],o.z)/2 if o.m else r.position.x,y+i*o.e),o.l[i],o.z,o.c)
		"x":u.caixa(c,r,Color(1,1,1,.22 if ape else .14),11);u.poe_ico(c,"fechar",Rect2(m-Vector2(9.5,9.5),Vector2(19,19)))
		"cx":var a=dr!=null and o.has("al") and alvo[o.al].has_point(pE) and(o.al==0)==(dr.em=="i");u.caixa(c,r,o.c,o.ra,AR if a else Color(0,0,0,0),2)
		"ic":u.poe_ico(c,o.i,r,o.get("o",1.0))
		"ret":
			c.draw_circle(m*u.esc,r.size.x/2*u.esc,Color("b9793f"),true,-1,true);var tr=u.retrato(o.fe,o.vi,o.s,r.size.x);if tr:
				var P=PackedVector2Array();var UV=PackedVector2Array();for i in 40:var q=Vector2(cos(i*TAU/40),sin(i*TAU/40));P.append((m+q*(r.size.x/2-3))*u.esc);UV.append(Vector2(.5,.5)+q*.5)
				c.draw_colored_polygon(P,Color.WHITE,UV,tr)
		"am":
			u.caixa(c,r,AR if o.on else Color(1,1,1,.2 if ape else .12),12);var X=r.position.x+12;if o.ol>=0:c.draw_circle(Vector2(X+4.5,m.y)*u.esc,4.5*u.esc,Color("5fd98a") if o.ol else Color("8d9ba0"),true,-1,true);X+=16
			u.texto(c,u.fb,Vector2(X,m.y+5.2),o.t,14.5,ES if o.on else TX)
		"leg":u.caixa(c,Rect2(r.position.x,m.y-9,18,18),Color(OU,.18),5,Color(OU,.55),1.5);u.texto(c,u.fr,Vector2(r.position.x+26,m.y+5),o.t,14,TX)
		"seg":
			if o.on:u.caixa(c,r,AR,10)
			var za=float(o.get("z",15.0));u.texto(c,u.fb,Vector2(m.x-u.larg(u.fb,o.t,za)/2,m.y+za*.353),o.t,za,ES if o.on else TX)
		"dg":u.caixa(c,r,Color("8fe06a") if o.e==2 else Color("ffdd9a") if o.e==1 else Color(1,1,1,.11),7,Color("ff9a3a") if o.e==1 else Color(0,0,0,0),2);var zd=minf(12.5,r.size.x*.62);u.texto(c,u.fb,Vector2(m.x-u.larg(u.fb,o.t,zd)/2,m.y+zd*.36),o.t,zd,Color("12350a") if o.e==2 else Color("3a2200") if o.e==1 else Color(1,1,1,.72))
		"ab":
			u.caixa(c,r,AR if o.on else Color(1,1,1,.16 if ape else .08),13);u.poe_ico(c,o.i,Rect2(m.x-13.5,r.position.y+7,27,27));var z=13.0;while u.larg(u.fb,o.t,z)>r.size.x-6 and z>9:z-=.25
			u.texto(c,u.fb,Vector2(m.x-u.larg(u.fb,o.t,z)/2,r.end.y-8.5),o.t,z,ES if o.on else TX);if o.n:bola(c,Vector2(r.end.x-11,r.position.y+11))
		"abd":
			u.caixa(c,r,AR if o.on else Color(1,1,1,.16 if ape else .08),12);var k=minf(24,r.size.y-12);u.poe_ico(c,o.i,Rect2(r.position.x+9,m.y-k/2,k,k));var z=15.0 if not bai() else 13.5;u.texto(c,u.fb,Vector2(r.position.x+k+18,m.y+z*.35),o.t,z,ES if o.on else TX);if o.n:bola(c,Vector2(r.end.x-14,m.y),false)
		"ti":
			u.caixa(c,r,Color(OU,.26 if ape else .18) if o.e==1 else Color(1,1,1,.16 if ape else .08),14,Color(OU,.55) if o.e==1 else Color(0,0,0,0),2);var hh=o.ic+5+o.l.size()*o.z*1.12+(o.z*.95 if o.s!="" else 0.0);var y=m.y-hh/2;u.poe_ico(c,o.i,Rect2(m.x-o.ic/2,y,o.ic,o.ic),.62 if o.e==0 else 1.0);y+=o.ic+5+o.z*.86
			for t in o.l:u.texto(c,u.fb,Vector2(m.x-u.larg(u.fb,t,o.z)/2,y),t,o.z,TX);y+=o.z*1.12
			if o.s!="":u.texto(c,u.fb,Vector2(m.x-u.larg(u.fb,o.s,o.z*.86)/2,y-1),o.s,o.z*.86,Color(TX,.78))
		"bt","bc":
			var e=int(o.e);var cor=[Color(1,1,1,.07),Color("ff6b3d",.18),Color(1,1,1,.14),CO][e];if ape:cor=cor.lightened(.12);cor.a=minf(1,cor.a+.06)
			if o.tp=="bc" and e==1:cor=Color(1,1,1,.07)
			u.caixa(c,r,cor,minf(14,r.size.y*.32),Color("ff6b3d",.6) if e==1 and o.tp=="bt" else Color(0,0,0,0),2);var ct=Color("2a0a02") if e==3 else Color("ffd9c8") if e==1 and o.tp=="bt" else Color(TX,1.0 if e==2 else .45)
			if o.tp=="bt":
				var wi=26.0 if o.has("i") else 0.0;var l=[o.t] if o.has("i") else lin(u.fb,o.t,o.z,r.size.x-10);var y=m.y+o.z*.35-(l.size()-1)*o.z*.55;for i in l.size():var x=m.x-(u.larg(u.fb,l[i],o.z)+wi)/2;u.texto(c,u.fb,Vector2(x+wi,y+i*o.z*1.1),l[i],o.z,ct)
				if wi>0:u.poe_ico(c,o.i,Rect2(m.x-(u.larg(u.fb,o.t,o.z)+wi)/2-1,m.y-10,20,20))
			else:
				var hh=o.l.size()*16.7+(o.nc*19+2 if o.nc else 0);var y=m.y-hh/2;for t in o.l:u.texto(c,u.fb,Vector2(m.x-u.larg(u.fb,t,14.5)/2,y+13.2),t,14.5,ct);y+=16.7
				if o.nc:custo(c,o.cu,Rect2(r.position.x+6,y+2,r.size.x-12,o.nc*19),true,ct,1.0 if e else .6,Color("a3230c") if e==3 else Color(VR,.8 if e else .55))
		"aj":u.caixa(c,r,Color(1,1,1,.22 if ape else .14),11);c.draw_circle(Vector2(r.position.x+18,m.y)*u.esc,10*u.esc,OU);u.texto(c,u.fb,Vector2(r.position.x+18-u.larg(u.fb,"?",14)/2,m.y+5),"?",14,ES);u.texto(c,u.fb,Vector2(r.position.x+34,m.y+5),"Ajuda",14,TX)
		"ch":u.caixa(c,r,Color(1,1,1,.2) if o.on else Color(OU,.18) if o.da else Color(1,1,1,.08),12,Color("fff1d2") if o.on else Color(0,0,0,0),2);var k=r.size.x*.66;u.poe_ico(c,o.i,Rect2(m-Vector2(k,k)/2,Vector2(k,k)),1.0 if o.da else .5)
		"vz":u.caixa(c,r,Color("00161f",.28),r.size.x*.21)
		"vl":u.caixa(c,r,Color(0,0,0,0),r.size.x*.21,Color(1,1,1,.25),1)
		"q":
			var s=r.size.x;var op=.38 if o.xx else 1.0;var saiu=dr!=null and dr.o==o;u.caixa(c,r,Color(Color("ff6b3d") if o.fa else Color.WHITE,(.18 if o.fa else .15)*op),s*.21,Color("ff6b3d",.6) if o.fa else Color(0,0,0,0),1.5);var k=s*.68;u.poe_ico(c,o.k,Rect2(m-Vector2(k,k)/2,Vector2(k,k)),.3 if saiu else op*(.4 if o.gh else 1.0))
			var z=clampf(s*.27,11,15);var w=u.larg(u.fb,o.n,z)+7;u.caixa(c,Rect2(r.end.x-2-w,r.end.y-3-z*1.15,w,z*1.15),Color("031d27",.65*op),5);u.texto(c,u.fb,Vector2(r.end.x+1.5-w,r.end.y-3-z*.24),o.n,z,Color(VR if o.fa else Color.WHITE,op))
		"se":
			var p=float(o.p);if o.get("rel"):var f=o.rel[0]-(Time.get_ticks_msec()-tV)/1000.0;p=clampf(1-f/maxf(.1,o.rel[2]),0,1)
			seta(c,r,1.0,Color(1,1,1,.2));if p>0:seta(c,r,p,OU)
		"res":
			var pr=o.get("pr",false);u.caixa(c,r,Color("8fe06a",.25) if pr else Color(OU,.34 if ape else .24) if o.da else Color(1,1,1,.11),18,Color("8fe06a") if pr else OU if o.da else Color(0,0,0,0),2.5);if o.i!="":var k=r.size.x*.68;u.poe_ico(c,o.i,Rect2(m-Vector2(k,k)/2,Vector2(k,k)),.38 if o.gh else 1.0)
			if o.n!="":var w=u.larg(u.fb,o.n,16)+12;u.caixa(c,Rect2(r.end.x-6-w,r.end.y-25,w,20),Color("031d27",.8),7);u.texto(c,u.fb,Vector2(r.end.x-w,r.end.y-9),o.n,16,Color.WHITE)
		"rel":
			var t=str(v.l);if v.rel:var q=(Time.get_ticks_msec()-tV)/1000.0;t=t.replace("§","Falta "+relo(v.rel[0]-q)+(", e tudo em "+relo(v.rel[1]-q) if v.rel[1]-v.rel[0]>.9 else "")+".")
			var z=13.5 if not bai() else 12.0;var l=lin(u.fr,t.replace("§",""),z,r.size.x,3);for i in l.size():u.texto(c,u.fr,Vector2(m.x-u.larg(u.fr,l[i],z)/2,r.position.y+z+i*z*1.3),l[i],z,TX)
		"rec":
			u.caixa(c,r,Color(OU,.18) if o.da else Color(1,1,1,.16 if ape else .08),14,Color(OU,.55) if o.da else Color(0,0,0,0),2);var k=minf(44,r.size.y-14);u.poe_ico(c,o.i,Rect2(r.position.x+11,m.y-k/2,k,k));var x=r.position.x+k+22;var z=16.0 if not bai() else 14.5;while u.larg(u.fb,o.t,z)>r.end.x-x-6 and z>10:z-=.5
			u.texto(c,u.fb,Vector2(x,m.y-4),o.t,z,TX);custo(c,o.cu,Rect2(x,m.y+3,r.end.x-x-6,19),false,TX,1.0,VR,14.0)
		"sm":
			u.caixa(c,r,Color(1,1,1,(.22 if ape else .12) if o.tem else .05),14);var k=38.0 if not bai() else 30.0;var op=1.0 if o.tem else .75;u.poe_ico(c,o.i,Rect2(r.position.x+10,m.y-k/2,k,k),1.0 if o.tem else .3);var x=r.position.x+k+21;var zt=16.0 if not bai() else 14.5;var y=m.y-(zt*1.25+o.s.size()*o.z*1.3)/2+zt
			u.texto(c,u.fb,Vector2(x,y),o.t,zt,Color(AR,op));for t in o.s:y+=o.z*1.3;u.texto(c,u.fr,Vector2(x,y+1),t,o.z,Color(TX,.9*op))
			if o.tem:u.texto(c,u.fb,Vector2(r.end.x-13-u.larg(u.fb,o.n,19),m.y+6.5),o.n,19,Color("ffd23f"))
		"mc":
			var b=Rect2(r.position.x+4,m.y-11,22,22);u.caixa(c,b,Color("ffd23f") if o.on else Color(1,1,1,.12),5,Color("ffd23f") if o.on else Color(1,1,1,.5),2)
			if o.on:c.draw_polyline(PackedVector2Array([Vector2(b.position.x+5,m.y)*u.esc,Vector2(b.position.x+9.5,m.y+5)*u.esc,Vector2(b.end.x-4.5,m.y-5)*u.esc]),ES,3.0*u.esc,true)
			var zt=14.5 if not bai() else 13.0;while u.larg(u.fb,o.t,zt)>r.size.x-40 and zt>9:zt-=.25
			u.texto(c,u.fb,Vector2(b.end.x+10,m.y+zt*.35),o.t,zt,TX)
		"art":u.caixa(c,r,[Color("d5dde0"),Color("7fe07a"),Color("5fbcff")][clampi(o.ra,0,2)],15);u.caixa(c,Rect2(r.position+Vector2(4,0),r.size-Vector2(4,0)),Color("0f3a48"),13)
		"us":u.caixa(c,r,Color("00161f",.6),3.5);if o.p>0:u.caixa(c,Rect2(r.position,Vector2(maxf(7,r.size.x*o.p),r.size.y)),[Color("8fe06a"),Color("ffcf4a"),Color("ff6b4a")][o.c],3.5)
		"img":var t=foto(o.i);if t:c.draw_texture_rect(t,Rect2(r.position*u.esc,r.size*u.esc),false)
		"num":c.draw_circle(m*u.esc,12*u.esc,OU);u.texto(c,u.fb,Vector2(m.x-u.larg(u.fb,o.t,14)/2,m.y+5),o.t,14,ES)
		"mat":
			u.caixa(c,r,Color(1,1,1,.16 if ape else .08),14);u.poe_ico(c,o.i,Rect2(r.position.x+11,m.y-17,34,34));var h=19+o.s.size()*17;var y=m.y-h/2+14;u.texto(c,u.fb,Vector2(r.position.x+56,y),o.t,15.5,AR);for t in o.s:y+=17;u.texto(c,u.fr,Vector2(r.position.x+56,y),t,13,Color(TX,.92))
			u.texto(c,u.fb,Vector2(r.end.x-13-u.larg(u.fb,o.n,14.5),m.y+5),o.n,14.5,VR if o.fa else Color("b6f08f"))
func bola(c:Control,p:Vector2,b:=true)->void:
	var u=ui();if b:c.draw_circle(p*u.esc,7.5*u.esc,Color("07313f"))
	c.draw_circle(p*u.esc,5.5*u.esc,CO)
static func relo(s:float)->String:var t=maxi(0,ceili(s));return "%d:%02d"%[t/60,t%60]
func seta(c:Control,r:Rect2,p:float,cor:Color)->void:
	var e=ui().esc;var x=r.position.x;var y=r.position.y;var w=r.size.x;var h=r.size.y;var X=w*p;var P=PackedVector2Array();var f=func(a,b):P.append(Vector2(x+a,y+b)*e)
	if X<=w*.56:f.call(0,h*.32);f.call(X,h*.32);f.call(X,h*.68);f.call(0,h*.68)
	else:
		var k=(X-w*.56)/(w*.44);f.call(0,h*.32);f.call(w*.56,h*.32);f.call(w*.56,0);f.call(X,h*.5*k)
		if k<.999:f.call(X,h-h*.5*k)
		f.call(w*.56,h);f.call(w*.56,h*.68);f.call(0,h*.68)
	if X>1:c.draw_colored_polygon(P,cor)
# os materiais de um preço, com o que falta em vermelho
func custo(c:Control,l:Array,r:Rect2,meio:bool,cor:Color,op:float,fa:Color,z:=12.5)->void:
	var u=ui();var L=[[]];var x=0.0
	for e in l:
		var w=20+u.larg(u.fb,str(int(e[1])),z)+8;if x+w>r.size.x and x>0:L.append([]);x=0
		L[-1].append([e,w]);x+=w
	for i in L.size():
		var w=-8.0;for e in L[i]:w+=e[1]
		x=r.get_center().x-w/2 if meio else r.position.x;for e in L[i]:u.poe_ico(c,e[0][0],Rect2(x,r.position.y+i*19+1,17,17),op);u.texto(c,u.fb,Vector2(x+20,r.position.y+i*19+14),str(int(e[0][1])),z,fa if e[0][2] else cor);x+=e[1]
func _process(dt:float)->void:
	if not ab:return
	if v.get("rel")!=null:
		tC-=dt;if tC<=0:
			tC=.5;queue_redraw();if v.rel[0]-(Time.get_ticks_msec()-tV)/1000.0<-1.2:jogo.rg.mudou();tC=1.5
	if absf(vel)>2 and ap==null:rY=clampf(rY-vel*dt,0,maxf(0,rH-rol.size.y));vel*=exp(-dt*4);queue_redraw();lis.queue_redraw()
# ───────── o dedo
func acha(p:Vector2):
	if rol.has_point(p):
		var q=p-rol.position+Vector2(0,rY);for i in range(rl.size()-1,-1,-1):if(rl[i].has("ac") or rl[i].has("nao")) and rl[i].r.has_point(q):return rl[i]
	for i in range(fx.size()-1,-1,-1):if(fx[i].has("ac") or fx[i].has("bt") or fx[i].tp=="q") and fx[i].r.grow(2).has_point(p):return fx[i]
	return null
func roda(d:float)->void:rY=clampf(rY-d,0,maxf(0,rH-rol.size.y));queue_redraw();lis.queue_redraw()
func desce(p:Vector2)->void:pE=p;vel=0;ap={"p":p,"o":acha(p),"em":rol.has_point(p) and rH>rol.size.y+1,"t":Time.get_ticks_msec()};queue_redraw();lis.queue_redraw()
func move(p:Vector2)->void:
	var d=p.y-pE.y;pE=p;if ap==null:return
	if ap.em:
		if not ap.get("rola") and absf(p.y-ap.p.y)>7:ap.rola=true
		if ap.get("rola"):var t=Time.get_ticks_msec();vel=lerpf(vel,d/maxf(.004,(t-ap.t)/1000.0),.5);ap.t=t;roda(d)
		return
	if dr==null and ap.o!=null and ap.o.tp=="q" and ap.p.distance_to(p)>8:dr={"k":ap.o.k,"em":ap.o.em,"o":ap.o}
	if dr:queue_redraw()
func sobe(p:Vector2)->void:
	var a=ap;ap=null;queue_redraw();lis.queue_redraw();if a==null:return
	if a.get("rola"):
		if Time.get_ticks_msec()-a.t>90:vel=0
		return
	if dr:
		var d=dr;dr=null;var na=alvo[0].has_point(p);if d.em=="i" and na:ac(["it",d.k])
		elif d.em=="m" and not na:ac(["tira",d.k])
		return
	var o=a.o;if o==null:
		if not cx.grow(6).has_point(p) and not cx.has_point(a.p):fecha()
		return
	if a.p.distance_to(p)>24:return
	if o.tp=="x":fecha()
	elif o.tp=="q":ac(["it" if o.em=="i" else "tira",o.k])
	elif o.has("bt"):
		var b=o.bt;if int(b[3])==0:return
		if v.tela=="forno":
			if int(b[3])==1:jogo.som("erro");jogo.ui.avisa(str(b[4]),"",2.4)
			elif b[1]=="pega":ac(["pega"])
			else:ac(["frn",str(b[1]).substr(4),b[2]])
		else:ac(["nao" if int(b[3])==1 else "faz",b[1],b[2]])
	elif o.get("ac")!=null:ac(Array(o.ac))
	elif str(o.get("nao",""))!="":jogo.som("erro");jogo.ui.avisa(str(o.nao),"",2.4)
