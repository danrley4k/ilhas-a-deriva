// casa montada por peças: Leve e Média. A luz dos lampiões vem no alfa da cor (metade dela)
#ifdef HORTA
render_mode ambient_light_disabled,fog_disabled,specular_disabled,cull_disabled;
#else
render_mode ambient_light_disabled,fog_disabled,specular_disabled;
#endif
#include "comum.gdshaderinc"
global uniform float g_ace;varying mediump vec3 vC;varying mediump float vH;varying float vD;varying mediump float vG;varying float vNy;
#ifdef FURA
uniform float uCD=5.0;uniform float uDe=0.0;
#endif
#ifdef HORTA
varying mediump float vPl;
#endif
varying mediump float vFg;
void vertex(){vC=COLOR.rgb*COLOR.rgb*1.3;vG=COLOR.a*2.0;vNy=NORMAL.y;
#ifdef HORTA
	// UV.x: luz, ou, abaixo de 0, quanto o vento leva a folha
	{float aG=UV.x;vG=max(aG,0.0);vPl=min(1.0,-aG*40.0);if(aG<0.0){vec3 m=(MODEL_MATRIX*vec4(VERTEX,1.0)).xyz;float w=sin(g_t*1.5+m.x*1.3+m.z*0.9)*0.7+sin(g_t*3.7+m.x*3.1-m.z*2.3+m.y*2.0)*0.3;VERTEX.x-=aG*(w+0.35);VERTEX.z-=aG*(w*0.6+0.25*sin(g_t*2.3+m.x*2.0));VERTEX.y+=aG*abs(w)*0.25;}}
#endif
vFg=0.0;if(g_bra.w>0.0)vFg=fogo_((MODEL_MATRIX*vec4(VERTEX,1.0)).xyz,(MODEL_MATRIX*vec4(NORMAL,0.0)).xyz);}
void fragment(){ALBEDO=vec3(1.0);ROUGHNESS=1.0;SPECULAR=0.0;
#ifdef FURA
	// entre a câmera e a pessoa a casa fica pontilhada, para não tapar. uDe: 1 tudo; 0 nada; 2 só as paredes
	{float v=1.0-max(smoothstep(1.2,2.3,length(VERTEX.xy)),smoothstep(uCD-1.1,uCD-0.2,-VERTEX.z));v*=uDe>1.5?1.0-step(0.35,abs(vNy)):uDe;if(v>0.01){vec2 q=mod(floor(FRAGCOORD.xy),4.0);float t=mod(q.x*2.0+q.y*3.0+mod(q.x,2.0)*mod(q.y,2.0)*5.0+floor(q.y*0.5)*6.0,16.0)/16.0;if(t<v*0.92)discard;}}
#endif
#ifdef HORTA
	if(!FRONT_FACING)NORMAL=-NORMAL;
#endif
	vH=dot(NORMAL,VIEW_MATRIX[1].xyz);vD=-VERTEX.z;}
void light(){mediump vec3 e=g_ace*(vC*vec3(1.7,0.98,0.42)*min(vG,1.0)+vec3(1.0,0.62,0.22)*max(vG-1.0,0.0));
#ifdef HORTA
	e+=vC*vec3(1.05,1.1,0.7)*SOLC*max(-dot(NORMAL,LIGHT),0.0)*0.15*max(vPl,0.0);
#endif
	DIFFUSE_LIGHT=fecha(vC,e+vC*CBRA*vFg,dot(NORMAL,LIGHT),ATTENUATION,vH,vD);}
