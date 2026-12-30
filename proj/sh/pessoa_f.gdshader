shader_type spatial;
render_mode ambient_light_disabled,fog_disabled,specular_disabled,blend_mix,depth_draw_always;
// o corpo dos fantasmas: o mesmo da Média, meio transparente e verde-água (mFanta, em jogo.js)
#include "comum.gdshaderinc"
varying mediump vec3 vC;varying mediump float vH;varying float vD;varying mediump vec3 vE;
// a peça de cada ponto (pele, cabelo, camisa, calça, lenço, chapéu, boca, rosto) vem no alfa da cor, e as cores desta pessoa em pal
uniform vec3 pal[9];
varying mediump float vFg;VARNU 
void vertex(){int tg_=int(COLOR.a*15.9375+0.5);vC=(tg_>0?min(pal[tg_]*(COLOR.r*1.5),vec3(1.0)):COLOR.rgb*COLOR.rgb*1.3)*vec3(0.2663,1.0,0.7454);PONU(VERTEX)vFg=0.0;if(g_bra.w>0.0)vFg=fogo_((MODEL_MATRIX*vec4(VERTEX,1.0)).xyz,(MODEL_MATRIX*vec4(NORMAL,0.0)).xyz);}
void fragment(){ALBEDO=vec3(1.0);ROUGHNESS=1.0;SPECULAR=0.0;vH=dot(NORMAL,VIEW_MATRIX[1].xyz);vD=-VERTEX.z;
	float b=1.0-max(dot(NORMAL,VIEW),0.0);b*=b*b;vE=vC*g_nev.z+HOR*g_nev.w*b*(0.35+0.65*max(NORMAL.y,0.0))+vec3(0.0044,0.1470,0.0976);ALPHA=0.62;}
void light(){DIFFUSE_LIGHT=fecha(vC,vE+vC*CBRA*vFg,dot(NORMAL,LIGHT),ATTENUATION,vH,vD,VNU);}
