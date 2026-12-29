shader_type spatial;
render_mode unshaded,cull_disabled,depth_draw_never,blend_premul_alpha,shadows_disabled,fog_disabled,ambient_light_disabled,skip_vertex_transform;
#include "comum.gdshaderinc"
uniform sampler2D uN:repeat_enable,filter_linear_mipmap;
varying vec2 vL;varying vec3 vC;varying vec4 vP;varying vec2 vR;varying float vN;
void vertex(){vec4 A=vec4(MODEL_MATRIX[0].xyz,MODEL_MATRIX[3].x),B=vec4(MODEL_MATRIX[1].xyz,MODEL_MATRIX[3].y),C=vec4(MODEL_MATRIX[2].xyz,MODEL_MATRIX[3].z);vL=VERTEX.xy;vC=COLOR.rgb;vP=vec4(B.w,C.y,C.x,C.w);vR=vec2(1.0);vN=0.0;float s=A.w,t=B.w;
 if(s<=0.0){VERTEX=vec3(0.0,0.0,9.0);POSITION=vec4(2.0,2.0,2.0,1.0);return;}
 vec4 v=VIEW_MATRIX*vec4(A.xyz,1.0);vec2 q=VERTEX.xy;float fr=0.0;
 if(t<0.5||t>2.5&&t<3.5){float g=C.y*6.28+C.w*0.12,c=cos(g),n=sin(g);vR=vec2(c,n);v.xy+=vec2(q.x,q.y*mix(1.0,C.z,0.6))*s*2.3;fr=s*1.7;vN=smoothstep(0.45,1.7,-v.z);}
 else if(t<2.5){vec2 w=(VIEW_MATRIX*vec4(B.xyz,0.0)).xyz.xy;float l=length(w);vec2 d=l>0.02?w/l:vec2(0.0,1.0);float W=s*(t<1.5?0.60+0.35*fract(C.y*5.0):1.2),L=W*(t<1.5?C.z:1.0)+(t<1.5?min(l*0.016,s*2.2):min(l*0.026,s*9.0));vR=vec2(L/W,1.0);v.xy+=d*q.x*L+vec2(-d.y,d.x)*q.y*W;}
 else{float g=C.y*6.28+C.w,c=cos(g),n=sin(g),f=t<4.5?0.28+0.72*abs(cos(C.w*0.73+C.y*9.0)):1.0;vN=f;bool fo=vC.g>vC.r*1.12;vec2 p=t<4.5?vec2(q.x*(fo?1.5:1.45),q.y*(fo?0.86:0.34+0.62*fract(C.y*7.0))*f):q*1.04;p.y*=mix(1.0,C.z,0.7);v.xy+=vec2(p.x*c-p.y*n,p.x*n+p.y*c)*s;}
 vec4 gp_=PROJECTION_MATRIX*v;
 // o tufo chega um pouco para a frente, para o chão não cortar a borda dele
 if(fr>0.0){vec4 z=PROJECTION_MATRIX*vec4(v.xyz*(1.0-min(0.5,fr/max(0.1,-v.z))),1.0);gp_.z=z.z/z.w*gp_.w;}VERTEX=v.xyz;POSITION=gp_;
}
void fragment(){float t=vP.x,k=vP.z,r=length(vL),a=1.0,ad=0.0;vec3 c=vC,lz=mix(vec3(0.16,0.19,0.27),vec3(1.0),g_luz.x);
 if(t<0.5||t>2.5&&t<3.5){if(r>1.0)discard;vec2 u=vec2(vL.x*vR.x-vL.y*vR.y,vL.x*vR.y+vL.y*vR.x);
  vec4 n=texture(uN,u*0.105+vec2(fract(vP.y*7.3),fract(vP.y*3.1))+(1.0-k)*0.03);float e=smoothstep(1.0,0.12,r+(0.5-n.a)*(0.75+0.5*(1.0-k)));
  a=e*min(1.0,k*1.7)*smoothstep(0.0,0.10,1.0-k)*vN*0.50;
  vec2 g=vec2(n.a-texture(uN,u*0.105+vec2(fract(vP.y*7.3)+0.02,fract(vP.y*3.1)+0.02)+(1.0-k)*0.03).a);float lu=clamp(0.62+0.34*vL.y*(1.0-0.4*r)+g.x*1.6,0.0,1.25);
  c*=(0.62+0.55*lu+(n.r-0.5)*0.22)*lz;
  if(t>2.5){float q=smoothstep(0.25,0.85,k+(n.a-0.5)*0.5);c=mix(vec3(0.10,0.085,0.08)*lz,mix(vC*vec3(1.0,0.62,0.5),vec3(1.0,0.62,0.16),e*e*0.75),q);ad=q*0.30;a=min(1.0,a*1.35);}}
 else if(t<1.5){vec2 p=vL*vec2(1.0,1.0);r=length(p);if(r>1.0)discard;a=smoothstep(1.0,0.70,r)*(0.66+0.32*r*r)*min(1.0,k*3.0);c*=(0.86+0.22*vL.x)*lz;
  float b=smoothstep(0.34,0.10,length(p-vec2(0.34,0.30)));c+=b*lz;a=max(a,b*min(1.0,k*3.0));
 }
 else if(t<2.5){vec2 p=vec2(vL.x*vR.x,vL.y);float x=max(abs(p.x)-vR.x+1.0,0.0),q=length(vec2(x,p.y));if(q>1.0)discard;float ca=vR.x>1.25?mix(0.12,1.0,smoothstep(-1.0,0.75,vL.x)):1.0,co=smoothstep(0.40,0.12,q),ha=1.0-q;ha*=ha;
  ha=ha*ha*0.45+ha*0.20;
  float f=min(1.0,k*2.4)*ca;c=mix(vC*mix(vec3(1.0,0.42,0.16),vec3(1.0,0.80,0.46),smoothstep(0.1,0.8,k)),vec3(1.0,0.93,0.70),co*0.75*smoothstep(0.35,0.9,k));a=(co+ha*(1.0-co))*f;ad=1.0-co*0.95;}
 else if(t<4.5){vec2 p=vL;float j=0.5+0.5*sin(p.x*9.0+vP.y*40.0),l;if(vC.g>vC.r*1.12)l=abs(p.y)-(1.0-p.x*p.x)*0.92;else l=max(abs(p.y)-(0.92-0.38*abs(p.x)-0.22*j),abs(p.x)-(0.96-0.22*sin(p.y*7.0+vP.y*20.0)*0.5-0.11));
  if(l>0.0)discard;c*=(0.55+0.62*vN)*(1.0+0.20*vL.y)*lz;if(vC.g>vC.r*1.12)c*=1.0-0.28*smoothstep(0.10,0.02,abs(p.y));
  else c*=0.82+0.36*texture(uN,p*vec2(0.03,0.16)+vP.y).r;
  a=min(1.0,k*5.0);}
 else if(t>5.5){float an=atan(vL.y,vL.x),z=vP.y*40.0,R=0.84+0.07*sin(an*3.0+z)+0.06*sin(an*7.0-z*1.7);
  R+=(texture(uN,vL*0.22+vP.y).a-0.5)*0.42;
  r/=R;if(r>1.0)discard;float b=sin(vL.x*5.0+z)*sin(vL.y*5.0+z*1.3);c*=(0.72+0.30*vL.y*(1.0-0.4*r)+0.10*b+0.06*(1.0-r))*lz;a=smoothstep(1.0,0.62,r)*min(1.0,k*4.0);}
 else{float an=atan(vL.y,vL.x),R=1.0-0.10*(1.0+sin(an*3.0+vP.y*30.0))*0.5-0.07*(1.0+sin(an*5.0-vP.y*50.0))*0.5;r/=R;if(r>1.0)discard;vec3 n=vec3(vL/R,sqrt(max(0.0,1.0-r*r)));vec3 l=normalize((VIEW_MATRIX*vec4(g_ast,0.0)).xyz);float d=max(dot(n,l),0.0);
  c*=0.62+0.76*texture(uN,vL*0.13+vP.y).a;c+=pow(max(dot(n,normalize(l+vec3(0.0,0.0,1.0))),0.0),18.0)*0.07*lz;
  c*=(0.42+0.75*d+0.10*n.y)*lz;a=smoothstep(1.0,0.93,r)*min(1.0,k*5.0);}
 
 ALBEDO=paraS(c)*a;ALPHA=a*(1.0-ad);}
