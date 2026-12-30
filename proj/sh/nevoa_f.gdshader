shader_type spatial;
render_mode unshaded,cull_disabled,depth_draw_never,blend_mix,shadows_disabled,fog_disabled,ambient_light_disabled,skip_vertex_transform;
#include "comum.gdshaderinc"
// a neblina rasteira do navio fantasma e o clarão das lanternas dele (mNev, em jogo.js). UV e UV2 levam o aN: (x, y, z, w). w acima de .5: é um clarão
uniform sampler2D uN:repeat_enable,filter_linear_mipmap;
varying vec4 vN;varying vec3 vP;varying vec2 vS;varying float vD;
void vertex(){vN=vec4(UV,UV2);vec2 s=VERTEX.xz-vec2(6.0,4.0);vS=vec2(s.x*0.7648-s.y*0.6442,s.x*0.6442+s.y*0.7648)/vec2(3.6,9.4);vec4 w=MODEL_MATRIX*vec4(VERTEX,1.0);vP=w.xyz;vec4 v=VIEW_MATRIX*w;
	if(vN.w>0.5){v.xy+=vN.xy*vN.z*(1.0+0.05*sin(g_t*2.1+VERTEX.x));v.z+=0.3;}vD=-v.z;VERTEX=v.xyz;POSITION=PROJECTION_MATRIX*v;}
void fragment(){float luz=g_luz.x;
	if(vN.w>0.5){float d=length(vN.xy);if(d>1.0)discard;ALBEDO=paraS(vec3(0.42,1.0,0.78));ALPHA=pow(1.0-d,2.4)*mix(0.75,0.34,luz)*(1.0-smoothstep(90.0,150.0,vD));}
	else{vec2 u=vP.xz*0.021+vec2(g_t*0.0061,-g_t*0.0043)*(1.0+vN.x*0.4)+vN.x*0.37;float n=texture(uN,u).a*0.62+texture(uN,u*2.6-g_t*0.007).a*0.38,a=smoothstep(0.40,0.66,n)*vN.y*smoothstep(0.8,5.5,vD)*(1.0-smoothstep(70.0,140.0,vD));
		ALBEDO=paraS(mix(vec3(0.14,0.34,0.31),vec3(0.74,0.90,0.85),luz));ALPHA=a*vN.z*mix(1.15,0.62,luz)*(0.22+0.78*smoothstep(0.75,1.5,length(vS)));}}
