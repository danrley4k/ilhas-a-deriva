shader_type spatial;
render_mode unshaded,cull_disabled,depth_draw_never,blend_add,shadows_disabled,fog_disabled,ambient_light_disabled;
#include "comum.gdshaderinc"
// o raio: um caminho quebrado com galhos, miolo branco e clarão em volta (clima.gd desenha a forma)
uniform float uK=1.0;varying vec2 vL;
void vertex(){vL=UV;}
void fragment(){float x=abs(vL.x),a=(1.0-smoothstep(0.06,0.17,x))*1.7+pow(max(1.0-x,0.0),3.0)*0.30;ALBEDO=paraS(vec3(0.72,0.80,1.0)*a*vL.y*uK);ALPHA=1.0;}
