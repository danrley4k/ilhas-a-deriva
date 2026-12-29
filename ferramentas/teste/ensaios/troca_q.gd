extends "res://ens_base.gd"
func faz()->void:
	for q in [2,3,0,3,1,3]:
		J.cfg.q=mini(q,2);J.cfg.ul=q==3;J.cfg.s=-1;await J.vai("jogo");await s(1)
		print("[e] q ",q," nuvens ",J.nvs.on," mapas ",J.nvs.V.size()," nuv ",J.nuv.visible," mar ",J.mar.material_override.resource_path," ceu ",J.ceu.material_override.resource_path," mem %d MB"%(Performance.get_monitor(Performance.RENDER_VIDEO_MEM_USED)/1048576))
	J.cfg.ul=true;J.cfg.q=2;await J.vai("ini");await s(1);print("[e] ini nuvens ",J.nvs.on," nuv ",J.nuv.visible)
