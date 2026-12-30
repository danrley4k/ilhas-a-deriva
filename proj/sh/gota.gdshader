shader_type spatial;
render_mode unshaded,cull_disabled,depth_draw_never,blend_mix,shadows_disabled,fog_disabled,ambient_light_disabled,skip_vertex_transform;
#include "comum.gdshaderinc"
// a chuva, a neve e as cinzas: cada gota é um quadradinho numa caixa que anda com a câmera. A semente dela vem no lugar da instância
uniform float uTp=0.0;uniform float uA=1.0;uniform highp vec4 uSeco;uniform highp vec4 uVe;
varying vec2 vL;varying float vA;varying float vE;
void vertex(){
 highp vec3 aS=MODEL_MATRIX[3].xyz,B=uTp<0.5?vec3(24.0,14.0,24.0):vec3(17.0,11.0,17.0),p=aS*B;float v=0.8+fract(aS.y*7.3)*0.4;vE=0.0;
 if(uTp<0.5){p.y-=g_t*17.0*v;p.x+=g_t*3.4+sin(g_t*0.35)*1.5+uVe.x;p.z+=sin(g_t*0.23)*1.2+uVe.y;}
 else if(uTp<1.5){p.y-=g_t*1.2*v;p.x+=g_t*0.7+sin(g_t*0.9+aS.x*40.0)*0.6;p.z+=cos(g_t*0.7+aS.z*40.0)*0.6;}
 else{vE=step(0.72,fract(aS.x*5.7));p.y+=g_t*(vE>0.5?0.9:-0.6)*v;p.x+=g_t*0.45+sin(g_t*1.3+aS.z*40.0)*0.5;p.z+=sin(g_t*0.8+aS.x*40.0)*0.6;}
 highp vec3 cam=CAMERA_POSITION_WORLD;p=mod(p-cam,B)-B*vec3(0.5,0.42,0.5)+cam;
 vec4 q=VIEW_MATRIX*vec4(p,1.0);vA=smoothstep(0.7,2.2,-q.z)*(1.0-smoothstep(10.0,15.0,-q.z));vec2 c=VERTEX.xy;vL=c;
 if(uTp<0.5){vec3 u=normalize((VIEW_MATRIX*vec4(-0.20-0.05*sin(g_t*0.35)-uVe.z,1.0,-uVe.w,0.0)).xyz);q.xyz+=u*c.y*(0.26+0.34*fract(aS.z*9.1));q.x+=c.x*(0.0065+0.0013*-q.z);vA*=0.55+0.6*fract(aS.x*13.7);}
 else q.xy+=c*(uTp<1.5?0.034+0.042*aS.z:(vE>0.5?0.026:0.03+0.03*aS.z));
 VERTEX=q.xyz;POSITION=PROJECTION_MATRIX*q;
 // o que está fora da vista, ou embaixo de um telhado, nem chega a ser desenhado
 if(vA<0.01||(length(p.xz-uSeco.xy)<uSeco.z&&p.y<uSeco.w))POSITION=vec4(2.0,2.0,2.0,1.0);}
void fragment(){float a=vA*uA;vec3 c;
 if(uTp<0.5){float b=1.0-abs(vL.x);c=mix(HOR,vec3(1.0),0.45+0.4*b);a*=0.62*b*(1.0-smoothstep(0.1,1.0,vL.y))*smoothstep(-1.0,-0.86,vL.y);}
 else{a*=1.0-smoothstep(0.35,1.0,length(vL));if(uTp<1.5){c=mix(HOR,vec3(1.0),0.8)*mix(0.6,1.0,g_luz.x);a*=0.92;}else{c=vE>0.5?vec3(1.0,0.5,0.13):vec3(0.17,0.15,0.16)+HOR*0.1;a*=vE>0.5?0.95:0.7;}}
 ALBEDO=paraS(c);ALPHA=a;}
