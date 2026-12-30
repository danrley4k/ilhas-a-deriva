shader_type spatial;
render_mode unshaded,blend_add,depth_draw_never,cull_disabled,fog_disabled,ambient_light_disabled,shadows_disabled;
// o facho de claridade que desce pela saída (mFa)
global uniform float g_t;
uniform vec2 uF=vec2(9.0,40.0);
void fragment(){float vD=-VERTEX.z;float a=(0.5+0.5*UV.y)*(0.72+0.28*sin(UV.x*25.0+g_t*0.5)*sin(UV.x*13.0-g_t*0.3));ALBEDO=vec3(0.62,0.82,1.0)*a*0.30*(1.0-smoothstep(uF.x*0.5,uF.y,vD))*smoothstep(0.0,0.12,UV.y);ALPHA=1.0;}
