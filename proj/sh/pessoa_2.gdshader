shader_type spatial;
render_mode ambient_light_disabled,fog_disabled,specular_disabled;
#include "comum.gdshaderinc"
varying mediump vec3 vC;varying mediump float vH;varying float vD;varying mediump vec3 vE;
uniform sampler2D uN:repeat_enable,filter_linear_mipmap;varying vec3 vGr;varying float vTp;varying vec3 vA;
// a peça de cada ponto (pele, cabelo, camisa, calça, lenço, chapéu, boca, rosto) vem no alfa da cor, e as cores desta pessoa em pal
uniform vec3 pal[9];
#include "brilho.gdshaderinc"
// quem saiu da água: quanto está molhado e até que altura
uniform vec2 mo=vec2(0.0);
varying mediump float vFg;VARNU 
void vertex(){int tg_=int(COLOR.a*15.9375+0.5);vBr=tg_==9?mel:tg_==10?-1.0:0.0;vW=VERTEX.z+VERTEX.y*0.4;vC=tg_>0&&tg_<9?min(pal[tg_]*(COLOR.r*1.5),vec3(1.0)):COLOR.rgb*COLOR.rgb*1.3;vC=tinge_mel(vC,vBr);
	// molhado: o cabelo e a roupa escurecem
	float mp_=max(g_mol.x,mo.x*(1.0-smoothstep(mo.y-0.07,mo.y+0.07,VERTEX.y)));if(mp_>0.004&&tg_>=2&&tg_<=6)vC*=1.0-(tg_==2?0.38:0.36)*mp_;vGr=CUSTOM0.xyz;vTp=CUSTOM0.w;PONU(VERTEX)vFg=0.0;if(g_bra.w>0.0)vFg=fogo_((MODEL_MATRIX*vec4(VERTEX,1.0)).xyz,(MODEL_MATRIX*vec4(NORMAL,0.0)).xyz);}
void fragment(){ALBEDO=vec3(1.0);ROUGHNESS=1.0;SPECULAR=0.0;vH=dot(NORMAL,VIEW_MATRIX[1].xyz);vD=-VERTEX.z;vec3 dc=vC;
 float dP=length(VERTEX),lP=1.0-smoothstep(7.0,30.0,dP),pP=1.0-smoothstep(1.3,4.2,dP);int tP=int(vTp+0.5);
 if(lP>0.01){float an=atan(vGr.x,vGr.z+0.004);
  if(tP>2&&tP<6||tP==13||tP==17){vec2 u=vec2((vGr.x+vGr.z*0.8)*1.5,vGr.y*2.7+vGr.x*0.9);float f=texture(uN,u).a,f2=texture(uN,u*1.9+0.3).a;dc*=1.0+lP*((f-0.5)*0.42-0.05*(1.0-smoothstep(0.0,0.13,abs(f-0.52)))+(f2-0.5)*0.16)+pP*0.05*sin(vGr.y*430.0)*sin((vGr.x+vGr.z)*430.0);}
  else if(tP==2){float f=texture(uN,vec2(an*0.95,vGr.y*0.22)).r*0.6+texture(uN,vec2(an*2.7+0.3,vGr.y*0.4)).r*0.4;dc*=1.0+lP*(f-0.5)*0.72;}
  else if(tP==6){float r=length(vGr.xz)+vGr.y;dc*=1.0+lP*(1.0-smoothstep(4.0,11.0,dP))*(0.09*sin(r*300.0)+0.05*sin(an*70.0)*sin(r*150.0))+lP*(texture(uN,vec2(an*0.6,r)).a-0.5)*0.16;}
  else if(tP==9){float f=texture(uN,vec2(vGr.z*2.3+vGr.x*5.0,vGr.y*4.1)).a,g=texture(uN,vec2(vGr.z*11.0,vGr.y*1.7)).r;dc*=1.0+lP*((f-0.5)*0.34+(g-0.5)*0.22);}
  else if(tP==10){float f=texture(uN,vec2(vGr.z*0.55,(vGr.y+vGr.x)*9.0)).r,g=texture(uN,vec2(vGr.z*1.9,(vGr.y-vGr.x)*17.0)).a;dc*=1.0+lP*((f-0.5)*0.62+(g-0.5)*0.30);}
  else if(tP==12||tP==16){vec2 u=vec2(vGr.x+vGr.z*0.8,vGr.y);float f=texture(uN,u*4.3).a,g=texture(uN,u*1.1+0.3).a,h=texture(uN,u*11.0).r;dc*=1.0+lP*((f-0.5)*0.30+(g-0.5)*0.34+pP*(h-0.5)*0.22);}
  else if(tP==14){float f=texture(uN,vec2(vGr.x*3.1+vGr.z*2.3,vGr.y*3.7)).a,g=0.5+0.5*sin((vGr.y*2.0+f*0.5)*62.0+vGr.x*25.0);dc*=1.0+lP*((f-0.5)*0.45+pP*(g-0.5)*0.16);}
  else if(tP==0||tP==11)dc*=1.0+lP*(texture(uN,vec2(vGr.x+vGr.z*0.7,vGr.y)*2.2).a-0.5)*0.3;}
	vA=dc;
	float b=1.0-max(dot(NORMAL,VIEW),0.0);b*=b*b;vE=vA*g_nev.z+HOR*g_nev.w*b*(0.35+0.65*max(NORMAL.y,0.0));if(vBr>0.4||vBr<-0.5)vE+=luz_mel(vA,vBr,vW,1.0-max(dot(NORMAL,VIEW),0.0),TIME);}
void light(){int tP=int(vTp+0.5);vec3 e=vE;float nl=dot(NORMAL,LIGHT);
	if(tP==1||tP==7||tP==8)e+=vA*vec3(0.046,0.022,0.013)*SOLN*smoothstep(-0.35,0.02,nl)*smoothstep(0.42,0.04,nl);
	else if(tP==9){vec3 h=normalize(LIGHT+VIEW);float s=max(dot(NORMAL,h),0.0),f=1.0-max(dot(NORMAL,VIEW),0.0);e+=SOLN*(pow(s,46.0)*0.85+pow(s,9.0)*0.10)*smoothstep(0.0,0.2,nl)*vA+SOLN*vec3(0.10,0.14,0.17)*(f*f*f+0.12*max(NORMAL.y,0.0));}
	else if(tP==2){vec3 h=normalize(LIGHT+VIEW),t=normalize(VIEW_MATRIX[1].xyz+NORMAL*(texture(uN,vec2(atan(vGr.x,vGr.z)*2.1,0.3)).r-0.5)*0.7);float th=dot(t,h);e+=(vA*0.5+0.04)*SOLN*pow(max(0.0,1.0-th*th),26.0)*0.22*smoothstep(-0.1,0.4,nl)*(1.0-smoothstep(7.0,30.0,vD));}
	DIFFUSE_LIGHT=fecha(vA,e+vA*CBRA*vFg,nl,ATTENUATION,vH,vD,VNU);}
