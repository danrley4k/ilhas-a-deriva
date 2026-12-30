shader_type spatial;
render_mode unshaded,cull_disabled,depth_draw_never,blend_mix,shadows_disabled,fog_disabled,ambient_light_disabled;
#include "comum.gdshaderinc"
#define LEVE 0.0
uniform sampler2D uN:repeat_enable,filter_linear_mipmap;uniform float g_neb=0.0;
varying vec3 vD;varying vec3 vC;
void vertex(){vD=VERTEX;vec3 d=normalize(VERTEX);float h=max(d.y,0.0),s=max(dot(d,g_ast),0.0);vC=mix(HOR,TOP,pow(smoothstep(0.0,0.5,h),0.62))+SOLU*pow(s,7.0)*0.1;
	vec4 p=PROJECTION_MATRIX*(MODELVIEW_MATRIX*vec4(VERTEX,1.0));p.z=CLIP_SPACE_FAR*p.w;POSITION=p;}
vec3 hs3(vec3 p){p=fract(p*vec3(0.1031,0.1030,0.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
// estrelas: uma por casa, em parte das casas; tamanho, cor e piscar sorteados
vec3 estrelas(vec3 d,float k,float q,float tam){vec3 g=floor(d*k),h=hs3(g+k);if(h.x>q)return vec3(0.0);vec3 h2=hs3(g*1.7+9.1),p=normalize(g+0.5+(h2-0.5)*0.7);float r=length(d-p)*k,b=h.y*h.y,z=tam*(0.55+0.9*b);
 return mix(vec3(0.72,0.82,1.0),vec3(1.0,0.86,0.66),h.z)*smoothstep(z,z*0.25,r)*(0.30+0.95*b)*(0.72+0.28*sin(g_t*(1.5+3.0*h2.x)+h2.y*40.0));}
// arco-íris: com o sol de volta e tudo ainda molhado, do lado contrário ao sol
vec3 arco(float t){return vec3(smoothstep(0.34,0.72,t)*smoothstep(1.08,0.86,t)+0.35*smoothstep(0.22,0.06,abs(t-0.10)),smoothstep(0.18,0.46,t)*smoothstep(0.86,0.58,t),smoothstep(-0.06,0.20,t)*smoothstep(0.52,0.26,t));}
vec3 comArco(vec3 c,vec3 d){vec2 q=-g_sol.xz/max(length(g_sol.xz),0.001);vec3 ax=normalize(vec3(q.x,-0.16,q.y));float g=degrees(acos(clamp(dot(d,ax),-1.0,1.0))),b=smoothstep(0.0,0.10,d.y)*g_tmp.y;vec3 q1=arco((g-39.4)/3.8),q2=arco((55.2-g)/4.6);c=mix(c,q1*1.05,max(q1.r,max(q1.g,q1.b))*0.42*b);c=mix(c,q2,max(q2.r,max(q2.g,q2.b))*0.13*b);return c+vec3(0.035)*smoothstep(41.0,36.0,g)*b;}
void fragment(){vec3 d=normalize(vD),c=vC;float s=dot(d,g_ast),y=max(d.y,0.0),lim=1.0-g_mol.w*0.92;
 // nascente e poente: faixa de fogo no lado do sol, lilás do outro
 if(g_luz.y>0.01){float q=dot(normalize(d.xz+0.0001),g_poe.xy)*0.5+0.5,h=exp(-y*6.0);q*=q;c=mix(c,mix(vec3(0.50,0.36,0.58),mix(vec3(1.0,0.36,0.12),vec3(1.0,0.66,0.22),exp(-y*16.0)*q),q),g_luz.y*h*(0.16+0.62*q*q));float a=pow(max(s,0.0),14.0);c+=vec3(1.0,0.50,0.16)*g_luz.y*g_poe.w*a*(0.16+0.30*a*a);}
 if(LEVE<0.5&&g_luz.x>0.3&&d.y>0.02){vec2 q=d.xz/(d.y+0.16);vec4 e=texture(uN,q*vec2(0.038,0.1)+g_t*0.0007);c=mix(c,mix(mix(HOR,vec3(1.0),0.35*g_luz.x),vec3(1.0,0.55,0.34),g_luz.y*0.7)+SOLU*0.12*g_luz.x,smoothstep(0.5,0.9,e.a*0.8+e.r*0.28)*smoothstep(0.02,0.3,d.y)*smoothstep(0.3,1.0,g_luz.x)*0.4);}
 // sol: disco com clarão. Perto do mar fica maior e laranja
 if(g_poe.w>0.5&&s>0.9){float dk=smoothstep(mix(0.99958,0.99915,g_luz.y),mix(0.99974,0.99940,g_luz.y),s);c+=SOLU*(pow(s,900.0)*2.4+(pow(s,60.0)-0.0018)*0.3)*mix(1.0,0.55,g_luz.y);c=mix(c,max(c,mix(vec3(1.12,1.10,1.0),mix(vec3(1.05,0.52,0.14),vec3(1.12,0.95,0.58),smoothstep(-0.03,0.03,d.y-g_ast.y)),g_luz.y)),dk*lim);}
 if(g_luz.x<0.6){float no=smoothstep(0.6,0.12,g_luz.x)*smoothstep(0.0,0.26,d.y)*lim,perto=1.0-g_poe.z*smoothstep(0.975,0.998,s);vec3 e=estrelas(d,34.0,0.16,0.085)*1.25;
  e+=estrelas(d,86.0,0.20,0.13)*0.55;{
   // via láctea: faixa clara com manchas escuras e muita estrela miúda
   float f=dot(d,vec3(0.62,0.38,-0.686)),b=exp(-f*f*26.0);if(b>0.02){float an=atan(dot(d,vec3(0.76,-0.52,0.39)),dot(d,vec3(0.17,0.77,0.61)));vec2 m=vec2(an,f);vec4 u=texture(uN,m*0.34+0.1),w=texture(uN,m*1.1+0.3);float n=u.a*0.65+w.a*0.35,es=smoothstep(0.10,0.0,abs(f+(u.a-0.5)*0.22))*smoothstep(0.40,0.72,w.a+u.r*0.25);
    c+=mix(vec3(0.07,0.12,0.30),vec3(0.36,0.33,0.40),b*n)*b*smoothstep(0.20,0.78,n)*0.60*no*(1.0-0.75*es);
    e+=estrelas(d,140.0,0.34*b,0.17)*0.5*b;
   }
   // estrela cadente: uma a cada tanto, em um risco curto
   float ci=floor(g_t/9.0),te=(g_t-ci*9.0)/0.75;if(te<1.0){vec3 r=hs3(vec3(ci,ci+3.0,7.0));if(r.z<0.7){float a=r.x*6.283;vec3 i=normalize(vec3(cos(a),0.42+0.5*r.y,sin(a))),v=normalize(cross(i,vec3(r.y-0.5,0.6,r.x-0.5)));v.y=-abs(v.y);vec3 p1=normalize(i+v*te*0.55),p0=normalize(i+v*max(te-0.30,0.0)*0.55),ab=p1-p0;float k=clamp(dot(d-p0,ab)/max(dot(ab,ab),1e-6),0.0,1.0),l=length(d-p0-ab*k);e+=vec3(0.9,0.95,1.0)*smoothstep(0.0032*k+0.0004,0.0,l)*k*k*sin(te*3.14)*1.8;}}}
  c+=e*no*perto;
  // lua: bola com mares e crateras, e um clarão que some sem beirada
  if(g_poe.z>0.01&&s>0.965){vec3 mx=normalize(cross(vec3(0.0,1.0,0.0),g_ast)),my=cross(g_ast,mx);vec2 m=vec2(dot(d,mx),dot(d,my))/0.050;float r=length(m),dk=smoothstep(1.0,0.95,r)*g_poe.z*lim;c+=vec3(0.36,0.47,0.74)*g_poe.z*lim*(0.34*exp(-max(r-1.0,0.0)*1.7)+0.10*exp(-max(r-1.0,0.0)*0.55))*smoothstep(0.965,0.985,s);
   vec4 e1=texture(uN,m*0.075+0.31),e2=texture(uN,m*0.23+0.6);float ma=smoothstep(0.44,0.66,e1.a*0.8+e2.a*0.25);vec3 lc=vec3(1.0,0.99,0.94)*(1.0-0.30*ma)*(0.92+0.16*e2.b)*(1.04-0.26*r*r);c=mix(c,lc,dk);}}
 if(g_tmp.y>0.01)c=comArco(c,d);c=mix(c,HOR,g_neb*smoothstep(1.0,0.25,d.y));ALBEDO=paraS(c);ALPHA=1.0;

}
