shader_type canvas_item;
render_mode unshaded,blend_disabled;
// o céu inteiro da Ultra em um mapa pequeno, para o mar refletir as nuvens de verdade (nuvens.gd). Mesma forma do mapa das nuvens. A cor sai em raiz (o quadrado dela é a cor em luz linear), e no a sai o quanto a nuvem tapa, para a sombra delas no mar e no chão
#define SEM_NUVEM
#include "comum.gdshaderinc"
uniform sampler2D uN:repeat_enable,filter_linear_mipmap;
#include "nuvens.gdshaderinc"
void fragment(){vec2 p=(UV-0.5)*2.0/0.97;float r2=dot(p,p);vec3 d=vec3(2.0*p.x,1.0-r2,2.0*p.y)/(1.0+r2);if(d.y<0.0)d=normalize(vec3(d.x,0.0,d.z));float s=dot(d,g_ast);
	float tp;vec3 c=comNuvens(ceuLimpo(d,s,d.y),d,s,0.0,tp);COLOR=vec4(sqrt(clamp(c*0.6,0.0,1.0)),tp);}
