shader_type spatial;
render_mode unshaded,cull_disabled,depth_draw_never,blend_mix,shadows_disabled,fog_disabled,ambient_light_disabled,skip_vertex_transform;
#include "comum.gdshaderinc"
uniform sampler2D uN:repeat_enable,filter_linear_mipmap;
varying vec2 vL;varying float vS;
void vertex(){vL=vec2(VERTEX.x,VERTEX.z*0.5+0.5);vec4 c=MODEL_MATRIX*vec4(0.0,0.13+vL.y*1.5,0.0,1.0);vS=fract(c.x*0.13+c.z*0.37);vec3 d=normalize(vec3(VIEW_MATRIX[0][0],0.0,VIEW_MATRIX[2][0]));c.xyz+=d*VERTEX.x*0.875+normalize(vec3(CAMERA_POSITION_WORLD.x-c.x,0.0,CAMERA_POSITION_WORLD.z-c.z))*0.12;VERTEX=(VIEW_MATRIX*c).xyz;}
void fragment(){float y=vL.y;vec4 a1=texture(uN,vec2(vL.x*0.075+vS,y*0.085-g_t*0.105)),a2=texture(uN,vec2(vL.x*0.17-vS,y*0.13-g_t*0.19));float s=(a1.a-0.41)*1.3+(a2.g-0.5)*0.55,x=vL.x+s*(0.25+y)*0.75,w=0.58*pow(1.0-y,0.65)*(0.55+0.45*smoothstep(0.0,0.2,y))+0.04;
	float b=1.0-abs(x)/w-smoothstep(0.35,1.0,y+s*0.55)*1.15,a=smoothstep(0.02,0.34,b)*smoothstep(0.0,0.06,y),k=clamp(b*(1.3-y*0.9),0.0,1.0);
	vec3 c=mix(vec3(0.95,0.10,0.005),vec3(1.0,0.46,0.05),smoothstep(0.05,0.42,k));c=mix(c,vec3(1.0,0.90,0.52),smoothstep(0.36,0.85,k));if(a<0.01)discard;ALBEDO=paraS(c);ALPHA=a*0.94;}
