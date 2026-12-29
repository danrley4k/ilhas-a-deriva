// os bichos (mBi, em jogo.js). Quem dobra o corpo é a placa: cada bicho tem uma linha de matrizes em `ossos` (três pontos por osso), feita por js/bichos.js.
// COLOR: raiz da cor, brilho próprio / 2 no alfa. CUSTOM0: osso, outro osso, peso do segundo, tipo da pele. UV: volta e comprimento do desenho
#include "comum.gdshaderinc"
varying mediump vec3 vC;varying mediump float vH;varying float vD;varying mediump vec3 vE;varying mediump float vG;varying mediump float vPl;
uniform highp sampler2D ossos:filter_nearest,repeat_disable;instance uniform int linha=0;instance uniform float dor=0.0;
#ifdef Q2
uniform sampler2D uN:repeat_enable,filter_linear_mipmap;varying vec2 vU;varying vec3 vPb;varying mediump vec3 vA;
#else
varying mediump vec2 vU;varying mediump vec3 vC_;
#endif
#ifdef Q2
varying vec3 vNb;
#endif
varying mediump float vFg;VARNU 
void vertex(){
	int a=int(CUSTOM0.x+0.5)*3,b=int(CUSTOM0.y+0.5)*3;vec4 r0=texelFetch(ossos,ivec2(a,linha),0),r1=texelFetch(ossos,ivec2(a+1,linha),0),r2=texelFetch(ossos,ivec2(a+2,linha),0);
	if(CUSTOM0.z>0.0){r0=mix(r0,texelFetch(ossos,ivec2(b,linha),0),CUSTOM0.z);r1=mix(r1,texelFetch(ossos,ivec2(b+1,linha),0),CUSTOM0.z);r2=mix(r2,texelFetch(ossos,ivec2(b+2,linha),0),CUSTOM0.z);}
	vec4 p=vec4(VERTEX,1.0);vec3 n=NORMAL;vU=UV;vPl=CUSTOM0.w;
#ifdef Q2
	vPb=p.xyz;vNb=n;
#endif
	VERTEX=vec3(dot(r0,p),dot(r1,p),dot(r2,p));NORMAL=normalize(vec3(dot(r0.xyz,n),dot(r1.xyz,n),dot(r2.xyz,n)));vC=COLOR.rgb*COLOR.rgb*1.3;vG=COLOR.a*2.0;PONU(VERTEX)vFg=0.0;if(g_bra.w>0.0)vFg=fogo_((MODEL_MATRIX*vec4(VERTEX,1.0)).xyz,(MODEL_MATRIX*vec4(NORMAL,0.0)).xyz);}
// a corda da coleira: três fios que dão a volta, com o vão escuro entre eles
float trama(vec2 u){float f=fract(u.x*2.0+u.y*11.0);return mix(0.42,1.1,smoothstep(0.0,0.3,f)*smoothstep(1.0,0.72,f));}
float manchaB(){return vPl>1.5&&vPl<3.5?(vPl-floor(vPl+0.5)+0.4)*1.25:0.0;}
const vec3 ESC=vec3(0.040,0.032,0.034);const vec3 GOLPE=vec3(0.1119,0.0612,0.0482);
#ifndef Q2
void fragment(){ALBEDO=vec3(1.0);ROUGHNESS=1.0;SPECULAR=0.0;vH=dot(NORMAL,VIEW_MATRIX[1].xyz);vD=-VERTEX.z;mediump vec3 c=vC;float m=manchaB();if(m>0.02)c=mix(c,ESC,smoothstep(0.40,0.60,m));if(vPl>12.5)c*=trama(vU);
	float b=1.0-max(dot(NORMAL,VIEW),0.0);b*=b*b;vE=c*(g_nev.z+vG*0.5)+HOR*g_nev.w*b*(0.35+0.65*max(NORMAL.y,0.0))+GOLPE*dor;vC_=c;}
void light(){DIFFUSE_LIGHT=fecha(vC_,vE+vC_*CBRA*vFg,dot(NORMAL,LIGHT),ATTENUATION,vH,vD,VNU);}
#else
void fragment(){ALBEDO=vec3(1.0);ROUGHNESS=1.0;SPECULAR=0.0;vD=-VERTEX.z;vec3 dc=vC,normal=NORMAL;float mB=manchaB();int tB=int(vPl+0.5);
	float dB=length(VERTEX),lB=1.0-smoothstep(9.0,28.0,dB),hB=0.0;
	if(mB>0.02)dc=mix(dc,ESC,smoothstep(0.44,0.56,mB+(texture(uN,vec2(vU.x*7.0,vU.y*0.9)).r-0.5)*0.16*lB));
	if(tB==13)dc*=trama(vU);
	else if(lB>0.01){vec3 c=dc;vec2 u=vU;
		float px=length(fwidth(vU)),ni=1.0-smoothstep(0.0018,0.0070,px);
		if(tB==1){float r=floor(u.y);vec2 q=vec2(fract(u.x+0.5*mod(r,2.0))-0.5,u.y-r);float b=0.62*(1.0-3.2*q.x*q.x),na=step(q.y,b);
			vec2 e=na>0.5?vec2(q.x,q.y+0.38):vec2(q.x-(q.x<0.0?-0.5:0.5),q.y-0.62);float id=floor((u.x-e.x)*2.0+0.5)+floor(u.y-e.y+0.5)*7.0,am=fract(sin(id*12.9898)*43758.5),bo=na>0.5?1.0:smoothstep(0.0,0.34,q.y-b),po=na>0.5?1.0-smoothstep(0.0,0.14,b-q.y):0.0,ha=1.0-smoothstep(0.0,0.045,abs(e.x)),ba=texture(uN,vec2(e.x*0.9+am,e.y*0.16+abs(e.x)*0.5+am)).r,pt=1.0-smoothstep(0.13,0.46,px);
			hB=(0.42*e.y-0.24*(1.0-bo)-0.20*po*po+ha*0.06+ba*0.12)*pt;c*=mix(1.0,(0.90+0.20*am)*(0.86+0.28*ba)*(1.0+0.08*po)*(0.64+0.36*bo)*(1.0-0.10*ha),pt)*(0.90+0.20*texture(uN,vPb.zy*1.6).a);ni=1.0;}
		else if(tB==9){float x=abs(u.x-0.5)*2.0,ha=1.0-smoothstep(0.03,0.12,x),ba=texture(uN,vec2(u.y*9.0-x*0.35,x*0.12+u.y)).r;hB=ha*0.5+ba*0.3+(1.0-x)*0.4;c*=(0.80+0.36*ba)*(1.0-0.22*ha)*(0.80+0.24*smoothstep(1.0,0.55,x));}
		else if(tB==2){vec4 n=texture(uN,u*vec2(2.1,1.7));float f=texture(uN,vec2(u.x*9.0,u.y*1.5)).r,w=texture(uN,vPb.zy*0.8).a;hB=n.a*0.55+f*0.26*ni;c*=(0.86+0.26*n.a)*(0.88+0.24*f);c=mix(c,c*vec3(1.08,0.86,0.82),smoothstep(0.42,0.75,w)*0.75);}
		else if(tB==4){vec2 v=u*vec2(8.0,6.5);vec4 n=texture(uN,v);float f=texture(uN,v.yx*2.1+n.a*0.12).g,k=texture(uN,u*2.2).a;hB=(n.r*0.4+f*0.3)*ni+k*0.6;c*=(0.86+0.20*n.r)*(0.88+0.20*f)*(0.80+0.40*k);}
		else if(tB==3){float w=texture(uN,u*0.8).a*0.10;vec4 n=texture(uN,vec2(u.x*4.6+w,u.y*0.62));float f=texture(uN,vec2(u.x*11.0+w*2.0,u.y*1.25)+0.3).g,k=texture(uN,vec2(u.x*1.5+w,u.y*0.7)).a;hB=(n.r*0.5+f*0.35)*ni+k*0.4;c*=(0.74+0.34*n.r)*mix(1.0,0.80+0.38*f,0.35+0.65*ni)*(0.82+0.36*k);}
		else if(tB==5){float f=texture(uN,vec2(u.x*7.0,u.y*0.9)).r,k=texture(uN,u*3.0).a;hB=f*0.35+k*0.2;c*=(0.80+0.34*f)*(0.88+0.24*k);}
		else if(tB==6){float k=texture(uN,u*9.0).a,f=texture(uN,u*21.0).r;hB=k*0.7+f*0.5;c*=(0.80+0.30*k)*(0.88+0.24*f);}
		else if(tB==8){vec2 v=vec2(u.x*70.0,u.y*95.0);v.x+=0.5*mod(floor(v.y),2.0);vec2 q=abs(fract(v)-0.5);float b=smoothstep(0.5,0.36,max(q.x,q.y));hB=b*0.6*ni;c*=0.80+0.24*b;}
		else if(tB==12){vec2 v=vec2(vPb.z+vPb.x*0.6,vPb.y+vPb.x*0.5);float w=texture(uN,v*3.1).a*0.22;vec4 n=texture(uN,v*5.2+w);float k=texture(uN,v*2.3+w).a,f=texture(uN,v*13.0+n.a*0.4).r;hB=k*0.75+n.a*0.75+f*0.30*ni;c*=(0.72+0.42*k)*(0.76+0.40*n.a)*(0.90+0.18*f);}
		else if(tB==10){vec2 v=vPb.xy*1.4+vPb.zz*0.9;float k=texture(uN,v*0.7).a,g=texture(uN,v*2.6).a,f=texture(uN,v*7.0).r;hB=k*0.5+g*0.55+f*0.18*ni;c*=(0.72+0.50*k)*(0.80+0.36*g)*(0.94+0.12*f);}
		else if(tB==11){if(vPl>10.61)u=vec2(vPb.y+abs(vPb.x)*0.8,vPb.z);vec4 n=texture(uN,u*0.9);float g=texture(uN,u*vec2(8.0,4.5)).r,k=texture(uN,u*0.33+0.4).a,ri=smoothstep(0.72,0.99,n.b)*smoothstep(0.60,0.70,k);hB=n.a*0.35+g*0.20*ni-ri*0.25;float mT=(vPl-10.6)*1.25;if(mT>0.01){float z1=texture(uN,u*2.3).a,z2=texture(uN,u*6.1+0.3).r,q=smoothstep(-0.035,0.035,mT-0.5+(z1-0.5)*0.42+(z2-0.5)*0.16),e=smoothstep(0.5,0.30,abs(mT-0.5));c=mix(c,mix(vec3(0.86,0.87,0.83),vec3(0.128,0.158,0.182),q),e);c*=mix(1.0,0.72+0.36*smoothstep(0.30,0.62,z1)+0.10*z2,q);}c*=(0.84+0.28*n.a)*(0.92+0.14*g);c=mix(c,c*1.5+0.02,ri*0.6);}
		else if(tB==0){vec3 na=abs(vNb);u=na.z>max(na.x,na.y)?vPb.xy:na.x>na.y?vPb.yz:vPb.xz;vec4 n=texture(uN,u*1.25);float g=texture(uN,u*5.3).a;hB=n.a*0.7+n.r*0.25-n.b*0.12+g*0.25*ni;c*=(0.76+0.44*n.a)*(0.86+0.28*n.r)*(1.0-0.08*n.b)*(0.88+0.24*g);}
		dc=mix(dc,c,lB);}
	if(dB<14.0&&tB!=7&&tB!=13){vec3 x_=dFdx(VERTEX),y_=dFdy(VERTEX),r1=cross(y_,normal),r2=cross(normal,x_);float d_=dot(x_,r1);normal=normalize(abs(d_)*normal-sign(d_)*(dFdx(hB)*r1+dFdy(hB)*r2)*(tB==1?0.0065:tB==12?0.0095:tB==2?0.0030:tB==0?0.0065:tB==3||tB==4?0.0045:tB==10?0.0110:0.0026)*(1.0-smoothstep(6.0,14.0,dB)));}
	float b=1.0-max(dot(normal,VIEW),0.0);b*=b*b;vA=dc;vE=dc*(g_nev.z+vG*0.5)+HOR*g_nev.w*b*(0.35+0.65*max(normal.y,0.0))+GOLPE*dor;NORMAL=normal;vH=dot(normal,VIEW_MATRIX[1].xyz);}
// pena, pelo e penugem acendem na beirada; couro e crista deixam passar um pouco de luz; olho, chifre e casca brilham
void light(){int tB=int(vPl+0.5);vec3 e=vE,hh=normalize(LIGHT+VIEW);float nl=dot(NORMAL,LIGHT),rm=1.0-max(dot(NORMAL,VIEW),0.0),s_=max(dot(NORMAL,hh),0.0),k_=step(0.0,nl),lB=1.0-smoothstep(9.0,28.0,vD);
	if(tB==13){}
	else if(tB==1||tB==9||tB==3||tB==4||tB==12)e+=vA*SOLN*rm*rm*rm*(tB==4||tB==12?0.34:0.17)*smoothstep(-0.5,0.5,nl)*lB+(tB==1||tB==9?SOLN*pow(s_,14.0)*0.022*k_*lB:vec3(0.0));
	else if(tB==2||tB==6)e+=vA*vec3(0.15,0.035,0.02)*(tB==6?2.2:1.0)*SOLN*smoothstep(-0.6,0.05,nl)*smoothstep(0.7,0.1,nl)+SOLN*vec3(1.0,0.93,0.9)*pow(s_,18.0)*(tB==6?0.035:0.018)*k_;
	else if(tB==7)e+=SOLN*(pow(s_,60.0)*0.55+pow(s_,8.0)*0.02)*k_+vec3(0.10,0.15,0.19)*rm*rm*max(NORMAL.y+0.3,0.0);
	else if(tB==5||tB==8)e+=SOLN*pow(s_,24.0)*0.045*k_;
	else if(tB==10)e+=SOLN*(pow(s_,60.0)*0.30+pow(s_,14.0)*0.012)*k_+vec3(0.07,0.12,0.16)*rm*rm*rm*max(NORMAL.y+0.4,0.0)+vA*vec3(0.20,0.05,0.05)*SOLN*smoothstep(-0.6,0.05,nl)*smoothstep(0.7,0.1,nl);
	else if(tB==11)e+=SOLN*(pow(s_,70.0)*0.42+pow(s_,12.0)*0.045)*k_+vec3(0.08,0.13,0.17)*rm*rm*rm*max(NORMAL.y+0.4,0.0);
	else e+=SOLN*pow(s_,30.0)*0.05*k_;
	DIFFUSE_LIGHT=fecha(vA,e+vA*CBRA*vFg,nl,ATTENUATION,vH,vD,VNU);}
#endif
