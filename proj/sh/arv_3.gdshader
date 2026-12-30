shader_type spatial;
render_mode ambient_light_disabled,fog_disabled,specular_disabled,skip_vertex_transform,cull_disabled;
// as árvores da Ultra. COLOR.a: o tipo (0 tronco, 1 talo, 2 folha, 3 folha seca, 4 miolo). CUSTOM0: x ao longo do galho, y da base à ponta da folha, z a fase, w quanto a luz chega ali
#include "comum.gdshaderinc"
global uniform vec4 g_rj;global uniform vec4 g_vt;
uniform sampler2D uN:repeat_enable,filter_linear_mipmap;uniform sampler2D uCa:repeat_enable,filter_linear_mipmap_anisotropic;
// cen: onde fica o meio da copa. mole: quanto a copa balança. brilho: a cera da folha
uniform vec3 cen=vec3(1.24,5.6,0.0);uniform float mole=1.0;uniform float brilho=1.0;
varying mediump vec3 vC;varying mediump float vH;varying float vD;varying mediump vec3 vA;varying mediump float vFg;VARNU 
varying mediump vec4 vK;varying float vT;varying vec2 vU;varying mediump float vCe;
float rajF(vec2 p){float q=dot(p,g_rj.xy)-g_rj.z;return g_rj.w*smoothstep(7.0,0.0,q)*smoothstep(-48.0,-5.0,q);}
void vertex(){
	vec3 p=VERTEX,im=MODEL_MATRIX[3].xyz,m0=MODEL_MATRIX[0].xyz,m2=MODEL_MATRIX[2].xyz;float im2=1.0/dot(m0,m0),fz=im.x*0.21+im.z*0.17,rj=g_rj.w>0.01?rajF(im.xz):0.0;vK=CUSTOM0;vT=COLOR.a*4.0;
	// o vento anda pela ilha em ondas: a copa inteira cede, cada galho sobe e desce no seu tempo, e a ponta da folha treme
	float on=0.55+0.45*sin(dot(im.xz,g_vt.xy)*0.10-g_t*0.62),fo=(0.35+0.65*on)*mole+rj*2.2;vec2 ve=vec2(dot(m0.xz,g_vt.xy),dot(m2.xz,g_vt.xy))*im2;
	if(vT>0.5){vec3 d=p-cen;float u=vK.x,f=vK.z*6.283+fz*3.0,ho=length(d.xz)+0.001;vec2 r=d.xz/ho;float u2=u*u;
		p.y+=u2*(0.13*sin(g_t*1.25+f)+0.06*sin(g_t*2.6+f*1.7))*fo;p.xz+=vec2(-r.y,r.x)*u2*(0.10*sin(g_t*0.95+f*1.3)+0.05*sin(g_t*2.1+f))*fo;
		p.xz+=ve*u2*0.16*fo;p.y-=u2*0.05*fo*max(dot(r,normalize(ve+1e-4)),0.0);
		if(vK.y>0.0){float t2=vK.y*vK.y,w=f*5.0+u*31.0+dot(VERTEX,vec3(7.1,5.3,6.7));p+=NORMAL*t2*(0.030*sin(g_t*5.1+w)+0.016*sin(g_t*9.3+w*1.7))*(0.4+fo);p.xz+=ve*t2*0.05*fo;}}
	float am=max(p.y-0.4,0.0);am=am*am*0.0045+am*0.008;p.x+=sin(g_t*1.4+fz)*am;p.z+=cos(g_t*1.1+fz*1.3)*am*0.7;
	if(rj>0.01){vec3 v=vec3(g_rj.x,0.0,g_rj.y)*rj*am*(6.5+1.5*sin(g_t*5.3+fz*3.0));p.xz+=vec2(dot(m0,v),dot(m2,v))*im2;p.y-=rj*rj*am*1.1;}
	vC=COLOR.rgb*COLOR.rgb*1.3;vU=UV;PONU(p)vFg=0.0;if(g_bra.w>0.0)vFg=fogo_((MODEL_MATRIX*vec4(p,1.0)).xyz,(MODEL_MATRIX*vec4(NORMAL,0.0)).xyz);
	vCe=clamp((p.y-cen.y)*0.35+0.6,0.0,1.0);
	VERTEX=(VIEW_MATRIX*(MODEL_MATRIX*vec4(p,1.0))).xyz;NORMAL=normalize((VIEW_MATRIX*(MODEL_MATRIX*vec4(NORMAL,0.0))).xyz);}
void fragment(){TROCA_CORTE
	ALBEDO=vec3(1.0);ROUGHNESS=1.0;SPECULAR=0.0;vec3 n=normalize(NORMAL),dc=vC;float d=length(VERTEX),pt=1.0-smoothstep(6.0,30.0,d);
	if(vT<0.5){// casca: cor, risco e cicatriz da folha caída; o relevo sai da altura guardada no a
		vec4 c=texture(uCa,vec2(vU.x,vU.y*0.5));dc*=c.rgb*c.rgb*2.6;if(pt>0.0){float e=0.004;float hx=texture(uCa,vec2(vU.x+e,vU.y*0.5)).a-c.a,hy=texture(uCa,vec2(vU.x,vU.y*0.5+e)).a-c.a;vec3 up=(VIEW_MATRIX*vec4(0.0,1.0,0.0,0.0)).xyz,tx=normalize(cross(up,n)+1e-4),ty=cross(n,tx);n=normalize(n-(tx*hx+ty*hy)*3.2*pt);}
		float mu=smoothstep(0.55,0.78,texture(uN,vec2(vU.x*1.0,vU.y*0.35+0.6)).a)*smoothstep(1.6,0.1,vU.y);dc=mix(dc,vec3(0.10,0.15,0.05),mu*0.55);}
	else{if(vT>1.5&&!FRONT_FACING)n=-n;
		if(vT<3.5&&vT>1.5){float x=abs(vU.x-0.5)*2.0;// a nervura clara no meio e a beirada mais escura
			dc*=1.0+pt*(0.30*smoothstep(0.22,0.0,x)-0.16*smoothstep(0.55,1.0,x))+(texture(uN,vec2(vK.z*7.0+vU.x*0.1,vK.y*0.4+vK.x*3.0)).a-0.5)*0.35*pt;}}
	vA=dc*mix(0.42,1.0,vK.w);NORMAL=n;vH=dot(n,VIEW_MATRIX[1].xyz);vD=-VERTEX.z;}
void light(){float nl=dot(NORMAL,LIGHT);vec3 e=vec3(0.0);float at=ATTENUATION;
	if(vT>1.5&&vT<2.5){// a luz atravessa a folha: por trás ela acende em verde-amarelo, mais ainda quando se olha para o sol
		float cs=max(-dot(VIEW,LIGHT),0.0);cs*=cs;float tr=max(-nl,0.0)*0.42+0.08*(1.0-abs(nl))+cs*cs*0.50;e=vA*vec3(1.35,1.25,0.30)*SOLN*RPI*tr*(0.25+0.75*at)*mix(0.35,1.0,vK.w);
		float h=max(dot(NORMAL,normalize(LIGHT+VIEW)),0.0);e+=SOLN*(pow(h,34.0)*0.085+pow(h,9.0)*0.012)*at*step(0.0,nl)*brilho*vK.w;
		nl=nl*0.74+0.10;}
	else if(vT>2.5&&vT<3.5){e=vA*vec3(1.2,1.0,0.7)*SOLN*RPI*max(-nl,0.0)*0.35*at;}
	else if(vT>3.5){float h=max(dot(NORMAL,normalize(LIGHT+VIEW)),0.0);e=SOLN*pow(h,40.0)*0.05*at*step(0.0,nl);}
	DIFFUSE_LIGHT=fecha(vA,e+vA*CBRA*vFg,nl,at,vH,vD,VNU);}
