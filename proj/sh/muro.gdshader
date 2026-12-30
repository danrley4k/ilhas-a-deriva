shader_type spatial;
render_mode unshaded,cull_disabled,depth_draw_never,blend_mix,shadows_disabled,fog_disabled,ambient_light_disabled;
#include "comum.gdshaderinc"
uniform sampler2D uN:repeat_enable,filter_linear_mipmap;
varying vec3 vP;varying float vD;
void vertex(){vP=VERTEX;vD=-(MODELVIEW_MATRIX*vec4(VERTEX,1.0)).z;}
void fragment(){float a=atan(vP.z,vP.x),n=dot(texture(uN,vec2(a*0.55+g_t*0.0002,vP.y*0.0016)).ra,vec2(0.45,0.55));float h=vP.y/44.0;ALBEDO=paraS(mix(HOR,vec3(1.0),0.45*g_luz.x*(1.0-0.9*g_tmp.x)));ALPHA=smoothstep(1.0,0.0,h+(n-0.5)*0.75)*0.85*(1.0-smoothstep(1150.0,1720.0,vD));}
