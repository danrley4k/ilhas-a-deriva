shader_type spatial;
render_mode unshaded,cull_disabled,depth_draw_never,blend_mix,shadows_disabled,fog_disabled,ambient_light_disabled,skip_vertex_transform;
#include "comum.gdshaderinc"
// pingos: um anel que abre no chão (ou na água, seguindo a onda) e uma coroa de gotas que sobe. A instância leva: onde caiu; hora, se é água, quanto da onda; tamanho
uniform sampler2D uN:repeat_enable,filter_linear_mipmap;
#include "mar_onda.gdshaderinc"
varying vec3 vL;varying float vK;varying float vA;varying float vG;
void vertex(){highp vec3 c=MODEL_MATRIX[0].xyz,B=MODEL_MATRIX[1].xyz;float tam=MODEL_MATRIX[2].x;vec3 p=VERTEX;
 float t=(g_t-B.x)/mix(0.30,0.55,B.y*(1.0-p.z));vK=t;vL=p;vG=B.y;
 if(t<0.0||t>1.0){VERTEX=vec3(0.0,0.0,9.0);POSITION=vec4(2.0,2.0,2.0,1.0);vA=0.0;}else{
 if(B.z>0.0)c.y=marY(c.xz)+0.02;vec4 q;
 if(p.z<0.5){float r=tam*mix(0.07,0.165,B.y);q=VIEW_MATRIX*vec4(c+vec3(p.x*r,0.012,-p.y*r),1.0);}else{q=VIEW_MATRIX*vec4(c,1.0);q.xy+=vec2(p.x*0.058,(p.y+1.0)*0.055)*tam;}
 vA=(1.0-smoothstep(9.0,17.0,-q.z))*smoothstep(0.9,2.2,-q.z);
 vec4 g=PROJECTION_MATRIX*q,b=PROJECTION_MATRIX*vec4(q.xy,q.z+0.05,1.0);g.z=b.z/b.w*g.w;VERTEX=q.xyz;POSITION=g;}}
void fragment(){float a;
 if(vL.z<0.5){float r=length(vL.xy),k=(r-0.12-0.8*vK)*9.0;a=exp(-k*k)*(1.0-vK)*mix(0.34,0.48,vG);}
 else{float x=abs(vL.x),y=vL.y*0.5+0.5,h=4.0*vK*(1.0-vK),cx=0.10+0.75*vK,d1=length(vec2((x-cx)*1.1,(y-h*0.78)*1.3)),d2=length(vec2(x-cx*0.35,(y-h*0.98)*1.3)),pe=(1.0-smoothstep(0.0,0.16,abs(x-cx*y/max(h,0.08))))*step(y,h*0.8)*(1.0-vK);
  a=(1.0-smoothstep(0.05,0.13,d1))+(1.0-smoothstep(0.04,0.12,d2))+pe*0.30;a*=0.75*(1.0-vK*vK);}
 ALBEDO=paraS(mix(HOR,vec3(1.0),0.62));ALPHA=min(a,1.0)*vA;}
