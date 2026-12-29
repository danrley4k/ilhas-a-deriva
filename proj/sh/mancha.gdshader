shader_type spatial;
render_mode unshaded,cull_disabled,depth_draw_never,blend_mix,shadows_disabled,fog_disabled,ambient_light_disabled;
#include "comum.gdshaderinc"
uniform float uF=1.0;
varying vec2 vL;varying float vA;
// INSTANCE_CUSTOM: raio, altura que joga a sombra para o lado contrário da luz, e a inclinação do chão em x e z
void vertex(){vL=VERTEX.xz;vec4 k=INSTANCE_CUSTOM;vec3 p=VERTEX;float f=COLOR.a;
	if(k.x>0.0){float h=length(g_sol.xz)+1e-4,pu=min(1.5,h/(g_sol.y+0.18)),d=k.y*pu;vec2 u=-g_sol.xz/h,o=u*(d+VERTEX.x*k.x*(1.0+d*0.3/k.x))+vec2(-u.y,u.x)*VERTEX.z*k.x;p=vec3(o.x,dot(k.zw,o)+0.045,o.y);}
	vec4 q=VIEW_MATRIX*(MODEL_MATRIX*vec4(p,1.0));vA=f*mix(0.55,1.0,g_luz.x)*(1.0-smoothstep(17.0,27.0,-q.z));vec4 s=PROJECTION_MATRIX*q,b=PROJECTION_MATRIX*vec4(q.xy,q.z+0.35,1.0);s.z=b.z/b.w*s.w;POSITION=s;}
void fragment(){float r=dot(vL,vL);ALBEDO=vec3(0.02,0.06,0.12);ALPHA=vA*uF*(1.0-smoothstep(0.12,1.0,r));}
