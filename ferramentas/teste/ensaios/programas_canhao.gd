extends "res://ens_base.gd"
# canhão, estrago e naufrágio: programas preparados depois da tela de carregar
func pede(o)->void:var f=FileAccess.open("/tmp/pedido.json",FileAccess.WRITE);f.store_string(JSON.stringify(o));f.close()
func t(n:String)->void:print("[t] %d %s"%[Time.get_unix_time_from_system()*1000,n])
func faz()->void:
	var b=br.meu;var K=b.K;t("comecou");var c=K.can[0];var q=b.ponto(c[0],c[1]-1.2);vai(Vector3(q.x,b.y+K.a+.1,q.y));await s(3);t("no barco");J.cn.pega(0,J.rd.eu);await s(1.5);t("pegou");J.bate();await s(3);t("atirou %d"%J.cn.rec.size());J.cn.larga()
	q=b.ponto(K.l+6,1.0);vai(Vector3(q.x,-.6,q.y));J.cy=atan2(b.x-q.x,b.z-q.y);await s(3);t("nadando");pede([{"dano":.15}]);await s(5);t("machucado %s"%(b.fe!=null));pede([{"dano":0}]);await s(9);t("afundou %d %d"%[J.nf.l.size(),J.nf.des.size()])
