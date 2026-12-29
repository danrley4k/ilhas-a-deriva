shader_type spatial;
render_mode unshaded,cull_disabled,depth_draw_never,blend_mix,shadows_disabled,fog_disabled,ambient_light_disabled,skip_vertex_transform;
#include "comum.gdshaderinc"
uniform sampler2D uN:repeat_enable,filter_linear_mipmap;
#include "mar_onda.gdshaderinc"

varying vec4 vL;varying float vD;
void vertex(){vec4 aL=vec4(MODEL_MATRIX[1].xyz,MODEL_MATRIX[2].x);vec3 aV=vec3(MODEL_MATRIX[2].yz,MODEL_MATRIX[3].x);float yw_=MODEL_MATRIX[0].z,s_=sin(yw_),c_=cos(yw_);mat4 MM_=mat4(vec4(c_,0.0,-s_,0.0),vec4(0.0,1.0,0.0,0.0),vec4(s_,0.0,c_,0.0),vec4(MODEL_MATRIX[0].x,0.0,MODEL_MATRIX[0].y,1.0));float T=0.62+0.42*aL.y,k=(g_t-aL.x)/T;if(k<0.0||k>=1.0){VERTEX=vec3(0.0,0.0,9.0);return;}float u=VERTEX.x,v=VERTEX.y,s=aL.w;
 // aV.z: 0 folha de um lado só, 1 coroa em volta
 float an=u*3.14159*aV.z,no=0.72+0.56*sin(u*5.0+s*9.0)*sin(u*11.0-s*4.0)*0.5+0.28*sin(u*2.3+s*17.0),cu=mix(1.0-u*u*u*u,1.0,aV.z),al=(0.22+aL.y*mix(1.95,1.15,aV.z))*(1.0+0.05*aL.z)*cu*no,sb=4.0*k*(1.0-k),y=al*v*mix(sb,1.0,0.12*(1.0-k)),fo=v*v*(0.25+1.15*k)*(0.55+aL.y*0.75)+k*0.35;
 vec3 l=mix(vec3(u*aL.z*(1.0+0.25*k*v),0.0,fo),vec3(sin(an)*(aL.z*(0.35+0.65*sqrt(k))+fo*0.55),0.0,cos(an)*(aL.z*(0.35+0.65*sqrt(k))+fo*0.55)),aV.z);vec4 w=MM_*vec4(l,1.0);w.xz+=aV.xy*k*T;w.y=marY(MM_[3].xz+aV.xy*k*T)+y-0.06+(k>0.5?-(k-0.5)*v*al*0.55:0.0);
 vL=vec4(u*aL.z*mix(1.0,3.1,aV.z),v,k,s);vec4 q=VIEW_MATRIX*w;vD=-q.z;VERTEX=q.xyz;}
void fragment(){float v=vL.y,k=vL.z;vec2 p=vec2(vL.x*0.30+vL.w,v*0.36-k*0.30+vL.w*3.0);vec4 a=texture(uN,p);
 vec4 b=texture(uN,p*2.7+a.rg*0.10+0.3);float n=a.b*0.42+b.b*0.38+a.a*0.34+(b.a-0.5)*0.25;
 // embaixo é água cheia; em cima, e no fim, ela se rasga em fios e gotas
 float ra=mix(0.02,0.66,smoothstep(0.0,1.0,v*0.75+k*0.62)),c=smoothstep(ra,ra+0.20,n)*(1.0-smoothstep(0.72,1.0,k))*smoothstep(1.02,0.80,v)*smoothstep(0.0,0.10,k+0.04);
 if(c<0.01)discard;vec3 co=mix(vec3(0.62,0.86,0.90),vec3(0.97,1.0,1.0),smoothstep(0.25,0.75,n+v*0.25));co=co*mix(vec3(0.24,0.32,0.46),vec3(1.0),g_luz.x)+g_solu*0.05*g_luz.x;ALBEDO=paraS(co);ALPHA=c*mix(0.80,0.92,v)*(1.0-smoothstep(70.0,110.0,vD));}
