class_name Tutorial extends Control
# o tutorial do começo e a dica do que fazer agora: o quadro no canto (quadroTu, meta, tutor e metaV do jogo no navegador, com os mesmos textos), a marca na tela e o botão aceso.
# A linha no chão está em rastro.gd. Quem confere o passo e paga é o servidor (servidor/tutor.js): chega {t:'tu'} e aqui só aparece
var jogo;var ui:Interface;var T:Dictionary={};var M:Array=[];var rastro:=Rastro.new()
var TQ:=[];var TF=null;var tP:=0.0;var t_:=0.0;var tCurta:=0.0;var t0:="";var t1:=""
var alvo=null;var marca=null;var com_dest:=false;var mTx:="";var tMarca:=0.0;var mPos:=Vector2(-99,-99)
var perdida=null;var antes_:=false;var PTU:={};var luz:=0;var obra_k:="";var onde:=Rect2();var alt_:=0.0;var bot:=[];var barra:=0.0
const OURO=Color("ffcf6b");const TX=Color("fdf3e0")

func _ready()->void:
	mouse_filter=MOUSE_FILTER_IGNORE;set_anchors_preset(Control.PRESET_FULL_RECT)
func limpa()->void:TQ=[];TF=null;tP=0;M=[];alvo=null;marca=null;t0="";t1="";perdida=null;PTU={};luz=0;obra_k="";rastro.some();queue_redraw()
func chega(d:Dictionary)->void:TQ.append(d)
# ───────── o que as dicas precisam saber
func J_()->Dictionary:return jogo.J
func num(k:String,p:=0)->int:var v=jogo.J.get(k);return int(v) if v is float or v is int else p
func inv(k:String)->int:return jogo.co.inv(k)
func tem(k:String)->int:var b=jogo.J.get("bau");return jogo.co.inv(k)+(int(b.get(k,0)) if b is Dictionary else 0)
func F()->Dictionary:return jogo.co.F()
func fam(f:String)->bool:
	if F().get(f):return true
	for e in Coleta.eqs(jogo.J.get("eq")):if Coleta.fam(e)==f:return true
	return false
func tem_igual(k:String)->bool:
	if not T.EQUIP.has(k):return false
	var q=T.EQUIP[k]
	for l in[jogo.J.get("eq"),jogo.J.get("be")]:
		for e in Coleta.eqs(l):if T.EQUIP[e.k].f==q.f and int(T.EQUIP[e.k].get("nv",0))>=int(q.get("nv",0)):return true
	return false
func paga(c:Dictionary)->bool:
	for k in c:if tem(k)<int(c[k]):return false
	return true
func falta_tx(c:Dictionary)->String:
	var l=[];var q=0
	for k in c:if tem(k)<int(c[k]):l.append(Coleta.nome(k,int(c[k])-tem(k)));q=int(c[k])-tem(k)
	var um=l.size()==1 and q==1
	return ("Falta " if um or l.is_empty() else "Faltam ")+(", ".join(l.slice(0,-1))+" e "+l[-1] if l.size()>1 else l[0] if l.size() else "")
func lotada()->bool:return jogo.co.usados()>=(30 if F().get("mochila") else 20)
func pronta()->bool:return jogo.br.pronto()
func nivel()->int:return Interface.nivel(num("xp"))[0]
func pode_nivel(k:String,f:Dictionary)->bool:
	if T.ANTES.has(k):return true if f.get(T.ANTES[k]) else false
	var i=["vela","casco","leme"].find(k);return i<0 or pronta() and(i==0 or(true if f.get(["vela","casco","leme"][i-1]) else false))
func ilha_em(p:Vector3,q:=1.15)->Variant:
	for I in jogo.M.L:if I.m!=null and Vector2(p.x-I.x,p.z-I.z).length()<I.m.r*q:return I
	return null
func minha()->Variant:var i=jogo.minha;return jogo.M.L[i] if i>=0 and i<jogo.M.L.size() and jogo.M.L[i].m!=null else null
func molde_(I)->Dictionary:return jogo.mp.mol(I.id)
func nv_il(I)->int:
	if molde_(I).get("ev"):return 8
	return [1,4,9,15][clampi(jogo.mp.dif_de(I),0,3)]
func do_tipo(t:String)->Variant:
	var m=null;var md=1e9;var p:Vector3=jogo.pos
	for I in jogo.M.L:
		if I.m==null or molde_(I).get("fam","")!=t:continue
		var d=Vector2(I.x-p.x,I.z-p.z).length()+(500.0 if I.sink>2 else 0.0)+maxf(0,nv_il(I)-nivel()-3)*300.0
		if d<md:md=d;m=I
	return m
func nome_t(t:String)->String:
	var I=do_tipo(t);return molde_(I).n if I else {"mata":"Ilha da Mata","gelo":"Ilha Gelada","vulcao":"Vulcão","naufragio":"Naufrágio"}.get(t,t)
static func com_art(n:String)->String:return("as " if n.begins_with("Ilhas") else "o " if n.begins_with("Vulcão") or n.begins_with("Atol") or n.begins_with("Cânion") or n.begins_with("Navio") else "a ")+n
func nome_ilha(I)->String:
	if I==minha():return "Sua ilha"
	if I.d is Dictionary:
		var mo=I.d.get("mo");return "Ilha de "+Rede.limpa(str(I.d.get("n","")))+(" e "+("mais %d"%mo.size() if mo.size()>1 else Rede.limpa(str(mo[0]))) if mo is Array and mo.size() else "")
	return molde_(I).n
func nome_curto(I)->String:
	if I==minha():return "Sua ilha"
	if I.d is Dictionary:return Rede.limpa(str(I.d.get("n","")))
	return {"mata":"Mata","naufragio":"Naufrágio","gelo":"Gelada","vulcao":"Vulcão","meteoro":"Meteoro","fantasma":"Navio Fantasma","colosso":"Colosso","lua":"Meia-Lua","atol":"Atol","gemeas":"Gêmeas","canion":"Cânion","geleira":"Geleira","garra":"Garra","abismo":"Abismo","cava1":"Caverna","cava2":"Caverna"}.get(molde_(I).id,molde_(I).n)
# a planta, pedra ou coisa do chão daquele tipo mais perto, na própria ilha (e fica nela enquanto outra não for bem mais perto)
func perto(t:String)->Variant:
	var I=minha();if I==null:return null
	var p:Vector3=jogo.pos;var P=I.m.pl;var k0:int=PTU.get(t,-1);var k1:=-1;var d=1e9;var d0=1e9;var m=null;var a0=null
	for k in P.size():
		var q=P[k]
		if q[0]!=t or not I.vivo[k] or q.size()>7 and q[7] is Dictionary and q[7].get("jov"):continue
		var x=I.x+float(q[1]);var z=I.z+float(q[3]);var e=Vector2(x-p.x,z-p.z).length();var v=Vector3(x,float(q[2])+2.2,z)
		if e<d:d=e;m=v;k1=k
		if k==k0:d0=e;a0=v
	if a0!=null and d0<d*1.3+.6:return a0
	PTU[t]=k1;return m
func no_chao(t:String)->Variant:var p=perto(t);return null if p==null else p-Vector3(0,1.5,0)
func vaga()->Variant:return jogo.br.vaga      # x, z do mundo (no y do Vector3) e o rumo
func ponta_vaga()->Variant:var v=vaga();return null if v==null else Vector3(v.x,2,v.y)
func p_B()->Vector3:return Vector3(jogo.br.meu.x,2.4,jogo.br.meu.z)
func p_bau()->Variant:
	var I=minha();if I==null:return null
	if I.d is Dictionary and I.d.has("u") and I.d.u is float and I.d.u==0:return null
	if I.bauL:return Vector3(I.x+float(I.bauL[0]),float(I.bauL[1])+2,I.z+float(I.bauL[2]))
	return null
func p_bancada(k:="mesa")->Variant:
	var I=minha();if I==null:return null
	var g=I.lg.get(k);return Vector3(I.x+float(g[0]),float(g[3])+2,I.z+float(g[1])) if g else null
func p_ilha(I)->Variant:return null if I==null else Vector3(I.x,minf(I.m.topo,9)+3-I.sink,I.z)
func borda()->Vector3:var p:Vector3=jogo.pos;var r=maxf(1,Vector2(p.x,p.z).length());return Vector3(p.x/r*T.NEBLINA,3,p.z/r*T.NEBLINA)
func praia_m()->Array:      # [quantos metros faltam para estar em terra, o ponto]
	var I=minha();var p:Vector3=jogo.pos;var d=Vector2(p.x-I.x,p.z-I.z);var D=maxf(.001,d.length());var u=d/D;var r=minf(D,I.m.r*1.6)
	while r>8 and I.altura(I.x+u.x*r,I.z+u.y*r)<.5:r-=.7
	var q=r-1.5 if D-r>.8 else r
	return[D-r,Vector3(I.x+u.x*q,I.altura(I.x+u.x*q,I.z+u.y*q)+1.6,I.z+u.y*q)]
func p_evo()->Variant:var I=minha();return Vector3(I.x,2,I.z+float(I.m.pier.z0)+1.3) if I and I.m.pier else null
func p_pier()->Variant:var v=vaga();return Vector3(v.x,2.4,v.y) if v!=null else praia_m()[1]
func na_bancada()->bool:
	var p:Vector3=jogo.pos
	for I in jogo.M.viz:
		if not I.d is Dictionary or I.m==null or Vector2(p.x-I.x,p.z-I.z).length()>I.m.r*1.6+3.7:continue
		for e in jogo.co.ofis(I,"mesa"):if Vector2(p.x-e.x,p.z-e.z).length()<3.7:return true
	return false
func sem_barco()->bool:
	if jogo.br.bordo or jogo.br.car:return false
	var I=ilha_em(jogo.pos);return I!=null and I!=minha() and not(pronta() and Vector2(jogo.pos.x-jogo.br.meu.x,jogo.pos.z-jogo.br.meu.z).length()<150)
func monta_v()->Variant:
	if not sem_barco():return null
	var p:Vector3=jogo.pos;var N=null;var m=150.0
	for q in jogo.pi.nav.values():
		if q.so:var e=Vector2(q.b.x-p.x,q.b.z-p.z).length();if e<m:m=e;N=q
	if N:return["Pegue a jangada solta","Chegue perto dela para remar",Vector3(N.b.x,2.5,N.b.z)]
	var n=int(T.TRONCOS) if pronta() else int(T.TRONCOS)-num("tr");var c={}
	if n>0:c.madeira=n
	c.fibra=int(T.AMARRA);var f=[]
	for k in c:if inv(k)<c[k]:f.append(Coleta.nome(k,c[k]-inv(k)))
	return["Monte uma jangada para sair daqui",("Falta "+" e ".join(f)+" na mochila") if f.size() else "Vá para a beira do mar e "+("toque em Montar" if ui.toque else "use Montar"),null]
func levando()->bool:
	for a in jogo.gd.l.values():if a.jp==jogo.rd.eu:return true
	return false
# ───────── o passo do tutorial: [título, o que fazer, lugar, botão aceso (1 Criar, 2 Construir), obra para abrir em Criar, { i, q: [tem, precisa] }]
func tutor()->Variant:
	var i=num("tu",99);var I0=minha()
	if i<0 or i>=T.TUTOR.size() or I0==null or jogo.br.car and jogo.br.car.vj>1.5:return null
	var s=T.TUTOR[i];var p:Vector3=jogo.pos;var pm=praia_m();var dS=float(pm[0]);var pS=pm[1]
	var bor:bool=jogo.br.bordo or jogo.br.car!=null;var em:bool=not bor and(ilha_em(p)==I0 or not jogo.nada and dS<24);var v=vaga()
	var dv:=1e9;if v!=null:dv=Vector2(p.x-v.x,p.z-v.y).length()
	var che:bool=bor and(dS<14 or dv<8);var noP:bool=v==null or Vector2(jogo.br.meu.x-v.x,jogo.br.meu.z-v.y).length()<10
	var suba="Suba na "+("jangada, na ponta do píer" if noP else "sua jangada, parada perto da praia");var dedo:bool=ui.toque
	var fim=func(a:String,al=null,l:=0,k:="",q:=-1,de:=0)->Array:return[s.t,a,al,l,k,{"i":i,"q":[mini(q,de),de] if de>0 else null}]
	var busca=func(k:String,pq:String,q:=-1,de:=0)->Array:
		var I=ilha_em(p);var D=do_tipo(k)
		if bor:return fim.call(pq+". Navegue até "+com_art(nome_t(k))+" e abra as caixas",p_ilha(D),0,"",q,de)
		if em:return fim.call(pq+". "+suba,p_B(),0,"",q,de)
		if I:var m=metaV();return fim.call(m[0]+". "+m[1],m[2],0,"",q,de)
		return fim.call(pq+". Volte para a jangada",p_B(),0,"",q,de)
	if s.k=="caixa":return busca.call("mata","As caixas ficam nas ilhas do tesouro")
	if s.k=="guarda":
		if not num("cs"):return busca.call("mata","Abra uma caixa e traga o que achar")
		if em:return fim.call("Abra o baú e "+("toque em" if dedo else "clique em")+" Guardar tudo",p_bau()) if p_bau()!=null else fim.call("Faça um baú em Criar",null,1)
		if che:return fim.call("Desça e guarde no baú o que você achou",p_bau())
		return fim.call("Leve o que você achou para a sua ilha" if bor else "Volte para a jangada com o que você achou",p_pier() if bor else p_B())
	if s.k=="pirata":return fim.call("Eles vêm pelo mar atrás do seu baú. Faça uma arma e coma antes")
	if s.k=="amigo":return fim.call("Abra Amigos e mande um convite. Jogar junto rende mais")
	var como="Chegue perto e toque em Pegar" if dedo else "Chegue perto e aperte E";var criar="Toque no botão Criar" if dedo else "Aperte C para abrir Criar"
	var usa=func(x:String)->String:return "toque em "+x if dedo else "aperte E"
	var onde_=func(x:String)->Array:
		if x=="madeira":return["Corte palmeiras com o machado",perto("palma")] if fam("machado") else["Tem gravetos no chão",no_chao("graveto") if no_chao("graveto")!=null else perto("palma")]
		if x=="pedra":
			if fam("picareta"):return["Quebre as pedras grandes",perto("rocha") if perto("rocha")!=null else no_chao("pedrinha")]
			return["Tem pedras no chão",no_chao("pedrinha")]
		if x=="coco":return["Derrube uma palmeira",perto("palma")]
		if x=="fibra":return["Arranque um arbusto",perto("arbusto")]
		return["Vem das caixas das ilhas do tesouro. Suba na jangada",p_B()]
	var passo=func(c:Dictionary,k:String,mao:bool)->Array:
		if paga(c):return fim.call(criar,null,1,k) if mao or na_bancada() else fim.call("Vá até a bancada",p_bancada(),0,k)
		var prim="";var a=0;var b=0
		for x in c:
			if prim=="" and tem(x)<int(c[x]):prim=x
			a+=mini(int(c[x]),tem(x));b+=int(c[x])
		var o=onde_.call(prim);return fim.call(falta_tx(c)+". "+o[0],o[1],0,k,a,b)
	if s.k=="animal" and fam("corda"):
		if levando():return fim.call("Leve até a sua ilha e solte",null if em or che else p_pier() if bor else p_B())
		var m=null;var md=1e9
		for a in jogo.gd.l.values():
			if Vector2(a.x-I0.x,a.z-I0.z).length()<I0.m.r*1.4:continue
			var d=Vector2(a.x-p.x,a.z-p.z).length();if d<md:md=d;m=a
		return fim.call("Ache um bicho manso em outra ilha e use a corda nele",p_B() if em else Vector3(m.x,m.y+1.6,m.z) if m and md<70 else p_ilha(do_tipo("mata")) if jogo.br.bordo else p_B())
	var cM=int(T.OBRAS.forja.c.metal);var qM="mata" if num("s")<2 else "gelo" if F().get("lanca") else "naufragio"
	if not em and s.k=="forja" and tem("metal")<cM and not lotada():return busca.call(qM,"A forja pede metal",tem("metal"),cM)
	if che:return fim.call("Desça da jangada para continuar: é na sua ilha")
	if bor:return fim.call("Volte para a sua ilha e pare no píer para continuar",p_pier())
	if not em and sem_barco():var m=monta_v();return fim.call(m[0]+". "+m[1],m[2])
	if not em:
		if not pronta() or jogo.nada and dS<Vector2(p.x-jogo.br.meu.x,p.z-jogo.br.meu.z).length():return fim.call("Volte para a sua ilha para continuar",pS)
		return fim.call("Suba na jangada para voltar à sua ilha",p_B())
	var sq=int(s.q) if s.q else 0
	match str(s.k):
		"graveto":return fim.call(como,no_chao("graveto") if no_chao("graveto")!=null else perto("palma"),0,"",tem("madeira"),sq)
		"pedrinha":return fim.call(como,no_chao("pedrinha") if no_chao("pedrinha")!=null else perto("rocha"),0,"",tem("pedra"),sq)
		"baga":return fim.call("Elas matam a fome. Arranque o arbusto",perto("arbusto"),0,"",tem("fruta"),sq)
		"bau":return fim.call("O baú está na mochila. Toque nele e escolha o lugar") if tem("m_bau2")>0 else passo.call(T.DEVOLVE_BAU,"bau",true)
		"cantil":return passo.call(T.OBRAS.cantil.c,"cantil",T.OBRAS.cantil.get("mao")!=null)
		"tronco","amarra":
			var tr=num("tr");var falta=int(T.TRONCOS)-tr
			if falta>0:
				if tem("madeira")>=falta:return fim.call("No fim do píer, "+usa.call("Colocar"),ponta_vaga(),0,"",tr,int(T.TRONCOS))
				return fim.call("Corte palmeiras com o machado" if fam("machado") else "Bata nas palmeiras",perto("palma"),0,"",tr+tem("madeira"),int(T.TRONCOS))
			if tem("fibra")<int(T.AMARRA):return fim.call("Arranque os arbustos para juntar fibra",perto("arbusto"),0,"",tem("fibra"),int(T.AMARRA))
			return fim.call("No fim do píer, "+usa.call("Amarrar"),ponta_vaga())
		"casa":return fim.call(("Toque em Construir" if dedo else "Aperte B")+": piso, paredes em volta, porta e telhado",null,2)
		"vela":
			var c=T.OBRAS.vela.c
			if tem("pano")<int(c.pano):
				var fb=int(T.FEITIO.pano.fibra)
				if tem("fibra")>=fb:return fim.call("Faça pano com fibra na bancada",p_bancada(),1 if na_bancada() else 0,"",tem("pano"),int(c.pano))
				return fim.call("Arranque arbustos: com %d fibras você faz 1 pano na bancada"%fb,perto("arbusto"),0,"",tem("pano"),int(c.pano))
			if tem("tabua")<int(c.tabua):return fim.call("Serre os troncos na bancada de carpinteiro",p_bancada("carp") if F().get("carp") else null,0,"",tem("tabua"),int(c.tabua))
			return fim.call("Na ponta do píer, "+usa.call("Evoluir"),p_evo())
		"animal":return passo.call(T.OBRAS.corda.c,"corda",T.OBRAS.corda.get("mao")!=null)
	if not T.OBRAS.has(s.k):return null
	return passo.call(T.OBRAS[s.k].c,str(s.k),T.OBRAS[s.k].get("mao")!=null)
# ───────── as dicas de sempre
func metaV()->Array:
	var br=jogo.br;var p:Vector3=jogo.pos
	if br.car and br.car.vj>1.5:return["Carona com "+Rede.limpa(str(br.car.n)),"Aproveite a viagem",null]
	var v=inv("metal")+inv("perola");var nq:bool=num("tu")>T.TUTOR.size();var I0=minha()
	if I0!=null and not pronta() and not nq and not sem_barco():
		var f=int(T.TRONCOS)-num("tr")
		if f>0 and tem("madeira")<f:return["Junte troncos","Bata nas palmeiras. %d de %d"%[tem("madeira"),f],perto("palma")]
		if tem("fibra")<int(T.AMARRA):return["Junte fibra","Arranque os arbustos. %d de %d"%[tem("fibra"),int(T.AMARRA)],perto("arbusto")]
		return["Monte a jangada" if f>0 else "Amarre a jangada","No fim do píer, no botão de ação" if ui.toque else "No fim do píer, usando a ação E",ponta_vaga()]
	var db=Vector2(p.x-br.meu.x,p.z-br.meu.z).length()
	if perdida:
		var longe=br.bordo or Vector2(p.x-perdida.x,p.z-perdida.z).length()<70 or db>70
		return["Recupere sua mochila","Ela some em %d min"%ceili((perdida.ate-Time.get_ticks_msec())/60000.0),Vector3(perdida.x,3,perdida.z) if longe else p_B()]
	var I=ilha_em(p)
	if not br.bordo and I!=null and I!=I0:
		var m=null;var md=1e9;var ab=0
		for c in I.cxs:
			if c.ab:continue
			ab+=1;var d=Vector2(I.x+c.x-p.x,I.z+c.z-p.z).length();if d<md:md=d;m=c
		var tt=float(molde_(I).get("T",0));var r=1.0-I.t/tt if tt>0 else 1.0
		if m!=null and r>.3 and not lotada():return["Saqueie a ilha","%d %s"%[ab,"caixa restante" if ab==1 else "caixas restantes"],Vector3(I.x+m.x,I.altura(I.x+m.x,I.z+m.z)-I.sink+1.8,I.z+m.z)]
		if I.d is Dictionary and I.bauL and not lotada() and num("xp")>=int(T.INICIANTE) and not I.d.get("c") and not float(I.d.get("s",0))>0:
			return[nome_ilha(I),"Arrombe até 3 baús: dá para levar 20% de cada",Vector3(I.x+float(I.bauL[0]),float(I.bauL[1])+2,I.z+float(I.bauL[2]))]
		var mv=monta_v();if mv:return mv
		return["Volte para a jangada","Você já pode ir embora" if r>.3 else "A maré vai cobrir tudo",p_B()]
	if I0==null:
		if v or lotada():return["Volte ao seu mar","Atravesse a neblina na borda do mapa",borda() if br.bordo else p_B()]
		var alvo_=null;var md=1e9
		for q in jogo.M.L:
			if q.m==null or not float(molde_(q).get("T",0))>0 or q.est or not(molde_(q).get("ev") or nv_il(q)<=nivel()+3):continue
			var d=Vector2(q.x-p.x,q.z-p.z).length();if d<md:md=d;alvo_=q
		return["Explore este mar","Para voltar, atravesse a neblina na borda",p_ilha(alvo_) if br.bordo else p_B()]
	var semb:bool=p_bau()==null
	if semb and(v or lotada()):return["Coloque um baú","Na sua ilha, toque em Construir e escolha Baú",null if I==I0 else p_B()]
	if I==I0 and not br.bordo:
		if v or lotada():return["Guarde o saque no baú","Só o que está no baú fica seguro",p_bau()]
	elif v or lotada():return["Volte para a sua ilha","Desembarque e guarde o saque no baú",p_bau()]
	if not num("s") and not F().get("vela") and not nq:
		if br.bordo:return["Navegue até "+com_art(nome_t("mata")),"W rema, A e D viram a jangada",p_ilha(do_tipo("mata"))]
		return["Suba na jangada","Pule nela e pegue o remo",p_B()]
	if nivel()>=int(T.TU_NV) or nq:return["","",null]
	for k in T.OBRAS:
		if k=="casco" and not F().get("lar"):return["Construa uma casa","Piso, paredes em volta, porta e telhado. Sua vida máxima sobe para 140",null if I==I0 else p_B()]
		if F().get(k) or tem_igual(k) or not pode_nivel(k,F()):continue
		var o=T.OBRAS[k]
		if not o.get("c") is Dictionary:continue
		if paga(o.c):return["Faça: "+o.n,"Toque no botão Criar" if ui.toque else "Aperte C para abrir Criar",null] if o.get("mao") else["Construa: "+o.n,"Use a bancada da sua ilha",p_bancada()]
		var f=[];var i=""
		for x in o.c:if tem(x)<int(o.c[x]):f.append(Coleta.nome(x,int(o.c[x])-tem(x)));if i=="":i=x
		var q="vulcao" if tem("perola")<int(o.c.get("perola",0)) else("mata" if num("s")<2 else "gelo" if F().get("lanca") else "naufragio") if tem("metal")<int(o.c.get("metal",0)) else "base"
		if q=="base":
			var of="cp" if T.OFR.cp.R.has(i) else "pd" if T.OFR.pd.R.has(i) else ""
			if of!="" and not F().get(T.OFR[of].ob):return["Próxima obra: "+T.OBRAS[T.OFR[of].ob].n,"Ela faz "+T.NOME_F[i][1]+". Está em Criar, aba Bancadas",null if I==I0 else p_B()]
			var FZ=T.FEITIO.get(i,T.OFR.cp.R.get(i,T.OFR.pd.R.get(i)))
			if FZ:
				var b=FZ.keys()[0];var qt=(int(o.c[i])-tem(i))*int(FZ[b])
				if tem(b)>=qt:return["Próxima obra: "+o.n,"Faça "+Coleta.nome(i,int(o.c[i])-tem(i))+" na bancada",p_bancada()]
				f=[Coleta.nome(b,qt-tem(b))+" para "+Coleta.nome(i,int(o.c[i])-tem(i))];i=b
			var tipo={"madeira":"palma","pedra":"rocha","fibra":"arbusto"}.get(i,"")
			var a=perto(tipo) if tipo!="" else null
			if a!=null:return["Próxima obra: "+o.n,"Falta "+", ".join(f)+". Tem na sua ilha",a if I==I0 and not br.bordo else p_bau()]
		var fq="mata" if q=="base" else q
		return["Próxima obra: "+o.n,"Falta "+", ".join(f)+". Boa opção: "+nome_t(fq),p_ilha(do_tipo(fq)) if br.bordo or db<14 else p_B()]
	return["Seu farol está aceso","Saqueie outras ilhas ou atravesse a neblina",null]
func meta()->Array:
	if perdida:return metaV()
	var t=tutor();return t if t!=null else metaV()
# ───────── o quadro: o que está escrito, a marca e o botão aceso
func quadro(dt:float)->void:
	if T.is_empty():Coleta.le();T=Coleta.T
	var on:bool=jogo.estado=="jogo" and jogo.vis==null and not jogo.carr and jogo.tst==null and jogo.M!=null and jogo.J.get("inv")!=null
	if not on:
		if visible:visible=false;rastro.some();alvo=null;marca=null;luz=0
		return
	var ag=Time.get_ticks_msec()
	# a mochila que ficou no mar quando a pessoa caiu: a dica leva até ela, por uns 5 minutos
	if perdida and(ag>perdida.ate or ag>perdida.ver and not jogo.co.BOL.values().any(func(b):return not b.it and Vector2(b.x-perdida.x,b.z-perdida.z).length()<3)):perdida=null
	if TF==null and TQ.size():
		var d=TQ.pop_front();TF={"d":d,"ate":ag+1900};jogo.som("vence");tCurta=ag+7000
		if jogo.pos.y>-2:jogo.br.ag.solta(jogo.pos.x,jogo.pos.y+1.2,jogo.pos.z,Color("ffd35c"),16,{"e":.8,"f":2.2,"vy":3.6,"g":-7.0,"s":.06,"v":.8})
	if TF and ag>TF.ate:
		var f=int(TF.d.get("p",0));TF=null
		if f:ui.avisa("Você já sabe sobreviver!" if f==1 else "Tutorial completo!","Agora é fazer a ilha crescer: casa, vela, animais e forja." if f==1 else "A ilha é sua. Boa sorte no mar!",4.6)
	t_-=dt
	if t_<=0:
		t_=.12;M=meta()
		var s=T.TUTOR[int(TF.d.n)-1] if TF and int(TF.d.n)>=1 and int(TF.d.n)<=T.TUTOR.size() else null
		var a:String=s.t if s else M[0];var b:String="Feito! Você ganhou %d moedas"%int(TF.d.m) if s else M[1]
		if a!=t0 or b!=t1:t0=a;t1=b;tCurta=ag+7000
		luz=int(M[3]) if M.size()>3 else 0;obra_k=str(M[4]) if M.size()>4 else ""
		var de=jogo.mp.dest();if de is String:de=null
		com_dest=de!=null
		var al=null if de or M.size()<6 else M[2]
		alvo=al;marca=Vector3(de.x,de.m.topo*.5+3,de.z) if de else M[2]
		mTx=(nome_curto(de)+" " if de else "")
		queue_redraw()
	visible=not ui.janela()
	if luz and visible:queue_redraw()
	rastro.quadro(jogo,alvo if visible and TF==null and jogo.hp>0 and not jogo.so.caido() else null,dt)
	if visible:_marca()
func _marca()->void:
	var p=null;var cam:Camera3D=jogo.cam
	if marca!=null:
		var d=Vector2(marca.x-jogo.pos.x,marca.z-jogo.pos.z).length()
		if d>=3.2:
			var w:float=ui.LW;var h:float=ui.LH;var atras:bool=cam.is_position_behind(marca);var s:Vector2
			if atras:
				var l=cam.global_transform.affine_inverse()*marca;s=Vector2(w*.5+l.x/maxf(.01,Vector2(l.x,l.z).length())*w*.5,h*.62)
			else:s=cam.unproject_position(marca)/ui.esc
			var dest:=com_dest;var m=82.0 if dest else 40.0;var x=clampf(s.x,m,w-m);var pe=h>w;var y=s.y
			var mob:bool=ui.toque;var dr=x>w-100;var esq=x<100
			if not pe and not atras:
				var mm=60.0 if dest else 26.0
				if y<(165.0 if mob else 225.0) and x>w-((142.0 if mob else 196.0)+mm):x=w-((142.0 if mob else 196.0)+mm)
				elif y<(140.0 if mob else 190.0) and x<(150.0 if mob else 225.0)+mm:x=(150.0 if mob else 225.0)+mm
			var fundo=minf(190,h*.32) if not mob else(225.0 if dr else 315.0 if esq else 190.0) if pe else(152.0 if dr else 134.0 if x>w-165 or x<205 else 112.0)
			y=clampf(y,165.0 if pe else minf(150,h*.28),h-fundo)
			p=Vector2(x,y);var tx=mTx+"%d m"%roundi(d)
			if Time.get_ticks_msec()-tMarca>450 or marca_tx=="":tMarca=Time.get_ticks_msec();marca_tx=tx
	var np=Vector2(-99,-99) if p==null else p
	if np.distance_to(mPos)>.6 or(p==null)!=(mPos.x<-90):mPos=np;queue_redraw()
	elif marca_tx!=pintado:queue_redraw()
var marca_tx:="";var pintado:=""
# onde o quadro fica: embaixo da vida, do lado esquerdo
func _draw()->void:
	bot=[];onde=Rect2()
	if ui==null or M.is_empty() or not ui.E.has("meta0"):return
	_aceso()
	_quadro_()
	if mPos.x>-90:_pin()
# o botão que o passo pede (Criar ou Construir) fica piscando em dourado
func _aceso()->void:
	var k="fazB" if luz==1 else "obA" if luz==2 else ""
	if k=="" or not ui.E.has(k) or jogo.so.caido() or jogo.ct.on() or k=="fazB" and jogo.nada or k=="obA" and not ui.em_casa():return
	var r:Rect2=ui.E[k].r;var e:float=ui.esc;var c=r.get_center()*e;var R=r.size.x/2;var a=.5-.5*cos(Time.get_ticks_msec()/1000.0*PI)
	draw_arc(c,(R+3)*e,0,TAU,48,Color(OURO,.6*a),6*e,true);draw_arc(c,(R+10)*e,0,TAU,48,Color(OURO,.22*a),9*e,true)
func _pin()->void:
	var k:float=ui.esc;var dest:=com_dest;pintado=marca_tx
	var tw=ui.larg(ui.fb,marca_tx,12);var base=mPos.y
	var c=Vector2(mPos.x,base-12-12);var cor=Color("ff4fa0") if dest else Color("f0693f")
	# a gota: um círculo com a ponta para baixo
	var R=8.5;var pts=PackedVector2Array()
	for i in 25:var a=deg_to_rad(135+i*270.0/24);pts.append((c+Vector2(cos(a),sin(a))*R)*k)
	pts.append((c+Vector2(0,R*1.41))*k)
	draw_colored_polygon(pts,cor);pts.append(pts[0]);draw_polyline(pts,Color("ffe3ae"),2.0*k,true)
	var t=Vector2(mPos.x-tw/2,base-3)
	draw_string_outline(ui.fb,t*k,marca_tx,HORIZONTAL_ALIGNMENT_LEFT,-1,int(12*k),maxi(2,int(4*k)),Color(0,0,0,.75));ui.texto(self,ui.fb,t,marca_tx,12,TX)
func _quadro_()->void:
	var vazia=t0=="";if vazia:return
	var k:float=ui.esc;var pc:bool=ui.fmt=="pc";var tu:int=int(TF.d.n)-1 if TF else(int(M[5].i) if M.size()>5 and M[5] else -1)
	var feito:bool=TF!=null;var q=null if feito or M.size()<6 or not M[5] else M[5].q
	var ag=Time.get_ticks_msec();var curta:bool=ag>tCurta and not(M.size()>3 and M[3]) and tu<0 and num("s")>0
	var st:float;var sp:float;var pl:float;var pt:float;var pb:float;var w:float;var mw:float
	if tu>=0:
		w=290.0 if pc else 216.0;w=minf(w,ui.LW*.34 if pc else maxf(160,ui.LW-150));st=17.0 if pc else 13.5;sp=13.0 if pc else 11.5;pl=12.0 if pc else 9.0;pt=7.0 if pc else 4.0;pb=9.0 if pc else 6.0;mw=w
	else:
		st=15.0 if pc else 12.5;sp=12.5 if pc else 11.0;pl=11.0 if pc else 9.0;pt=5.0 if pc else 3.0;pb=pt;mw=minf(270.0,ui.LW*.3) if pc else(230.0 if ui.fmt=="deitado" else maxf(150,ui.LW-150));w=0
	var tit=("✓ " if feito else "")+t0;var lt=ui.quebra(ui.fb,tit,st,mw-pl*2-3);var ls=[] if curta else ui.quebra(ui.fr,t1,sp,mw-pl*2-3)
	if tu<0:
		for l in lt:w=maxf(w,ui.larg(ui.fb,l,st))
		for l in ls:w=maxf(w,ui.larg(ui.fr,l,sp))
		w=minf(mw,w+pl*2+3)
	var h=pt+pb+lt.size()*st*1.15+ls.size()*sp*1.25+(1.0 if ls.size() else 0.0)
	var hN=(15.0 if pc else 13.0) if tu>=0 else 0.0
	var pul:bool=tu>=0 and not feito and tP>ag
	if tu>=0:h+=hN+8+(5.0 if pc else 3.0)
	if q:h+=(20.0 if pc else 15.0)
	if pul:h+=40.0
	var r=Rect2(ui.E.meta0.r.position,Vector2(w,h));onde=r
	if absf(h-alt_)>1:alt_=h;ui.ch.muda.call_deferred()
	var fundo=Color("1c6b45",.9) if feito else Color("04202c",.85 if tu>=0 else .58)
	ui.caixa(self,r,fundo,11)
	ui.caixa(self,Rect2(r.position,Vector2(3,h)),Color("8df0b4") if feito else OURO,2)
	var x=r.position.x+pl+3;var y=r.position.y+pt;var lw=w-pl*2-3
	if tu>=0:
		var n1=int(T.TU_1);var p1=tu<n1;var a=tu+1 if p1 else tu-n1+1;var b=n1 if p1 else T.TUTOR.size()-n1
		var sn=11.5 if pc else 10.0;ui.texto(self,ui.fb,Vector2(x,y+sn),"Passo %d de %d"%[a,b],sn,Color("9fd3df"))
		var mo=("+%d" if feito else "%d")%int(TF.d.m if feito else T.TUTOR[tu].m);var wm=ui.larg(ui.fb,mo,sn)
		ui.texto(self,ui.fb,Vector2(x+lw-wm,y+sn),mo,sn,OURO);ui.poe_ico(self,"moeda",Rect2(x+lw-wm-16,y-1,14,14))
		y+=hN+2
		ui.caixa(self,Rect2(x,y,lw,4),Color(1,1,1,.12),2)
		barra=float(a if feito else a-1)/b
		if barra>0:ui.caixa(self,Rect2(x,y,maxf(4,lw*barra),4),OURO,2)
		y+=4+(5.0 if pc else 3.0)
	for l in lt:ui.texto(self,ui.fb,Vector2(x,y+st*.93),l,st,Color("b9ffd3") if feito else TX);y+=st*1.15
	if ls.size():
		y+=1
		for l in ls:ui.texto(self,ui.fr,Vector2(x,y+sp*.95),l,sp,TX);y+=sp*1.25
	if q:
		var sq=12.5 if pc else 11.0;var tx="%d de %d"%[int(q[0]),int(q[1])];var wt=ui.larg(ui.fb,tx,sq);var hb=8.0 if pc else 6.0
		y+=6.0 if pc else 3.0;var bw=lw-wt-8
		ui.caixa(self,Rect2(x,y+(sq-hb)/2,bw,hb),Color("00161f",.62),hb/2)
		var f=clampf(float(q[0])/maxf(1,float(q[1])),0,1);if f>0:ui.caixa(self,Rect2(x,y+(sq-hb)/2,maxf(hb,bw*f),hb),Color("57c98a"),hb/2)
		ui.texto(self,ui.fb,Vector2(x+lw-wt,y+sq*.93),tx,sq,TX);y+=sq+1
	if pul:
		y+=8;var bw=(lw-6)/2
		for i in 2:
			var br=Rect2(x+i*(bw+6),y,bw,32);ui.caixa(self,br,Color("e3b05a"),10);var tx=["Pular passo","Pular tudo"][i]
			ui.texto(self,ui.fb,Vector2(br.position.x+(bw-ui.larg(ui.fb,tx,12.5))/2,br.position.y+20),tx,12.5,Color("2b1606"));bot.append(br)
# toque no quadro: mostra os botões de pular por uns segundos
func toca(p:Vector2)->bool:
	if not visible or onde.size.x<=0 or not onde.has_point(p):return false
	var ag=Time.get_ticks_msec()
	for i in bot.size():
		if bot[i].has_point(p):tP=0;jogo.rd.manda({"a":"tu","v":i});jogo.som("clique");queue_redraw();return true
	if TF!=null or not(M.size()>5 and M[5]):return false
	tP=0.0 if tP>ag else ag+7000.0;queue_redraw();return true
func morreu(levava:bool)->void:
	if levava:var ag=Time.get_ticks_msec();perdida={"x":jogo.pos.x,"z":jogo.pos.z,"ate":ag+295000,"ver":ag+4000}
