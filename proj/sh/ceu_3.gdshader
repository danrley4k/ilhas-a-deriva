shader_type spatial;
render_mode unshaded,cull_disabled,depth_draw_never,blend_mix,shadows_disabled,fog_disabled,ambient_light_disabled;
#include "comum.gdshaderinc"
uniform sampler2D uN:repeat_enable,filter_linear_mipmap;uniform float g_neb=0.0;uniform vec2 uFi;uniform sampler2D uLu:repeat_disable,filter_linear_mipmap;
#include "nuvens.gdshaderinc"
varying vec3 vD;
void vertex(){vD=VERTEX;
	vec4 p=PROJECTION_MATRIX*(MODELVIEW_MATRIX*vec4(VERTEX,1.0));p.z=CLIP_SPACE_FAR*p.w;POSITION=p;}
vec3 hs3(vec3 p){p=fract(p*vec3(0.1031,0.1030,0.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
// estrelas: uma por casa, em parte das casas; tamanho, cor e piscar sorteados. px: o tamanho de um ponto da tela. A que seria menor que ele fica desse tamanho e mais fraca
vec3 estrelas(vec3 d,float k,float q,float tam,float px){vec3 g=floor(d*k),h=hs3(g+k);if(h.x>q)return vec3(0.0);vec3 h2=hs3(g*1.7+9.1),p=normalize(g+0.5+(h2-0.5)*0.7);float r=length(d-p)*k,b=h.y*h.y*h.y,z0=tam*(0.40+0.75*b),z=max(z0,px*k*0.95);
 return mix(vec3(0.66,0.78,1.0),vec3(1.0,0.84,0.62),h.z*h.z)*(exp(-r*r/(z*z)*1.6)+b*0.10*exp(-r/z*0.9))*min(z0*z0/(z*z)*1.6,1.0)*(0.22+1.15*b)*(0.74+0.26*sin(g_t*(1.5+3.0*h2.x)+h2.y*40.0));}
// a textura bem esticada, sem os riscos que a mistura simples deixa entre um ponto e outro
vec4 liso(vec2 u){u=u*256.0+0.5;vec2 i=floor(u),f=u-i;f=f*f*f*(f*(f*6.0-15.0)+10.0);return textureLod(uN,(i+f-0.5)/256.0,0.0);}
// arco-íris: com o sol de volta e tudo ainda molhado, do lado contrário ao sol
vec3 arco(float t){return vec3(smoothstep(0.34,0.72,t)*smoothstep(1.08,0.86,t)+0.35*smoothstep(0.22,0.06,abs(t-0.10)),smoothstep(0.18,0.46,t)*smoothstep(0.86,0.58,t),smoothstep(-0.06,0.20,t)*smoothstep(0.52,0.26,t));}
vec3 comArco(vec3 c,vec3 d){vec2 q=-g_sol.xz/max(length(g_sol.xz),0.001);vec3 ax=normalize(vec3(q.x,-0.16,q.y));float g=degrees(acos(clamp(dot(d,ax),-1.0,1.0))),b=smoothstep(0.0,0.10,d.y)*g_tmp.y;vec3 q1=arco((g-39.4)/3.8),q2=arco((55.2-g)/4.6);c=mix(c,q1*1.05,max(q1.r,max(q1.g,q1.b))*0.42*b);c=mix(c,q2,max(q2.r,max(q2.g,q2.b))*0.13*b);return c+vec3(0.035)*smoothstep(41.0,36.0,g)*b;}
void fragment(){vec3 d=normalize(vD);float s=dot(d,g_ast),y=max(d.y,0.0),lim=1.0-g_mol.w*0.92;vec3 c=ceuLimpo(d,s,y);
 // fiapos bem altos, em duas camadas que andam devagar
 if(g_luz.x>0.12&&d.y>0.02){vec2 q=d.xz/(d.y+0.12);vec4 e=liso(q*vec2(0.030,0.085)+vec2(uFi.x,uFi.x*0.3)),f=liso(q*vec2(0.10,0.21)+vec2(uFi.y,uFi.y*0.2)+e.rg*0.12);float k=smoothstep(0.50,0.95,e.a*0.68+f.a*0.32+(texture(uN,q*vec2(0.33,0.9)+e.gb*0.2).a-0.5)*0.12)*smoothstep(0.03,0.32,d.y)*smoothstep(0.12,0.6,g_luz.x);c=mix(c,mix(mix(HOR,vec3(1.0),0.55*g_luz.x),vec3(1.0,0.55,0.34),g_luz.y*0.7)+SOLU*0.12*g_luz.x,k*0.42);}
 // o quanto as nuvens tapam o sol ou a lua: o clarão some junto
 float ta=0.0,an=acos(clamp(s,-1.0,1.0));if(s>0.5&&g_ast.y>0.0)ta=smoothstep(0.02,0.85,mix(textureLod(uA,mapaN(g_ast,uD.xy),0.0).a,textureLod(uB,mapaN(g_ast,uD.zw),0.0).a,uW));
 // sol: de dia é um clarão que estoura, sem beirada; perto do mar aparece a bola, maior, amarela em cima e vermelha embaixo
 if(g_poe.w>0.5&&s>0.98){float R=mix(0.0135,0.034,g_luz.y),h=(d.y-g_ast.y)/R,x=length(vec2(an/R,h*0.10*g_luz.y)),dk=smoothstep(1.04,0.94,x);vec3 bo=mix(vec3(1.0,0.99,0.95)*1.3,mix(vec3(1.0,0.40,0.08),vec3(1.15,0.96,0.55),smoothstep(-1.0,0.8,h))*(1.16-0.24*x*x),g_luz.y);c=mix(c,max(c,bo),dk);}
 if(g_luz.x<0.6){float no=smoothstep(0.6,0.12,g_luz.x)*smoothstep(0.0,0.26,d.y)*lim,perto=1.0-g_poe.z*smoothstep(0.975,0.998,s);vec3 e;float px=length(fwidth(d))*0.7;e=estrelas(d,34.0,0.13,0.052,px)*1.5;
  e+=estrelas(d,86.0,0.22,0.075,px)*0.9;{
   // via láctea: faixa clara com manchas escuras e muita estrela miúda
   float f=dot(d,vec3(0.62,0.38,-0.686)),b=exp(-f*f*26.0);if(b>0.02){float an=atan(dot(d,vec3(0.76,-0.52,0.39)),dot(d,vec3(0.17,0.77,0.61)));vec2 m=vec2(an,f);vec4 u=texture(uN,m*0.34+0.1),w=texture(uN,m*1.1+0.3);float n=u.a*0.65+w.a*0.35,es=smoothstep(0.10,0.0,abs(f+(u.a-0.5)*0.22))*smoothstep(0.40,0.72,w.a+u.r*0.25);
    c+=mix(vec3(0.07,0.12,0.30),vec3(0.36,0.33,0.40),b*n)*b*smoothstep(0.20,0.78,n)*0.60*no*(1.0-0.75*es);
    e+=estrelas(d,150.0,0.42*b,0.10,px)*0.8*b;
   }
   // estrela cadente: uma a cada tanto, em um risco curto
   float ci=floor(g_t/9.0),te=(g_t-ci*9.0)/0.75;if(te<1.0){vec3 r=hs3(vec3(ci,ci+3.0,7.0));if(r.z<0.7){float a=r.x*6.283;vec3 i=normalize(vec3(cos(a),0.42+0.5*r.y,sin(a))),v=normalize(cross(i,vec3(r.y-0.5,0.6,r.x-0.5)));v.y=-abs(v.y);vec3 p1=normalize(i+v*te*0.55),p0=normalize(i+v*max(te-0.30,0.0)*0.55),ab=p1-p0;float k=clamp(dot(d-p0,ab)/max(dot(ab,ab),1e-6),0.0,1.0),l=length(d-p0-ab*k);e+=vec3(0.9,0.95,1.0)*smoothstep(0.0032*k+0.0004,0.0,l)*k*k*sin(te*3.14)*1.8;}}}
  c+=e*no*perto;
  // lua: a cheia de verdade, com os mares e as crateras (ferramentas/orig/lua.py)
  if(g_poe.z>0.01&&s>0.995){vec3 mx=normalize(cross(vec3(0.0,1.0,0.0),g_ast)),my=cross(g_ast,mx);vec2 m=vec2(-dot(d,mx),-dot(d,my))/0.031,m2=vec2(m.x*0.95-m.y*0.31,m.x*0.31+m.y*0.95);vec4 l=texture(uLu,m2*0.5+0.5);if(max(abs(m2.x),abs(m2.y))<1.0)c=mix(c,l.rgb*l.rgb*vec3(1.30,1.29,1.24)+c*0.10,l.a*g_poe.z);}}
 float tp_;c=comNuvens(c,d,s,1.0,tp_);
 // o clarão fica na frente de tudo, até das nuvens: é o olho que se ofusca. Com nuvem grossa na frente, sobra só o que ela espalha
 if(s>0.5){float li=1.0-ta;if(g_poe.w>0.5)c+=mix(SOLU*(1.6*exp(-an/0.016)+0.50*exp(-an/0.060)+0.15*exp(-an/0.24)),vec3(1.0,0.56,0.20)*(0.75*exp(-an/0.030)+0.42*exp(-an/0.095)+0.17*exp(-an/0.36)),g_luz.y)*(0.12+0.88*li);
  else c+=vec3(0.50,0.72,1.0)*g_poe.z*li*(0.42*exp(-max(an-0.029,0.0)/0.022)+0.20*exp(-an/0.085)+0.05*exp(-an/0.26));}if(g_tmp.y>0.01)c=comArco(c,d);c=mix(c,HOR,g_neb*smoothstep(1.0,0.25,d.y));ALBEDO=paraS(c);ALPHA=1.0;

}
