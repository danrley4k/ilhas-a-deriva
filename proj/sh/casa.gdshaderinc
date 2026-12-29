// casa montada por peças: Leve e Média. A luz dos lampiões vem no alfa da cor (metade dela)
render_mode ambient_light_disabled,fog_disabled,specular_disabled;
#include "comum.gdshaderinc"
global uniform float g_ace;varying mediump vec3 vC;varying mediump float vH;varying float vD;varying mediump float vG;varying float vNy;
#ifdef FURA
uniform float uCD=5.0;uniform float uDe=0.0;
#endif
void vertex(){vC=COLOR.rgb*COLOR.rgb*1.3;vG=COLOR.a*2.0;vNy=NORMAL.y;}
void fragment(){ALBEDO=vec3(1.0);ROUGHNESS=1.0;SPECULAR=0.0;
#ifdef FURA
	// entre a câmera e a pessoa a casa fica pontilhada, para não tapar. uDe: 1 tudo; 0 nada; 2 só as paredes
	{float v=1.0-max(smoothstep(1.2,2.3,length(VERTEX.xy)),smoothstep(uCD-1.1,uCD-0.2,-VERTEX.z));v*=uDe>1.5?1.0-step(0.35,abs(vNy)):uDe;if(v>0.01){vec2 q=mod(floor(FRAGCOORD.xy),4.0);float t=mod(q.x*2.0+q.y*3.0+mod(q.x,2.0)*mod(q.y,2.0)*5.0+floor(q.y*0.5)*6.0,16.0)/16.0;if(t<v*0.92)discard;}}
#endif
	vH=dot(NORMAL,VIEW_MATRIX[1].xyz);vD=-VERTEX.z;}
void light(){DIFFUSE_LIGHT=fecha(vC,g_ace*(vC*vec3(1.7,0.98,0.42)*min(vG,1.0)+vec3(1.0,0.62,0.22)*max(vG-1.0,0.0)),dot(NORMAL,LIGHT),ATTENUATION,vH,vD);}
