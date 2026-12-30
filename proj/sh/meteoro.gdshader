shader_type spatial;
render_mode ambient_light_disabled,fog_disabled,specular_disabled;
#define SEM_NUVEM
#include "comum.gdshaderinc"
// o meteoro: pedra com as rachaduras acesas (mMet, em jogo.js). aG (quanto está quente) vem no alfa da cor, dividido por 3
uniform sampler2D uN:repeat_enable,filter_linear_mipmap;
varying mediump vec3 vC;varying mediump float vH;varying float vD;varying mediump float vFg;varying vec3 vGr;varying mediump float vG;varying mediump vec3 vA;varying mediump vec3 vE;
void vertex(){vC=COLOR.rgb*COLOR.rgb*1.3;vG=COLOR.a*3.0;vGr=VERTEX;vFg=0.0;if(g_bra.w>0.0)vFg=fogo_((MODEL_MATRIX*vec4(VERTEX,1.0)).xyz,(MODEL_MATRIX*vec4(NORMAL,0.0)).xyz);}
void fragment(){ALBEDO=vec3(1.0);ROUGHNESS=1.0;SPECULAR=0.0;vH=dot(NORMAL,VIEW_MATRIX[1].xyz);vD=-VERTEX.z;
	vec3 nf=abs(cross(dFdx(vGr),dFdy(vGr)));vec2 u=(nf.y>max(nf.x,nf.z)?vGr.xz:nf.x>nf.z?vGr.zy:vGr.xy)*0.085+vGr.yz*0.007;vec4 a=texture(uN,u*0.37+0.2);u+=a.rg*0.06;
	float cr=texture(uN,u).b;vec4 b=texture(uN,u*2.3+0.37);cr=max(cr,b.b*0.55*smoothstep(0.62,0.9,a.r*0.6+a.a*0.5));
	float qu=smoothstep(0.12,0.85,vG+(a.a-0.5)*0.9);vA=vC*(0.50+0.85*b.a)*(1.0-0.6*smoothstep(0.15,0.7,cr));
	float p=0.88+0.20*sin(g_t*1.7+vGr.x*0.7+vGr.y*1.1),c=smoothstep(0.22,0.95,cr)*qu;
	vE=(mix(vec3(0.62,0.035,0.004),vec3(1.0,0.36,0.035),c)*c*1.5+vec3(1.0,0.62,0.20)*pow(c,5.0)*0.7+vec3(0.16,0.012,0.002)*qu*qu)*p;}
void light(){DIFFUSE_LIGHT=fecha(vA,vE+vA*CBRA*vFg,dot(NORMAL,LIGHT),ATTENUATION,vH,vD,0.0);}
