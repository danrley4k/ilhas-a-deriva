shader_type spatial;
render_mode unshaded,cull_disabled,depth_draw_never,blend_mix,shadows_disabled,fog_disabled,ambient_light_disabled;
#include "comum.gdshaderinc"
// a bola de fogo do meteoro: a capa em volta da pedra e o rabo (mFogoM, em jogo.js)
uniform sampler2D uN:repeat_enable,filter_linear_mipmap;uniform float cauda=0.0;
void fragment(){float vF=abs(dot(normalize(NORMAL),normalize(VIEW)));
	if(cauda>0.5){vec2 U=vec2(UV.x,1.0-UV.y*2.0);float v=U.y,q=1.0-v;vec2 w=texture(uN,vec2(U.x*2.0,v*0.9-g_t*0.9)).rg*0.10;float n=texture(uN,vec2(U.x*2.0,v*1.1-g_t*1.5)+w).a*0.6+texture(uN,vec2(U.x*5.0,v*3.3-g_t*2.9)+w).a*0.4,k=n*1.15+q*0.62-0.62;
		vec3 c=mix(vec3(0.05,0.036,0.032),vec3(0.72,0.055,0.005),smoothstep(0.10,0.42,q));c=mix(c,vec3(1.0,0.30,0.03),smoothstep(0.12,0.40,k));c=mix(c,vec3(1.0,0.70,0.24),smoothstep(0.38,0.62,k));
		ALBEDO=paraS(c);ALPHA=smoothstep(0.0,0.34,k)*smoothstep(0.0,0.62,vF)*smoothstep(0.0,0.05,v)*0.95;}
	else{if(!FRONT_FACING)discard;float n=texture(uN,vec2(UV.x,1.0-UV.y)*vec2(3.0,1.6)+vec2(0.0,-g_t*1.4)).a,a=smoothstep(0.0,0.55,vF)*(1.0-0.88*smoothstep(0.45,0.80,vF));
		ALBEDO=paraS(mix(vec3(1.0,0.14,0.01),vec3(1.0,0.50,0.10),smoothstep(0.15,0.6,vF)*(0.5+n)));ALPHA=a*smoothstep(0.12,0.62,n+0.25*vF)*0.95;}}
