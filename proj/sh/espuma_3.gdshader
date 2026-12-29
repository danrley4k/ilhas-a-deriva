shader_type spatial;
render_mode unshaded,cull_disabled,depth_draw_never,blend_mix,shadows_disabled,fog_disabled,ambient_light_disabled,skip_vertex_transform;
#include "comum.gdshaderinc"
uniform sampler2D uN:repeat_enable,filter_linear_mipmap;
uniform sampler2D uEs:repeat_enable,filter_linear_mipmap;
#include "mar_onda.gdshaderinc"
varying vec3 vL;varying vec2 vP;varying float vF;varying float vD;varying float vV;
vec2 bei(float a,vec4 aC){float w=-cos(a),s=sin(a);if(aC.z>1.5)return vec2(s*aC.x,w*aC.y);if(aC.z<0.5){float k=1.0/max(abs(w)/aC.y,abs(s)/aC.x);return vec2(s,w)*k;}
 float z=w*aC.y,q=w,l=q<-0.5?1.0-0.24*pow(min(1.0,(-0.5-q)/0.5),1.6):q<0.28?1.0:sqrt(max(0.0,1.0-pow(min(1.0,(q-0.28)/0.72),2.0)));if(q<-0.94)l*=abs(s)/0.34;return vec2(sign(s)*l*aC.x*0.82,z*(q>0.0?0.97:1.0));}
void vertex(){vec4 aC=vec4(MODEL_MATRIX[1].xyz,MODEL_MATRIX[2].x);vec2 aD=vec2(0.0,MODEL_MATRIX[2].y);float yw_=MODEL_MATRIX[0].z,s_=sin(yw_),c_=cos(yw_);mat4 MM_=mat4(vec4(c_,0.0,-s_,0.0),vec4(0.0,1.0,0.0,0.0),vec4(s_,0.0,c_,0.0),vec4(MODEL_MATRIX[0].x,0.0,MODEL_MATRIX[0].y,1.0));float a=VERTEX.x*6.28318,r=VERTEX.z;vec2 b=bei(a,aC),b2=bei(a+0.05,aC),t=normalize(b2-b+vec2(1e-4,0.0)),n=vec2(t.y,-t.x);if(dot(n,b)<0.0)n=-n;float pr=smoothstep(0.2,0.95,b.y/aC.y),v=min(aC.w/6.0,1.0);
 float lar=mix(0.34,0.62,aD.y)*(1.0+0.5*v*(1.0-pr));if(aC.z>1.5)lar=mix(0.16,0.34,aD.y);vec4 w=MM_*vec4(b.x+n.x*(r*lar-0.10),0.0,b.y+n.y*(r*lar-0.10),1.0);vP=w.xz;w.y=marY(w.xz)+0.035;vL=vec3(VERTEX.x*(aC.x+aC.y)*3.1,r,pr);vF=aD.y;vV=v;vec4 q=VIEW_MATRIX*w;vD=-q.z;q.xyz*=0.996;VERTEX=q.xyz;}
void fragment(){float r=vL.y,co=vL.z*vV;
 vec4 e=texture(uEs,vP/5.0+vec2(g_t*0.012,-g_t*0.009));float on=0.5+0.5*sin(vL.x*1.7+g_t*1.3+e.b*3.0),m=(1.0-smoothstep(0.05,1.0,r+(on-0.5)*0.35))*vV*(0.45+0.45*vF+0.35*vL.z),a=smoothstep(1.0-m-0.12,1.0-m+0.16,e.r)*min(1.0,m/0.15);
 a*=1.0-smoothstep(55.0,95.0,vD);ALBEDO=paraS(mix(vec3(0.21,0.28,0.40),vec3(0.94,0.985,0.99),g_luz.x));ALPHA=min(a,0.92);
}
