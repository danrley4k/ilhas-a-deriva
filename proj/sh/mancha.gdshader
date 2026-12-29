shader_type spatial;
render_mode unshaded,cull_disabled,depth_draw_never,blend_mix,shadows_disabled,fog_disabled,ambient_light_disabled;
#include "comum.gdshaderinc"
varying vec2 vL;varying float vA;
void vertex(){vL=VERTEX.xz;vec4 q=VIEW_MATRIX*(MODEL_MATRIX*vec4(VERTEX,1.0));vA=COLOR.a*(1.0-smoothstep(17.0,27.0,-q.z));vec4 p=PROJECTION_MATRIX*q,b=PROJECTION_MATRIX*vec4(q.xy,q.z+0.35,1.0);p.z=b.z/b.w*p.w;POSITION=p;}
void fragment(){float r=dot(vL,vL);ALBEDO=vec3(0.02,0.06,0.12);ALPHA=vA*(1.0-smoothstep(0.12,1.0,r));}
