// o chão cuida do próprio molhado (mais embaixo): não leva o da luz comum
#define SECO
#include "comum.gdshaderinc"
#include "mar_comum.gdshaderinc"
#if QL==2
#define FM (g_nu.z>0.0?smoothstep(-0.50,-0.15,vY):1.0)
#else
#define FM 1.0
#endif
uniform float lr_=20.0;uniform sampler2D uN:repeat_enable,filter_linear_mipmap;uniform sampler2D uCh:repeat_enable,filter_linear_mipmap;
varying mediump vec4 vV;varying mediump vec3 vC;varying float vQ;varying vec2 vG;varying float vY;varying float vFq;
varying mediump vec3 vA;varying mediump vec3 vE;varying mediump float vH;varying float vD;
varying mediump float vFg;VARNU 
#if QL==2
uniform highp sampler3D uS:repeat_enable,filter_linear_mipmap;varying vec2 vWx;varying vec2 vSe;
#include "espuma.gdshaderinc"
#endif
#ifdef CAVA
uniform sampler2D uTe:repeat_enable,filter_linear_mipmap;varying vec4 vCa;varying mediump vec3 vOr;varying float vAl;
#endif
void vertex(){vC=COLOR.rgb*COLOR.rgb*1.3;vQ=COLOR.a*3.0;vV=CUSTOM0;vG=VERTEX.xz;vec3 w=(MODEL_MATRIX*vec4(VERTEX,1.0)).xyz;vY=w.y;vFq=fasQ(w.xz);
#ifdef CAVA
	vCa=CUSTOM1;vOr=CUSTOM2.xyz;vAl=VERTEX.y;vY+=vCa.x;
#endif
#if QL==2
	vWx=w.xz;{vec2 n_=(MODEL_MATRIX*vec4(NORMAL,0.0)).xz;vSe=n_/max(length(n_),0.02);}
#endif
	vFg=0.0;if(g_bra.w>0.0)vFg=fogo_((MODEL_MATRIX*vec4(VERTEX,1.0)).xyz,(MODEL_MATRIX*vec4(NORMAL,0.0)).xyz);}
void fragment(){
#ifdef ESP
	if(vY<-0.12)discard;
#endif
	ALBEDO=vec3(1.0);ROUGHNESS=1.0;SPECULAR=0.0;vec3 n0_=NORMAL;
#ifndef SEM_NUVEM
	vNu=0.0;
#endif
	mediump float mo=0.0;float uT=g_t;mediump vec3 dc=vC;
	float ds=length(VERTEX);
#if QL==0 && BIO==2
	mediump vec4 tC=texture(uN,vG*0.16);
#else
	mediump vec4 tC=texture(uCh,vG*0.37);
#endif
#if QL>0
	mediump vec4 gr=texture(uN,vG/21.0);
#endif
#if QL==2
	{vec2 u2=vec2(vG.x*0.8+vG.y*0.6,vG.y*0.8-vG.x*0.6)*0.21+0.37;tC=mix(tC,texture(uCh,u2),smoothstep(0.40,0.62,gr.r*0.6+gr.g*0.4));}
#endif
#if BIO==0
	mediump float wG=smoothstep(0.22,0.74,vV.a*1.10-0.05+(tC.a-0.5)*0.50);
	mediump vec3 gc=vV.rgb*vV.rgb*(0.60+0.70*tC.r);gc*=mix(vec3(0.96,1.0,1.02),vec3(1.12,1.02,0.80),clamp(tC.g*1.5-0.35,0.0,1.0));
#if QL>0
	gc*=0.82+0.30*gr.a;gc=mix(gc,gc*vec3(1.14,0.98,0.76),smoothstep(0.35,0.80,gr.g)*0.35);
#endif
#if QL==2
	gc*=0.80+0.34*tC.r;
#endif
	mediump vec3 ar=dc*(0.84+0.30*tC.b)*(1.0-0.16*smoothstep(0.02,0.40,vV.a)*(1.0-wG));
#if QL>0
	ar*=0.93+0.14*gr.r;
#endif
	dc=mix(ar,gc,wG);
#elif BIO==1
	mediump float wG=0.0;dc*=mix(vec3(0.80,0.88,0.98),vec3(1.06,1.05,1.03),
#if QL>0
	smoothstep(0.22,0.72,tC.b*0.7+gr.a*0.3));
#else
	smoothstep(0.22,0.72,tC.b));
#endif
#else
	mediump float wG=0.0;
#if QL>0
	{float ra=texture(uN,vG*0.16+gr.rg*0.05).b;dc*=(0.62+0.50*tC.b+0.30*gr.a)*(1.0-0.42*smoothstep(0.18,0.90,ra));}
#else
	dc*=(0.74+0.52*tC.a)*(1.0-0.42*smoothstep(0.18,0.90,tC.b));
#endif
#endif
	mediump float lam=0.0;if(vY<0.62&&vY>-0.5){float fo;vec4 qb=quebra(vFq,uT,fo);vec4 rn=texture(uN,vG*0.105);float ry=(rn.a-0.5)*0.13+(rn.r-0.5)*0.05,y=vY+ry,h=qb.x-y;
#if QL==2
		vec4 nb=vec4(0.5);if(g_nu.z>0.0){nb=texture(uN,vWx*0.13+0.2);y=vY+beira(nb);h=qb.x-y;}
#endif
#if BIO==1
		mo=smoothstep(0.035,-0.035,y-qb.z)*FM;dc*=mix(vec3(1.0),vec3(0.80,0.88,0.94),mo);
#else
		mo=smoothstep(0.035,-0.035,y-qb.z)*(1.0-wG)*FM;dc*=mix(vec3(1.0),vec3(0.64,0.61,0.60),mo);
#endif
		lam=smoothstep(0.0,0.035,h);float so=1.0-qb.w;
		mediump float bA=step(-0.35,vY);
#if QL==2
		if(g_nu.z>0.0)lam=0.0;      // Ultra: a água vai até o fim da subida (mar_3), e a areia só fica molhada
#endif
#if QL==2
		mediump float re=texture(uN,vG*0.42+vec2(0.0,uT*0.02)).b*0.62+texture(uN,vG*0.17).b*0.55;
#elif QL==1
		mediump float re=texture(uN,vG*0.36+vec2(0.0,uT*0.02)).b*0.80+rn.b*0.36;
#else
		mediump float re=texture(uN,vG*0.31+vec2(0.0,uT*0.02)).b*1.12;
#endif
		float bo=smoothstep(-0.004,0.008,h)*smoothstep(0.10,0.03,h);
		dc*=mix(vec3(1.0),vec3(0.74,0.96,0.97),lam);
		mediump float es=clamp(bo*(0.50+0.75*re)*(0.35+0.65*so)+lam*smoothstep(0.50-0.22*so,0.84,re+0.10*so)*so*so*0.95+smoothstep(0.022,0.004,abs(y-qb.z+0.012))*step(0.2,qb.w)*smoothstep(0.34,0.60,re)*so*0.6,0.0,1.0)*bA;
#if QL==2
		// Ultra: a espuma que ficou na areia depois que a água voltou. É a mesma do mar, no mesmo desenho, parada onde a água deixou
		if(g_nu.z>0.0)es=h<0.02?espu(vWx+vSe*qb.z*2.0,espuP(vFq,fo,-y),ds).x*smoothstep(0.02,-0.01,h)*0.92:0.0;
#endif
		dc=mix(dc,vec3(0.90,0.94,0.94),es);lam*=1.0-es;mo*=1.0-es;}
#if QL==2
	if(g_nu.z>0.0){
		// Ultra: a luz que as ondas juntam no fundo (ondas.gd) e a sombra das nuvens de verdade (nuvens.gd)
		vNu=nuvem_(vWx);
		if(vY<0.05){float ca=texture(uS,vec3(vG/6.5,g_t*0.24)).a*0.62+texture(uS,vec3(vG.yx/4.1+0.3,g_t*0.302)).a*0.38;dc*=0.80+ca*4.2*(1.0-0.9*vNu)*smoothstep(0.05,-0.45,vY)*smoothstep(-6.5,-0.8,vY)+0.20*smoothstep(-0.6,0.05,vY);}
	}else{
	if(vY<0.1){float ca=min(texture(uN,vG*0.1476+uT*vec2(0.021,0.013)).b,texture(uN,vG*0.1238-uT*vec2(0.017,0.024)).b);dc*=1.0+ca*2.6*smoothstep(0.1,-0.35,vY)*smoothstep(-5.0,-0.8,vY);}
	dc*=1.0-0.20*smoothstep(0.48,0.72,texture(uN,vG*0.0105+uT*0.0021).a);
	}
	if(ds<30.0&&min(dc.r,dc.b)>(BIO==1?0.55:0.42)&&wG<0.5){vec4 g3=texture(uN,vG*0.81+VIEW.xy*0.35);dc+=smoothstep(0.88,0.98,g3.r*0.5+g3.g*0.5)*(1.0-smoothstep(9.0,30.0,ds))*(BIO==1?1.6:0.5);}
#ifdef CAVA
#include "cava.gdshaderinc"
#endif
	if(ds<lr_){float e=0.006+ds*0.0006,k=1.0-smoothstep(lr_*0.43,lr_,ds);vec2 uC_=vG*0.37;vec4 tx=texture(uCh,uC_+vec2(e,0.0)),ty=texture(uCh,uC_+vec2(0.0,e)),t0=texture(uCh,uC_);vec2 g=vec2(mix(tx.b*0.55,tx.r*0.9,wG),mix(ty.b*0.55,ty.r*0.9,wG))-mix(t0.b*0.55,t0.r*0.9,wG);NORMAL=normalize(NORMAL-(VIEW_MATRIX*vec4(g.x,0.0,g.y,0.0)).xyz*k*(BIO==1?0.5:0.75));}
#endif
#ifdef CAVA
#if QL<2
#include "cava.gdshaderinc"
#endif
#endif
	vec3 up=VIEW_MATRIX[1].xyz;vE=vec3(0.0);vH=dot(NORMAL,up);vD=-VERTEX.z;
#if BIO!=1
	// chão molhado: a areia e a terra escurecem mais que a grama. Da Média para cima, poças rasas no que é plano, que refletem o céu e abrem anéis com os pingos
	// g_tmp.w: a água que ainda resta nas poças da ilha em que se está (clima.gd)
	mediump float mP=max(g_mol.x,g_tmp.w);
	if(mP>0.004){mediump float w=g_mol.x*(1.0-mo);dc*=mix(vec3(1.0),mix(vec3(0.60,0.565,0.55),vec3(0.74,0.76,0.78),wG),w);
#if QL>0
		mediump float po=0.0,pl=smoothstep(0.972,0.992,dot(normalize(n0_),up))*smoothstep(0.40,0.60,vY)*(1.0-smoothstep(38.0,60.0,ds));
		if(pl>0.001){float z=texture(uN,vec2(vG.x*0.8+vG.y*0.6,vG.y*0.8-vG.x*0.6)*0.041+0.21+(texture(uN,vG*0.019+0.6).rg-0.5)*0.13).a+(texture(uN,vG*0.21).a-0.5)*0.07+(gr.g-0.5)*0.06-(1.0-wG)*0.05;po=smoothstep(0.0,0.06,mP*0.335-z)*pl;}
		if(po>0.003){vec3 nw=up,an=vec3(0.0);
#if QL==2
			if(g_tmp.z>0.02&&ds<22.0){an=(anelC(vG*3.1,uT*1.6)+anelC(vG*4.3+7.7,uT*1.9))*g_tmp.z*(1.0-smoothstep(12.0,22.0,ds));nw=normalize(up+(VIEW_MATRIX*vec4(an.x,0.0,an.y,0.0)).xyz*0.55);}
#else
			if(g_tmp.z>0.02&&ds<14.0)an=anelC(vG*3.1,uT*1.6)*g_tmp.z*(1.0-smoothstep(8.0,14.0,ds));
#endif
			float f=1.0-max(dot(nw,VIEW),0.0);f*=f;f=0.16+0.84*f*f;vec3 rf=reflect(-VIEW,nw);dc*=1.0-po*(0.42+0.35*f);vE+=(mix(HOR,TOP,clamp(dot(rf,up)*1.5,0.0,1.0))*f*0.80+HOR*an.z*0.16)*po;}
#if QL==2
		{float f=1.0-max(dot(NORMAL,VIEW),0.0);f*=f;vE+=mix(HOR,TOP,0.35)*w*(0.02+0.30*f*f)*mix(1.0,0.35,wG)*(1.0-po);}
#endif
#else
		if(g_tmp.w>0.004&&ds<42.0){mediump float po=smoothstep(0.0,0.05,g_tmp.w*0.335-texture(uN,vec2(vG.x*0.8+vG.y*0.6,vG.y*0.8-vG.x*0.6)*0.041+0.21).a)*smoothstep(0.972,0.992,dot(normalize(n0_),up))*smoothstep(0.40,0.60,vY)*(1.0-smoothstep(28.0,42.0,ds));dc*=1.0-po*0.62;vE+=HOR*0.26*po;}
#endif
	}
#endif
#if BIO==2
	if(vQ>0.01)vE+=vec3(1.0,0.17,0.02)*pow(vQ,3.2)*0.42*(0.86+0.14*sin(uT*1.9+vG.x*0.52+vG.y*0.33));
#endif
#if QL>0
	if(mo>0.02){vec3 rf=reflect(-VIEW,NORMAL);vE+=mix(HOR,TOP,clamp(dot(rf,up)*1.3,0.0,1.0))*(pow(1.0-max(dot(NORMAL,VIEW),0.0),3.0)*mo*(BIO==2?0.16:QL==2?0.55:0.40)+lam*(0.06+0.5*pow(1.0-max(dot(up,VIEW),0.0),4.0)));}
#endif
	vA=dc;
}
void light(){DIFFUSE_LIGHT=fecha(vA,vE+vA*CBRA*vFg,dot(NORMAL,LIGHT),ATTENUATION,vH,vD,VNU);}
