shader_type spatial;
render_mode unshaded,cull_disabled,depth_draw_never,blend_mix,shadows_disabled,fog_disabled,ambient_light_disabled,skip_vertex_transform;
#include "comum.gdshaderinc"
uniform sampler2D uN:repeat_enable,filter_linear_mipmap;uniform sampler2D uTN:repeat_disable,filter_linear_mipmap;uniform vec3 pos;
varying vec2 vT;varying vec2 vQ;varying vec3 vS;varying float vH;varying float vG;varying float vX;
void vertex(){vec4 aN=COLOR;vec4 aK=INSTANCE_CUSTOM;vec3 c=aN.xyz+pos,cp=CAMERA_POSITION_WORLD,f=normalize(cp-c),r=normalize(cross(vec3(0.0,1.0,0.0),f)),u=normalize(cross(f,r));vec2 q0=vec2(VERTEX.x,VERTEX.z);vec3 w=c+(r*q0.x+u*q0.y*aK.z*1.15)*aN.w*(1.0+g_mol.w*0.75);
	vec2 q=q0*0.5+0.5;vX=aK.y;if(aK.y<0.0)q.x=1.0-q.x;vQ=q;vT=(vec2(mod(aK.x,4.0),floor(aK.x/4.0))+q)/vec2(4.0,2.0);vS=vec3(dot(SOL,r),dot(SOL,u),dot(SOL,f));vec3 nd=normalize(w-cp);vH=max(dot(nd,SOL),0.0);vG=smoothstep(0.0,0.11,nd.y);VERTEX=(VIEW_MATRIX*vec4(w,1.0)).xyz;}
void fragment(){vec4 t=texture(uTN,vT);vec2 bq=smoothstep(vec2(0.0),vec2(0.03),vQ)*smoothstep(vec2(1.0),vec2(0.97),vQ);t.a*=bq.x*bq.y;vec4 e=texture(uN,vQ*vec2(0.30,0.17)+vec2(g_t*0.0011,vX*0.3));t.a*=smoothstep(0.0,0.42,t.a+(e.a-0.5)*0.75+(e.r-0.5)*0.22);
	if(t.a<0.012)discard;vec3 n=vec3(t.rg*2.0-1.0,0.0);n.x*=vX;n.z=sqrt(max(0.0,1.0-dot(n.xy,n.xy)));
	float l=dot(n,vS)*0.5+0.5;l=l*l;l=mix(l,1.0,t.b*0.30);
	float dia=smoothstep(0.05,0.7,g_luz.x);
	vec3 so=mix(mix(TOP,HOR,0.38+0.24*dia),vec3(0.80,0.86,0.93),0.42*dia)*mix(0.55,0.86,dia)*(0.74+0.26*t.b),cl=mix(SOLU*mix(0.35,1.12,dia)+HOR*0.22,vec3(1.0,0.995,0.98),0.52*dia),c=mix(so,cl,smoothstep(0.10,0.80,l)*(0.45+0.55*smoothstep(0.0,0.75,t.b)));
	c+=SOLU*pow(vH,7.0)*(0.22+0.75*(1.0-smoothstep(0.15,0.85,t.a)))*mix(0.35,0.8,dia);
	if(g_luz.y>0.01){float ba=clamp(l*0.80+vH*vH*0.55+(t.b-0.5)*0.30,0.0,1.0);c=mix(c,mix(vec3(0.36,0.27,0.48),mix(vec3(0.98,0.40,0.32),vec3(1.22,0.78,0.44),smoothstep(0.55,1.0,ba)),smoothstep(0.12,0.72,ba))*mix(0.45,1.0,smoothstep(0.25,0.62,g_luz.x)),g_luz.y*0.76*smoothstep(0.16,0.46,g_luz.x));}
	c=mix(c,vec3(dot(c,vec3(0.3,0.55,0.15)))*mix(vec3(0.42,0.47,0.55),vec3(0.66,0.70,0.76),t.b),g_mol.w*0.85);c*=1.0-0.52*g_tmp.x;
	c=mix(HOR,c,mix(0.25,1.0,vG));ALBEDO=paraS(c);ALPHA=t.a*mix(0.45,0.97,vG);}
