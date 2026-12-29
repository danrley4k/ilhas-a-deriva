extends "res://ens_base.gd"
func faz()->void:
	var v=br.vaga;print("[e] vaga ",v," pronto ",br.pronto()," tr ",J.J.get("tr")," inv ",J.J.get("inv"));vai(Vector3(v.x,1.2,v.y+3.5));await s(1);st("ponta")
	if J.args.has("ph"):await foto()
	for i in 26:
		var a=ac();if a!="Colocar" and a!="Amarrar":break
		J.co.usa();await s(.35)
	print("[e] tr ",J.J.get("tr")," am ",J.J.get("am")," inv ",J.J.get("inv"));st("depois");await s(1);st("pronta");print("[e] meu visivel ",br.meu.raiz.visible," mod ",br.meu.mod!=null)
	if J.args.has("ph"):await foto()
