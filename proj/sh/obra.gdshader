shader_type spatial;
// o lugar em que a peça vai ficar, no modo construir: uma cor só, meio transparente
render_mode unshaded,blend_mix,depth_draw_never,cull_disabled,fog_disabled,shadows_disabled;
uniform vec3 cor=vec3(.49,1.,.604);uniform float al=.55;
void fragment(){ALBEDO=cor;ALPHA=al;}
