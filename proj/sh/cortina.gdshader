shader_type spatial;
render_mode unshaded,cull_disabled,depth_draw_never,blend_mix,shadows_disabled,fog_disabled,ambient_light_disabled,skip_vertex_transform;
#include "comum.gdshaderinc"
// a cortina de chuva ao longe (só na Alta): um tubo em volta da câmera com riscos que descem
uniform sampler2D uN:repeat_enable,filter_linear_mipmap;uniform float uA=0.3;
varying vec2 vL;varying float vY;
void vertex(){float a=VERTEX.x*6.2831853;vec3 p=vec3(sin(a)*19.0,(VERTEX.y-0.5)*44.0,cos(a)*19.0);vL=VERTEX.xy;vY=p.y;VERTEX=(VIEW_MATRIX*vec4(CAMERA_POSITION_WORLD+vec3(0.0,2.0,0.0)+p,1.0)).xyz;POSITION=PROJECTION_MATRIX*vec4(VERTEX,1.0);}
void fragment(){float q=vL.y*0.10,a=texture(uN,vec2(vL.x*9.0+q,vL.y*0.42+g_t*0.72)).r,b=texture(uN,vec2(vL.x*15.0+0.37+q*1.6,vL.y*0.60+g_t*0.62)).r,v=texture(uN,vec2(vL.x+g_t*0.03,vL.y*0.2+g_t*0.12)).a;
 float k=smoothstep(0.62,0.95,a)*0.55+smoothstep(0.66,0.95,b)*0.40;ALBEDO=paraS(mix(HOR,vec3(1.0),0.35));ALPHA=(k*(0.35+0.9*v)+0.05*v)*uA*(1.0-smoothstep(8.0,20.0,vY))*smoothstep(-20.0,-7.0,vY);}
