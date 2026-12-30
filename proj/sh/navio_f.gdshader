shader_type spatial;
render_mode ambient_light_disabled,fog_disabled,specular_disabled,cull_disabled;
#define SEM_NUVEM
#include "comum.gdshaderinc"
// o navio fantasma: contorno esverdeado e janelas acesas de dia e de noite (mNavF, em jogo.js). aG vem no alfa da cor, dividido por 3; acima de 1 é luz
varying mediump vec3 vC;varying mediump float vH;varying float vD;varying mediump float vFg;varying vec3 vFa;varying mediump float vG;varying mediump vec3 vE;
void vertex(){vC=COLOR.rgb*COLOR.rgb*1.3;vG=COLOR.a*3.0;vFa=VERTEX;vFg=0.0;if(g_bra.w>0.0)vFg=fogo_((MODEL_MATRIX*vec4(VERTEX,1.0)).xyz,(MODEL_MATRIX*vec4(NORMAL,0.0)).xyz);}
void fragment(){ALBEDO=vec3(1.0);ROUGHNESS=1.0;SPECULAR=0.0;vH=dot(NORMAL,VIEW_MATRIX[1].xyz);vD=-VERTEX.z;
	float f=1.0-abs(dot(normalize(NORMAL),normalize(VERTEX)));f*=f;float o=0.5+0.5*sin(g_t*0.8+vFa.y*0.9+vFa.z*0.35);
	vE=vec3(0.05,0.42,0.30)*f*(0.30+0.45*o)*mix(1.0,0.55,g_luz.x)+vec3(0.11,0.95,0.50)*max(vG-1.0,0.0)*mix(1.15,0.55,g_luz.x)*(0.95+0.18*sin(g_t*2.3+vFa.x*3.0+vFa.z));}
void light(){DIFFUSE_LIGHT=fecha(vC,vE+vC*CBRA*vFg,dot(NORMAL,LIGHT),ATTENUATION,vH,vD,0.0);}
