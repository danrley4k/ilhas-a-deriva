shader_type spatial;
render_mode ambient_light_disabled,fog_disabled,specular_disabled;
#include "comum.gdshaderinc"
varying vec3 vC;varying float vH;varying float vD;varying vec3 vE;
void vertex(){vC=COLOR.rgb*COLOR.rgb*1.3;}
void fragment(){ALBEDO=vec3(1.0);ROUGHNESS=1.0;SPECULAR=0.0;vH=dot(NORMAL,VIEW_MATRIX[1].xyz);vD=-VERTEX.z;
	float b=1.0-max(dot(NORMAL,VIEW),0.0);b*=b*b;vE=vC*0.05+vec3(0.0798753208,0.1242990622,0.1384706371)*b*(0.35+0.65*max(NORMAL.y,0.0));}
void light(){DIFFUSE_LIGHT=fecha(vC,vE,dot(NORMAL,LIGHT),ATTENUATION,vH,vD);}
