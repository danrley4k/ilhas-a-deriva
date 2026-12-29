shader_type spatial;
render_mode ambient_light_disabled,fog_disabled,specular_disabled;
#include "comum.gdshaderinc"
uniform sampler2D uN:repeat_enable,filter_linear_mipmap;varying vec3 vGr;varying vec3 vA;
varying mediump vec3 vC;varying mediump float vH;varying float vD;
varying mediump float vFg;VARNU 
void vertex(){vC=COLOR.rgb*COLOR.rgb*1.3;vGr=VERTEX;PONU(VERTEX)vFg=0.0;if(g_bra.w>0.0)vFg=fogo_((MODEL_MATRIX*vec4(VERTEX,1.0)).xyz,(MODEL_MATRIX*vec4(NORMAL,0.0)).xyz);}
void fragment(){ALBEDO=vec3(1.0);ROUGHNESS=1.0;SPECULAR=0.0;vH=dot(NORMAL,VIEW_MATRIX[1].xyz);vD=-VERTEX.z;
	vA=vC;
	{float lg=1.0-smoothstep(12.0,60.0,length(VERTEX));if(lg>0.01){vec2 u=vec2(vGr.x+vGr.z*0.73,vGr.y+vGr.z*0.41-vGr.x*0.22)*0.21;vec4 g1=texture(uN,u),g2=texture(uN,u*3.3+0.4);float g=(g1.a-0.5)*0.9+(g2.r-0.5)*0.5-g1.b*g2.b*0.35;vA*=1.0+g*0.42*lg;}}
}
void light(){DIFFUSE_LIGHT=fecha(vA,vec3(0.0)+vA*CBRA*vFg,dot(NORMAL,LIGHT),ATTENUATION,vH,vD,VNU);}
