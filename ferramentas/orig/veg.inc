#include "comum.gdshaderinc"
global uniform vec4 g_rj;global uniform vec4 g_pl;global uniform vec4 g_vt;
uniform float gd=0.0;uniform float gf=0.24;
varying vec3 vC;varying float vH;varying float vD;varying vec3 vA;
#if QL==2
uniform sampler2D uN:repeat_enable,filter_linear_mipmap;varying vec3 vGr;
#endif
#ifdef FOLHA
//FOLHAF
#endif
#ifdef MOITA
varying float vB;
#if QL==2
varying vec3 vFo;
#endif
vec3 tomba(vec3 v,vec2 d,float a){float c=cos(a),s=sin(a),h=dot(v.xz,d),g=h*c+v.y*s;v.y=v.y*c-h*s;v.xz+=d*(g-h);return v;}
#endif
float rajF(vec2 p){float q=dot(p,g_rj.xy)-g_rj.z;return g_rj.w*smoothstep(7.0,0.0,q)*smoothstep(-48.0,-5.0,q);}
void vertex(){
#if QL==2
	vGr=VERTEX;
#endif
#ifdef FOLHA
	vFl=CUSTOM0.xyz;if((vFl.z>0.5&&vFl.z<2.5)||(vFl.z>5.5&&vFl.z<7.5)||(vFl.z>8.5&&vFl.z<9.5)){float w=dot(VERTEX,vec3(2.7,1.9,3.3));VERTEX+=NORMAL*sin(g_t*2.2+w)*0.022+vec3(sin(g_t*1.3+w*0.4),0.0,cos(g_t*1.1+w*0.5))*0.018;}
#endif
	vec3 p=VERTEX,im=MODEL_MATRIX[3].xyz,m0=MODEL_MATRIX[0].xyz,m2=MODEL_MATRIX[2].xyz;float im2=1.0/dot(m0,m0);
	float fz=im.x*0.21+im.z*0.17,am=max(p.y-0.4,0.0);am=am*am*0.0045+am*0.008;
#ifdef MOITA
	vec3 aG=CUSTOM0.xyz,aB=CUSTOM1.xyz;vec3 lp=g_pl.xyz-im;vec2 b=vec2(dot(m0,lp),dot(m2,lp))*im2;float es=length(m0),dd=length(lp.xz),R_=1.02*es+0.28;
	float bs=(1.0-smoothstep(R_*0.5,R_,dd))*step(abs(lp.y),1.1);
	if(aG.y>0.0){float fa=aG.x*7.0+aG.z*5.0,tr=min(0.6,g_pl.w*0.09)*bs;vec2 fo=normalize(aG.xz+1e-4),ru=normalize(vec2(dot(m0.xz,g_vt.zw),dot(m2.xz,g_vt.zw))+1e-5),d=aG.xz-b;float r=length(d);
		vec2 la=d-ru*dot(d,ru);d=normalize(d*0.55+la*0.55+ru*(0.35+0.25*smoothstep(-0.3,0.4,dot(d,ru)))+fo*0.12*(1.0-smoothstep(0.0,0.3,r))+1e-4);
		float a=0.98*bs*(1.0-smoothstep(0.12,1.0,r)),e=atan(aG.y,dot(aG.xz,d));a=min(a,max(e-0.10,0.0));p=tomba(p,d,a);
		p=tomba(p,vec2(-fo.y,fo.x),tr*0.20*sin(g_t*15.0+fa*2.0)+0.03*sin(g_t*1.7+fa));p=tomba(p,fo,tr*0.10*sin(g_t*12.0+fa));}
	else p.y*=1.0-0.62*clamp(bs,0.0,1.0)*(1.0-smoothstep(0.2,1.1,length(p.xz-b)));
#endif
	p.x+=sin(g_t*1.4+fz)*am;p.z+=cos(g_t*1.1+fz*1.3)*am*0.7;
	float rj=g_rj.w>0.01?rajF(im.xz):0.0;
	if(rj>0.01&&am>0.0){vec3 v=vec3(g_rj.x,0.0,g_rj.y)*rj*am*(7.6+1.5*sin(g_t*5.3+fz*3.0)+0.8*sin(g_t*8.7+p.y*1.3+p.x*2.1));p.xz+=vec2(dot(m0,v),dot(m2,v))*im2;p.y-=rj*rj*am*1.1;}
	vC=COLOR.rgb*COLOR.rgb*1.3;
#ifdef BAIXA
	float ag=COLOR.a*3.0;if(ag<=0.5)vC*=INSTANCE_CUSTOM.rgb;
	{vec2 lg=im.xz;float al=clamp(p.y,0.0,1.1),fa=dot(lg,g_vt.xy)*0.24-g_t*1.45,ra=max(0.42+0.42*sin(fa)+0.30*sin(fa*2.3+1.7+lg.x*0.13),0.0)+rj*(1.05+0.35*sin(g_t*7.3+fz*9.0)),de=al*al*(0.035+0.24*ra*ra)+sin(g_t*5.3+fz*11.0+p.x*17.0)*0.016*al;vec3 v=vec3(g_vt.x,0.0,g_vt.y)*de;p.xz+=vec2(dot(m0,v),dot(m2,v))*im2;p.y-=de*de*0.8;vC*=1.0+min(0.30,0.16*ra*al);}
#if QL>0
	{vec2 lj=im.xz-CAMERA_POSITION_WORLD.xz;if(dot(lj,lj)<784.0){vec3 wb=(MODEL_MATRIX*vec4(ag>0.2?vec3(0.0,VERTEX.y,0.0):VERTEX,1.0)).xyz;vec2 d=wb.xz-g_pl.xz;float ab=max(0.0,1.0-dot(d,d)*0.95)*step(abs(wb.y-g_pl.y-0.4),1.5);
		if(ab>0.002){vec2 em=d*ab;float al=clamp(p.y,0.0,1.3);if(ag>0.2){em+=vec2(0.09,0.05)*ab;al*=1.12;}vec2 e2=em/(length(em)+0.04)*ab*al*0.85;vec3 v=vec3(e2.x,0.0,e2.y);p.xz+=vec2(dot(m0,v),dot(m2,v))*im2;p.y-=al*ab*0.55;}}}
#endif
#endif
	if(gd>0.0){float f=clamp((gd-distance(im.xz,CAMERA_POSITION_WORLD.xz))/(gd*gf),0.0,1.0);p*=f*f*(3.0-2.0*f);}
	VERTEX=(VIEW_MATRIX*(MODEL_MATRIX*vec4(p,1.0))).xyz;NORMAL=normalize((VIEW_MATRIX*(MODEL_MATRIX*vec4(NORMAL,0.0))).xyz);
#ifdef MOITA
#if QL==2
	vFo=CUSTOM2.xyz;
#endif
	vB=0.0;if(aB.z>0.0){vB=1.0;float k=dot(aB.xy,aB.xy);VERTEX+=vec3(aB.xy,1.0-k)*aB.z*es;NORMAL=normalize(vec3(aB.xy*1.02,1.0-k*0.86));}
#endif
}
void fragment(){
	ALBEDO=vec3(1.0);ROUGHNESS=1.0;SPECULAR=0.0;
#ifdef DUPLA
	if(!FRONT_FACING)NORMAL=-NORMAL;
#endif
	vA=vC;
#if QL==2
#ifdef FOLHA
	if(vFl.z<0.5||(vFl.z>2.5&&vFl.z<4.5))
#endif
//GRAO
#ifdef MOITA
//MOITA2
#endif
#endif
#ifdef FOLHA
//FOLHAC
#endif
	vH=dot(NORMAL,VIEW_MATRIX[1].xyz);vD=-VERTEX.z;
}
void light(){
	vec3 e=vec3(0.0);float nl=dot(NORMAL,LIGHT);
#if QL>0
	float cs=max(-dot(VIEW,LIGHT),0.0);cs*=cs;
	e=vA*vec3(1.05,1.0,0.45)*SOLC*((0.05+0.30*cs)*max(smoothstep(1.05,1.5,vA.g/(vA.r+0.02)),smoothstep(0.30,0.45,vA.r-vA.b)));
#endif
#ifdef FOLHA
	{int tF=int(vFl.z+0.5);if(tF==1||tF==2||tF==9)e+=SOLC*(tF==9?vec3(1.0,0.72,0.42):vec3(0.62,1.0,0.42))*pow(max(dot(NORMAL,normalize(LIGHT+VIEW)),0.0),22.0)*0.036*ATTENUATION*step(0.0,nl);}
#endif
#ifdef MOITA
#if QL==2
	{float so=ATTENUATION*smoothstep(0.0,0.12,nl);if(vFo.x>0.0)e+=SOLC*vec3(0.95,1.0,0.80)*pow(max(dot(NORMAL,normalize(LIGHT+VIEW)),0.0),30.0)*0.06*so+mix(HOR,TOP,0.4)*pow(1.0-abs(dot(NORMAL,VIEW)),4.0)*0.05;
	if(vB>0.5)e+=mix(HOR,TOP,0.5+0.5*NORMAL.y)*(0.008+0.15*pow(1.0-NORMAL.z,2.5))*(NORMAL.y*0.5+0.6);}
#endif
	if(vB>0.5)e+=SOLC*(0.34*smoothstep(0.90,0.985,dot(NORMAL,normalize(LIGHT+vec3(-0.2,0.35,1.3)))));
#endif
	DIFFUSE_LIGHT=fecha(vA,e,nl,ATTENUATION,vH,vD);
}
