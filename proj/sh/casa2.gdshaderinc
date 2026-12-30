// casa montada por peças na Alta e na Ultra: o material das pedras (relevo por tipo de superfície) com a luz dos lampiões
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
uniform sampler2D uN:repeat_enable,filter_linear_mipmap;uniform float lr_=24.0;varying vec3 vSu;varying vec3 vC;varying vec3 vA;varying float vH;varying float vD;varying float vBr;varying mediump float vG;varying float vNy;global uniform float g_ace;
#ifdef FURA
uniform float uCD=5.0;uniform float uDe=0.0;
#endif
 float hs(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
 // fiadas de pedra: x distância até a junta, yz sorteio de cada pedra
 vec3 cant(vec2 des_,vec2 u,vec2 m){u+=des_;float r=floor(u.y/m.y),x=u.x/(m.x*(0.86+0.3*hs(vec2(r,3.0))))+hs(vec2(r,7.0))*5.0;x+=0.17*sin(x*2.3+r*1.9);float c=floor(x);vec2 f=vec2(x-c,u.y/m.y-r),d=min(f,1.0-f)*m;vec2 q=max(vec2(0.07)-d,0.0);return vec3(0.07-length(q),hs(vec2(c,r)),hs(vec2(r+31.0,c)));}
 // telha: fileiras desencontradas, a de cima por cima da de baixo
 vec3 telh(vec2 u){float r=floor(u.y/0.27),x=u.x/0.25+0.5*mod(r,2.0),c=floor(x);vec2 f=vec2(x-c-0.5,u.y/0.27-r);float b=f.y-(0.16*f.x*f.x*4.0);return vec3(b<0.0?1.0+b:b,abs(f.x),hs(vec2(c,b<0.0?r-1.0:r)));}
 // altura do relevo (x) e o que a cor aproveita da mesma conta (yzw). Uma leitura de textura cada
 vec4 relevo(vec2 des_,int t,vec2 u){
  if(t==1||t==8){vec3 c=cant(des_,u,t==1?vec2(0.62,0.36):vec2(0.95,0.70));vec4 n=texture(uN,u*0.33+c.yz*7.0);return vec4(smoothstep(0.0,0.05,c.x)*(t==1?0.70:0.42)+(t==1?0.42:0.20)*(n.r*0.5+n.a*0.8)+0.12*c.y,c);}
  if(t==6){vec3 c=telh(u);return vec4(0.62*(1.0-c.x)-0.30*smoothstep(0.40,0.5,c.y),c);}
  if(t==3){vec4 n=texture(uN,vec2(u.x*2.6+des_.x*1.5,u.y*0.10));return vec4(0.34*n.r+0.16*n.a,n.r,n.a,0.0);}
  if(t==10){vec4 n=texture(uN,vec2(u.x*3.2+des_.x*2.0,u.y*0.16));return vec4(0.75*n.r+0.35*n.a,0.0,0.0,0.0);}
  if(t==2){vec4 n=texture(uN,vec2(u.x*0.5,u.y*0.8));return vec4(0.16*n.r+0.12*n.a,0.0,0.0,0.0);}
  if(t==9){return vec4(0.05*sin(u.x*190.0)*sin(u.y*190.0)*step(length(fwidth(u)),0.008),0.0,0.0,0.0);}
  if(t==11){vec4 n=texture(uN,u*2.2);return vec4(0.30*n.a+0.22*n.r,n.r,n.a,0.0);}
  if(t==12){vec4 n=texture(uN,u*6.5),m=texture(uN,u*1.3);return vec4(0.34*n.a+0.20*n.r+0.30*m.a,n.a,m.a,0.0);}
  if(t==13){return vec4(0.04*texture(uN,u*3.0).a,0.0,0.0,0.0);}
  if(t==14){vec4 n=texture(uN,u*0.17),m=texture(uN,vec2(u.x*0.85,u.y*1.5)+0.3);float r=smoothstep(0.55,0.98,n.b)*smoothstep(0.55,0.70,n.a);return vec4(0.36*n.a+0.46*m.a+0.26*m.r-0.50*r,r,m.a,m.r);}
  if(t==7){vec4 n=texture(uN,u*0.30);return vec4(0.45*n.r+0.75*n.a,0.0,0.0,0.0);}
  return vec4(0.10*texture(uN,u*0.8).r,0.0,0.0,0.0);}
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
void vertex(){vC=COLOR.rgb*COLOR.rgb*1.3;vSu=CUSTOM0.xyz;vG=COLOR.a*2.0;vNy=NORMAL.y;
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
#ifdef FURA
	// entre a câmera e a pessoa a casa fica pontilhada, para não tapar. uDe: 1 tudo; 0 nada; 2 só as paredes
	{float v=1.0-max(smoothstep(1.2,2.3,length(VERTEX.xy)),smoothstep(uCD-1.1,uCD-0.2,-VERTEX.z));v*=uDe>1.5?1.0-step(0.35,abs(vNy)):uDe;if(v>0.01){vec2 q=mod(floor(FRAGCOORD.xy),4.0);float t=mod(q.x*2.0+q.y*3.0+mod(q.x,2.0)*mod(q.y,2.0)*5.0+floor(q.y*0.5)*6.0,16.0)/16.0;if(t<v*0.92)discard;}}
#endif
ALBEDO=vec3(1.0);ROUGHNESS=1.0;SPECULAR=0.0;
#ifdef HORTA
	if(!FRONT_FACING)NORMAL=-NORMAL;
#endif
	vec3 dc=vC,normal=NORMAL;
 vec2 des_=vec2(0.0);int tS=int(vSu.z+0.5);vec2 uS=vSu.xy;float dS=length(VERTEX),pS=max(1.0-smoothstep(16.0,46.0,dS),tS==1?0.5:0.0),hS=0.0,brS=0.0;vec3 a3=dc;
 if(tS==0&&pS>0.01){vec4 g1=texture(uN,uS*0.21),g2=texture(uN,uS*0.693+0.4);dc*=1.0+((g1.a-0.5)*0.9+(g2.r-0.5)*0.5-g1.b*g2.b*0.35)*0.42*pS;}
 else if(tS!=5&&pS>0.01){vec4 nz=texture(uN,uS*0.12);des_=(nz.rg-0.5)*0.03+(nz.a-0.5)*0.09;vec4 hh=relevo(des_,tS,uS);hS=hh.x;
  if(tS==1||tS==8){vec3 pe=a3*mix(vec3(0.80,0.78,0.76),vec3(1.16,1.13,1.05),hh.z)*mix(vec3(1.0),vec3(1.05,0.97,0.86),step(0.66,hh.w));pe*=0.72+0.62*(hS-0.45);pe=mix(pe,a3*vec3(0.62,0.60,0.56)*(0.8+0.4*nz.r),smoothstep(0.052,0.020,hh.y));a3=mix(pe,pe*vec3(0.72,0.80,0.52),smoothstep(0.50,0.70,nz.a)*0.5);}
  else if(tS==2){vec4 q=texture(uN,uS*0.62+0.3);float ch=texture(uN,vec2(uS.x*0.42,uS.y*0.030)).a,g=smoothstep(0.70,0.735,nz.a*0.50+q.a*0.42+0.16*q.r);a3*=1.0-0.34*smoothstep(0.50,0.80,ch)-0.10*nz.r;a3=mix(a3,vec3(0.47,0.40,0.30)*(0.8+0.4*nz.g),g*0.80);a3*=0.90+0.45*hS;}
  else if(tS==3){a3*=0.66+0.50*hh.y+0.26*hh.z;}
  else if(tS==4){float f=smoothstep(0.56,0.72,texture(uN,uS*0.35).a+0.10*nz.r);bool ou=a3.g>a3.b*2.2&&a3.r>0.22;if(ou){a3*=0.90+0.22*nz.g-0.16*f;brS=1.2;}else{a3=mix(a3,vec3(0.22,0.085,0.03),f*0.55);brS=0.55*(1.0-f);}}
  else if(tS==6){a3*=(0.70+0.42*hh.w)*(1.0-0.42*smoothstep(0.80,1.0,hh.y))*(1.0-0.35*smoothstep(0.42,0.5,hh.z));brS=0.10;}
  else if(tS==9){a3*=0.80+0.36*nz.a+0.06*nz.r;}
  else if(tS==11){a3*=0.80+0.26*hh.y+0.18*hh.z;brS=0.75;}
  else if(tS==12){a3*=0.66+0.30*hh.y+0.34*hh.z;brS=0.16;}
  else if(tS==13){a3*=0.95+0.10*nz.a;brS=0.85;}
  else if(tS==10){a3*=0.38+0.95*hS;a3=mix(a3,a3*vec3(0.86,0.84,0.78),smoothstep(0.5,0.7,nz.a));}
  else if(tS==14){float li=smoothstep(0.60,0.70,texture(uN,uS*0.9+0.55).a+0.22*(hh.w-0.5));a3*=0.60+0.62*hS;a3=mix(a3,a3*vec3(0.50,0.46,0.42),hh.y*0.75);a3=mix(a3,vec3(dot(a3,vec3(0.33)))*vec3(1.42,1.40,1.12),li*0.55);}
  else if(tS==7){a3*=0.62+0.55*hS+0.18*nz.b;a3=mix(a3,a3*vec3(0.74,0.82,0.55),smoothstep(0.56,0.72,nz.a)*0.45);}
  dc=mix(dc,a3,pS);}
 if(tS!=5&&tS>0&&tS!=9&&dS<lr_){vec3 x_=dFdx(VERTEX),y_=dFdy(VERTEX);vec2 a_=dFdx(uS),b_=dFdy(uS);float de=a_.x*b_.y-b_.x*a_.y;if(abs(de)>1e-12){vec3 tx=normalize((x_*b_.y-y_*a_.y)*sign(de)),ty=normalize((y_*a_.x-x_*b_.x)*sign(de));float k=1.0-smoothstep(lr_*0.5,lr_,dS),e=0.012+dS*0.0012;
  normal=normalize(normal-k*(tx*(relevo(des_,tS,uS+vec2(e,0.0)).x-hS)+ty*(relevo(des_,tS,uS+vec2(0.0,e)).x-hS))*(tS==3?0.55:tS==4?0.4:tS==2||tS==9?0.8:1.15)*(0.012/e));}}
	NORMAL=normal;vA=dc;vBr=brS;vH=dot(normal,VIEW_MATRIX[1].xyz);vD=-VERTEX.z;
}
void light(){int tS=int(vSu.z+0.5);vec3 e=vec3(0.0);float n=dot(NORMAL,LIGHT);
	if(tS==4||tS==5||tS==6||(tS>10&&tS<14)){float b=max(dot(NORMAL,normalize(LIGHT+VIEW)),0.0),so=ATTENUATION*step(0.0,n);
		if(tS==5){float fr=0.12+0.75*pow(1.0-max(dot(NORMAL,VIEW),0.0),3.0);vec3 rf=reflect(-VIEW,NORMAL),up=VIEW_MATRIX[1].xyz;e=mix(HOR,TOP,clamp(dot(rf,up)*1.4,0.0,1.0))*fr*0.75+SOLN*pow(b,90.0)*0.5*so;}
		else e=SOLN*vec3(1.0,0.97,0.9)*pow(b,tS==4?26.0:tS==13?46.0:tS==11?20.0:14.0)*vBr*0.16*so;}
	
#ifdef HORTA
	e+=vA*vec3(1.05,1.1,0.7)*SOLN*max(-n,0.0)*0.15*max(vPl,0.0);
#endif
#ifdef VELA
	e+=vA*SOLN*max(-n,0.0)*RPI*0.62*vPl;
#endif
	e+=g_ace*(vA*vec3(1.7,0.98,0.42)*min(vG,1.0)+vec3(1.0,0.62,0.22)*max(vG-1.0,0.0));DIFFUSE_LIGHT=fecha(vA,e+vA*CBRA*vFg,n,ATTENUATION,vH,vD,VNU);}
