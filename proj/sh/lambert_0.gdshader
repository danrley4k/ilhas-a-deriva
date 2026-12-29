shader_type spatial;
render_mode ambient_light_disabled,fog_disabled,specular_disabled;
#define SEM_NUVEM
#include "comum.gdshaderinc"
varying mediump vec3 vC;varying mediump float vH;varying float vD;
varying mediump float vFg;VARNU 
void vertex(){vC=COLOR.rgb*COLOR.rgb*1.3;PONU(VERTEX)vFg=0.0;if(g_bra.w>0.0)vFg=fogo_((MODEL_MATRIX*vec4(VERTEX,1.0)).xyz,(MODEL_MATRIX*vec4(NORMAL,0.0)).xyz);}
void fragment(){ALBEDO=vec3(1.0);ROUGHNESS=1.0;SPECULAR=0.0;vH=dot(NORMAL,VIEW_MATRIX[1].xyz);vD=-VERTEX.z;
}
void light(){DIFFUSE_LIGHT=fecha(vC,vec3(0.0)+vC*CBRA*vFg,dot(NORMAL,LIGHT),ATTENUATION,vH,vD,VNU);}
