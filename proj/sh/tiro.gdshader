shader_type spatial;
render_mode unshaded,cull_disabled,depth_draw_never,blend_premul_alpha,shadows_disabled,fog_disabled,ambient_light_disabled,skip_vertex_transform;
#include "comum.gdshaderinc"
// o clarão do canhão (mTic, em jogo.js). A matriz da instância leva: o rumo; comprimento, meia largura e tipo (0 língua de fogo, 1 bola); a origem é a boca. INSTANCE_CUSTOM: quanto já passou, sorteio, força
uniform sampler2D uN:repeat_enable,filter_linear_mipmap;varying vec2 vL;varying vec4 vC;varying float vT;varying float vF;
void vertex(){vec3 dw=MODEL_MATRIX[0].xyz,B=MODEL_MATRIX[1].xyz;vC=vec4(INSTANCE_CUSTOM.x,B.y,INSTANCE_CUSTOM.y,INSTANCE_CUSTOM.z);vT=B.z;vF=1.0;float g=mix(0.45,1.0,sqrt(min(1.0,vC.x*3.2)));vec3 a=(VIEW_MATRIX*vec4(MODEL_MATRIX[3].xyz,1.0)).xyz,d=mat3(VIEW_MATRIX)*dw,q;
 if(vT<0.5){vL=VERTEX.xy;vec3 V=normalize(a+d*B.x*0.4),P=d-V*dot(d,V);float l=length(P);vec3 X=l>0.02?P/l:vec3(1.0,0.0,0.0),Y=normalize(cross(X,V));q=a+d*B.x*g*VERTEX.x+Y*VERTEX.y*B.y*g;vF=smoothstep(0.12,0.50,l);}
 else{vL=vec2(VERTEX.x*2.0-1.0,VERTEX.y);vec3 V=normalize(a);g*=mix(1.0,0.60,smoothstep(0.25,0.9,length(d-V*dot(d,V))));q=a+d*B.x*g*0.34;q.xy+=vL*B.y*g;q*=1.0-min(0.3,0.3/max(-q.z,0.01));}
 VERTEX=q;}
void fragment(){float t=vC.x,k,h=0.0,sd=vC.z;
 if(vT<0.5){float x=vL.x,y=abs(vL.y),le=0.16+0.75*x;
  float n=texture(uN,vec2(x*0.20-t*0.22+sd,vL.y/le*0.115+sd*3.7)).a-0.5,f=texture(uN,vec2(x*0.62-t*0.55+sd*2.1,vL.y/le*0.34+sd)).a-0.5;f=f*0.62+(texture(uN,vec2(x*1.5-t*0.9,vL.y/le*0.8+sd*1.7)).a-0.5)*0.62;
  float r=mix(0.10,0.80,smoothstep(0.0,0.44,x))*sqrt(max(0.0,1.0-pow(x,2.2)))+(n*0.80+f*0.55)*smoothstep(0.02,0.35,x);k=(r-y)/max(0.18,r)*0.95+0.20*(1.0-x)-smoothstep(0.26,1.0,t)*(1.70-x*0.60)+n*0.55+f*0.75;h=max(0.0,1.0-y);h=h*h*h*(1.0-x)*0.22*(1.0-t);k*=step(y,1.0);}
 else{float r=length(vL);vec2 d=vL/max(r,0.001);
  float n=texture(uN,d*0.115+vec2(sd,sd*2.3-r*0.10+t*0.06)).a-0.5,f=texture(uN,d*0.30+vec2(sd*1.7+r*0.16-t*0.12,sd)).a-0.5;f=f*0.62+(texture(uN,vL*0.55+vec2(sd,-t*0.2)).a-0.5)*0.55;
  k=0.98-r*1.70+n*1.9+f*1.1*smoothstep(0.05,0.45,r)-smoothstep(0.22,1.0,t)*1.9;h=max(0.0,1.0-r);h=h*h*h*0.55*(1.0-t)*(1.0-t);}
 vec3 c=mix(vec3(0.55,0.05,0.0),vec3(1.0,0.30,0.02),smoothstep(0.0,0.30,k));c=mix(c,vec3(1.0,0.68,0.16),smoothstep(0.24,0.60,k));c=mix(c,vec3(1.0,0.97,0.80),smoothstep(0.52,0.95,k));
 float a=smoothstep(0.0,0.20,k)*vF;vec3 q=c*a+vec3(1.0,0.62,0.24)*h*vF*vC.w*(1.0-a);if(max(q.r,a)<0.01)discard;ALBEDO=paraS(q);ALPHA=a*0.80;}
