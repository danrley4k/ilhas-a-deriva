#include "comum.gdshaderinc"
global uniform vec4 g_rj;global uniform vec4 g_pl;global uniform vec4 g_vt;
uniform float gd=0.0;uniform float gf=0.24;
// troca suave entre dois modelos: entre x e y metros este aparece (z 1) ou encolhe (z 0). w: onde o que apareceu começa a encolher, em 12 m (0: nunca)
uniform vec4 mz=vec4(0.0);
varying mediump vec3 vC;varying mediump float vH;varying float vD;varying mediump vec3 vA;
#if QL==2
uniform sampler2D uN:repeat_enable,filter_linear_mipmap;varying vec3 vGr;
#endif
#ifdef FOLHA
varying vec3 vFl;uniform sampler2D uFo:source_color,repeat_disable,filter_linear_mipmap_anisotropic;uniform sampler2D uFb:source_color,repeat_disable,filter_linear_mipmap_anisotropic;
vec4 lS(vec4 c){return vec4(paraL(c.rgb),c.a);}
float altC(int t,vec2 u){if(t==3){vec4 a=texture(uN,vec2(u.x*2.0,u.y*0.21)),b=texture(uN,vec2(u.x*5.0,u.y*0.62+0.3));return 0.55*(1.0-smoothstep(0.15,0.75,a.b))+0.30*b.r+0.15*a.a;}
 float f=fract(u.y*5.2+0.05*sin(u.x*12.57)+0.10*texture(uN,vec2(u.x*2.0,u.y*0.3)).a);return 0.62*smoothstep(0.0,0.16,f)*(1.0-0.45*f)+0.38*texture(uN,vec2(u.x*9.0,u.y*0.35)).r;}
#endif
#ifdef MOITA
varying float vB;
#if QL==2
varying vec3 vFo;
#endif
vec3 tomba(vec3 v,vec2 d,float a){float c=cos(a),s=sin(a),h=dot(v.xz,d),g=h*c+v.y*s;v.y=v.y*c-h*s;v.xz+=d*(g-h);return v;}
#endif
float rajF(vec2 p){float q=dot(p,g_rj.xy)-g_rj.z;return g_rj.w*smoothstep(7.0,0.0,q)*smoothstep(-48.0,-5.0,q);}
varying mediump float vFg;VARNU 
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
#ifdef BAIXA
	if(mz.y>0.0){float d=distance(im.xz,CAMERA_POSITION_WORLD.xz),f=smoothstep(mz.x,mz.y,d);p*=mz.z>0.5?f*(mz.w>0.0?1.0-smoothstep(mz.w,mz.w+12.0,d):1.0):1.0-f;}
#endif
	if(gd>0.0){float f=clamp((gd-distance(im.xz,CAMERA_POSITION_WORLD.xz))/(gd*gf),0.0,1.0);p*=f*f*(3.0-2.0*f);}
	PONU(p)vFg=0.0;if(g_bra.w>0.0)vFg=fogo_((MODEL_MATRIX*vec4(p,1.0)).xyz,(MODEL_MATRIX*vec4(NORMAL,0.0)).xyz);
	VERTEX=(VIEW_MATRIX*(MODEL_MATRIX*vec4(p,1.0))).xyz;NORMAL=normalize((VIEW_MATRIX*(MODEL_MATRIX*vec4(NORMAL,0.0))).xyz);
#ifdef MOITA
#if QL==2
	vFo=CUSTOM2.xyz;
#endif
	vB=0.0;if(aB.z>0.0){vB=1.0;vFg*=0.25;float k=dot(aB.xy,aB.xy);VERTEX+=vec3(aB.xy,1.0-k)*aB.z*es;NORMAL=normalize(vec3(aB.xy*1.02,1.0-k*0.86));}
#endif
}
void fragment(){
	TROCA_CORTE
	ALBEDO=vec3(1.0);ROUGHNESS=1.0;SPECULAR=0.0;
#ifdef DUPLA
	if(!FRONT_FACING)NORMAL=-NORMAL;
#endif
	vA=vC;
#if QL==2
#ifdef FOLHA
	if(vFl.z<0.5||(vFl.z>2.5&&vFl.z<4.5))
#endif
	{float lg=1.0-smoothstep(12.0,60.0,length(VERTEX));if(lg>0.01){vec2 u=vec2(vGr.x+vGr.z*0.73,vGr.y+vGr.z*0.41-vGr.x*0.22)*0.16;vec4 g1=texture(uN,u),g2=texture(uN,u*3.3+0.4);float g=(g1.a-0.5)*0.9+(g2.r-0.5)*0.5+(0.2-g2.b)*0.55;vA*=1.0+g*0.55*lg;}}

#ifdef MOITA
	{vec3 dc=vA;
 if(vFo.x>0.0){float w=abs(vFo.y),u=vFo.x,pz=1.0-smoothstep(2.5,11.0,length(VERTEX));float ns=u*8.0-w*2.1+0.12*sin(w*6.0+vFo.z*20.0),me=smoothstep(0.075,0.015,w*(0.35+0.65*u))*smoothstep(1.0,0.75,u),la=smoothstep(0.13,0.02,abs(fract(ns)-0.5))*smoothstep(0.02,0.16,w)*smoothstep(1.02,0.7,w);
  dc*=1.0+pz*(0.22*smoothstep(0.80,0.97,w)*smoothstep(1.0,0.8,u)+0.42*me+0.20*la-0.10*(1.0-la)*smoothstep(0.1,0.5,w))+(texture(uN,vec2(u*0.35+vFo.z*3.0,vFo.y*0.16+vFo.z)).a-0.5)*0.42;dc=mix(dc,dc*vec3(1.12,1.05,0.75),pz*max(me,la*0.5));}
vA=dc;}
#endif
#endif
#ifdef FOLHA
	vec3 dc=vA,normal=NORMAL;float aF_=1.0;
 int tF=int(vFl.z+0.5);float dF=length(VERTEX),hF=0.0;
 if(tF==9||tF==10){vec2 u=vFl.xy,a=dFdx(u),b=dFdy(u);if(tF==9){vec4 f=lS(texture(uFb,clamp(u,0.004,0.996)));f.a*=1.0+0.26*0.5*log2(max(max(dot(a,a),dot(b,b))*262144.0,1.0));aF_=clamp((f.a-0.45)/max(fwidth(f.a),0.02)+0.5,0.0,1.0);if(aF_<0.5)discard;dc*=f.rgb*1.45;}
  else{vec4 f=lS(textureGrad(uFb,clamp(fract(u),0.02,0.98),a,b));dc*=mix(vec3(0.30),f.rgb*1.5,smoothstep(0.3,0.6,f.a));}}
 else if(tF==1||tF==2||tF==6||tF==7){if(tF==7&&!FRONT_FACING)tF=6;vec2 u=vFl.xy,q=vec2((clamp(u.x,0.004,0.996)+(tF==2||tF==7?1.0:0.0))*0.5,(clamp(u.y,0.004,0.996)+(tF>5?1.0:0.0))*0.5);vec2 a=dFdx(q)*1024.0,b=dFdy(q)*1024.0;vec4 f=lS(texture(uFo,q));float l=0.5*log2(max(max(dot(a,a),dot(b,b)),1.0));
  f.a*=1.0+l*(tF==2?0.09:0.26);aF_=clamp((f.a-0.45)/max(fwidth(f.a),0.02)+0.5,0.0,1.0);if(aF_<0.5)discard;dc*=f.rgb*1.75;}
 else if(tF==5||tF==8){float pi_=tF==8?0.5:0.0;vec2 u=vFl.xy,a=vec2(0.5);vec4 f=lS(textureGrad(uFo,vec2(clamp(fract(u.x),0.02,0.98)*0.5,clamp(fract(u.y),0.01,0.99)*0.5+pi_),dFdx(u)*a,dFdy(u)*a));float e=smoothstep(0.3,0.6,f.a);vec3 c=tF==8?vec3(0.035,0.085,0.06):vec3(0.36);
  if(dF<9.0&&e<1.0){vec2 w=u.yx*1.13+vec2(0.37,0.21);vec4 g=lS(textureGrad(uFo,vec2(clamp(fract(w.x),0.02,0.98)*0.5,clamp(fract(w.y),0.01,0.99)*0.5+pi_),dFdx(u).yx*1.13*a,dFdy(u).yx*1.13*a));c=mix(c,g.rgb*1.25,smoothstep(0.3,0.6,g.a));}
  dc*=mix(c,f.rgb*1.9,e);}
 else if(tF>2){hF=altC(tF,vFl.xy);dc*=0.42+1.02*hF;if(tF==3){float mu=smoothstep(0.52,0.70,texture(uN,vec2(vFl.x*1.0,vFl.y*0.4+0.6)).a)*smoothstep(1.7,0.1,vFl.y);dc=mix(dc,vec3(0.11,0.19,0.045)*(0.6+0.8*hF),mu*0.75);}}
 if(tF>2&&tF<5&&dF<22.0){vec3 up=normalize((VIEW_MATRIX*vec4(0.0,1.0,0.0,0.0)).xyz),tx=normalize(cross(up,normal)+1e-4),ty=cross(normal,tx);float k=1.0-smoothstep(9.0,22.0,dF);normal=normalize(normal+k*(tx*(hF-altC(tF,vFl.xy+vec2(0.014,0.0)))+ty*(hF-altC(tF,vFl.xy+vec2(0.0,0.022))))*1.5);}
	vA=dc;NORMAL=normal;
#endif
	vH=dot(NORMAL,VIEW_MATRIX[1].xyz);vD=-VERTEX.z;
}
void light(){
	mediump vec3 e=vec3(0.0),sc=SOLN;mediump float nl=dot(NORMAL,LIGHT);
#if QL>0
	mediump float cs=max(-dot(VIEW,LIGHT),0.0);cs*=cs;
	e=vA*vec3(1.05,1.0,0.45)*sc*((0.05+0.30*cs)*max(smoothstep(1.05,1.5,vA.g/(vA.r+0.02)),smoothstep(0.30,0.45,vA.r-vA.b)));
#endif
#ifdef FOLHA
	{int tF=int(vFl.z+0.5);if(tF==1||tF==2||tF==9)e+=SOLN*(tF==9?vec3(1.0,0.72,0.42):vec3(0.62,1.0,0.42))*pow(max(dot(NORMAL,normalize(LIGHT+VIEW)),0.0),22.0)*0.036*ATTENUATION*step(0.0,nl);}
#endif
#ifdef MOITA
#if QL==2
	{float so=ATTENUATION*smoothstep(0.0,0.12,nl);if(vFo.x>0.0)e+=SOLN*vec3(0.95,1.0,0.80)*pow(max(dot(NORMAL,normalize(LIGHT+VIEW)),0.0),30.0)*0.06*so+mix(HOR,TOP,0.4)*pow(1.0-abs(dot(NORMAL,VIEW)),4.0)*0.05;
	if(vB>0.5)e+=mix(HOR,TOP,0.5+0.5*NORMAL.y)*(0.008+0.15*pow(1.0-NORMAL.z,2.5))*(NORMAL.y*0.5+0.6);}
#endif
	if(vB>0.5)e+=SOLN*(0.34*smoothstep(0.90,0.985,dot(NORMAL,normalize(LIGHT+vec3(-0.2,0.35,1.3)))));
#endif
	DIFFUSE_LIGHT=fecha(vA,e+vA*CBRA*vFg,nl,ATTENUATION,vH,vD,VNU);
}
