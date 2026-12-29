// a altura da água em qualquer ponto: as contas do mar (mar_1.gdshader). Feito por ferramentas/orig/sh_agua.py
#include "mar_comum.gdshaderinc"
uniform sampler2D uH:repeat_disable,filter_linear;uniform vec2 uC;uniform vec4 uMa;uniform vec4 uIA[4];uniform vec4 uIB[4];uniform vec4 uIC[4];uniform float uMH=115.2;
// uAf: a ilha que está afundando ou subindo: x, z, o raio e quanto já desceu. O mapa do fundo (uH) é o dela inteira
uniform highp vec4 uAf=vec4(0.0);
float alt(vec2 p){float h=textureLod(uH,p/1550.0*0.5+0.5,0.0).r;if(uAf.w>0.001){vec2 q=p-uAf.xy;if(dot(q,q)<uAf.z*uAf.z)h-=uAf.w;}return h;}
float marX(vec2 p){return uMa.x*mix(1.0,smoothstep(45.0,110.0,distance(p,uMa.yz)),uMa.w);}
float marF(float D){return 1.0-smoothstep((uMH*1.4),(uMH*1.9),D);}
float marK(vec2 p,float d){return clamp(d/4.0,0.12,1.0)*mix(0.35,1.0,smoothstep(-0.2,1.6,d))*marF(distance(p,uC));}
float praiaS(vec2 p,float d,out float s,out vec2 o){float F=0.0,s2=999.0;s=999.0;o=vec2(0.0);for(int i=0;i<4;i++){vec4 I=uIA[i];vec2 v=p-I.xy;float D=length(v)+0.01;if(D>I.z+215.0)continue;vec2 u=v/D,w=vec2(u.x*u.x-u.y*u.y,2.0*u.x*u.y);float q=D-I.z-dot(uIB[i],vec4(u,w))-dot(uIC[i].xy,vec2(w.x*u.x-w.y*u.y,w.x*u.y+w.y*u.x));if(q<s){s2=s;s=q;o=u;F=I.w;}else s2=min(s2,q);}
 F*=smoothstep(170.0,95.0,s)*smoothstep(0.0,26.0,s2-s);float k=smoothstep(11.9,8.5,d);if(k>0.0)s=mix(min(s,45.0),d/0.3,k);return max(F,k);}
float marO(vec2 p,float ab,float ws,out vec2 g,out float cr){float D=distance(p,uC),f1=1.0-smoothstep((uMH*0.6),(uMH*0.92),D),G=1.0+ab*(0.5+0.55*sin(p.x*0.017+p.y*0.013-g_t*0.13)),b0=dot(p,vec2(0.049,0.049))-g_t*0.825,b=b0-0.28*sin(b0),s=sin(b),c=cos(b),EX=exp(1.5*s-1.5),B=0.8*ab*G,y=B*(EX-0.367)*2.105;
 g=vec2(0.049,0.049)*(B*3.158*c*EX*(1.0-0.28*cos(b0)));cr=smoothstep(0.72,1.03,s+0.35*c)*smoothstep(1.3,2.8,B);vec2 q=p-g*3.0;
 {vec4 a=q.x*vec4(0.1,-0.052,0.205,0.36)+q.y*vec4(0.046,0.129,0.163,-0.33)-g_t*vec4(1.04,1.17,1.6,2.19),e=exp(1.2*sin(a)-1.2),A=vec4(0.3,0.19,0.11,0.06)*vec4(G,1.0+0.5*ab,f1,f1)*(1.0-0.8*ws),C=A*2.64*cos(a)*e;y+=dot(A,(e-0.42)*2.2);g+=vec2(dot(C,vec4(0.1,-0.052,0.205,0.36)),dot(C,vec4(0.046,0.129,0.163,-0.33)));}
 if(ab>0.01){vec3 a=q.x*vec3(0.1333,0.0834,0.2912)+q.y*vec3(0.0679,0.2172,0.2276)-g_t*vec3(1.211,1.511,1.904),s=sin(a),c=cos(a),e=exp(1.5*s-1.5),A=(vec3(0.32,0.17,0.05)*ab+vec3(0.45,0.2,0.08)*clamp((ab-1.4)/0.6,0.0,1.0))*(0.55+0.75*EX)*vec3(1.0-smoothstep((uMH*0.9),(uMH*1.5),D),f1,f1),C=A*3.158*c*e;y+=dot(A,(e-0.367)*2.105);g+=vec2(dot(C,vec3(0.1333,0.0834,0.2912)),dot(C,vec3(0.0679,0.2172,0.2276)));
  vec3 z=smoothstep(0.74,1.03,s+0.35*c)*smoothstep(0.34,0.95,A);cr=max(cr,max(z.x,z.y*0.8));}
 return y;}
float orla(float ph,float d,float s,float ws,float X,float D,out float ds,out float cr){ds=cr=0.0;if(ws<0.003||d<-1.5)return 0.0;
 float tp=clamp((X-1.4)/0.6,0.0,1.0),lo=1.0+max(s-8.0,0.0)*0.05,sc=d<2.3?0.42*(1.0-pow(max(d,0.0)/2.3,1.176)):(2.3-min(s,8.0)*0.3)/4.65-1.29*log(lo),q=g_t*0.135+ph*0.24-sc,k=floor(q+0.5),e=q-k,fu=smoothstep(10.0,27.0,s),fo=smoothstep(25.0,85.0,s),w=e<0.0?mix(mix(60.0,26.0,fu),17.0,fo):mix(mix(20.0,10.0,fu),9.5,fo),P=exp(-e*e*w),F=mix(0.66+0.34*sin(k*2.4+ph*1.3),(0.80+0.20*sin(k*2.4+ph*1.3))*(0.78+0.34*sin(ph*2.3+k*1.7)),fo),R=(3.8*X+11.0*tp)*mix(0.6,1.0,smoothstep(20.0,70.0,s)),L=min(0.2+0.126*max(s,0.0),1.75*lo),f;
 float A=1.3*R*L/(R+L)*F*smoothstep(-0.1,1.0,d)*sqrt(ws)*mix(1.0-smoothstep((uMH*0.75),(uMH*1.1),D),marF(D),smoothstep(30.0,60.0,s)),y=A*(P-mix(0.22,0.48,smoothstep(8.0,50.0,s)));
 cr=exp(-e*e*w*(e<0.0?2.4:1.0))*F*max(smoothstep(0.55,1.15,R/L),0.7*tp*fo)*smoothstep(0.2,1.1,d)*ws;ds=-2.0*A*P*e*w*0.0645/lo;
 {float a=6.2832*(g_t*0.24+s*0.037+ph*0.31),c=sin(a),EX=exp(1.5*c-1.5),T=(0.22*X+0.38*tp)*smoothstep(4.0,10.0,d)*ws*(1.0-smoothstep((uMH*0.6),(uMH*0.92),D));y+=T*(EX-0.367)*2.105;ds+=T*3.158*cos(a)*EX*0.2325;cr=max(cr,smoothstep(0.80,1.0,c)*smoothstep(0.45,1.1,T)*0.8);}
 return y+quebra(ph,g_t,f).x*smoothstep(1.6,0.1,d);}
float marY(vec2 p){vec2 g,o;float d=-alt(p),s,h,c,ws=praiaS(p,d,s,o),X=marX(p);return marO(p,X*smoothstep(5.0,11.5,d)*sqrt(max(0.0,1.0-ws)),ws,g,c)*marK(p,d)+orla(fasQ(p-o*max(s,0.0)),d,s,ws,X,distance(p,uC),h,c);}
