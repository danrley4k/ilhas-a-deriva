shader_type spatial;
render_mode unshaded,cull_disabled,shadows_disabled,fog_disabled,ambient_light_disabled;
#include "comum.gdshaderinc"
uniform sampler2D uN:repeat_enable,filter_linear_mipmap;
varying vec4 vL;varying vec2 vC;varying vec3 vP;varying float vF;
vec3 brasa(float k){vec3 c=mix(vec3(0.022,0.016,0.018),vec3(0.20,0.012,0.004),smoothstep(0.10,0.34,k));c=mix(c,vec3(0.86,0.10,0.006),smoothstep(0.30,0.56,k));c=mix(c,vec3(1.0,0.40,0.03),smoothstep(0.54,0.78,k));return mix(c,vec3(1.0,0.86,0.42),smoothstep(0.76,1.08,k));}
void vertex(){vL=CUSTOM0;vC=VERTEX.xz;vF=0.0;if(vL.z<0.5)VERTEX.y+=max(1.0-vL.x*vL.x,0.0)*0.05*sin(vL.y*1.25-g_t*1.9+vL.x*1.7);vP=(MODEL_MATRIX*vec4(VERTEX,1.0)).xyz;}
void fragment(){float lago=step(0.5,vL.z),t=g_t,q=abs(vL.x);vec2 m=mix(vec2(vL.x*1.75,vL.y),vC,lago),dir=mix(vec2(0.0,1.0),vC/(length(vC)+2.4)*1.3+vec2(0.25,-0.15),lago);
	float esc=mix(1.0/17.0,1.0/27.0,lago),vel=mix(max(1.0-vL.x*vL.x,0.0),1.0,lago);vec2 st=(m-dir*(1.0-lago)*t*0.75)*esc;
	float f0=fract(t*0.21),f1=fract(f0+0.5),an=mix(2.6,1.5,lago)*esc;vec4 n=mix(texture(uN,st-dir*vel*f0*an),texture(uN,st+vec2(0.37,0.21)-dir*vel*f1*an),abs(1.0-2.0*f0));
	float gr=texture(uN,st*mix(0.27,1.15,lago)+vec2(0.1,-t*0.004)).a;
	float ra=smoothstep(0.22,0.95,n.b),miolo=lago>0.5?smoothstep(0.34,0.86,0.47-0.28*vL.x+(gr-0.5)*1.9):smoothstep(0.34,0.98,max(1.0-vL.x*vL.x,0.0)*vL.w*0.95+(gr-0.5)*1.0);
	float k=mix(ra*(0.50+0.42*vL.w*(1.0-0.4*q)),0.60+0.34*n.r+0.16*ra,miolo);
	k*=0.95+0.05*sin(t*1.7+vL.y*0.4)+0.05*sin(t*4.3+vP.x*1.3);
	if(lago>0.5)k=max(k,smoothstep(0.80,0.99,vL.x+(n.g-0.5)*0.22)*0.92);else k*=1.0-smoothstep(0.74,1.08,q+(n.r-0.5)*0.42);
	vec3 c=brasa(k);c+=vec3(0.046,0.034,0.032)*(0.15+n.r*1.1)*(1.0-smoothstep(0.1,0.4,k));ALBEDO=paraS(mix(c,HOR,smoothstep(FOGD.x,FOGD.y,distance(CAMERA_POSITION_WORLD,vP))));}
