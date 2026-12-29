shader_type canvas_item;
render_mode unshaded,blend_disabled;
// o céu inteiro da Ultra em um mapa pequeno, para o mar refletir as nuvens de verdade (nuvens.gd). Mesma forma do mapa das nuvens. A cor sai em raiz (o quadrado dela é a cor em luz linear), e no a sai o quanto a nuvem tapa, para a sombra delas no mar e no chão
#define SEM_NUVEM
#include "comum.gdshaderinc"
uniform sampler2D uN:repeat_enable,filter_linear_mipmap;
#include "nuvens.gdshaderinc"
void fragment(){vec2 p=(UV-0.5)*2.0/0.97;float r2=dot(p,p);vec3 d=vec3(2.0*p.x,1.0-r2,2.0*p.y)/(1.0+r2);if(d.y<0.0)d=normalize(vec3(d.x,0.0,d.z));float s=dot(d,g_ast);
	// o reflexo do mar é um pouco borrado: sem isto cada nuvem pequena vira uma linha fina na água
	vec3 X=normalize(cross(d,vec3(0.31,0.2,0.93))),Y=cross(d,X),A=vec3(0.0);float T=0.0,tp;
	for(int i=0;i<9;i++){float a=float(i)*2.39996,r=0.021*sqrt(float(i));vec3 e=normalize(d+X*cos(a)*r+Y*sin(a)*r);e.y=max(e.y,0.0);float z=dot(e,g_ast);A+=comNuvens(ceuLimpo(e,z,e.y),e,z,0.0,tp);T+=tp;}
	COLOR=vec4(sqrt(clamp(A/9.0*0.6,0.0,1.0)),T/9.0);}
