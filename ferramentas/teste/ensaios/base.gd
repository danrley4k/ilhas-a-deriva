extends RefCounted
var J;var br;var nome="";var k=0;var t0=0
func roda(j)->void:
	J=j;br=J.br;nome=str(J.args.nome);while J.estado!="jogo" or J.carr:await J.get_tree().process_frame
	print("[e] entrou ",J.pos," minha ",J.minha);t0=Time.get_ticks_msec();await s(float(J.args.get("ini","2")));await faz();print("[e] fim");J.get_tree().quit()
func faz()->void:pass
func s(t:float)->void:await J.get_tree().create_timer(t).timeout
func foto()->void:
	k+=1;await RenderingServer.frame_post_draw;await RenderingServer.frame_post_draw;J.get_viewport().get_texture().get_image().save_png("/tmp/%s_%d.png"%[nome,k]);print("[e] foto ",k," pos ",J.pos," yaw %.2f cy %.2f"%[J.yaw,J.cy]," bordo ",br.bordo," meu ",Vector3(br.meu.x,br.meu.y,br.meu.z)," v %.2f"%br.meu.v)
func vai(p:Vector3)->void:J.pos=p;J.M.perto(p.x,p.z);J.alv=p
func cam(cy:float,cp:=.35,d:=9.0)->void:J.cy=cy;J.cp=cp;J.cDz=d;J.cD=d
func ac()->String:var o=J.co.acao();return "-" if o==null else str(o.r)

func st(t:String)->void:print("[e] %5.1fs %s: pos (%.2f %.2f %.2f) ac %s bordo %s aqui %s nada %s barco (%.2f %.2f yaw %.2f v %.2f inc %.2f) ep %d vel %.2f"%[(Time.get_ticks_msec()-t0)/1000.0,t,J.pos.x,J.pos.y,J.pos.z,ac(),br.bordo,"meu" if br.aqui()==br.meu else str(br.aqui()!=null),J.nada,br.meu.x,br.meu.z,br.meu.yaw,br.meu.v,br.meu.inc,J.rd.ep,J.vel])
