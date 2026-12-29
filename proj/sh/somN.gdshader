shader_type canvas_item;
render_mode unshaded,blend_disabled;
// Ultra: a sombra das nuvens no mundo, vista de cima, para nuvem_() (comum.gdshaderinc). Perto da pessoa cada ponto é menor que 2 m, e longe ele cresce: o mapa vai até o horizonte. O sol não é um ponto: a borda da sombra tem uns 12 m, como a de verdade
#define SEM_NUVEM
#include "comum.gdshaderinc"
uniform sampler2D uN:repeat_enable,filter_linear_mipmap;uniform vec3 uO;
#include "nuvens.gdshaderinc"
float tapa(vec2 q){vec3 d=normalize(vec3(q.x,1300.0,q.y));return mix(textureLod(uA,mapaN(d,uD.xy),0.0).a,textureLod(uB,mapaN(d,uD.zw),0.0).a,uW);}
void fragment(){vec2 t=(UV-0.5)*2.0;float l=min(length(t),0.985),r=uO.z*l/(1.0-l);vec2 q=uO.xy+t/max(length(t),0.0001)*r;float e=max(4.5,r*0.02);
	float a=tapa(q)*0.28+(tapa(q+vec2(e,e*0.4))+tapa(q+vec2(-e*0.4,e))+tapa(q-vec2(e,e*0.4))+tapa(q+vec2(e*0.4,-e)))*0.18;
	COLOR=vec4(vec3(smoothstep(0.10,0.80,a)),1.0);}
