shader_type spatial;
render_mode unshaded,cull_disabled;
// mexer em VERTEX faz o Godot usar este material na sombra, que vale para os dois lados da folha
void vertex(){VERTEX=VERTEX*1.0;}
void fragment(){ALBEDO=vec3(0.0);}
