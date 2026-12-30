extends "res://ens_base.gd"
func faz()->void:
	await s(2);J.mp.abre();await s(1);print("[e] mapa ",J.mp.ab," carimbos ",J.mp.ST.size());await foto();J.mp.fecha();J.cr.abre("mis");await s(2);print("[e] mis ",J.cr.v.get("t"));J.cr.fecha();J.tu.abre();await s(1);print("[e] ami ",J.tu.jan," ",J.cr.rH);await foto();J.cr.fecha();await s(.5);await foto()
