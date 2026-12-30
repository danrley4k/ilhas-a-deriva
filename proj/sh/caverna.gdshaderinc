// a pedra da caverna (mPe, em public/caverna.js): a luz das tochas já vem pintada nos pontos (CUSTOM0: rgb a luz, a o brilho próprio) e a pessoa leva a dela (uPl).
// A cor final é a de tela, como no navegador: aqui não passa por fecha()
render_mode unshaded,cull_disabled,fog_disabled,ambient_light_disabled,shadows_disabled;
global uniform float g_t;
uniform vec3 uPl;uniform vec3 uPc=vec3(1.55,0.92,0.46);uniform vec2 uF=vec2(9.0,40.0);
const vec3 uFu=vec3(0.008,0.010,0.018);
varying vec3 vP;varying vec3 vN;varying vec3 vC;varying vec4 vL;
void vertex(){vC=COLOR.rgb*COLOR.rgb*1.3;vL=CUSTOM0;vN=(MODEL_MATRIX*vec4(NORMAL,0.0)).xyz;vP=(MODEL_MATRIX*vec4(VERTEX,1.0)).xyz;}
float h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);vec2 e=vec2(0.0,1.0);return mix(mix(mix(h3(i),h3(i+e.yxx),f.x),mix(h3(i+e.xyx),h3(i+e.yyx),f.x),f.y),mix(mix(h3(i+e.xxy),h3(i+e.yxy),f.x),mix(h3(i+e.xyy),h3(i+e.yyy),f.x),f.y),f.z);}
void fragment(){
	vec3 n=normalize(vN),b=vC,d=uPl-vP;float L=length(d),r=0.5,dc=distance(vP,CAMERA_POSITION_WORLD),br=step(0.01,vL.a);d/=L;
#if NV>0
	vec3 g=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(g,n)<0.0)g=-g;n=normalize(mix(n,g,0.60*(1.0-br)));r=n3(vP*1.45);b*=mix(0.74+0.52*r,1.0,br);
#endif
#if NV>1
	float p=(1.0-smoothstep(10.0,26.0,dc))*(1.0-br);float a=n3(vP*5.1);b*=1.0+(a-0.5)*0.5*p;b*=1.0-0.16*p*smoothstep(0.55,0.9,sin(vP.y*4.3+r*6.0));n=normalize(n+(vec3(a,n3(vP*5.1+vec3(9.0,1.0,4.0)),n3(vP*5.1+vec3(3.0,17.0,8.0)))-0.5)*0.75*p);
#endif
	float at=1.0-smoothstep(1.0,15.0,L);at*=at*(0.55+0.45*at);float fl=0.90+0.06*sin(g_t*8.3+vP.x*0.6)+0.05*sin(g_t*13.1+vP.z*0.5);
	vec3 c=b*(vec3(0.034,0.042,0.070)*(0.70+0.30*n.y)+vL.rgb*fl+uPc*(0.26+0.74*max(dot(n,d),0.0))*at)+b*vL.a;
#if NV>1
	c+=uPc*pow(max(dot(n,normalize(normalize(CAMERA_POSITION_WORLD-vP)+d)),0.0),30.0)*at*0.16*r*(1.0-br);
#endif
	c=mix(c,uFu,smoothstep(uF.x,uF.y,dc));ALBEDO=pow(vec3(1.0)-exp(-c*1.9),vec3(0.4545));}
