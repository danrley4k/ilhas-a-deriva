extends "res://ens_base.gd"
# cada aba do menu, o ranking e as atualizações
func faz()->void:
	var P=J.ui.pn
	for a in str(J.args.get("abas","jogo,graf,som,ctrl,conta,rank,atz")).split(","):
		P.abaM=a;P.abre(a if a in["rank","atz"] else "cfg");await s(1.2);print("[e] ",a," alto ",P.Y," rola ",P.lim);await foto()
	P.abre("");var S=J.sn;print("[e] sons ",S.I.size()," lacos ",S.LA.keys()," vol ",AudioServer.get_bus_volume_db(1))
	var rec=AudioEffectRecord.new();AudioServer.add_bus_effect(0,rec);rec.set_recording_active(true)
	for k in["machada","bale","clique","passo_areia","porta_abre","trovao"]:
		var ok=S.toca(k);await s(.5);print("[e] ",k," ",ok)
	S.em("quebra",J.pos.x+5,J.pos.z,40);await s(1)
	rec.set_recording_active(false);var w=rec.get_recording();if w:w.save_to_wav("/tmp/som_teste.wav")
