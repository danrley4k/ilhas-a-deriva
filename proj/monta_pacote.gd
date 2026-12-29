extends SceneTree
# junta a pasta (arg 1) em um .pck (arg 2)
func anda(p:PCKPacker,r:String,s:String)->int:
	var n=0;var d=DirAccess.open(r+s);d.include_hidden=true
	for f in d.get_files():p.add_file("res://"+s+f,r+s+f);n+=1
	for q in d.get_directories():n+=anda(p,r,s+q+"/")
	return n
func _init()->void:
	var a=OS.get_cmdline_user_args();var p=PCKPacker.new();p.pck_start(a[1]);var n=anda(p,a[0].trim_suffix("/")+"/","");p.flush();print("pacote ",n," arquivos");quit()
