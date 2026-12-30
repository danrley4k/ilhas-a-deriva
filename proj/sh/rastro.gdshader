shader_type spatial;
render_mode unshaded,cull_disabled,depth_draw_never,blend_mix,shadows_disabled,fog_disabled,ambient_light_disabled,skip_vertex_transform;
#include "comum.gdshaderinc"
// a linha do tutorial no chão e o círculo no alvo (mSet, em jogo.js). UV e UV2.x: x, y e tipo. tipo 1 círculo, 2 facho; de -1 a 0 é a linha: x para o lado, y quanto falta até o alvo e -tipo o quanto aparece
uniform float uQs=1.0;
varying vec3 vU;varying float vD;
void vertex(){vU=vec3(UV,UV2.x);vec4 q=MODELVIEW_MATRIX*vec4(VERTEX,1.0);vD=-q.z;if(UV2.x<0.5)q.xyz*=1.0-min(0.5,0.7/length(q.xyz));VERTEX=q.xyz;}      // a linha chega 70 cm mais perto da câmera: o capim não a cobre, as árvores sim
float hs(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
void fragment(){const vec3 OU=vec3(1.0,0.36,0.008),CL=vec3(1.0,0.74,0.13),ES=vec3(0.115,0.028,0.004);vec2 p=vU.xy;vec3 c;float a;float uT=g_t;
	if(vU.z<0.5){// linha: a luz corre para o alvo, clara na frente e sumindo atrás
		float w=fwidth(p.x)*0.75+0.001,t=fract(p.y*0.42+uT*0.95),br=exp(-t*4.2)*smoothstep(0.0,0.03,t),l=max(0.034,w*0.95)*(1.0+0.45*br),d=abs(p.x)-l,f=smoothstep(w,-w,d),k=smoothstep(w,-w,d-max(0.018,w*0.8));
		c=mix(OU,CL,0.30+0.70*br);if(uQs>0.5)c=mix(c,vec3(1.0,0.96,0.78),br*0.75*smoothstep(0.0,-l,d));c=mix(ES,c,f);a=k*(0.80+0.20*br);
		if(uQs>0.5){float g=exp(-max(d,0.0)*(uQs>1.5?17.0:26.0))*(0.16+0.44*br)*smoothstep(0.20,0.12,abs(p.x));c=mix(OU*1.2,c,k);a=max(a,g);}
		if(uQs>1.5){float n=floor(p.y*2.6),e=fract(uT*0.6+hs(vec2(n,1.0)));vec2 q=vec2(p.x-(hs(vec2(n,3.0))-0.5)*0.24,(fract(p.y*2.6)-0.5)/2.6);float z=max(0.0,1.0-(abs(q.x)+abs(q.y))*30.0)+max(0.0,1.0-length(q)*60.0)*0.7;z*=sin(e*3.1416)*step(0.45,hs(vec2(n,5.0)));c=mix(c,vec3(1.0,0.98,0.86),clamp(z,0.0,1.0));a=max(a,z);}
		a*=-vU.z;}
	else if(vU.z<1.5){// círculo do alvo: aro com traços que giram, uma onda que abre e o miolo de luz
		float r=length(p),an=atan(p.y,p.x),w=fwidth(r)+0.004,t=fract(uT*0.55),tr=smoothstep(-0.12,0.12,sin(an*8.0-uT*1.6)+0.35),d1=abs(r-0.80)-0.072,d2=abs(r-0.60)-0.022,on=abs(r-mix(0.15,0.98,t))-0.022;
		float f=smoothstep(w,-w,d1)*tr,k=smoothstep(w,-w,d1-0.045)*smoothstep(-0.42,-0.12,sin(an*8.0-uT*1.6)+0.35);c=mix(ES,mix(OU,CL,0.35+0.35*sin(an*3.0+uT*2.0)),f);a=k*0.96;
		float s=smoothstep(w,-w,d2);c=mix(c,CL,s);a=max(a,s*0.85);float v=smoothstep(w,-w,on)*(1.0-t);c=mix(c,CL,v*step(a,0.5));a=max(a,v*0.9);
		float g=(uQs<0.5?0.16:0.30)*pow(max(0.0,1.0-r),1.3)*(0.8+0.2*sin(uT*3.0));c=mix(OU*1.1,c,step(g,a));a=max(a,g);}
	else{// facho de luz que sobe do alvo
		float y=p.y,u=p.x*6.2832,l=pow(max(0.0,1.0-y),1.7),s=0.60+0.40*sin(u*5.0+uT*0.9)*sin(u*3.0-uT*0.6);if(uQs>0.5)s*=0.72+0.42*smoothstep(0.25,1.0,sin(u*7.0+hs(vec2(floor(p.x*14.0),1.0))*6.0+y*2.0-uT*2.4));c=mix(OU,CL,0.45+0.4*(1.0-y));a=l*s*(uQs<0.5?0.42:0.60);
		if(uQs>1.5){vec2 q=vec2(p.x*18.0,y*5.0-uT*0.55),i=floor(q);vec2 b=fract(q)-vec2(0.25+0.5*hs(i),0.25+0.5*hs(i+9.0));float z=max(0.0,1.0-length(b*vec2(1.0,1.35))*7.0)*step(0.55,hs(i+3.0))*(1.0-y);c=mix(c,vec3(1.0,0.97,0.82),z);a=max(a,z*0.95);}}
	a*=smoothstep(90.0,60.0,vD);if(a<0.01)discard;ALBEDO=paraS(c);ALPHA=a;}
