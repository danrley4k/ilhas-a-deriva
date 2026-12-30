// casa montada por peças: Leve e Média. A luz dos lampiões vem no alfa da cor (metade dela)
#ifdef HORTA
render_mode ambient_light_disabled,fog_disabled,specular_disabled,cull_disabled;
#else
#ifdef CLARA
render_mode ambient_light_disabled,fog_disabled,specular_disabled,depth_draw_never,cull_disabled;
#else
render_mode ambient_light_disabled,fog_disabled,specular_disabled;
#endif
#endif
#include "comum.gdshaderinc"
global uniform float g_ace;varying mediump vec3 vC;varying mediump float vH;varying float vD;varying mediump float vG;varying float vNy;
#ifdef FURA
uniform float uCD=5.0;uniform float uDe=0.0;
#endif
#if defined(HORTA)||defined(VELA)
varying mediump float vPl;
#endif
#ifdef VELA
// vela, corda e bandeira. UV.x: o osso (inteiro) e quanto o vento mexe (fração), como em ventoS (jogo.js). Com OSSOS, a peça gira junto (a jangada de quem joga: vela, pano, remo, leme e tampa do baú)
uniform float uVp=0.8;uniform float uPano=1.0;
#ifdef OSSOS
uniform mat4 uJb[8];
mat4 osJ(int b,float w){if(b==1)return uJb[1]*(1.0-w)+mat4(w);return uJb[b];}
#endif
vec3 batJ(vec3 p,int b,float w){float t=g_t*4.6;if(b==2){float k=w*1.53*uVp,a=p.x*2.1+p.y*1.5-t,c=p.x*4.3-p.y*2.2-t*1.7;return vec3(cos(a)*0.084+cos(c)*0.0774,cos(a)*0.06-cos(c)*0.0396,sin(a)*0.04+sin(c)*0.018)*k;}if(b==7){float a=p.x*8.0-t*1.7;return vec3(cos(a)*0.8*w,0.0,sin(a)*0.10*w);}if(b==9)return vec3(0.0,0.0,-0.85*w*(sin(g_t*1.25+p.y*0.35+p.z*0.6+p.x*0.25)*0.6+sin(g_t*2.9+p.x*0.9-p.y*0.5+p.z)*0.24));return vec3(0.0);}
#endif

varying mediump float vFg;VARNU 
#ifdef PESCA
instance uniform float dob=0.0;
#endif
void vertex(){vC=COLOR.rgb*COLOR.rgb*1.3;vG=COLOR.a*2.0;vNy=NORMAL.y;
#ifdef PESCA
	// a vara entorta para o lado da linha (dob: quantos metros a ponta anda). O peixe do cardume bate a cauda (INSTANCE_CUSTOM: a batida, a força, a curva e o comprimento dele)
	if(INSTANCE_CUSTOM.w>0.0){vec4 n=INSTANCE_CUSTOM;float z=VERTEX.z/n.w,k=1.0-smoothstep(-0.60,0.34,z),q=z-0.1;VERTEX.x+=n.w*(n.y*sin(n.x+z*4.6)*k*k+n.z*q*q*sign(q)*1.1);NORMAL.z-=NORMAL.x*(n.y*4.6*cos(n.x+z*4.6)*k*k+n.z*2.2*abs(q));NORMAL=normalize(NORMAL);}
	else if(VERTEX.y>0.1&&dob!=0.0){float t=VERTEX.y/2.15,e=t*t*dob;VERTEX.y-=0.64*e*e/2.15;VERTEX.z+=e;}
#endif
#ifdef HORTA
	// UV.x: luz, ou, abaixo de 0, quanto o vento leva a folha
	{float aG=UV.x;vG=max(aG,0.0);vPl=min(1.0,-aG*40.0);if(aG<0.0){vec3 m=(MODEL_MATRIX*vec4(VERTEX,1.0)).xyz;float w=sin(g_t*1.5+m.x*1.3+m.z*0.9)*0.7+sin(g_t*3.7+m.x*3.1-m.z*2.3+m.y*2.0)*0.3;VERTEX.x-=aG*(w+0.35);VERTEX.z-=aG*(w*0.6+0.25*sin(g_t*2.3+m.x*2.0));VERTEX.y+=aG*abs(w)*0.25;}}
#endif
#ifdef VELA
	{int b=int(UV.x+0.001);float w=fract(UV.x+0.001);vec3 q=batJ(VERTEX,b,w);vPl=uPano*(step(1.99,UV.x)*step(UV.x,2.999)+step(6.99,UV.x));NORMAL.xy-=q.xy*NORMAL.z;NORMAL=normalize(NORMAL);VERTEX.z+=q.z;if(b==9)VERTEX.x+=q.z*0.53;
#ifdef OSSOS
	mat4 M=osJ(b,w);VERTEX=(M*vec4(VERTEX,1.0)).xyz;NORMAL=mat3(M)*NORMAL;
#endif
	}
#endif
PONU(VERTEX)vFg=0.0;if(g_bra.w>0.0)vFg=fogo_((MODEL_MATRIX*vec4(VERTEX,1.0)).xyz,(MODEL_MATRIX*vec4(NORMAL,0.0)).xyz);}
void fragment(){
#ifdef CLARA
	ALPHA=0.20;
#endif
	ALBEDO=vec3(1.0);ROUGHNESS=1.0;SPECULAR=0.0;
#ifdef FURA
	// entre a câmera e a pessoa a casa fica pontilhada, para não tapar. uDe: 1 tudo; 0 nada; 2 só as paredes
	{float v=1.0-max(smoothstep(1.2,2.3,length(VERTEX.xy)),smoothstep(uCD-1.1,uCD-0.2,-VERTEX.z));v*=uDe>1.5?1.0-step(0.35,abs(vNy)):uDe;if(v>0.01){vec2 q=mod(floor(FRAGCOORD.xy),4.0);float t=mod(q.x*2.0+q.y*3.0+mod(q.x,2.0)*mod(q.y,2.0)*5.0+floor(q.y*0.5)*6.0,16.0)/16.0;if(t<v*0.92)discard;}}
#endif
#ifdef HORTA
	if(!FRONT_FACING)NORMAL=-NORMAL;
#endif
	vH=dot(NORMAL,VIEW_MATRIX[1].xyz);vD=-VERTEX.z;}
void light(){mediump vec3 e=g_ace*(vC*vec3(1.7,0.98,0.42)*min(vG,1.0)+vec3(1.0,0.62,0.22)*max(vG-1.0,0.0));
#ifdef HORTA
	e+=vC*vec3(1.05,1.1,0.7)*SOLN*max(-dot(NORMAL,LIGHT),0.0)*0.15*max(vPl,0.0);
#endif
#ifdef VELA
	// o sol passa pelo pano
	e+=vC*SOLN*max(-dot(NORMAL,LIGHT),0.0)*RPI*0.62*vPl;
#endif
	DIFFUSE_LIGHT=fecha(vC,e+vC*CBRA*vFg,dot(NORMAL,LIGHT),ATTENUATION,vH,vD,VNU);}
