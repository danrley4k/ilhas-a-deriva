shader_type spatial;
render_mode unshaded,cull_disabled,depth_draw_never,blend_mix,shadows_disabled,fog_disabled,ambient_light_disabled,skip_vertex_transform;
#include "comum.gdshaderinc"
// os farrapos de neblina da manhã, entre as árvores e na beira da praia: cartões virados para a câmera. A instância leva: onde fica; tamanho, semente, altura
uniform sampler2D uN:repeat_enable,filter_linear_mipmap;uniform float uNb=0.0;uniform float uRb=36.0;
varying vec3 vL;varying vec3 vC;varying float vA;
vec3 corB(vec3 w,vec3 cam){float k=max(dot(normalize(w-cam),g_ast),0.0),q=k*k;return paraS(mix(HOR,vec3(1.0),0.30*g_luz.x)*(0.35+0.65*g_luz.x)+SOLU*(0.05+0.30*q*q*k));}
void vertex(){highp vec3 c=MODEL_MATRIX[0].xyz,B=MODEL_MATRIX[1].xyz;float sz=B.x,sem=B.y,hk=B.z;vec3 p=VERTEX;
 c.xz+=vec2(sin(g_t*0.045+sem*6.3),cos(g_t*0.037+sem*9.1))*2.6;highp vec3 cam=CAMERA_POSITION_WORLD;vec2 d=cam.xz-c.xz;float l=length(d)+0.001,e=atan(max(cam.y-c.y,0.0),l);vec2 f=d/l;
 vec3 D=vec3(f.y,0.0,-f.x)*sz,o=c+vec3(-f.x*sin(e),cos(e),-f.y*sin(e))*(p.y-0.24)*sz*hk,w=o+D*p.x;vL=vec3(p.xy,sem);
 vA=uNb*smoothstep(4.0,13.0,l)*(1.0-smoothstep(uRb*0.66,uRb,l))*(1.0-0.65*smoothstep(0.30,0.85,e));vC=mix(corB(o,cam),corB(o+D*sign(p.x),cam),abs(p.x));
 vec4 q=VIEW_MATRIX*vec4(w,1.0);VERTEX=q.xyz;POSITION=PROJECTION_MATRIX*q;if(vA<0.002)POSITION=vec4(2.0,2.0,2.0,1.0);}
void fragment(){float x=vL.x,y=vL.y,b=1.0-x*x,n=texture(uN,vec2(x*0.085+vL.z*3.7+g_t*0.0022,y*0.030+vL.z*1.9)).a*0.62+texture(uN,vec2(x*0.21+vL.z*5.1-g_t*0.0031,y*0.085+vL.z+g_t*0.0012)).a*0.38;
 float a=b*b*smoothstep(0.02,0.34,y)*(1.0-smoothstep(0.30,1.0,y))*smoothstep(0.27,0.66,n+0.16*b-0.10*y);ALBEDO=vC;ALPHA=a*vA*0.92;}
