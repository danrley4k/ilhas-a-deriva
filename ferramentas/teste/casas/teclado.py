p='/home/claude/godot/proj/main.gd';s=open(p).read()
s=s.replace('	if args.has("gira"):gira()\n','	if args.has("gira"):gira()\n	if args.has("teclado"):teclado()\n')
s+='''
func teclado()->void:
	ui.toque=true;var q=func(n):for i in n:await get_tree().process_frame
	var T=func(p):for on in[true,false]:var e=InputEventScreenTouch.new();e.index=0;e.position=p*ui.esc;e.pressed=on;Input.parse_input_event(e);await q.call(3)
	await q.call(20);await T.call(ui.ch.ret().get_center());print("abriu ",ui.ch.aberta," foco ",ui.ch.campo.has_focus())
	var c=ui.ch.campo;await T.call((c.position+c.size/2)/ui.esc);print("tocou no campo: foco ",c.has_focus()," escrevendo ",c.is_editing())
	c.unedit();print("teclado fechado: foco ",c.has_focus()," escrevendo ",c.is_editing());await T.call((c.position+c.size/2)/ui.esc);print("de novo: ",c.is_editing())
	for ch in "ola mar":var e=InputEventKey.new();e.unicode=ch.unicode_at(0);e.keycode=OS.find_keycode_from_string(ch.to_upper()) if ch!=" " else KEY_SPACE;e.physical_keycode=e.keycode;e.pressed=true;Input.parse_input_event(e);await q.call(2)
	print("texto [",c.text,"] pulou ",not chao);for h in ui.ch.hits:if h.k=="env":await T.call(h.r.get_center());break
	await get_tree().create_timer(1.0).timeout;print("mandou ",ui.ch.F.l.size()," ",ui.ch.F.l[-1].x if ui.ch.F.l.size() else "", " escrevendo ainda ",c.is_editing());await T.call(Vector2(ui.LW*.7,ui.LH*.4));print("fechou ",not ui.ch.aberta," foco ",c.has_focus());get_tree().quit()
'''
open(p,'w').write(s)
