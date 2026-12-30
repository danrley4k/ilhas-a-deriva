shader_type spatial;
render_mode unshaded,cull_disabled,fog_disabled,ambient_light_disabled,shadows_disabled;
// o vão escuro da boca (mVao): a cor já vem pronta nos pontos
void fragment(){ALBEDO=COLOR.rgb;}
