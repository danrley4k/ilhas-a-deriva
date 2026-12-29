shader_type spatial;
render_mode unshaded,cull_disabled,depth_draw_never,blend_mix,shadows_disabled,fog_disabled,ambient_light_disabled;
#include "comum.gdshaderinc"
uniform sampler2D uN:repeat_enable,filter_linear_mipmap;
varying vec3 vP;varying vec3 vC;
void vertex(){vP=VERTEX;vec3 d=normalize(VERTEX);float h=max(d.y,0.0),s=max(dot(d,SOL),0.0);vC=mix(HOR,TOP,pow(smoothstep(0.0,0.5,h),0.62))+SOLU*pow(s,7.0)*0.1;
	vec4 p=PROJECTION_MATRIX*(MODELVIEW_MATRIX*vec4(VERTEX,1.0));p.z=CLIP_SPACE_FAR*p.w;POSITION=p;}
void fragment(){vec3 d=normalize(vP),c=vC;float s=dot(d,SOL);
	if(d.y>0.02){vec2 q=d.xz/(d.y+0.16);vec4 e=texture(uN,q*vec2(0.038,0.1)+g_t*0.0007);c=mix(c,mix(HOR,vec3(1.0),0.35)+SOLU*0.12,smoothstep(0.5,0.9,e.a*0.8+e.r*0.28)*smoothstep(0.02,0.3,d.y)*0.4);}
	if(s>0.9){float dk=smoothstep(0.99974,0.99940,s);c+=SOLU*(pow(s,900.0)*2.4+(pow(s,60.0)-0.0018)*0.3);c=mix(c,max(c,vec3(1.12,1.10,1.0)),1.0-dk);}
	ALBEDO=paraS(c);ALPHA=1.0;}
