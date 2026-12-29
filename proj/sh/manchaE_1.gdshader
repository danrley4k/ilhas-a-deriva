shader_type spatial;
render_mode unshaded,cull_disabled,depth_draw_never,blend_mix,shadows_disabled,fog_disabled,ambient_light_disabled,skip_vertex_transform;
#include "comum.gdshaderinc"
uniform sampler2D uN:repeat_enable,filter_linear_mipmap;
#include "mar_onda.gdshaderinc"
varying vec4 vE;varying vec2 vP;varying float vD;
void vertex(){vec3 A_=MODEL_MATRIX[0].xyz,B_=MODEL_MATRIX[1].xyz,C_=MODEL_MATRIX[2].xyz;vec4 aE=vec4(B_.z,C_);float s_=sin(A_.z),c_=cos(A_.z);mat4 MM_=mat4(vec4(c_*B_.x,0.0,-s_*B_.x,0.0),vec4(0.0,1.0,0.0,0.0),vec4(s_*B_.y,0.0,c_*B_.y,0.0),vec4(A_.x,0.0,A_.y,1.0));float k=(g_t-aE.x)/aE.w;if(k<0.0||k>=1.0){VERTEX=vec3(0.0,0.0,9.0);return;}
 vec4 w=MM_*vec4(VERTEX*(0.62+0.62*sqrt(k)),1.0);vP=w.xz;w.y=marY(w.xz)+0.045;vE=vec4(VERTEX.xz,k,aE.y);vP+=aE.z*7.0;vec4 q=VIEW_MATRIX*w;vD=-q.z;q.xyz*=0.996;VERTEX=q.xyz;}
void fragment(){float k=vE.z;vec4 e=texture(uN,vP*0.19+vec2(g_t*0.007,-g_t*0.005));
 vec4 b=texture(uN,vP.yx*0.43+e.rg*0.06);float re=e.b*0.52+b.b*0.46+(e.a-0.5)*0.45;
 // cheia no começo; depois os furos crescem até sobrar só a renda
 float r=length(vE.xy)+(e.r-0.5)*0.42,c=(1.0-smoothstep(0.45,1.0,r))*mix(1.05,0.55,smoothstep(0.0,0.55,k))*min(1.0,0.45+vE.w*0.6),a=smoothstep(0.98-c*0.95,1.28-c*0.72,re+0.26)*smoothstep(0.0,0.04,k)*(1.0-smoothstep(0.50,1.0,k));a=max(a,c*0.26*(1.0-smoothstep(0.0,0.5,k)));
 a*=1.0-smoothstep(60.0,100.0,vD);if(a<0.01)discard;vec3 co=mix(vec3(0.21,0.28,0.40),vec3(0.94,0.985,0.99),g_luz.x);ALBEDO=paraS(co);ALPHA=min(a,0.93);}
