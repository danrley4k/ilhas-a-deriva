class_name Coleta extends Node3D
# coletar: cortar árvore, quebrar pedra, pegar do chão, bater, o que vai na mão, comer e beber, a barra de cinco lugares e as coisas soltas no chão. As mesmas contas do jogo no navegador; quem decide é o servidor
static var T:={}      # nomes, comidas, ferramentas (ferramentas/itens.js)
var jogo;var esp:="";var MAO:="";      # esp: o arco ou a vara na mão, por cima da arma escolhida (MAO)
var BAR:=[null,null,null,null,null];var NAB:={};var eq:=[];var lido:="";var visto:=false
static func le()->void:if T.is_empty():T=JSON.parse_string(FileAccess.get_file_as_string("res://g/itens.json"))
func _init()->void:le()
func F()->Dictionary:var f=jogo.J.get("f");return f if f is Dictionary else {}
func inv(k:String)->int:var i=jogo.J.get("inv");return int(i.get(k,0)) if i is Dictionary else 0
static func n1(v)->float:return float(v) if v is float or v is int else 0.0
# "3 troncos", "1 comida"
static func nome(k:String,n:int)->String:return "%d %s"%[n,T.plu[k] if n!=1 and T.plu.has(k) else T.nome.get(k,k)]
static func maiusc(t:String)->String:return t.substr(0,1).to_upper()+t.substr(1)
# ───────── equipamento: [id, qual, raridade, usos, em uso, melhoria]
const FEMI=["Picareta","Espada","Lança","Lâmina","Adaga","Enxada","Pá","Vara","Armadura","Corda","Luvas","Calça","Botas"]
static func femi(n:String)->bool:return n.get_slice(" ",0) in FEMI
static func eqs(l)->Array:
	var r=[];if l is Array:for e in l:if T.EQUIP.has(e[1]):r.append({"id":int(e[0]),"k":str(e[1]),"r":int(e[2]),"u":int(e[3]),"on":bool(e[4]),"m":int(n1(e[5])) if e.size()>5 else 0,"s":int(n1(e[6])) if e.size()>6 else 0,"b":int(n1(e[7])) if e.size()>7 else 0,"bn":e[8] if e.size()>8 and e[8] is Array else null})
	return r
static func fam(e:Dictionary)->String:return T.EQUIP[e.k].f
# bônus sorteado no item (as mesmas contas de mundo.js): bn = [tipo, nível]; o que está em uso vem em feitos.bn, por família
const BN_N=["","Boa","Ótima","Perfeita"];const BN_V=[0,3,6,10];const BN_U=[0,10,25,50];const BN_COR=["ffffff","7fe07a","c98bff","ffc94d"]
static func bn_q(b)->int:return clampi(int(b[1]),0,3) if b is Array and b.size()>1 else 0
static func bn_v(f:Dictionary,f_:String,t:String)->float:
	var m=f.get("bn");if not m is Dictionary:return 0.0
	var b=m.get(f_);if not b is Array or str(b[0])!=t:return 0.0
	return float((BN_U if t=="u" else BN_V)[bn_q(b)])
static func bn_soma(f:Dictionary,t:String)->float:
	var s=0.0;var m=f.get("bn");if m is Dictionary:for f_ in m:s+=bn_v(f,str(f_),t)
	return s
static func bn_n(b)->String:return " · "+BN_N[bn_q(b)] if bn_q(b)>0 else ""
static func bn_t(b)->String:
	var q=bn_q(b);if q==0:return ""
	var v=BN_V[q];return BN_N[q]+": "+str({"d":"+%d%% de dano"%v,"a":"golpes %d%% mais rápidos"%v,"c":"%d%% do dano volta como vida"%v,"p":"%d%% menos dano recebido"%v,"h":"+%d%% de vida"%v,"r":"corre %d%% mais"%v,"g":"coleta %d%% mais rápido"%v,"m":"%d%% de chance de tirar um a mais"%v,"u":"dura %d%% mais"%BN_U[q]}.get(str(b[0]),""))
# conjunto completo: as cinco peças do mesmo material (as contas de mundo.js)
const CONJ={"":"","couro":"Conjunto de couro: corre 5% mais","ferro":"Conjunto de ferro: +20 de vida","obsidiana":"Conjunto de obsidiana: aguenta a lava por 5 segundos"}
static func conjunto(f:Dictionary)->String:
	var rp=str(f.get("rp","")) if f.get("rp") else ""
	if rp.length()<5:return ""
	var c=true;var fe=true;var ob=true
	for i in 5:
		var n=int(rp[i]);c=c and n>=1 and n<=3;fe=fe and n==4;ob=ob and n==5
	return "couro" if c else "ferro" if fe else "obsidiana" if ob else ""
func corrida()->float:return 1.0+minf(25.0,bn_soma(F(),"r")+(5.0 if conjunto(F())=="couro" else 0.0))/100.0
# a ferramenta que a coisa pede (a conta do servidor)
func fer_no(t:String)->String:
	var d=T.TIPOS[t];if d.get("mao"):return ""
	return "machado" if d.item in ["madeira","bordo"] else "picareta" if d.item=="pedra" or d.get("pic") else ""
static func dur(k:String,r:int)->int:return roundi(float(T.EQUIP[k].get("u",0))*float(T.RARO[r].x))
static func inteiro(e:Dictionary)->bool:return e.u<0 or e.u>1
static func nome_k(k:String,r:int)->String:return T.NOMES_R[k][r] if T.NOMES_R.has(k) else T.OBRAS[k].n if T.OBRAS.has(k) else k
static func raro_n(k:String,r:int)->String:return (["comum","incomum","rara"] if femi(T.OBRAS[k].n) else["comum","incomum","raro"])[r]
static func nome_e(e:Dictionary)->String:return (nome_k(e.k,e.r) if T.NOMES_R.has(e.k) else T.OBRAS[e.k].n+("" if e.u<0 else " "+raro_n(e.k,e.r))+(" +%d"%e.m if e.m else ""))+bn_n(e.get("bn"))
static func quebr(n:String)->String:return " quebrad"+("a" if femi(n) else "o")+("s" if n.begins_with("Luvas") or n.begins_with("Botas") else "")
static func usos(e:Dictionary)->String:return "" if e.u<0 else "%d de %d usos"%[e.u,dur(e.k,e.r)] if inteiro(e) else quebr(T.OBRAS[e.k].n).substr(1)
static func ico_e(e:Dictionary)->String:var k="%s_%d"%[e.k,e.r];return k if e.r and Interface.tem_ico(k) else e.k
func em_uso(f:String):
	for e in eq:if e.on and fam(e)==f:return e
	for e in eq:if fam(e)==f:return e
	return null
func tem_fam(f:String)->bool:return(true if F().get(f) else false) or em_uso(f)!=null      # f.especial é texto: bool() dá erro
# a arma que vale agora: a escolhida, ou a melhor que houver
func arma()->String:
	var f=F();if MAO=="soco":return MAO
	if MAO!="" and(T.DANO.has(MAO) or MAO=="especial") and f.get(MAO):return MAO
	for k in["especial","espada","lanca","machado"]:if f.get(k):return k
	return "soco"
static func nv_pic(f:Dictionary)->int:return 3 if f.get("picareta3") else 2 if f.get("picareta2") else 1 if f.get("picareta") else 0
# as armas de espada (som de lâmina) e as pesadas
const ESPADAS=["espada","espada2","espfogo","sabre","adaga","lamina"];const PESADAS=["martelof","machadog"]
func desenho(w:String)->String:
	var f=F();match w:
		"espada":return "espada2" if f.get("espada2") else "espada"
		"machado":return "machado2" if f.get("machado2") else "machado"
		"picareta":return["picareta","picareta","picareta2","picareta3"][nv_pic(f)]
		"especial":var e_=str(f.get("especial"));return e_ if Pessoa.OF.has(e_) else "espada2"
		"lanca","enxada","pa":return w
	return ""
func na_mao_e():
	var w=esp if esp!="" else arma();if w=="soco":return null
	var e=em_uso(w);return e if e and e.on and inteiro(e) else null
# ───────── a conta mudou: a barra, o que está na mão, o nível
var ultNM:=-1;var tNM:=-9.0
func eu(era)->void:
	eq=eqs(jogo.J.get("eq"));var a="user://barra%s.json"%jogo.args.get("conta","")
	if lido!=a:
		lido=a;MAO="";BAR=[null,null,null,null,null];NAB={};var d=JSON.parse_string(FileAccess.get_file_as_string(a)) if FileAccess.file_exists(a) else null
		if d is Dictionary and d.get("bar") is Array and d.bar.size()==5:BAR=d.bar;MAO=str(d.get("mao",""));for k in d.get("nab",[]):NAB[k]=1
	var n0=Interface.nivel(era)[0] if era!=null else 0;var n=Interface.nivel(float(jogo.J.get("xp",0)))[0]
	if n0 and n>n0:jogo.som("nivel");jogo.ui.avisa("Nível %d!"%n,"Você ficou mais forte.",2.6);_festa()
	arruma()
func arruma()->void:
	var e=na_mao_e();var i=e.id if e else 0;var t=jogo.uT
	if i!=int(n1(F().get("mao",0))) and(i!=ultNM or absf(t-tNM)>3):ultNM=i;tNM=t;jogo.rd.manda({"a":"nm","id":i})
	var m=false
	for f in T.FERRA:
		if tem_fam(f):
			if f in BAR or NAB.has(f):continue
			var q=BAR.find(null);if q<0 and f in["arco","cantil"]:
				q=BAR.find("");if q<0:for j in range(4,-1,-1):if not BAR[j] in T.FERRA:q=j;break
			NAB[f]=1;if q>=0:BAR[q]=f
			m=true
		elif NAB.has(f) or f in BAR:
			NAB.erase(f);if f in BAR:BAR[BAR.find(f)]=null
			m=true
	for k in T.ITENS:
		if inv(k)>0 and not k in BAR:
			var q=BAR.find(null);if q<0:break
			BAR[q]=k;m=true
	if m:guarda()
	jogo.ui.pai.queue_redraw();if jogo.mo.ab:jogo.mo.monta()
func guarda()->void:var f=FileAccess.open("user://barra%s.json"%jogo.args.get("conta",""),FileAccess.WRITE);if f:f.store_string(JSON.stringify({"mao":MAO,"bar":BAR,"nab":NAB.keys()}))
func conta(k:String):
	if k=="arco":return int(n1(jogo.J.get("fl",0)))
	if k=="cantil":return maxi(0,int(n1(jogo.J.get("ag",0))))
	return null if k in T.FERRA else inv(k)
func precisa(k:String)->bool:
	if k=="cantil":return conta(k)>0 and jogo.sede<60
	if inv(k)<=0:return false
	return jogo.sede<60 if k in["coco","melancia"] else T.COME.has(k) and jogo.fome<60
func segura(k:String)->bool:return k in T.FERRA and k==(esp if esp!="" else arma())
# quantas coisas vão na mochila (quem cai deixa tudo no mar)
func carga()->int:
	var n=0;var i=jogo.J.get("inv");if i is Dictionary:for k in i:n+=int(i[k])
	return n
func usados()->int:
	var s=int(n1(F().get("eqn",0)));for k in T.ITENS:s+=ceili(inv(k)/20.0)
	return s
func cabe()->int:return 30 if F().get("mochila") else 20
func cabe_mais(k:String)->int:return maxi(0,cabe()-usados())*20+(20-inv(k)%20)%20
func cheia()->bool:
	if usados()<cabe():return false
	jogo.ui.avisa("Mochila cheia","Volte e guarde o que já achou.",1.8);return true
func usa_barra(i:int)->void:
	var k=BAR[i];if jogo.estado!="jogo":return
	if k==null or k=="":jogo.mo.abre();return
	if k in T.FERRA or k=="corda":pega_fer(k)
	elif T.COME.has(k) or T.CRU.has(k):come(k)
	elif str(k).begins_with("m_"):jogo.rg.faz(["po",k])
	else:jogo.mo.abre()
func pega_fer(k:String)->void:
	if not F().get(k):
		if tem_fam(k):var e=em_uso(k);var n=T.OBRAS[e.k].n;jogo.som("erro");jogo.ui.avisa(n+quebr(n),"Conserte na bigorna: na forja ou no Navio Mercante.",2.6)
		return
	if k=="cantil":bebe();return
	if k=="arco":
		# tocar de novo no arco guarda ele
		if esp==k:solta_mao();return
		esp=k;guard=-1.0;jogo.som("pega");arruma();jogo.ui.avisa("Arco na mão","Segure para mirar: fere mais. O toque rápido atira sozinho, mas pode errar." if n1(jogo.J.get("fl",0))>0 else "Faltam flechas: faça em Criar.",2.6);return
	if k=="vara":
		if esp==k:jogo.psc.joga();return
		esp=k;guard=-1.0;jogo.som("pega");arruma();jogo.ui.avisa("Vara na mão","Vire-se para a água e use o botão de ataque para jogar a linha.",3.2);return
	if k=="corda":
		var o=null;if not jogo.br.bordo and jogo.br.pil==null:
			var L=[];animais(jogo.pos,L);for q in L:if q.get("f")!=null and q.get("i")=="corda" and(o==null or q.q<o.q):o=q
		if o:o.f.call()
		else:jogo.ui.avisa("Corda","Chegue perto de um animal para amarrar.",2.0)
		return
	esp="";guard=-1.0;MAO=k;guarda();jogo.som("pega");arruma()
func solta_mao()->void:esp="";guard=-1.0;MAO="soco";guarda();jogo.som("pega");arruma()
# ───────── comer e beber
var bo=null
func vida_max()->float:return roundf((140.0 if F().get("lar") else 100.0)*(1.0+bn_soma(F(),"h")/100.0))+(20.0 if conjunto(F())=="ferro" else 0.0)
func come(k:String)->void:
	if inv(k)<=0:return
	if T.CRU.has(k):jogo.ui.avisa("Carne crua" if k=="carne" else "Peixe cru","Asse na fogueira antes de comer.",2.2);return
	var c=T.COME.get(k);var mx=vida_max();if c==null or(jogo.sede if c.s>c.f else jogo.fome)>97 and not(c.v>=T.CURA and jogo.hp<mx):return
	jogo.fome=minf(100,jogo.fome+c.f);jogo.sede=minf(100,jogo.sede+c.s)
	if jogo.hp<mx:
		var n=roundi(minf(mx-jogo.hp,c.v));jogo.hp=minf(mx,jogo.hp+c.v);if n>0:jogo.ui.ganha("vida","+%d vida"%n,1.7)
	jogo.J.inv[k]=inv(k)-1;jogo.rd.manda({"a":"k","k":k});jogo.sn.toca("come_coco" if k=="coco" else "come",1,.8 if k=="assada" else 1.0);if k=="coco":jogo.som("bebe")
	boca("come",k);arruma()
func bebe()->void:
	if conta("cantil")<=0:jogo.ui.avisa("Cantil vazio","Encha no coletor de chuva da sua ilha.",2.4);return
	if jogo.sede>97:jogo.ui.avisa("Você está sem sede","",1.4);return
	jogo.J.ag=conta("cantil")-1;jogo.sede=minf(100,jogo.sede+35);jogo.rd.manda({"a":"bk"});jogo.som("bebe");boca("bebe","cantil");arruma()
func boca(n:String,k:String)->void:
	if jogo.golpe>=0:return
	bo={"n":n,"k":k,"t":0.0,"T":1.75 if n=="bebe" else 1.7,"b":0,"r":.128 if n=="bebe" else minf(.085,float(T.cit.get(k,["",.08])[1])*.95)}
# a boca e o gesto, por cima da passada. Chamado por main.pose antes de P.poe
# o aceno de quem cumprimenta: -1 quando não há
var ace:=-1.0
# a festa de quem subiu de nível: agacha, salta com os braços para cima e comemora com os punhos. -1 quando não há
var fes:=-1.0
func pose(P:Pessoa,dt:float)->void:
	if fes>=0:
		fes+=dt/1.9;if fes>=1 or jogo.golpe>=0 or jogo.pega>=0 or mart>=0 or jogo.nada or jogo.ar>.05 or jogo.vel>2.5:fes=-1.0
		else:ace=-1.0;bo=null;P.larga_boca();P.mistura("festa",fes,(1.0-Mundo.ss(.4,2.5,jogo.vel))*Mundo.ss(0,.04,fes)*(1.0-Mundo.ss(.93,1.0,fes)),false)
	if ace>=0:
		ace+=dt/1.55;if ace>=1 or jogo.golpe>=0 or jogo.pega>=0 or mart>=0 or jogo.nada:ace=-1.0
		else:P.mistura("acenoE" if P.fer!="" and P.fer!="arco" else "aceno",ace,1.0,false)
	if bo!=null:
		bo.t+=dt;var f=bo.t/bo.T;if f>=1 or jogo.golpe>=0 or jogo.pega>=0 or jogo.nada:bo=null;P.larga_boca()
		else:
			var q=int(jogo.cfg.q);P.boca(bo.n,f,jogo.cs.ob_.item(bo.k,q),Casas.mt(q),bo.r)
			if bo.n=="come" and bo.b<3 and f>[.32,.53,.74][bo.b] and P.itm.visible:bo.b+=1;var o=P.itm.global_position;jogo.br.ag.solta(o.x,o.y,o.z,Color(T.cit.get(bo.k,["#c79458"])[0]),6 if q else 3,{"e":.04,"f":.45,"vy":.30,"g":-6,"s":.0085,"v":.45,"k":5})
	if jogo.golpe>=0:P.gesto(gn,jogo.golpe,jogo.vel)
	elif mart>=0:
		var a=mart;mart+=dt/1.2;P.gesto("martelo",clampf(a,0,1),jogo.vel);for b in[.25,.55,.85]:
			if a<b and mart>=b:jogo.som("martelo");jogo.br.ag.solta(jogo.pos.x+sin(jogo.yaw)*.62,jogo.pos.y+1.12,jogo.pos.z+cos(jogo.yaw)*.62,Color("e2b87c"),5,{"s":.04,"f":2.2,"vy":2,"q":jogo.pos.y+.06,"v":.7,"e":.12})
		if mart>=1 or jogo.nada or jogo.br.bordo:mart=-1.0
# quanto o corpo dá um passo até o alvo, para a ferramenta encostar nele (só no desenho)
func avanco()->float:
	var t=jogo.golpe if jogo.golpe>=0 else jogo.pega;var a=alvo if jogo.golpe>=0 else pegaEm;if t<0 or a==null or a.has("lav") or not a.has("x") and not a.has("t") or a.has("arq") or a.has("mira"):return 0.0
	var d=Vector2(a.x-jogo.pos.x,a.z-jogo.pos.z).length();var r=a.r;var D=.98+r*.4 if gn=="lenha" else r*.84+1.2 if gn=="pedra" else r*.75+.62 if gn=="fruta" else .98
	if jogo.golpe<0:D=.98
	return clampf(d-D,-.3,.95)*Mundo.ss(.04,.42,t)*(1-Mundo.ss(.68,1,t))
var pegaEm=null
# três marteladas, de quem acabou de criar ou construir alguma coisa
var mart:=-1.0
func martela()->void:
	if jogo.br.bordo or jogo.nada:return
	mart=0.0;jogo.golpe=-1.0;jogo.pega=-1.0
# ───────── o que aparece na mão agora
var guard:=-1.0;var ferG:=""
func veste(P:Pessoa)->void:
	var b=jogo.br;var livre=jogo.cn.M!=null or jogo.nada or b.bordo or b.pil!=null or b.sb!=null or b.aqui()!=null and b.pul.size()>0 or jogo.so.ocupa(jogo.rd.eu) or jogo.arb.ativo();var n=""
	if not livre:
		if bo!=null or lida!=null:pass
		elif jogo.golpe>=0 or guard>0:n=ferG
		elif mart>=0:n="martelo"
		elif jogo.ct.on():n=""
		elif jogo.pas.balde:n=""      # com o balde na mão, a arma fica guardada
		elif esp=="arco":n="arco"
		elif esp=="vara":n=""
		elif jogo.pega<0:n=desenho(arma())
	elif bo!=null:bo=null;P.larga_boca()
	P.mao(n,bool(F().get("escudo",0)) and not jogo.nada and n!="arco");P.aljava(esp=="arco");if n=="arco":P.corda(jogo.golpe if gn=="arco" else -1.0,true)
	P.aprimora(str(F().get("ml","")))
# ───────── bater
# subiu de nível: a comemoração e o chafariz dourado do navegador (comecaFesta)
func _festa()->void:
	if jogo.estado!="jogo" or jogo.br.bordo or jogo.br.pil!=null or jogo.nada:return
	fes=0.0
	var p:Vector3=jogo.pos;var q:=clampi(int(jogo.cfg.q),0,2);var ag=jogo.br.ag
	jogo.efx.coluna(p,2.7,.62,3,1.5)
	ag.solta(p.x,p.y+1.9,p.z,Color("ffd84d"),[10,20,34][q],{"e":.35,"f":2.6,"vy":3.4,"g":-5.5,"s":.034,"v":1.0});ag.solta(p.x,p.y+.3,p.z,Color("ffe9a0"),[5,10,16][q],{"e":.7,"f":.5,"vy":2.2,"g":-.4,"s":.024,"v":1.3})
var cd:=0.0;var alvo=null;var gn:="soco";var gT:=.48;var bateu:=true;var soou:=true;var comb:=0;var tG:=-9.0;var sg=null
const GOL={"madeira":"lenha","bordo":"lenha","pedra":"pedra","ferro":"pedra","ouro":"pedra","obsidiana":"pedra","fibra":"fruta"}
const SOMP={"madeira":"machada","bordo":"machada","pedra":"pedra","ferro":"ferro","ouro":"ouro","obsidiana":"obsidiana","fibra":"fibra"}
func falta(t:String)->String:
	var k=T.TIPOS[t];var f=F();var i=k.item
	if k.get("mao"):return ""
	if k.get("mac") and not f.get("machado2"):return "Precisa do machado de ferro"
	if i=="madeira" and not f.get("machado"):return "Precisa de um machado"
	if i=="pedra" and not f.get("picareta"):return "Precisa de uma picareta"
	if int(k.get("pic",0))>nv_pic(f):return "Precisa da picareta de ouro" if int(k.pic)>2 else "Precisa da picareta de ferro"
	return ""
var corT:=Color("6f4f34")
func bate(no=null,muda=null,em=null)->void:
	var b=jogo.br;if jogo.estado!="jogo" or jogo.golpe>=0 or jogo.nada or cd>0 or b.bordo or b.pil or b.sb:return
	if no==null and muda==null and em==null and esp!="":
		if esp=="vara":jogo.psc.joga()
		else:jogo.arq.toque()
		return
	var w=arma()
	if no:
		var q=falta(no.t);if q!="":jogo.ui.avisa(q,"Faça em Criar.",2.2);return
		var i=T.TIPOS[no.t].item;gn=GOL[i];gT=T.LIDA/(1.0+bn_v(F(),fer_no(no.t),"g")/100.0);cd=gT+.1;alvo=no;ferG=desenho("machado") if gn=="lenha" else desenho("picareta") if gn=="pedra" else ""
	else:
		alvo=em if em!=null else escolhe() if muda==null else null
		if w=="pa" and(alvo==null or alvo.has("g")):
			alvo=lavra(muda if muda else na_pa());if alvo==null:return
		if w=="enxada" and(alvo==null or alvo.has("g")):
			var q=ara;if q==null:jogo.som("erro");jogo.ui.avisa("Are a terra da sua ilha","A enxada só trabalha na sua ilha.",2.6);return
			if q[4]!="":jogo.som("erro");jogo.ui.avisa(q[4],"Procure um pedaço de terra livre.",2.2);return
			var I=jogo.M.L[jogo.minha];alvo={"lav":"az","lx":q[0],"lz":q[2],"ry":q[3],"x":I.x+q[0],"z":I.z+q[2]}
		var ra=1.0+bn_v(F(),w,"a")/100.0;gT=.48/ra;cd=.62 if w=="enxada" else 1.0 if w=="pa" else .54/ra;ferG=desenho(w);var o=Pessoa.OF.get(ferG,-1)
		comb=(comb+1)%3 if jogo.uT-tG<1.7 else 0;tG=jogo.uT
		gn="estoca" if o==15 else "pedra" if w=="enxada" else "cava" if w=="pa" else("lutaM%d"%comb if o==13 and(ferG.begins_with("machado") or ferG in PESADAS) else "lutaE%d"%comb if o>=0 else["soco","soco1","soco2"][comb])
		if w=="pa":
			if alvo.has("lav") and alvo.lav=="mu":gn="pedra"
			else:gT=.96
		jogo.som("golpe_espada" if ferG in ESPADAS else "golpe_pesado" if w in["machado","picareta","enxada"] or ferG in PESADAS else "golpe_leve")
	if alvo and not alvo.has("lav"):jogo.yaw=atan2(alvo.x-jogo.pos.x,alvo.z-jogo.pos.z)
	mart=-1.0;bateu=false;soou=no==null;guard=2.2;jogo.golpe=0.0;jogo.pega=-1;jogo.rd.ngolpe+=1
# a pá: uma árvore dá muda; no chão, cava na frente (ou embaixo dos pés, dentro do buraco e parado)
func na_pa():
	var p:Vector3=jogo.pos;var n=null;var q=2.7;var fx=sin(jogo.yaw);var fz=cos(jogo.yaw)
	for I in jogo.M.viz:
		if Vector2(p.x-I.x,p.z-I.z).length()>I.m.r*1.8:continue
		for k in I.m.pl.size():
			var v=I.m.pl[k];if not T.MUDA.has(v[0]) or not I.vivo[k] and v.size()<8:continue
			var x=I.x+v[1]-p.x;var z=I.z+v[3]-p.z;var e=sqrt(x*x+z*z);if e<minf(q,v[6]+1.35) and(e<.8 or(x*fx+z*fz)/e>.6):q=e;n=de(I,k)
	return n
func lavra(n):
	var p:Vector3=jogo.pos
	if n:
		var e=maxf(.1,Vector2(p.x-n.x,p.z-n.z).length());var X=n.x+(p.x-n.x)/e*.6;var Z=n.z+(p.z-n.z)/e*.6;jogo.yaw=atan2(n.x-p.x,n.z-p.z);return {"lav":"mu","n":n,"x":X,"z":Z,"lx":X,"lz":Z}
	var cv=jogo.cav;var c=cv.ponto(false);var A=jogo.area;var fu=0.0;for I in jogo.M.viz:if I.sl!=null:fu=maxf(fu,I.fundo(p.x-I.x,p.z-I.z))
	if fu>.45 and jogo.vel<.8:
		var b=cv.ponto(true);if c==null or jogo.M.alt(c.x,c.z)-p.y>.35 or b!=null and b.p<c.p-3:c=b
	if c==null or jogo.M.alt(c.x,c.z)<.18 or jogo.M.piso(c.x,c.z,p.y+.3,p.y+.3)>-50:jogo.som("erro");jogo.ui.avisa("Aqui não dá para cavar","Procure um pedaço de terra ou areia.",2.2);return null
	if c.p>=Cava.LIM:jogo.som("erro");jogo.ui.avisa("Aqui já foi cavado 2 vezes","Cave em outro lugar.",2.2);return null
	corT=Color(Cava.TERRA[Cava.bio(c.I)]);return {"lav":"cv","x":c.x,"z":c.z,"lx":c.x,"lz":c.z}
# quem o golpe acerta: bicho ou pessoa que não é do grupo, na frente de quem bate
func escolhe():
	var p:Vector3=jogo.pos;var fx=sin(jogo.yaw);var fz=cos(jogo.yaw);var al=1.3 if arma()=="lanca" else .4;var m=null;var md=1e9;var ag=Time.get_unix_time_from_system();var S=jogo.tu.alvo(5.0);if S!=null:return {"P":S,"x":S.x,"z":S.z,"r":.4}
	for L in[jogo.fr.l,jogo.pi.l]:
		for e in L.values():
			if L==jogo.fr.l and(e.cai or e.esc or not e.tem) or L==jogo.pi.l and e.cai>0:continue
			var r=float(e.F.r)*(e.tam if L==jogo.fr.l else 1.0);var dx=e.x-p.x;var dz=e.z-p.z;var d=sqrt(dx*dx+dz*dz);if d>r+2.1+al:continue
			var s=d-(dx*fx+dz*fz)/maxf(d,.01)*1.5-2.2;if s<md:md=s;m={"e":e,"pi":L==jogo.pi.l,"x":e.x,"z":e.z,"r":r}
	for P in jogo.gt.l.values():
		if not P.on or P.p==null or P.modo==1 or P.ini or P.n in jogo.grupo or P.imu>ag or float(jogo.J.get("xp",0))<T.INICIANTE:continue
		var dx=P.x-p.x;var dz=P.z-p.z;var d=sqrt(dx*dx+dz*dz);if d>2.5+al:continue
		var s=d-(dx*fx+dz*fz)/maxf(d,.01)*1.8-1.4;if s<md:md=s;m={"P":P,"x":P.x,"z":P.z,"r":.4}
	if m:return m
	for a in jogo.gd.l.values():
		if a.m>0 or a.jp==jogo.rd.eu or a.mas:continue
		var dx=a.x-p.x;var dz=a.z-p.z;var d=sqrt(dx*dx+dz*dz);if d>2.3+al:continue
		var f=(dx*fx+dz*fz)/maxf(d,.01);if f<(.55 if a.dn==1 else 0.0) and d>.7:continue
		if d-f*1.5<md:md=d-f*1.5;m={"g":a,"x":a.x,"z":a.z,"r":.4}
	return m if m!=null else alvo_muro(al)
# o trecho de muralha que o golpe pega: o mais perto, na frente; na própria ilha, na de amigo ou do grupo, nenhum (alvoMuro, no navegador)
func alvo_muro(al:float):
	var p:Vector3=jogo.pos
	for I in jogo.M.viz:
		var v:=Vector2(p.x-I.x,p.z-I.z)
		if I.mur.is_empty() or v.length()>I.m.r*1.4 or nossa(I):continue
		var q=null;var D:=2.1+al;var c_:=Vector2.ZERO
		for t in I.mur:
			if not I.mu.has(int(t.s)):continue
			var c:=Geometry2D.get_closest_point_to_segment(v,Vector2(t.t[0],t.t[1]),Vector2(t.t[2],t.t[3]));var d:=c.distance_to(v)
			if d<=D:D=d;q=t;c_=c
		if q==null:continue
		var X:float=I.x+c_.x;var Z:float=I.z+c_.y;var h:=Vector2(X-p.x,Z-p.z).length()
		if h>.9 and((X-p.x)*sin(jogo.yaw)+(Z-p.z)*cos(jogo.yaw))/h<.1:continue
		return {"mu":int(q.s),"I":I,"x":X,"z":Z,"r":.4}
	return null
func bate_muro(a:Dictionary)->void:
	var p:Vector3=jogo.pos;var I=a.I;var s:int=a.mu;var al:=float(T.ESPEC.get(str(F().get("especial")),{}).get("al",0)) if arma()=="especial" else 0.0
	if not I.mu.has(s) or Vector2(a.x-p.x,a.z-p.z).length()>3.4+al:return
	jogo.rd.manda({"a":"mwb","i":I.i,"s":s,"w":arma()});var pe:bool=int(I.mu[s].nv)>1;jogo.som("pedra" if pe else "madeira")
	var y:float=p.y+1.0
	for c in(["a39c8c","857f72"] if pe else["a8764a","d2a878"]):jogo.br.ag.solta(a.x,y,a.z,Color(c),7,{"e":.5,"f":2.4,"vy":2.6,"g":-10,"s":.06,"v":.8})
	colhi=[Vector3(a.x,y,a.z),p.y+.1,jogo.uT]
func acerta()->void:
	var a=alvo;if a==null or a.has("mira"):return
	if a.has("arq"):jogo.arq.atira(a);return
	if a.has("mu"):bate_muro(a);return
	var p:Vector3=jogo.pos;var ag=jogo.br.ag
	if a.has("lav"):
		var h=jogo.M.chao_de(a.x,a.z,p.y+.3);var m={"a":a.lav,"x":Rede.r2(a.lx),"z":Rede.r2(a.lz)};if a.lav=="az":m.r=a.ry
		if a.lav=="mu":m.i=a.n.I.i;m.n=a.n.k
		jogo.rd.manda(m);jogo.som("terra")
		if a.lav=="cv":ag.solta(a.x,h+.05,a.z,corT,7,{"e":.4,"f":.9,"vy":1.2,"s":.05,"q":h-.2})
		else:ag.solta(a.x,h+.12,a.z,Color("7d5433"),16,{"e":1.6 if a.lav=="az" else .5,"f":2.2,"vy":3,"s":.07,"q":h+.04})
		colhi=[Vector3(a.x,h+.2,a.z),h+.1,jogo.uT];return
	if a.has("t"):
		if not a.I.vivo[a.k]:return
		jogo.rd.manda({"a":"b","i":a.I.i,"n":a.k});sacode(a.I,a.k);jogo.som(SOMP[T.TIPOS[a.t].item])
		var x=a.x+(p.x-a.x)*.35;var z=a.z+(p.z-a.z)*.35;colhi=[Vector3(x,a.y+.7,z),a.y+.12,jogo.uT];lascas(a,x,a.y,z)
	elif a.has("g"):
		var g=a.g;if not jogo.gd.l.has(g.id) or Vector2(g.x-p.x,g.z-p.z).length()>3.8:return
		jogo.rd.manda({"a":"gb","id":g.id,"w":arma()});jogo.som("acerto_carne");g.dor=.22;jogo.gd.voz(g,1.0);ag.solta(g.x,g.y+[.35,.55,.55,.6,.95,.3,.2][g.k],g.z,Color("fff1c9"),6,{"f":2.6,"s":.05});colhi=[Vector3(g.x,g.y+.5,g.z),g.y+.1,jogo.uT]
	elif a.has("e"):
		var e=a.e;if Vector2(e.x-p.x,e.z-p.z).length()>a.r+3.6:return
		if a.pi:
			if e.cai>0:return
			var I=e.i;jogo.rd.manda({"a":"e","i":I,"e":e.id,"w":arma()});e.dor=maxf(e.dor,.22);jogo.som("acerto_fantasma" if e.fan else "acerto_espada" if ferG in ESPADAS else "acerto_carne");ag.solta(e.x,e.y+.9,e.z,Color("fff1c9"),7)
		elif not e.cai:jogo.fr.apanha(e)
		colhi=[Vector3(e.x,e.y+.6,e.z),e.y+.1,jogo.uT]
	elif a.has("P"):
		var P=a.P;if Vector2(P.x-p.x,P.z-p.z).length()>3.6:return
		jogo.rd.manda({"a":"p","id":P.id,"w":arma()});jogo.som("acerto_carne");ag.solta(P.x,P.y+1.2,P.z,Color("fff1c9"),7)
# ───────── lascas, folhas e poeira
func folhas(x:float,y:float,z:float,n:int,e:float,f:float)->void:
	for i in 3:jogo.br.ag.solta(x,y,z,Color(["6fb93c","86c944","5aa638"][i]),ceili(n/3.0),{"k":4,"e":e*2,"f":f*.9,"vy":f*1.1,"g":-2.4,"s":.075,"v":1.6})
func bordo(x:float,y:float,z:float,n:int,e:float,f:float)->void:
	for i in 2:jogo.br.ag.solta(x,y,z,Color(["c8402a","e2502c"][i]),ceili(n/2.0),{"k":4,"e":e*2,"f":f*.6,"vy":f*.5,"g":-1.4,"s":.08,"v":2.4})
func lascas(a:Dictionary,x:float,y:float,z:float)->void:
	var ag=jogo.br.ag;var i=T.TIPOS[a.t].item;var k=a.s;var t=a.t
	if i in["madeira","bordo"]:
		ag.solta(x,y+1.1,z,Color("d98a63" if i=="bordo" else "e2b87c"),9,{"s":.055,"f":3.4,"vy":2.6,"q":y+.08,"v":1})
		var pa=1.2 if t=="palma" else 0.0;if t!="seca":ag.solta(a.x+pa*cos(a.ry),y+4.6*k,a.z-pa*sin(a.ry),Color("ffffff" if t=="pinheiro" else "e2502c" if t=="bordo" else "6fbb52"),2 if t=="bordo" else 5,{"e":1.8,"f":.9,"vy":-.2,"g":-2.2,"s":.07,"v":1.7})
		if t=="bordo":bordo(a.x,y+3*k,a.z,4,1.6*k,.5)
	elif i=="fibra":folhas(a.x,y+.55*k,a.z,6,.55*k,1.5);ag.solta(x,y+.7,z,Color("f0303f"),3,{"s":.05,"f":1.4,"vy":2.4,"g":-8,"q":y+.05})
	else:
		ag.solta(x,y+.6,z,Color(T.COR[t]),8,{"s":.07,"f":3.6,"vy":3,"q":y+.08,"v":1});ag.solta(x,y+.65,z,Color("ffe9a0"),7,{"s":.03,"f":5.5,"vy":2.4,"g":-7,"v":.3})
# o que foi colhido pula do lugar
var colhi=null
func ganho(k:String,n:int)->void:
	if colhi and jogo.uT-colhi[2]<1.5 and jogo.cfg.q>0:var c=T.cit.get(k,["#c79458",.08]);var o:Vector3=colhi[0];jogo.br.ag.solta(o.x,o.y,o.z,Color(c[0]),mini(n,4),{"e":.5,"f":1.2,"vy":3.4,"s":c[1],"fixo":1,"v":1,"q":colhi[1]})
	jogo.ui.ganha(k,"+"+nome(k,n))
# ───────── as plantas e pedras perto
func de(I,k:int)->Dictionary:var p=I.m.pl[k];return {"I":I,"k":k,"t":str(p[0]),"x":I.x+p[1],"y":p[2]-I.sink,"z":I.z+p[3],"ry":float(p[4]),"s":float(p[5]),"r":float(p[6]),"o":p[7] if p.size()>7 else null}
# solto: [o que se pega do chão mais perto, até 2 m]; preso: [árvore, pedra ou arbusto ao alcance]
func perto()->Array:
	var p:Vector3=jogo.pos;var a=null;var qa=2.0;var b=null;var qb=3.2
	for I in jogo.M.viz:
		if I.sink>4 or Vector2(p.x-I.x,p.z-I.z).length()>I.m.r*1.8:continue
		var X=p.x-I.x;var Z=p.z-I.z;var P=I.m.pl
		for k in P.size():
			var q=P[k];var dx=q[1]-X;if dx>3.2 or dx<-3.2:continue
			var dz=q[3]-Z;if dz>3.2 or dz<-3.2 or not I.vivo[k]:continue
			var d=sqrt(dx*dx+dz*dz)
			if T.TIPOS[q[0]].get("mao"):
				if d<qa:qa=d;a=[d,I,k]
			elif d<qb and d<q[6]+1.7:qb=d;b=[d,I,k]
	return [a,b]
func lugar(x:float,z:float)->Callable:return func():return Vector2(x,z)
# o que dá para fazer aqui: o mais perto entre os barcos, o chão e as plantas. Árvore, pedra ou arbusto, só quando não há mais nada
func acao()->Variant:
	if jogo.so.caido():return null
	var br=jogo.br;var m=br.acao();if br.bordo or br.pil or br.sb or jogo.J.is_empty():return m
	var L=[];if m:L.append(m)
	var p:Vector3=jogo.pos;var no_b=br.aqui()!=null
	var pt=perto() if not no_b and not jogo.fa.alto() else [null,null]
	if pt[0] and absf(p.y-(pt[0][1].m.pl[pt[0][2]][2]-pt[0][1].sink))<2.2:
		var o=de(pt[0][1],pt[0][2]);var i=T.TIPOS[o.t].item
		L.append({"q":pt[0][0]*.8,"r":"Pegar","i":i,"a":1.0,"p":lugar(o.x,o.z),"f":func():if o.I.vivo[o.k]:pega(o.x,o.z);jogo.rd.manda({"a":"b","i":o.I.i,"n":o.k});jogo.som("pega")})
	for q in coisas(p,no_b):L.append(q)
	# com o balde cheio do tanque: no cocho, enche a água; senão, joga em volta
	if jogo.pas.balde and not jogo.nada and not no_b:
		var J_=jogo.M.L[jogo.minha] if jogo.minha>=0 else null;var lc=J_.lg.get("cocho") if J_!=null else null;var dc:=Vector2(p.x-J_.x-float(lc[0]),p.z-J_.z-float(lc[1])).length() if lc else 9.0;var f_:=Vector2(sin(jogo.yaw),cos(jogo.yaw))
		L.append({"q":.05 if dc<3.6 else 1.3,"r":"Encher" if dc<3.6 else "Jogar","i":"sede","a":9.0,"p":lugar(p.x+f_.x*.8,p.z+f_.y*.8),"f":com("rega",p.x+f_.x*.8,p.z+f_.y*.8,func():jogo.rd.manda({"a":"bj"});jogo.som("agua"))})
	jogo.pi.acoes(L);jogo.nm.acoes(L)
	jogo.arb.acoes(L)
	jogo.so.acoes(L)
	var pe_=jogo.px.perto;if pe_:L.append({"q":pe_[0]*.6,"r":"Pegar","i":Peixes.ESP[pe_[1].e],"a":.4,"p":lugar(pe_[3],pe_[5]),"f":jogo.px.pega})
	animais(p,L)
	m=null;for o in L:if m==null or o.q<m.q:m=o
	if (m==null or m.get("f")==null) and pt[1] and not jogo.nada:
		if arma()=="pa":
			var n=na_pa();if n:return {"q":9.0,"r":"Muda","i":"m"+n.t,"a":n.r*.85+.9,"p":lugar(n.x,n.z),"f":func():if cd<=0:bate(null,n)}
		var o=de(pt[1][1],pt[1][2])
		if o.o and o.o.jov:
			var f=Mudas.falta(o.I.m.pl[o.k]);var nn=str(T.MUDAI[o.t].n)
			if not o.o.w and f>5 and nossa(o.I) and not jogo.pas.balde:return {"q":9.0,"r":"Com sede","i":"sede","fa":nn+" com sede","fb":"Encha o balde no tanque de chuva e jogue aqui."}
			return {"q":9.0,"r":"Crescendo","i":"m"+o.t,"fa":nn+(": fica pronta em "+tempo(f) if f>0 else ": quase pronta"),"fb":""}
		var c=T.CORTE[T.TIPOS[o.t].item];var fa=falta(o.t)
		if fa!="":return {"q":9.0,"r":c[0],"i":c[1],"fa":fa,"fb":"Faça em Criar."}
		return {"q":9.0,"r":c[0],"i":c[1],"rep":o,"a":1.0 if o.t=="arbusto" else o.r*.85+.75,"p":lugar(o.x,o.z),"f":bate.bind(o)}
	return m
# ───────── as oficinas e as fogueiras: o que cada uma está fazendo. A de fábrica fica pelo nome (fn, cp, pd, cz); as que a pessoa pôs a mais, pelo número
const OFI={"fn":["forja","Forja"],"cp":["carp","Usar"],"pd":["pedr","Usar"],"cz":["fogueira","Cozinhar"]};const FOGO=12;const LENHA=20;const ASSA=30.0
static func poe_fila(I,k,f)->void:
	if f is Array and f.size()>3:var t=Time.get_ticks_msec();I.ofi[k]={"l":f[0],"p":f[1] if f[1] is Dictionary else {},"a":t+float(f[2])*1000,"z":t+float(f[3])*1000}
	else:I.ofi.erase(k)
static func poe_fogo(I,id:int,f)->void:
	if f is Array and f.size()>2:I.fgo[id]={"n":int(f[0]),"p":int(f[1]),"le":int(n1(f[4])) if f.size()>4 else -1}
	else:I.fgo.erase(id)
static func soma_(F)->int:
	var s=0;if F:for k in F.p:s+=int(F.p[k])
	return s
func oficinas(I,d:Dictionary)->void:
	I.ofi={};I.fgo={};for k in OFI:poe_fila(I,k,d.get(k))
	for e in(d.of if d.get("of") else []):poe_fila(I,int(e[0]),e[1])
	poe_fogo(I,0,d.get("fg"));for e in(d.fs if d.get("fs") else []):poe_fogo(I,int(e[0]),e[1])
# onde estão as bancadas (ou forjas, fogueiras…) desta ilha: [{id, x, y, z}]
func ofis(I,k:String)->Array:return tof(I).get(k,[])
# a lista de todas fica guardada até alguma coisa da ilha mudar: a conta é feita seis vezes por segundo
var cof:={}
func tof(I)->Dictionary:
	var c=cof.get(I.i);if c and is_same(c[0],I.co) and is_same(c[1],I.lg) and c[2]==(I.lar.ps.length() if I.lar else 0) and absf(c[3]-I.sink)<.05:return c[4]
	var D={}
	for k in["mesa","forja","carp","pedr","fogueira"]:var g=I.lg.get(k);if g:D[k]=[{"id":0,"x":I.x+float(g[0]),"z":I.z+float(g[1]),"y":float(g[3])-I.sink}]
	for o in I.co:
		var k={"mesa2":"mesa","forja2":"forja","carp2":"carp","pedr2":"pedr","fogueira2":"fogueira","bigorna":"bigorna"}.get(o[1]);if k:
			if not D.has(k):D[k]=[]
			D[k].append({"id":int(o[0]),"x":I.x+float(o[2]),"z":I.z+float(o[3]),"y":alto_co(I,o)})
	cof[I.i]=[I.co,I.lg,I.lar.ps.length() if I.lar else 0,I.sink,D];return D
# a altura de uma coisa que a pessoa pôs: o piso do andar dela, ou o chão
func alto_co(I,o:Array)->float:
	var h=I.altura(I.x+o[2],I.z+o[3]);var a=int(n1(o[8])) if o.size()>8 else 0
	if I.lar:
		var i=floori(float(o[2])/3.0);var j=floori(float(o[3])/3.0);var p=I.lar.P.get(Lar.ch(i,j,a));if p:h=maxf(h,p[4])
	return h-I.sink
# é minha, de quem mora comigo, de amigo ou do grupo
func nossa(I)->bool:
	if I.i==jogo.minha:return true
	if I.d is Dictionary:for n in[I.d.get("n")]+(I.d.mo if I.d.get("mo") else []):if n and(jogo.ui.ch.eh_amigo(Rede.limpa(str(n))) or jogo.br.perto_grupo(Rede.limpa(str(n)))):return true
	return false
func protegida(I)->String:return "" if not I.d is Dictionary else "Ilha de iniciante: protegida" if I.d.get("c") else "Protegida pelo escudo" if n1(I.d.get("s",0))>0 else ""
func das_oficinas(I,p:Vector3,L:Array)->void:
	var de=func(e):return Vector2(e.x-p.x,e.z-p.z).length()
	for e in ofis(I,"mesa"):
		var d=de.call(e);if d<2.3 and absf(p.y-e.y)<1.8:L.append({"q":d,"r":"Usar","i":"martelo","a":1.6,"p":lugar(e.x,e.z),"f":func():jogo.cr.abre("mesa");jogo.som("madeira")})
	for e in ofis(I,"bigorna"):
		var d=de.call(e);if d<2.5 and absf(p.y-e.y)<1.8:L.append({"q":d-.1,"r":"Bigorna","i":"bigorna","a":1.5,"p":lugar(e.x,e.z),"f":func():jogo.cr.abre("c");jogo.som("bigorna")})
	for o in OFI:
		for e in ofis(I,OFI[o][0]):
			var d=de.call(e);if d>3.4 or absf(p.y-e.y)>1.8:continue
			var F=I.ofi.get(e.id if e.id else o);var pr=soma_(F);var n=0;if F:for q in F.l:n+=int(q[1])
			var no=nossa(I);var dz=maxf(0,d-1)+.3 if o=="cz" else d;var lu=lugar(e.x,e.z)
			if pr>0 and(o=="fn" or not no or n==0):
				if dz-.3>(1.9 if o=="fn" else 1.4 if o=="cz" else 2.0):continue
				var pt="" if no else protegida(I);var id=e.id
				if pt!="":L.append({"q":dz+49.7,"r":"Roubar","i":"cadeado","fa":pt,"fb":""})
				else:L.append({"q":dz-.3,"r":"Pegar" if no else "Roubar","i":str(F.p.keys()[0]),"a":1.5,"p":lu,"f":func():
					if usados()>=cabe():jogo.som("erro");jogo.ui.avisa("Mochila cheia","Guarde os itens no baú da sua ilha.",2.4);return
					var m={"a":"fp"};if o!="fn":m.o=o
					if id:m.c=id
					jogo.rd.manda(m);jogo.som("pega")})
			elif no or o=="fn":
				if dz-.1>(1.6 if o=="cz" else 2.2):continue
				L.append({"q":dz-.1,"r":OFI[o][1],"i":"sopa" if o=="cz" else OFI[o][0],"a":1.5,"p":lu,"f":func():jogo.cr.abre(("f" if no else "c") if o=="fn" else o);jogo.som("pega" if o=="cz" else "madeira")})
	# a fogueira: assar o que está cru e pegar o que ficou pronto
	for e in ofis(I,"fogueira"):
		var q=maxf(0,de.call(e)-1);if q>1.9 or absf(p.y-e.y)>1.8:continue
		var g=I.fgo.get(e.id);var cru=0;for k in T.CRU:cru+=inv(k)
		var m={"c":e.id} if e.id else {};var lu=lugar(e.x,e.z)
		# a madeira da fogueira (servidor/fogo.js): apagada, é a primeira coisa a fazer; acesa, fica atrás de assar e pegar
		if g and g.le>=0 and g.le<LENHA and not jogo.pas.balde and q<=1.6:
			if inv("madeira")>0:L.append({"q":q+(.45 if g.le else -.3),"r":"Lenha %d/%d"%[g.le,LENHA],"i":"madeira","a":1.9,"p":lu,"f":func():pega(e.x,e.z);m.a="le";jogo.rd.manda(m);jogo.som("madeira")})
			elif g.le==0:L.append({"q":q+50.3,"r":"Lenha","i":"madeira","fa":"Fogueira apagada","fb":"Traga madeira para acender."})
		if g and g.p>0 and q<=1.4:L.append({"q":q,"r":"Pegar","i":"assada","a":1.9,"p":lu,"f":func():pega(e.x,e.z);m.a="ap";jogo.rd.manda(m);jogo.som("pega")})
		elif cru>0 and(g==null or g.n<FOGO) and q<=1.4:L.append({"q":q,"r":"Assar","i":"carne" if inv("carne")>0 else "peixea","a":1.9,"p":lu,"f":com("assa",e.x,e.z,func():m.a="as";jogo.rd.manda(m);jogo.som("chia"),crua())})
	# o cocho da própria ilha: comida e água para os animais
	if I.i==jogo.minha and I.lg.get("cocho"):
		var l=I.lg.cocho;var x=I.x+float(l[0]);var z=I.z+float(l[1]);var d=Vector2(x-p.x,z-p.z).length();if d<2.4:
			var rc=jogo.J.get("rc");if not rc is Array:rc=[0,0]
			var k="";for r in T.RACAO:if k=="" and inv(r)>0:k=r
			var n=mini(inv(k),mini(int(T.COCHO.vez),ceili((T.COCHO.cabe-rc[0])/float(T.RACAO[k])))) if k!="" else 0;var q=.1 if d<2 else d-.4
			if n<=0 and not jogo.pas.balde and rc[1]<T.COCHO.cabe*.5:L.append({"q":q+50.0,"r":"Água","i":"sede","fa":"Falta água no cocho","fb":"Encha o balde no tanque de chuva e traga aqui."})
			elif n>0:L.append({"q":q,"r":"Comida","i":k,"a":1.5,"p":lugar(x,z),"f":com("racao",x,z,func():jogo.rd.manda({"a":"ra"});jogo.som("pega"),k)})
# consertar o que quebrou na própria ilha: a casa, o cercado e a muralha
var queb:=[null,null,[]]
func reparos(I,p:Vector3,L:Array)->void:
	var x=p.x-I.x;var z=p.z-I.z;var q=2.6;var b=null
	if I.lar and(I.lar.dn.size() or I.qb.size()):
		if not is_same(queb[0],I.lar.dn) or not is_same(queb[1],I.qb):
			var l=I.qb.duplicate();if I.lar.dn.size():for e in I.lar.l:if I.lar.dn.has(Lar.txt(e)):l.append(e)
			queb=[I.lar.dn,I.qb,l]
		for e in queb[2]:
			var bo=str(e[0]) in["w","d","j"];var X=float(e[1])*3+(0.0 if bo and int(e[3]) else 1.5);var Z=float(e[2])*3+(0.0 if bo and not int(e[3]) else 1.5);var d=Vector2(X-x,Z-z).length();if d<q and absf(float(e[4])-I.sink-p.y)<3.4:q=d;b=Vector2(I.x+X,I.z+Z)
	if b:L.append({"q":q*.4+.7,"r":"Consertar","i":"martelo","a":2.2,"p":lugar(b.x,b.y),"f":func():jogo.rd.manda({"a":"cs"});jogo.som("madeira");martela()})
	var fe=I.mq.size()>0;if not fe:for s in I.mu:if I.mu[s].h<100:fe=true;break
	if not fe:return
	if I.trs==null:I.trs=[];jogo.rg.faz(["trechos"]);return
	q=3.2;b=null;var T_={};for e in I.mq:T_[int(e[0])]=1
	for s in I.mu:if I.mu[s].h<100:T_[s]=1
	for s in T_:
		if s>=I.trs.size():continue
		var t=I.trs[s];var A=Vector2(t[0],t[1]);var B=Vector2(t[2],t[3]);var c=Geometry2D.get_closest_point_to_segment(Vector2(x,z),A,B);var d=c.distance_to(Vector2(x,z));if d<q:q=d;b=(A+B)/2+Vector2(I.x,I.z)
	if b:L.append({"q":q*.4+.7,"r":"Consertar","i":"martelo","a":2.2,"p":lugar(b.x,b.y),"f":func():jogo.rd.manda({"a":"mwc"});jogo.som("madeira");martela()})
# o gesto de abaixar e pegar
func pega(x:float,z:float)->void:
	jogo.pega=0.0;tn="chao";tT=.72;jogo.golpe=-1.0;guard=.9;ferG="";pegaEm={"x":x,"z":z,"r":.3};jogo.yaw=atan2(x-jogo.pos.x,z-jogo.pos.z);var h=jogo.M.chao_de(x,z,jogo.pos.y+.3);colhi=[Vector3(x,h+.7,z),h+.1,jogo.uT]
# ───────── as tarefas do dia: regar, encher o cantil, beber com as mãos, assar, pôr comida no cocho, semear, plantar. O gesto e o que aparece na mão (maoTarefa, no navegador)
const DURG={"rega":1.6,"enche":1.35,"cuia":1.6,"assa":1.3,"racao":1.35,"laco":1.05,"lacob":1.1,"semeia":1.75,"muda":1.6}
var tn:="pega";var tT:=.7;var tk:="";var tS:=0.0;var tY:=0.0;var tO:=0.0
func tarefa(n:String,p,k:="")->void:
	if jogo.nada or jogo.br.bordo or jogo.br.pil!=null:return
	jogo.pega=0.0;jogo.golpe=-1.0;mart=-1.0;bo=null;tn=n;tT=DURG.get(n,.72);tk=k;tS=0.0;tO=0.0;guard=tT+.15;ferG="";pegaEm=null
	if p is Array:p=Vector2(p[0],p[1])
	if p!=null:
		tY=jogo.M.chao_de(p.x,p.y,jogo.pos.y+.3)+.1
		if n!="semeia":pegaEm={"x":p.x,"z":p.y,"r":.34 if n=="rega" else .5}
	else:tY=jogo.pos.y+.1
	if n=="enche":jogo.cs.ob_.item("cantil",int(jogo.cfg.q))
	elif n=="semeia":jogo.cs.ob_.item(saco(k),int(jogo.cfg.q))
	elif k!="":jogo.cs.ob_.item(k,int(jogo.cfg.q))
# um botão que faz a tarefa n e depois f
func com(n:String,x:float,z:float,f:Callable,k:="")->Callable:return func():tarefa(n,Vector2(x,z),k);f.call()
static func saco(k:String)->String:return "m:"+k if k!="" else "saquinho"
func crua()->String:
	for k in T.CRU:if inv(k)>0:return k
	return "carne"
# a cada quadro da tarefa: o item na mão, as gotas e as sementes
func na_tarefa(P:Pessoa,dt:float)->void:
	var t=minf(jogo.pega,1);var t0=tS;tS=t;var q=int(jogo.cfg.q);var ag=jogo.br.ag;var fx=Vector3(sin(jogo.yaw),0,cos(jogo.yaw));var G=P.global_transform;var ml=q>0
	var pas=func(v:float)->bool:return t0<v and t>=v
	var D:Vector3=P.sk.get_bone_global_pose(6)*Vector3(0,-.33,.03);var E:Vector3=P.sk.get_bone_global_pose(4)*Vector3(0,-.33,.03);var k="";var p=D;var s=0.0;var rx=0.0;var rz=0.0
	match tn:
		"enche":k="cantil";s=.15*Mundo.ss(.02,.12,t);rx=1.35*Mundo.ss(.16,.34,t)*(1-Mundo.ss(.62,.76,t))-.05
		"assa":if t<.6:k=tk;s=.12*Mundo.ss(.02,.14,t)*(1-Mundo.ss(.54,.60,t));rx=-.2
		"racao":var u=Mundo.ss(.46,.64,t);k=tk;s=.135*Mundo.ss(.02,.14,t)*(1-Mundo.ss(.58,.66,t));p=(D+E)*.5+Vector3(0,-.45*u*u,.05*u);rx=1.1*u-.15;rz=.3*u
		"semeia":k=saco(tk);s=.088*Mundo.ss(.02,.10,t)*(1-Mundo.ss(.90,.99,t));p=E+Vector3(0,.02,0);rx=-.1
	P.na_mao(jogo.cs.ob_.item(k,q) if k!="" and s>.001 else null,Casas.mt(q),s,p,rx,rz)
	var Q=G*p;D=G*D
	match tn:
		"enche":
			if pas.call(.34) or pas.call(.46) or pas.call(.58) or t>.64 and t<.86 and randf()<(.5 if ml else .2):
				var a=t<.62;ag.solta(D.x+fx.x*.05,D.y+(.06 if a else -.10),D.z+fx.z*.05,Color("cfeeff"),(6 if ml else 3) if a else 1,{"e":.05,"f":.5 if a else .08,"vy":.8 if a else -.2,"g":-7,"s":.013,"v":.4,"k":1})
		"cuia":
			var M=D.lerp(G*E,.5);if pas.call(.24) or pas.call(.30):ag.solta(M.x,M.y+.05,M.z,Color("cfeeff"),7 if ml else 4,{"e":.08,"f":.6,"vy":.9,"g":-7,"s":.014,"v":.4,"k":1})
			if t>.36 and t<.8 and randf()<(.55 if ml else .22):ag.solta(M.x+(randf()-.5)*.1,M.y-.05,M.z+(randf()-.5)*.08,Color("d9f4ff"),1,{"e":.02,"f":.1,"vy":-.2,"g":-8,"s":.012,"v":.5,"k":1})
		"assa":if pas.call(.54):ag.solta(D.x+fx.x*.1,D.y-.06,D.z+fx.z*.1,Color("ffb347"),12 if ml else 6,{"e":.1,"f":.9,"vy":1.7,"g":-2.2,"s":.014,"v":.7})
		"racao":if pas.call(.5) or pas.call(.56) or pas.call(.62):ag.solta(Q.x,Q.y,Q.z,Color(T.cit.get(tk,["#c79458"])[0]),6 if ml else 3,{"e":.12,"f":.4,"vy":.2,"g":-7,"s":.016,"v":.45,"k":5})
		"semeia":
			var w=(t-.21)/.13 if t>.21 and t<.34 else(t-.61)/.14 if t>.61 and t<.75 else -1.0
			if w>=0:
				for i in(3 if ml else 1):var v=.9+randf()*1.5;var b=jogo.yaw-1.0+2.0*w+(randf()-.5)*.35;ag.uma(D-Vector3(0,.02,0),Vector3(sin(b)*v,.45+randf()*.5,cos(b)*v),Color(T.SEMI.get(tk,["","#e2c07a","#c08f4a"])[1 if randf()<.5 else 2]),.0105+randf()*.004,.62,-6.5,5)
# acabou o gesto: depois de encher, um gole
func fim_tarefa(P:Pessoa)->void:
	var e=tn=="enche" and jogo.pega>=.8;P.larga_boca();jogo.pega=-1.0;tn="pega";tT=.7
	if e:boca("bebe","cantil");bo.t=.27*bo.T
# ───────── a enxada: mostra em verde (ou vermelho) onde a terra vai ser arada
var ara=null;var arM:MeshInstance3D=null;var tAr:=0.0
func mira_ara(q)->void:
	ara=q;if arM==null:
		arM=MeshInstance3D.new();var b=BoxMesh.new();b.size=Vector3(2.3,.34,1.6);arM.mesh=b;var m=ShaderMaterial.new();m.shader=load("res://sh/obra.gdshader");m.render_priority=7;m.set_shader_parameter("al",.34);arM.material_override=m;arM.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;jogo.add_child(arM)
	arM.visible=q!=null and arando();if q==null or jogo.minha<0:return
	var I=jogo.M.L[jogo.minha];arM.position=Vector3(I.x+q[0],q[1]-I.sink+.02,I.z+q[2]);arM.rotation.y=q[3];var c=Color("ff5a3c" if q[4]!="" else "7dff9a");arM.material_override.set_shader_parameter("cor",Vector3(c.r,c.g,c.b))
func arando()->bool:var b=jogo.br;return jogo.estado=="jogo" and arma()=="enxada" and jogo.minha>=0 and jogo.area!=null and jogo.area.i==jogo.minha and not jogo.ct.on() and not jogo.nada and not b.bordo and b.pil==null and b.sb==null
func ve_ara(dt:float)->void:
	if not arando():
		if arM and arM.visible:arM.visible=false
		ara=null;return
	tAr-=dt;if tAr<=0 and jogo.golpe<0 and jogo.rg.voo==0:tAr=.09;jogo.rg.faz(["ara"])
# as mochilas e os montes do chão, as caixas e a água
func coisas(p:Vector3,no_b:bool)->Array:
	var L=[]
	for b in BOL.values():
		var d=Vector2(b.x-p.x,b.z-p.z).length();if d>(3.1 if b.cx else 2.2) or absf(b.y-p.y)>2.8:continue
		var l=b.l;var id=b.id;L.append({"q":d,"r":"Abrir" if b.cx else "Pegar","i":"bau" if b.cx else str(b.eq[-1][0]) if b.eq.size() and l.is_empty() else ico_(l[0]) if l.size()==1 else "mao" if b.it else "mochila","a":1.2 if b.cx else 1.0,"p":lugar(b.x,b.z),"f":func():
			if not b.cx:pega(b.x,b.z)
			else:jogo.som("abre")
			jogo.rd.manda({"a":"m","id":id})})
	if no_b:return L
	# onde a pá passou: plantar a muda
	if not jogo.nada and leva()==null:
		var cv=jogo.cav.cova();if cv!=null:
			var l=[];for k in T.MUDA:if int(n1(jogo.J.get("se",{}).get(k,0)))>0:l.append(k)
			var q=Vector2(cv.x-p.x,cv.y-p.z).length()
			if l.size():L.append({"q":.2+q*.1,"r":"Plantar","i":"muda" if l.size()>1 else "m"+l[0],"a":9.0,"p":lugar(cv.x,cv.y),"f":func():jogo.rg.faz(["sem",0,[cv.x,cv.y]])})
	# o baú da própria ilha, e os outros que a pessoa pôs
	if jogo.minha>=0 and jogo.area and jogo.area.i==jogo.minha:
		var I=jogo.area;var B=[[I.bauL[0],I.bauL[1],I.bauL[2],0]] if I.bauL else []
		for o in I.co:if o[1]=="bau2":B.append([float(o[2]),I.lar.piso(o[2],o[3],99.0,99.0,-99.0) if I.lar and int(n1(o[8]) if o.size()>8 else 0)>0 else I.altura(I.x+o[2],I.z+o[3]),float(o[3]),int(o[0])])
		for b in B:
			var x=I.x+float(b[0]);var z=I.z+float(b[2]);var d=Vector2(x-p.x,z-p.z).length();var q=b[3];if d<2.1 and absf(p.y-float(b[1])+I.sink)<1.8:L.append({"q":d,"r":"Abrir","i":"bau","a":1.4,"p":lugar(x,z),"f":func():jogo.yaw=atan2(x-jogo.pos.x,z-jogo.pos.z);jogo.mo.abre_bau(q)})
	for I in jogo.M.viz:
		if I.m==null or Vector2(p.x-I.x,p.z-I.z).length()>I.m.r*1.9:continue
		if not jogo.nada:
			das_oficinas(I,p,L);if I.i==jogo.minha and not jogo.ct.on() and leva()==null:reparos(I,p,L)
		# a caverna do Abismo: a boca, na ilha, e a saída, lá embaixo. Quem leva e traz é o servidor
		if I.m.get("boca")!=null and I.sink<4:
			var x:float=I.x+float(I.m.boca[0]);var z:float=I.z+float(I.m.boca[1]);var d:=Vector2(x-p.x,z-p.z).length()
			if d*.4<=1.5:L.append({"q":d*.4,"r":"Descer","i":"caverna","a":2.6,"p":lugar(x,z),"f":func():jogo.rd.manda({"a":"cvd","i":I.i})})
		var cava:bool=I.m.get("cava",false)
		if cava:
			var x:float=I.x+float(I.m.saida[0]);var z:float=I.z+float(I.m.saida[1]);var d:=Vector2(x-p.x,z-p.z).length()
			if d*.5<=1.5:L.append({"q":d*.5,"r":"Subir","i":"caverna","a":2.2,"p":lugar(x,z),"f":func():jogo.rd.manda({"a":"cvs"})})
		for c in I.cxs:
			if c.ab:continue
			var x=I.x+c.x;var z=I.z+c.z;var d=Vector2(x-p.x,z-p.z).length()
			if d<2.1 and c.get("tr",false) and jogo.cvn.guardiao():L.append({"q":d+50,"r":"Abrir","i":"cadeado","fa":"Baú trancado","fb":"Vença o Guardião da caverna para abrir."})
			elif d<2.1 and(I.altura(x,z)-I.sink>-1.2 if cava else I.sink<1.2):L.append({"q":d,"r":"Abrir","i":"bau","a":1.2,"p":lugar(x,z),"f":func():jogo.rd.manda({"a":"c","i":I.i,"c":c.i});jogo.som("abre");jogo.br.ag.solta(x,I.altura(x,z)-I.sink+.9,z,Color("ffd35c"),14,{"vy":4})})
		var lg=I.lg.get("chuva");if lg:
			var x=I.x+float(lg[0]);var z=I.z+float(lg[1]);var d=Vector2(x-p.x,z-p.z).length()
			if d<2.6 and absf(float(lg[3])-I.sink-p.y)<2.6:L.append({"q":d,"r":"Beber","i":"sede","a":1.8,"p":lugar(x,z),"f":com("enche" if F().get("cantil") else "cuia",x,z,func():jogo.rd.manda({"a":"ag"});jogo.som("agua"))})
		if jogo.area==I:
			if leva()==null:horta(I,p,L)
			for o in I.co:
				if o[1]!="tanque":continue
				var x=I.x+float(o[2]);var z=I.z+float(o[3]);var d=Vector2(x-p.x,z-p.z).length();if d>2.4:continue
				var g=float(n1(o[6])) if o.size()>6 else 0.0
				if jogo.pas.balde:continue
				if g>=.025:L.append({"q":d,"r":"Balde","i":"chuva","a":2.0,"p":lugar(x,z),"f":com("cuia",x,z,func():jogo.rd.manda({"a":"tq"});jogo.som("agua"))})
				else:L.append({"q":d+50.6,"r":"Balde","i":"chuva","fa":"Tanque vazio","fb":"Ele enche quando chove."})
	return L
# ───────── os animais: corda, leite, lã, ovos e trufas
var cur:={};var curC=null
# o animal que está na minha corda
func leva():
	for a in jogo.gd.l.values():if a.jp==jogo.rd.eu and a.m==0:return a
	return null
func n_leva()->int:
	var n=0;for a in jogo.gd.l.values():if a.jp==jogo.rd.eu and a.m==0:n+=1
	return n
func bicho_em(a)->Callable:return func():return Vector2(a.x,a.z) if jogo.gd.l.get(a.id)==a else Vector2.INF
func laca(a)->void:tarefa("lacob" if a.k<2 or a.k>4 or a.fi else "laco",Vector2(a.x,a.z));jogo.yaw=atan2(a.x-jogo.pos.x,a.z-jogo.pos.z)
func animais(p:Vector3,L:Array)->void:
	if jogo.gd.l.is_empty() and(jogo.area==null or jogo.area.chg.is_empty()):return
	var br=jogo.br;var aq=br.aqui();var lev=leva();var bid=0 if aq==null else jogo.rd.eu if aq.meu else int(br.car.id) if br.car else 0;var F_=F()
	for a in jogo.gd.l.values():
		if a.jp or a.fi or a.m>0:continue
		var q=Vector2(a.x-p.x,a.z-p.z).length();if q>2.8 or absf(a.y-p.y)>2.2:continue
		var g=T.GADO[a.k];var de_=null
		if a.mas:
			if bid==0 or a.jan!=bid:continue
		elif a.dn==2:
			de_=jogo.M.ilha(a.x,a.z);if de_==null or de_.d==null or nossa(de_) or float(jogo.J.get("xp",0))<T.INICIANTE or de_.d.get("c"):continue
		if a.lt>0:L.append({"q":q+.2,"r":"Tosquiar" if a.k==3 else "Ordenhar" if a.k==4 else "Pegar","i":g.res,"a":1.6,"p":bicho_em(a),"f":func():if not cheia():minha_lida(a);jogo.rd.manda({"a":"gl","id":a.id})})
		elif lev==null or not a.mas and de_==null and F_.get("corda") and n_leva()<4:
			var D=q*.6 if a.mas else q+(1.4 if a.dn or lev else .2);var com_:bool=F_.get("corda") or a.mas;if D>(.85 if a.mas else 4.2 if com_ else 2.6):continue
			var r="Soltar" if a.mas else "Roubar" if de_ else "Amarrar"
			if com_:L.append({"q":D,"r":r,"i":"corda","a":2.4,"p":bicho_em(a),"f":func():laca(a);jogo.rd.manda({"a":"gp","id":a.id});jogo.som("pega")})
			else:L.append({"q":D+50,"r":"Amarrar","i":"corda","fa":"Precisa de uma corda","fb":"Faça em Criar."})
	if lev:
		if aq==null:L.append({"q":2.3,"r":"Soltar","i":"corda","f":func():laca(lev);jogo.rd.manda({"a":"gs"});jogo.som("pega")})
		return
	if aq!=null or jogo.area==null:return
	# ovos e trufas no chão: quem mora na ilha, os amigos e o grupo podem pegar
	var I=jogo.area;if I.chg.size() and nossa(I):
		var q=2.1;var b=null;for e in I.chg:var D=Vector2(I.x+float(e[2])-p.x,I.z+float(e[3])-p.z).length();if D<q:q=D;b=e
		if b:var x=I.x+float(b[2]);var z=I.z+float(b[3]);L.append({"q":maxf(0,q-.6),"r":"Pegar","i":str(b[1]),"a":1.2,"p":lugar(x,z),"f":func():if not cheia():pega(x,z);jogo.rd.manda({"a":"go"});jogo.som("pega")})
	# no cercado: colher de todos de uma vez
	if I.i!=jogo.minha or not F_.get("curral"):return
	if not is_same(curC,I.co):curC=I.co;jogo.rg.faz(["curral"])
	var k=cur_em(I,p.x,p.z);if k==0:return
	var n=0;var ki="ovo";var perto_=null;var m=4.6
	for a in jogo.gd.l.values():
		if a.dn!=1 or a.jp or a.mas or a.lt<=0 or T.GADO[a.k].get("bota") or cur_em(I,a.x,a.z)!=k:continue
		n+=a.lt;ki=T.GADO[a.k].res;var e=Vector2(a.x-p.x,a.z-p.z).length();if LDA.has(a.k) and e<m:m=e;perto_=a
	for e in I.chg:if cur_em(I,I.x+float(e[2]),I.z+float(e[3]))==k:n+=1;ki=str(e[1])
	if n:L.append({"q":.15,"r":"Colher","i":ki,"f":func():if not cheia():minha_lida(perto_);jogo.rd.manda({"a":"gt"});jogo.som("pega")})
func cur_em(I,x:float,z:float)->int:return cur.get(floori((z-I.z+52)/.5)*208+floori((x-I.x+52)/.5),0)
# tosquiar e ordenhar: só no desenho, a pessoa vai para o lado do animal, trabalha e volta. fa: 0 indo, 1 trabalhando, 2 em pé, 3 voltando
const LDA={3:{"tp":"tosa","T":3.0,"D":.70,"w":.02},4:{"tp":"ordenha","T":3.8,"D":.80,"w":-.16}}
var lida=null;var lM:={}
func minha_lida(a)->void:
	if a==null or not LDA.has(a.k) or jogo.nada:return
	if lida!=null and lida.fa<2:return
	var v=lida;var p:Vector3=jogo.pos;var L=LDA[a.k];var c=cos(a.yaw);var s=sin(a.yaw);var l=1.0 if (p.x-a.x)*c-(p.z-a.z)*s>0 else -1.0;var tx=a.x+c*l*L.D+s*L.w;var tz=a.z-s*l*L.D+c*L.w;var ok=a.jan==0 and not a.na and absf(a.y-p.y)<.9 and Vector2(a.x-p.x,a.z-p.z).length()<5
	if ok and jogo.area:for g in jogo.area.seg:if Geometry2D.segment_intersects_segment(Vector2(p.x-jogo.area.x,p.z-jogo.area.z),Vector2(tx-jogo.area.x,tz-jogo.area.z),Vector2(g[0],g[1]),Vector2(g[2],g[3]))!=null:ok=false
	if not ok:pega(a.x,a.z);lida=null;return
	jogo.golpe=-1.0;jogo.pega=-1.0;mart=-1.0;jogo.vel=0.0;lida={"a":a,"k":a.k,"fa":0,"t":0.0,"x":v.x if v else p.x,"z":v.z if v else p.z,"l":l,"yaw":v.yaw if v else jogo.yaw,"v":0.0,"ps":0.0,"so":0.0};a.seg=.3
	for i in["tesoura"] if a.k==3 else["balde","leiteb"]:jogo.cs.ob_.item(i,int(jogo.cfg.q))
func faz_lida(P:Pessoa,dt:float)->bool:
	var f=lida;var a=f.a;var L=LDA[f.k];var p:Vector3=jogo.pos
	if jogo.gd.l.get(a.id)!=a or a.na or a.jan and f.fa<2 or jogo.vel>.6 or jogo.nada or not jogo.chao or jogo.golpe>=0 or mart>=0 or jogo.pega>=0 or jogo.psc.c or jogo.psc.fis:lida=null;some_lida();return false
	var c=cos(a.yaw);var s=sin(a.yaw);var tx=a.x+c*f.l*L.D+s*L.w;var tz=a.z-s*f.l*L.D+c*L.w;f.t+=dt;var al=atan2(-f.l*c,f.l*s);var k=-1.0
	var vai=func(X:float,Z:float,vm:float)->float:
		var dx=X-f.x;var dz=Z-f.z;var d=sqrt(dx*dx+dz*dz);f.v=lerpf(f.v,minf(vm,d*4.5+.25),1-exp(-dt*12));var q=minf(d,f.v*dt);if d>1e-4:f.x+=dx/d*q;f.z+=dz/d*q
		return d
	match int(f.fa):
		0:
			a.seg=.3;var X=tx-f.x;var Z=tz-f.z;var d=vai.call(tx,tz,3.3);if d>.5:al=atan2(X,Z)
			if d<.05 or f.t>2.6:f.fa=1;f.t=0.0
		1:
			a.seg=.3;vai.call(tx,tz,1.2);f.v=0.0;k=minf(.9999,f.t/L.T);if k>=.999:f.fa=2;f.t=0.0;a.seg=0.0
		2:
			f.v=0.0;al=f.yaw;if f.t>1.6:f.fa=3;f.t=0.0
		3:
			var d=vai.call(p.x,p.z,1.7);al=jogo.yaw;if d<.04:lida=null;some_lida();return false
	f.yaw+=wrapf(al-f.yaw,-PI,PI)*(1-exp(-dt*11));f.ps+=dt*P.cadencia(f.v)*(-1 if f.fa>2 else 1);var h=jogo.M.chao_de(f.x,f.z,p.y+.4);if absf(h-p.y)>.9:h=p.y
	P.rotation=Vector3(0,f.yaw,0);P.position=Vector3(f.x,h,f.z);P.passada(f.v,f.ps,jogo.tid,0.0,false);if k>=0:P.gesto(L.tp,k,0)
	P.poe(jogo.firme(30.0,dt));na_lida(P,f,maxf(k,0.0) if f.fa<2 else 1.0,dt);return true
func some_lida()->void:for m in lM.values():m.visible=false
func peca_l(k:String,i:=0)->MeshInstance3D:
	var c=k+str(i);if not lM.has(c):var n=MeshInstance3D.new();jogo.add_child(n);lM[c]=n
	var n=lM[c];n.mesh=jogo.cs.ob_.item(k,int(jogo.cfg.q));n.material_override=Casas.mt(int(jogo.cfg.q));n.visible=n.mesh!=null;return n
# a tesoura na mão, ou o balde embaixo da vaca com o leite subindo
func na_lida(P:Pessoa,f:Dictionary,k:float,dt:float)->void:
	var a=f.a;var ml=int(jogo.cfg.q)>0;var on=Mundo.ss(0,.25,f.t) if f.fa==0 else 1.0 if f.fa==1 else 1-Mundo.ss(.25,.6,f.t) if f.fa==2 else 0.0;var ag=jogo.br.ag;var G=P.global_transform
	if on<.02:some_lida();return
	if f.k==3:
		var D=G*P.sk.get_bone_global_pose(6);var cz=.5+.5*sin(jogo.uT*26) if f.fa==1 and k>.08 and k<.88 else .25
		for s in 2:peca_l("tesoura",s).global_transform=D*Transform3D(Basis.from_euler(Vector3(PI/2+.35,0,0)).scaled(Vector3.ONE*on*1.35)*Basis(Vector3.UP,(-1.0 if s else 1.0)*(.045+.20*cz))*(Basis(Vector3.BACK,PI) if s else Basis.IDENTITY),Vector3(0,-.300,.012))
		f.so-=dt;if f.fa==1 and k>.09 and k<.86 and f.so<0:f.so=.055 if ml else .11;var v=D*Vector3(0,-.36,.05);ag.solta(v.x,v.y,v.z,Color("f6f1e6"),1,{"e":.12,"f":.6,"vy":.45,"g":-3.0,"s":.045,"k":5,"v":1.9,"q":a.y+.03})
		return
	var c=cos(a.yaw);var s=sin(a.yaw);var ch=Mundo.ss(0,.07,k)*(1-Mundo.ss(.93,1,k)) if f.fa==1 else 0.0;var u=f.l*.10;var w=-.31;var v=G*(P.sk.get_bone_global_pose(4)*Vector3(0,-.33,.01));var X=lerpf(v.x,a.x+c*u+s*w,ch);var Z=lerpf(v.z,a.z-s*u+c*w,ch);var Y=lerpf(v.y-.37,a.y+.012,ch);var B=Basis(Vector3.UP,f.yaw+.6)
	peca_l("balde").global_transform=Transform3D(B.scaled(Vector3.ONE*on),Vector3(X,Y,Z));var ni=Mundo.ss(.14,.90,k) if f.fa==1 else 1.0 if f.fa else 0.0;var le=peca_l("leiteb")
	if ni<=.02:le.visible=false
	else:var r=lerpf(.80,1,ni);le.global_transform=Transform3D(B*Basis.from_scale(Vector3(r*on,on,r*on)),Vector3(X,Y+(.030+.135*ni)*on,Z))
	f.so-=dt;if f.fa==1 and k>.13 and k<.88 and f.so<0:
		f.so=.012 if ml else .024;var j=(k-.12)/.76*12;var m=int(j)%2;var fo=j-floorf(j)
		if fo>.12 and fo<.80:
			var q=1.0 if m else -1.0;var du=f.l*.076;var dw=-.324+q*.070;var x0=a.x+c*du+s*dw;var z0=a.z-s*du+c*dw;ag.uma(Vector3(x0,a.y+.50,z0),Vector3((X-x0)*3.2,-3.4,(Z-z0)*3.2),Color.WHITE,.0085,.075,-6,1);if randf()<.36:ag.solta(X,Y+.06+.13*ni,Z,Color.WHITE,1,{"e":.09,"f":.5,"vy":.9,"g":-7,"s":.009,"k":1,"v":.2})
# as terras aradas: plantar, colher e regar, na própria ilha ou na de alguém do grupo; e em qual cama acordar
func horta(I,p:Vector3,L:Array)->void:
	var minha=I.i==jogo.minha;if jogo.nada or I.co.is_empty():return
	var gr=minha or I.d is Dictionary and I.d.get("n") and jogo.br.perto_grupo(Rede.limpa(str(I.d.n)));var camas=[]
	for o in I.co:
		var ar=o[1]=="arado";if not ar and not(minha and o[1]=="cama"):continue
		var x=I.x+float(o[2]);var z=I.z+float(o[3]);var d=Vector2(x-p.x,z-p.z).length()
		if not ar:camas.append([o,x,z,d]);continue
		if d>2.1 or not gr:continue
		var id=int(o[0]);var fa=fase_c(I,o);var lu=lugar(x,z)
		if fa[0]<0:
			var tem=false;for k in jogo.J.get("se",{}):if T.PLANTA.has(k) and int(n1(jogo.J.se[k]))>0:tem=true;break
			if tem:L.append({"q":d,"r":"Plantar","i":"horta","a":2.0,"p":lu,"f":func():jogo.rg.faz(["sem",id])})
			else:L.append({"q":d,"r":"Plantar","i":"horta","fa":"Sem sementes","fb":"Arranque arbustos ou compre no Navio Mercante."})
		elif fa[0]>=1:L.append({"q":d*.8,"r":"Colher","i":str(o[5]),"a":2.0,"p":lu,"f":func():if not cheia():pega(x,z);jogo.rd.manda({"a":"hc","id":id});jogo.som("fibra")})
		elif not(o.size()>7 and o[7]):
			if not jogo.pas.balde:var Q_=T.PLANTA.get(o[5],str(o[5]));L.append({"q":d+50.4,"r":"Com sede","i":"sede","fa":"%s com sede: pronto em %s"%[Q_,tempo(fa[1])],"fb":"Com água cresce duas vezes mais rápido. Encha o balde no tanque de chuva e jogue aqui."})
		else:var P_=T.PLANTA.get(o[5],str(o[5]));L.append({"q":d+50.5,"r":"Crescendo","i":str(o[5]),"fa":"%s: pronto em %s"%[P_,tempo(fa[1])],"fb":""})
	if camas.size()>1:
		var cm=int(n1(jogo.J.get("cm",0)));var at=camas[0];for c in camas:if int(c[0][0])==cm:at=c
		for c in camas:
			if is_same(c,at) or c[3]>2.5 or absf(alto_co(I,c[0])-p.y)>1.8:continue
			var id=int(c[0][0]);L.append({"q":c[3]+.5,"r":"Minha cama","i":"cama","a":1.6,"p":lugar(c[1],c[2]),"f":func():jogo.rd.manda({"a":"cn","id":id});jogo.som("pega")})
# quanto uma planta já cresceu: [-1 vazia, 0 a 1; segundos que faltam]
func fase_c(I,o:Array)->Array:
	if o.size()<7 or not o[5] is String or not T.PLT.has(o[5]):return [-1.0,0.0]
	var t=float(T.PLT[o[5]]);var v=1.0 if o.size()>7 and o[7] else .5;var g=minf(t,float(o[6])+(jogo.rd.ms()-I.coT)/1000.0*v);return [g/t,(t-g)/v]
static func tempo(s:float)->String:
	if s>60 and s<300 and fmod(s,60)>9:return "%d min %d s"%[int(s/60),int(fmod(s,60))]
	var m=maxi(1,ceili(s/60));return "%d min"%m if m<60 else "%d h"%(m/60)+(" %d"%(m%60) if m%60 else "")
static func ico_(k:String)->String:return "m"+k.substr(2) if k.begins_with("s:") and T.MUDA.has(k.substr(2)) else k.substr(2) if k.begins_with("s:") else k
# tocou no botão (ou tecla E): segurar repete, em árvore e pedra
func usa()->void:
	var o=acao();sg=o.get("rep") if o else null;jogo.br.usa(o)
# ───────── o que o servidor conta
func recebe(t:String,d:Dictionary)->void:
	match t:
		"n":nat(d)
		"g":
			for k in d.g:ganho(k,int(d.g[k]))
			if d.g.get("perola") or d.g.get("ouro") or d.g.get("obsidiana"):jogo.som("brilho")
			elif d.g.get("metal") or d.g.get("ferro"):jogo.som("tilinta")
			elif d.get("c"):jogo.som("pega")
		"cheia":
			if d.get("g"):for k in d.g:jogo.ui.ganha(k,nome(k,int(d.g[k]))+" no chão",1.9,"ffb84d")
			if absf(jogo.uT-tCh)>25:tCh=jogo.uT;jogo.ui.avisa("Mochila cheia","O que não cabe cai no chão e some em 4 minutos." if d.get("g") else "Guarde os itens no baú da sua ilha.",2.6)
		"sm":var mu=T.MUDA.has(d.k);var n=int(d.n);jogo.ui.ganha("m"+d.k if mu else d.k,"+%d %s de %s"%[n,("mudas" if n>1 else "muda") if mu else("sementes" if n>1 else "semente"),T.MUDA[d.k] if mu else str(T.PLANTA.get(d.k,d.k)).to_lower()])
		"pa":jogo.som("pega")
		"cv":
			var x=float(d.x);var z=float(d.z);var y=jogo.M.chao_de(x,z,jogo.pos.y+.3)+.2;match str(d.get("k","")):
				"muda","plantou":
					jogo.som("fibra");folhas(x,y+.3,z,9,.7,1.4);if d.k=="plantou":jogo.br.ag.solta(x,y,z,Color("6f4f34"),10,{"e":.7,"f":1.4,"vy":1.8,"s":.06})
				"ach":jogo.som("brilho");jogo.br.ag.solta(x,y,z,Color("fff4ea"),12,{"vy":3,"s":.05});jogo.ui.avisa("Uma pérola na terra!","",1.8)
				"bau":jogo.som("abre");jogo.som("moeda");jogo.br.ag.solta(x,y+.5,z,Color("ffd84d"),14,{"vy":3.4,"f":1.6,"s":.045,"g":-5,"e":.6});jogo.ui.ganha("moeda","+%d moedas"%int(d.n),2.6);jogo.ui.avisa("Baú enterrado!","%d moedas de alguém que nunca voltou."%int(d.n),2.6)
		"rg":
			jogo.som("agua");var I=jogo.area;if I:
				for o in I.co:if o.size()>5 and o[5] is String:
					var x=I.x+float(o[2]);var z=I.z+float(o[3]);if Vector2(x-jogo.pos.x,z-jogo.pos.z).length()<4.5:jogo.br.ag.solta(x,alto_co(I,o)+1,z,Color("bfefff"),14,{"e":1.0,"vy":.6,"g":-5,"s":.05,"v":.6})
		"eqg":
			var k=str(d.k);var r=int(n1(d.get("r",0)));if MAO=="soco" and T.EQUIP.has(k) and T.EQUIP[k].f in["espada","lanca","machado","especial"]:MAO="";guarda()
			var bn=d.get("bn");jogo.som("raro" if r or bn else "pega");jogo.ui.ganha(ico_e({"k":k,"r":r}),"+"+nome_k(k,r)+bn_n(bn));if r or bn:jogo.ui.avisa(nome_e({"k":k,"r":r,"u":1,"m":0,"bn":bn}),("Estava na caixa! Dura muito mais. " if d.get("cx") else "")+bn_t(bn),3.6)
		"qp":var n=T.OBRAS[d.k].n;jogo.som("alerta");jogo.ui.avisa(n+" quase quebrando","Se chegar a zero, quebra de vez. Conserte na bigorna antes.",3.6)
		"qb":var n=nome_k(d.k,int(n1(d.get("r",0))));jogo.som("quebrou");jogo.ui.avisa(n+quebr(n),"O reserva da mochila já entrou no lugar." if d.get("o") else "Quebrou de vez. Faça %s. Da próxima, conserte antes de chegar a zero."%("outra" if femi(n) else "outro") if d.get("s") else "Está na mochila. Conserte na bigorna: na forja ou no Navio Mercante.",4.2)
		"bo":poe_bolsa(d.b)
		"bx":tira_bolsa(int(d.id))
		"c":
			var I=jogo.M.L[int(d.i)];if int(d.c)<I.cxs.size():I.cxs[int(d.c)].ab=true
		"fn":
			var I=jogo.M.L[int(d.i)];var o=str(d.o) if d.get("o") else "fn";var id=int(n1(d.get("c",0)));var k=id if id else o;var a=soma_(I.ofi.get(k));poe_fila(I,k,d.get("f"));var b=soma_(I.ofi.get(k))
			if b>a:
				for e in ofis(I,OFI[o][0]):
					if e.id==id and Vector2(e.x-jogo.pos.x,e.z-jogo.pos.z).length()<26:jogo.sn.em({"fn":"bigorna","cz":"chia","cp":"madeira","pd":"pedra"}[o],e.x,e.z,26);jogo.br.ag.solta(e.x,e.y+1,e.z,Color({"fn":"ffb347","cp":"ecca97"}.get(o,"c9ced0")),12,{"f":1.6,"vy":2.6,"s":.045,"g":-6})
		"fg":
			var I=jogo.M.L[int(d.i)];var id=int(n1(d.get("c",0)));var a=int(I.fgo[id].p) if I.fgo.has(id) else 0;poe_fogo(I,id,d.get("f"))
			if I.fgo.has(id) and int(I.fgo[id].p)>a:
				for e in ofis(I,"fogueira"):if e.id==id and Vector2(e.x-jogo.pos.x,e.z-jogo.pos.z).length()<14:jogo.sn.em("chia",e.x,e.z,14)
		"ob":
			var k=str(d.k);if MAO=="soco" and T.EQUIP.has(k) and T.EQUIP[k].f in["espada","lanca","machado","especial"]:MAO="";guarda()
			jogo.rg.faz(["pronto",k,int(n1(d.get("r",0)))])
			if d.get("bn") is Array:jogo.som("raro");get_tree().create_timer(.9).timeout.connect(func():jogo.ui.avisa(T.OBRAS[k].n+bn_n(d.bn),bn_t(d.bn),3.6))
		"rs":ressaca(int(d.get("s",0)),int(n1(d.get("n",0))))
var tCh:=-99.0
func ressaca(s:int,n:int)->void:
	if s<0:return
	if s==0:jogo.som("onda");jogo.ui.avisa("A ressaca passou","O mar levou %d %s do chão"%[n,"item" if n==1 else "itens"],4.0)
	elif s>10:jogo.som("agua");jogo.ui.avisa("Ressaca a caminho","Em 1 minuto o mar leva o que está solto no chão.",6.0)
	else:jogo.som("conta");jogo.ui.avisa(str(s),"Ressaca chegando: pegue do chão o que for seu.",1.1)
# alguém bateu em uma planta ou pedra, ou ela cresceu de novo
const ALTAS=["palma","arvore","bordo","pinheiro","seca"]
func nat(d:Dictionary)->void:
	var I=jogo.M.L[int(d.i)];if I.m==null:return
	var k=int(d.n);if k>=I.vivo.size():return
	var a=de(I,k);var D=Vector2(a.x-jogo.pos.x,a.z-jogo.pos.z).length();var i=T.TIPOS[a.t].item;var solto=T.TIPOS[a.t].get("mao")!=null;var ag=jogo.br.ag
	if d.get("v"):
		if not I.vivo[k]:jogo.il.planta(I,k,true);if D<120:an.append({"m":"nas","t":0.0,"a":a})
		return
	if int(n1(d.get("q",0)))==jogo.rd.eu:jogo.au.acertou(I,k)
	if int(n1(d.get("q",0)))!=jogo.rd.eu and D<70 and not solto:
		sacode(I,k);if D<45:jogo.sn.em(SOMP[i],a.x,a.z,45)
		if a.t!="arbusto":ag.solta(a.x,a.y+1,a.z,Color(T.COR[a.t]),7)
	var alta=a.t in ALTAS
	if float(d.get("h",0))>0:
		if alta and D<60:corte(a.t)
		return
	if not I.vivo[k]:return
	var cai_=alta and D<300 and desenhada(I)
	if not solto:
		if alta:jogo.sn.em("madeira" if cai_ else "arvore",a.x,a.z,95,.6 if cai_ else 1.0)
		elif a.t!="arbusto":jogo.sn.em("quebra",a.x,a.z,55)
	I.vivo[k]=0;I.junta();an=an.filter(func(e):return e.a.I!=I or e.a.k!=k)
	if cai_:
		cai(a,float(n1(d.get("y",0))));if a.t=="palma" and D<70:ag.solta(a.x+1.2*cos(a.ry)*a.s,a.y+5.3*a.s,a.z-1.2*sin(a.ry)*a.s,Color("7d5230"),5,{"e":.7,"f":1.2,"vy":.4,"s":.17*a.s,"fixo":1,"v":2.2,"q":a.y+.16})
	elif D<70 and desenhada(I):
		an.append({"m":"mur","t":0.0,"a":a})
		if solto:ag.solta(a.x,a.y+.15,a.z,Color(T.COR[a.t]),4,{"s":.05,"f":1.6})
		elif a.t=="arbusto":folhas(a.x,a.y+.5*a.s,a.z,13 if D<30 else 5,.8*a.s,2)
		else:ag.solta(a.x,a.y+.5,a.z,Color(T.COR[a.t]),16,{"s":.15,"f":4})
	else:some(I,k)
# está caindo ou sumindo agora
func indo(I,k:int)->bool:return an.any(func(e):return e.m in["cai","mur"] and e.a.I==I and e.a.k==k)
func desenhada(I)->bool:var n=jogo.il.nos.get(I.i);return n!=null and n.perto!=null
func some(I,k:int)->void:var n=jogo.il.nos.get(I.i);if n and n.perto:jogo.il.mostra(n,k,false)
# ───────── movimentos: sac treme, mur some, nas cresce, cai tomba
var an:=[]
func sacode(I,k:int)->void:
	for e in an:if e.m=="sac" and e.a.I==I and e.a.k==k:e.t=.35;return
	an.append({"m":"sac","t":.35,"a":de(I,k)})
func corte(t:String)->Mesh:
	var c="res://g/corte/%s_%d.res"%[t,3 if jogo.ultra() else int(jogo.cfg.q)]
	if ResourceLoader.has_cached(c):return load(c)
	if CP.has(c):return CP[c]
	if ResourceLoader.load_threaded_get_status(c)==ResourceLoader.THREAD_LOAD_INVALID_RESOURCE:ResourceLoader.load_threaded_request(c)
	elif ResourceLoader.load_threaded_get_status(c)==ResourceLoader.THREAD_LOAD_LOADED:CP[c]=ResourceLoader.load_threaded_get(c);return CP[c]
	return null
static var CP={}
const HC=.30;const TQ0=.30;const TQC=1.22;const TQF=3.4
func cai(a:Dictionary,dir:float)->void:
	var I=a.I;var n=jogo.il.nos[I.i];var L=n.mapa.get(a.k,[]);var c=corte(a.t);var g=Node3D.new();n.raiz.add_child(g)
	for e in L:
		var o=e[0];var mm:MultiMesh=o.multimesh;if mm.mesh==null:continue
		var nm=mm.mesh.resource_path.get_file();var so=o.cast_shadow==GeometryInstance3D.SHADOW_CASTING_SETTING_SHADOWS_ONLY;var lo=o.get_meta("lo") if o.has_meta("lo") else null
		if nm.begins_with("cocos") or not so and(lo==null or int(lo[1])!=0 or str(lo[0])!="arv"):continue
		var b=MultiMesh.new();b.transform_format=MultiMesh.TRANSFORM_3D;b.use_colors=mm.use_colors;b.use_custom_data=mm.use_custom_data;b.mesh=mm.mesh if so or c==null else c;b.instance_count=1
		var t0=o.get_meta("t0") if o.has_meta("t0") else mm;b.set_instance_transform(0,t0.get_instance_transform(e[1]));if b.use_colors:b.set_instance_color(0,t0.get_instance_color(e[1]))
		if b.use_custom_data:b.set_instance_custom_data(0,t0.get_instance_custom_data(e[1]))
		var x=MultiMeshInstance3D.new();x.multimesh=b;x.material_override=o.material_override;x.cast_shadow=o.cast_shadow;x.layers=o.layers;x.visible=not so or jogo.sombra;x.extra_cull_margin=2.0;g.add_child(x)
	some(I,a.k);var h=HC*a.s;var R=float(T.RAIO[a.t][0]);var l=R*a.s*1.3;var rc={"palma":.35,"seca":.25}.get(a.t,.85);var gy=maxf(jogo.M.alt(a.x+sin(dir)*l,a.z+cos(dir)*l),-.25)
	an.append({"m":"cai","t":.001,"a":a,"no":g,"d":dir,"R":R,"fa":clampf(PI/2-atan((gy+rc*a.s-(a.y+h))/l),1.05,1.95)})
	var q=Color(T.CASCA[a.t]).srgb_to_linear();var b0=Color("8d7355").srgb_to_linear();var v=[q.r/b0.r,q.g/b0.g,q.b/b0.b];var me=(v[0]+v[1]+v[2])/3
	if TOC.size()>=20:TOC.pop_front()
	TOC.append({"a":a,"t":0.0,"k":1.0,"d":dir,"r":float(T.RC[a.t])/.265,"c":Color(sqrt(lerpf(me,v[0],.3)),sqrt(lerpf(me,v[1],.3)),sqrt(lerpf(me,v[2],.3)))});tTc=0
func anima(dt:float)->void:
	if an.is_empty():return
	var fica=[]
	for e in an:
		var a=e.a;var n=jogo.il.nos.get(a.I.i);if n==null or n.perto==null or a.I.m==null:
			if e.has("no") and is_instance_valid(e.no):e.no.queue_free()
			continue
		var B=Vector3(a.x-a.I.x,a.y+a.I.sink,a.z-a.I.z);var X=Transform3D(Basis.IDENTITY,B)
		match e.m:
			"sac":
				e.t-=dt;var k=maxf(0,e.t)*.28;if a.I.vivo[a.k]:mexe(n,a.k,X*Transform3D(Basis.from_euler(Vector3(sin(e.t*48)*k,0,cos(e.t*40)*k)),-B))
				if e.t>0:fica.append(e)
			"mur":
				e.t+=dt;var k=1-e.t/.28;if k<=0:some(a.I,a.k);continue
				mexe(n,a.k,X*Transform3D(Basis.from_scale(Vector3.ONE*k),-B));fica.append(e)
			"nas":
				e.t+=dt;var k=minf(1,e.t/1.2);var u=k-1;var q=maxf(.02,1+2.4*u*u*u+1.4*u*u) if a.t=="arbusto" else maxf(.02,k);if a.I.vivo[a.k]:mexe(n,a.k,X*Transform3D(Basis.from_scale(Vector3.ONE*q),-B))
				if k<1:fica.append(e)
			"cai":
				if tomba(e,dt,B):fica.append(e)
				else:e.no.queue_free()
	an=fica
func mexe(n,p:int,X:Transform3D)->void:
	for e in n.mapa.get(p,[]):
		var k=e[0];if not k.has_meta("t0"):var b=k.multimesh.duplicate();k.set_meta("t0",k.multimesh);k.multimesh=b
		k.multimesh.set_instance_transform(e[1],X*k.get_meta("t0").get_instance_transform(e[1]))
# estala, tomba ganhando velocidade, bate, balança, fica deitada e vira lenha
func tomba(e:Dictionary,dt:float,B:Vector3)->bool:
	var a=e.a;var t0=e.t;e.t+=dt;var t=e.t;var d=e.d;var s=a.s;var sd=sin(d);var cdd=cos(d);var ag=jogo.br.ag;var M=jogo.M;var R=e.R;var D=Vector2(jogo.pos.x-a.x,jogo.pos.z-a.z).length();var ang=0.0;var es=0.0;var k=1.0;var ac=func(v):return t0<v and t>=v
	if t<TQ0:ang=.075*Mundo.ss(0,TQ0,t)+.010*sin(t*85)*(1-t/TQ0)
	elif t<TQC:ang=.075+(e.fa-.075)*pow((t-TQ0)/(TQC-TQ0),2.5)
	else:var u=t-TQC;ang=e.fa-.10*absf(sin(PI*u/.36))*exp(-u*3.4);es=.30*Mundo.ss(0,.28,u)
	if t>TQF:k=1-Mundo.ss(.04,.24,t-TQF)
	if t<TQC+1.2 or t>TQF:
		var h=HC*s;var u=Vector3(sd*sin(ang),cos(ang),cdd*sin(ang));var o=Vector3(sd*es*s-u.x*h,h*(1-es*1.6)-u.y*h,cdd*es*s-u.z*h)
		e.no.transform=Transform3D(Basis(Vector3(cdd,0,-sd),ang)*Basis.from_scale(Vector3.ONE*maxf(1e-3,k)),B+o)*Transform3D(Basis.IDENTITY,-B)
	if ac.call(TQC-.80):jogo.sn.em("arvore",a.x,a.z,95)
	if D<70:
		var fo=2 if a.t=="bordo" else 0 if a.t=="seca" else 3 if a.t=="pinheiro" else 1;var X=func(l):return a.x+sd*l*s
		var Z=func(l):return a.z+cdd*l*s
		var cx=X.call(sin(ang)*R*1.25);var cy=a.y+cos(ang)*R*s*1.25+.3;var cz=Z.call(sin(ang)*R*1.25);var pe=D<30
		if ac.call(.05):ag.solta(a.x,a.y+HC*s+.05,a.z,Color("e2b87c"),8 if pe else 4,{"s":.06,"f":2.6,"vy":1.8,"v":.9})
		if t>.1 and t<TQC and randf()<dt*(20 if pe else 8):
			if fo==2:bordo(cx,cy,cz,1,1,1)
			elif fo==1:folhas(cx,cy,cz,1,1.2*s,.8)
			else:ag.solta(cx,cy,cz,Color(("ffffff" if randf()<.5 else "2f7a55") if fo else "5a4c47"),1,{"e":1.6 if fo else .4,"s":.05,"f":.8,"vy":.6,"g":-4,"v":1.2})
		if ac.call(TQC):
			var y=maxf(M.alt(X.call(R*1.2),Z.call(R*1.2)),-.1);var po=Color("eafcff") if y<M.onda(X.call(R*1.2),Z.call(R*1.2),jogo.uT) else Color("d9c48d")
			for i in 4:var l=.8+i*R*.42;ag.solta(X.call(l),maxf(M.alt(X.call(l),Z.call(l)),-.1)+.12,Z.call(l),po,5 if pe else 2,{"e":.7,"f":1.9,"vy":.9,"g":-1.2,"s":.13,"c":1.8,"v":.8,"a":.75})
			if fo==2:bordo(X.call(R*1.35),y+1,Z.call(R*1.35),22,1.7,2)
			elif fo==3:ag.solta(X.call(R*1.1),y+1,Z.call(R*1.1),Color("2f7a55"),12 if pe else 5,{"e":2.6,"f":1.9,"vy":2,"g":-6,"s":.05,"v":1.1});ag.solta(X.call(R*1.3),y+.8,Z.call(R*1.3),Color.WHITE,10,{"e":2.4,"f":1.6,"vy":1.6,"g":-3,"s":.10,"c":1.2,"v":1})
			elif fo:folhas(X.call(R*1.35),y+.9,Z.call(R*1.35),16 if pe else 7,1.5*s,1.9)
			if D<16:jogo.br.tremor=maxf(jogo.br.tremor,.13*(1-D/16))
		if ac.call(TQF):
			var yy=func(l):return maxf(M.alt(X.call(l),Z.call(l)),-.1)+.45
			for i in 6:var l=.4+i*R*.34;ag.solta(X.call(l),yy.call(l),Z.call(l),Color("d3a870") if i%2 else Color(T.COR[a.t]),5 if pe else 2,{"e":.7,"f":2.4,"vy":2.3,"s":.11,"v":.9});ag.solta(X.call(l),yy.call(l)-.2,Z.call(l),Color("cdbb98"),3 if pe else 1,{"e":.8,"f":1.2,"vy":1,"g":-.8,"s":.17,"c":1.6,"v":.7,"a":.7})
			for l in[R*.95,R*1.35,R*1.7]:
				if fo==2:bordo(X.call(l),yy.call(l)+.3,Z.call(l),9,1.3,1.8)
				elif fo==3:ag.solta(X.call(l),yy.call(l)+.3,Z.call(l),Color("2f7a55") if l>R else Color.WHITE,9 if pe else 4,{"e":1.9,"f":1.8,"vy":2,"g":-6,"s":.07,"v":1})
				elif fo:folhas(X.call(l),yy.call(l)+.3,Z.call(l),10 if pe else 4,1.3*s,1.9)
	return t<TQF+.4
# ───────── tocos: ficam dois minutos e meio, ou até a árvore crescer de novo
var TOC:=[];var tTc:=0.0;var mt:MultiMeshInstance3D=null
func tocos(dt:float)->void:
	if TOC.is_empty():
		if mt and mt.visible:mt.visible=false
		return
	var an_=false;for o in TOC:
		o.t+=dt;if o.t>150 or o.a.I.m==null or o.a.k<o.a.I.vivo.size() and o.a.I.vivo[o.a.k]:o.k-=dt*1.4;an_=true
	tTc-=dt;if tTc>0 and not an_:return
	tTc=.4;TOC=TOC.filter(func(o):return o.k>0 and Vector2(o.a.x-jogo.pos.x,o.a.z-jogo.pos.z).length()<160 and not(o.t>3 and jogo.M.piso(o.a.x,o.a.z,o.a.y+1,o.a.y+1)>o.a.y+.12))
	if mt==null:mt=MultiMeshInstance3D.new();mt.multimesh=MultiMesh.new();mt.multimesh.transform_format=MultiMesh.TRANSFORM_3D;mt.multimesh.use_colors=true;mt.multimesh.use_custom_data=true;mt.multimesh.instance_count=20;mt.custom_aabb=AABB(Vector3(-2000,-200,-2000),Vector3(4000,400,4000));add_child(mt)
	var q=int(jogo.cfg.q);mt.multimesh.mesh=load("res://g/fer/toco_%d.res"%q);mt.material_override=load("res://g/lambert_%d.tres"%q);mt.visible=TOC.size()>0;mt.multimesh.visible_instance_count=TOC.size()
	for i in TOC.size():
		var o=TOC[i];var a=o.a;var k=Mundo.ss(0,1,o.k);var s=a.s*o.r*k+1e-4;mt.multimesh.set_instance_transform(i,Transform3D(Basis(Vector3.UP,o.d).scaled_local(Vector3(s,a.s*k+1e-4,s)),Vector3(a.x,a.y-.4*(1-k),a.z)));mt.multimesh.set_instance_color(i,o.c);mt.multimesh.set_instance_custom_data(i,Color(0,0,0,0))
# ───────── as mochilas de quem caiu e os montes de coisas no chão
var BOL:={}
func poe_bolsa(b:Array)->void:
	var id=int(b[0]);tira_bolsa(id);var it=b[4] if b.size()>4 and b[4] is Dictionary else null;var l=[]
	if it:for k in T.ITENS:if int(n1(it.get(k,0)))>0:l.append(k)
	if it:for k in it:if k.begins_with("s:") and int(n1(it[k]))>0:l.append(k)
	var eq_=b[6] if b.size()>6 and b[6] is Array else [];if l.is_empty() and eq_.size():l=[]
	var x=float(b[1]);var z=float(b[2]);var h=float(b[5]) if b.size()>5 and b[5]!=null else null
	BOL[id]={"id":id,"x":x,"z":z,"y":h if h!=null else 0.0,"h":h,"n":Rede.limpa(str(b[3])),"it":it,"l":l,"eq":eq_,"cx":b.size()>7 and bool(b[7]),"eu":jogo.estado=="jogo" and Vector2(x-jogo.pos.x,z-jogo.pos.z).length()<4,"no":null,"q":-1,"c":0.0,"tc":-99.0}
func tira_bolsa(id:int)->void:
	if BOL.has(id):
		if BOL[id].no:BOL[id].no.queue_free()
		BOL.erase(id)
func bolsas()->void:
	var p:Vector3=jogo.pos;var M:Mundo=jogo.M;var t=jogo.uT
	for b in BOL.values():
		var D=Vector2(b.x-p.x,b.z-p.z).length();if D>120:
			if b.no:b.no.visible=false
			continue
		if b.no==null:b.no=Node3D.new();add_child(b.no)
		var q=int(jogo.cfg.q) if D<22 else 0;if b.q!=q:monta(b,q)
		# o chão embaixo dele é medido a cada meio segundo; a onda, só para o que está na beira da água
		b.no.visible=true;if absf(t-b.tc)>.5:b.tc=t;b.c=M.chao_de(b.x,b.z,(b.h+.4) if b.h!=null else 99.0)
		var c=b.c;var a=M.onda(b.x,b.z,t)-.12 if c<1.1 else -99.0;var ag=a>c;b.y=a if ag else c;b.no.position=Vector3(b.x,b.y,b.z);b.no.rotation=Vector3(sin(t*1.3+b.id)*.13 if ag else 0.0,t*.6 if not b.cx else float(b.id),cos(t*1.1+b.id)*.13 if ag else 0.0)
# até quatro coisas em volta, ou a mochila de quem caiu
func monta(b:Dictionary,q:int)->void:
	var l=["bau"] if b.cx else ["mochila"] if b.it==null else b.l.slice(maxi(0,b.l.size()-4));var ms=[]
	for e in b.eq:if l.size()<5 and b.it!=null and not str(e[0]) in l:l.append(str(e[0]))
	for k in l:
		# ferramenta e arma: a mesma da mão, deitada. Móvel: um baú pequeno
		var f=k;if Pessoa.OF.has(f) or k=="escudo":ms.append(Pessoa.ferr(f,mini(q,2)));continue
		if k.begins_with("m_"):ms.append(load("res://g/il/bau.res"));continue
		var n=ico_mo(k);var m=load("res://g/il/bau.res") if k=="bau" else jogo.cs.ob_.item(n,q);if m==null:return
		ms.append(m)
	for f in b.no.get_children():f.queue_free()
	for i in ms.size():
		var n=MeshInstance3D.new();n.mesh=ms[i];n.material_override=load("res://g/lambert_%d.tres"%q) if b.cx else Casas.mt(q);n.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_ON if jogo.sombra else GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;b.no.add_child(n)
		if b.cx:var tp=n.duplicate();tp.mesh=load("res://g/il/tampa.res");tp.position=Vector3(0,.66,-.4);b.no.add_child(tp)
		var p=ms[i].resource_path;var mv=p.ends_with("/bau.res") and not b.cx;var fe=p.begins_with("res://g/fer/");if mv:n.material_override=load("res://g/lambert_%d.tres"%q);n.scale=Vector3.ONE*.5
		if ms.size()>1:var a=i*TAU/ms.size();n.transform=Transform3D(Basis.from_scale(Vector3.ONE*(.5 if mv else .72)),Vector3(cos(a)*.27,0,sin(a)*.27))
		if fe:var ab=ms[i].get_aabb();n.material_override=Pessoa.tinta(mini(q,2),[0,0,0,0,0,0],0);n.transform=Transform3D(Basis(Vector3.BACK,PI/2)*Basis(Vector3.UP,.6),n.position+Vector3(0,.07,0))*Transform3D(Basis.IDENTITY,-ab.get_center())
	b.q=q
# ───────── as caixas do tesouro das ilhas: a tampa levanta quando alguém pega tudo
var CXN:=[];var tCx:=0.0
func caixas(dt:float)->void:
	tCx-=dt;if tCx<=0:
		tCx=.35;var fica=[]
		for e in CXN:
			if e.I.m!=null and e.c in e.I.cxs and Vector2(e.no.position.x-jogo.pos.x,e.no.position.z-jogo.pos.z).length()<140:fica.append(e)
			else:e.c.erase("no");e.no.queue_free()
		CXN=fica
		for I in jogo.M.viz:
			for c in I.cxs:
				if c.has("no") or Vector2(I.x+c.x-jogo.pos.x,I.z+c.z-jogo.pos.z).length()>125:continue
				var g=Node3D.new();var mt_=load("res://g/lambert_%d.tres"%int(jogo.cfg.q));var l=[];for q in["bau","tampa"]:var n=MeshInstance3D.new();n.mesh=load("res://g/il/%s.res"%q);n.material_override=mt_;n.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_ON if jogo.sombra else GeometryInstance3D.SHADOW_CASTING_SETTING_OFF;g.add_child(n);l.append(n)
				l[1].position=Vector3(0,.66,-.4);g.position=Vector3(I.x+c.x,I.altura(I.x+c.x,I.z+c.z)-.03-I.sink,I.z+c.z);g.rotation.y=c.ry;c.no=1;add_child(g);var k=1.0 if c.ab else 0.0;l[1].rotation.x=-k*1.9;CXN.append({"I":I,"c":c,"no":g,"t":l[1],"k":k})
	for e in CXN:
		if e.I.sink>0:e.no.position.y=e.I.altura(e.no.position.x,e.no.position.z)-.03-e.I.sink
		if e.c.ab and e.k<1:e.k=minf(1,e.k+dt*2.4);e.t.rotation.x=-Mundo.ss(0,1,e.k)*1.9
func ico_mo(k:String)->String:return "saquinho" if k.begins_with("s:") else k
func limpa()->void:
	for i in BOL.keys():tira_bolsa(i)
	for e in CXN:e.no.queue_free()
	CXN=[];an=[];TOC=[];bo=null;alvo=null;sg=null;colhi=null
# ───────── cada quadro
func quadro(dt:float)->void:
	cd-=dt;guard-=dt
	if jogo.golpe>=0:
		var g0=jogo.golpe;jogo.golpe+=dt/gT
		if not soou and g0<.3 and jogo.golpe>=.3:soou=true;jogo.som("golpe_pesado")
		if not bateu and jogo.golpe>.5:bateu=true;acerta()
		if jogo.golpe>=1:jogo.golpe=-1.0
	if sg!=null:
		var ac=jogo.ui.ac;if not sg.I.vivo[sg.k] or ac==null or ac.get("rep")==null or ac.rep.k!=sg.k or ac.rep.I!=sg.I:sg=null
		elif cd<=0 and jogo.br.ir==null:usa()
	ve_ara(dt);anima(dt);tocos(dt);bolsas();caixas(dt)
