#include "comum.gdshaderinc"
// fogo, veneno e o risco da bala (mVoo, em jogo.js). UV: tipo (0 fogo, 1 veneno, 2 risco), quanto já é cauda
uniform sampler2D uN:repeat_enable,filter_linear_mipmap;varying vec3 vP;varying vec2 vT;
void vertex(){vT=UV;vec3 p=VERTEX;if(UV.x<0.5)p.xy+=vec2(sin(g_t*19.0+p.z*2.6),cos(g_t*16.0+p.z*2.1))*0.26*UV.y;else if(UV.x<1.5)p+=NORMAL*0.09*sin(g_t*15.0+p.z*4.0+p.x*3.0);vP=p;VERTEX=p;}
void fragment(){vec3 N=normalize(NORMAL);float f=abs(dot(N,VIEW)),a,o=1.0;vec3 c;
 if(vT.x<0.5){vec2 u=vec2(vP.x*0.10+vP.y*0.08,vP.z*0.075+g_t*1.15);float n=texture(uN,u).a-0.5;
#ifdef QV
  n=n*0.75+(texture(uN,u*2.6+0.3).r-0.5)*0.55;
#endif
  float k=f*1.25-vT.y*1.05+n*1.5;c=mix(vec3(0.62,0.035,0.0),vec3(1.0,0.26,0.015),smoothstep(0.02,0.36,k));c=mix(c,vec3(1.0,0.62,0.10),smoothstep(0.32,0.72,k));c=mix(c,vec3(1.0,0.95,0.62),smoothstep(0.68,1.12,k));a=smoothstep(0.02,0.26,k);o=mix(0.55,0.85,g_luz.x);}
 else if(vT.x<1.5){vec4 t=texture(uN,vP.xz*0.055+vec2(vP.y*0.05,g_t*0.10));float n=t.a*0.7+t.r*0.3,l=0.5+0.5*dot(N,VIEW_MATRIX[1].xyz);c=mix(vec3(0.05,0.20,0.01),vec3(0.30,0.78,0.06),l*0.75+f*0.25);c+=vec3(0.42,0.95,0.12)*pow(1.0-f,2.0)*0.55+vec3(0.40,0.55,0.10)*smoothstep(0.47,0.56,n)*0.45;c*=mix(0.62,1.0,g_luz.x);
#ifdef QV
  c+=vec3(0.9,1.0,0.8)*pow(max(0.0,dot(N,normalize(vec3(0.35,0.75,0.55)))),26.0);
#endif
  a=0.92;}
 else if(vT.x>2.5){a=1.0-vT.y;c=vec3(0.96,0.97,0.975);}      // o fio da vara e o risco da flecha
 else{a=1.0-vT.y;a*=a*f;c=vec3(1.0,0.74,0.34);o=0.80;}
 if(a<0.01)discard;ALBEDO=paraS(c)*a;ALPHA=a*o;}
