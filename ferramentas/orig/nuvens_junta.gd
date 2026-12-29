extends SceneTree
func _init():
	var b=PackedByteArray();for n in["forma","miudo","tempo"]:b.append_array(FileAccess.get_file_as_bytes("/tmp/ceu/%s.raw"%n))
	var z=b.compress(FileAccess.COMPRESSION_ZSTD);var f=FileAccess.open("res://g/nuvens.bin",FileAccess.WRITE);f.store_32(b.size());f.store_buffer(z);f.close();print(b.size()," -> ",z.size());quit()
