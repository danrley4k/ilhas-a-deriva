shader_type spatial;
render_mode ambient_light_disabled,fog_disabled,specular_disabled;
#define SEM_NUVEM
#include "comum.gdshaderinc"
varying mediump vec3 vC;varying mediump float vH;varying float vD;varying mediump vec3 vE;
// a peça de cada ponto (pele, cabelo, camisa, calça, lenço, chapéu, boca, rosto) vem no alfa da cor, e as cores desta pessoa em pal
uniform vec3 pal[9];
#include "brilho.gdshaderinc"
// quem saiu da água: quanto está molhado e até que altura
uniform vec2 mo=vec2(0.0);
varying mediump float vFg;VARNU 
void vertex(){int tg_=int(COLOR.a*15.9375+0.5);vBr=tg_==9?mel:tg_==10?-1.0:0.0;vW=VERTEX.z+VERTEX.y*0.4;vC=tg_>0&&tg_<9?min(pal[tg_]*(COLOR.r*1.5),vec3(1.0)):COLOR.rgb*COLOR.rgb*1.3;vC=tinge_mel(vC,vBr);
	// molhado: o cabelo e a roupa escurecem
	float mp_=max(g_mol.x,mo.x*(1.0-smoothstep(mo.y-0.07,mo.y+0.07,VERTEX.y)));if(mp_>0.004&&tg_>=2&&tg_<=6)vC*=1.0-(tg_==2?0.38:0.36)*mp_;PONU(VERTEX)vFg=0.0;if(g_bra.w>0.0)vFg=fogo_((MODEL_MATRIX*vec4(VERTEX,1.0)).xyz,(MODEL_MATRIX*vec4(NORMAL,0.0)).xyz);}
void fragment(){ALBEDO=vec3(1.0);ROUGHNESS=1.0;SPECULAR=0.0;vH=dot(NORMAL,VIEW_MATRIX[1].xyz);vD=-VERTEX.z;
	float b=1.0-max(dot(NORMAL,VIEW),0.0);b*=b*b;vE=vC*g_nev.z+HOR*g_nev.w*b*(0.35+0.65*max(NORMAL.y,0.0));if(vBr>0.4||vBr<-0.5)vE+=luz_mel(vC,vBr,vW,1.0-max(dot(NORMAL,VIEW),0.0),TIME);}
void light(){DIFFUSE_LIGHT=fecha(vC,vE+vC*CBRA*vFg,dot(NORMAL,LIGHT),ATTENUATION,vH,vD,VNU);}
