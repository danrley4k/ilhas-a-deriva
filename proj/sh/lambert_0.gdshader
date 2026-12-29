shader_type spatial;
render_mode ambient_light_disabled,fog_disabled,specular_disabled;
#include "comum.gdshaderinc"
varying mediump vec3 vC;varying mediump float vH;varying float vD;
void vertex(){vC=COLOR.rgb*COLOR.rgb*1.3;}
void fragment(){ALBEDO=vec3(1.0);ROUGHNESS=1.0;SPECULAR=0.0;vH=dot(NORMAL,VIEW_MATRIX[1].xyz);vD=-VERTEX.z;
}
void light(){DIFFUSE_LIGHT=fecha(vC,vec3(0.0),dot(NORMAL,LIGHT),ATTENUATION,vH,vD);}
