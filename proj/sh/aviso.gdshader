shader_type spatial;
render_mode unshaded,cull_disabled,depth_draw_never,blend_mix,shadows_disabled,fog_disabled,ambient_light_disabled;
// o círculo vermelho no chão onde um golpe vai pegar: a beirada fixa e o meio que enche. INSTANCE_CUSTOM: quanto falta (0 a 1), pisca
varying vec2 vL;varying vec2 vK;
void vertex(){vL=VERTEX.xz;vK=INSTANCE_CUSTOM.xy;}
void fragment(){float r=length(vL),w=fwidth(r),a=max(0.75*smoothstep(0.9-w,0.9+w,r)*smoothstep(1.0+w,1.0-w,r),(0.30+0.14*vK.y)*smoothstep(0.9*vK.x+w,0.9*vK.x-w,r));if(a<0.01)discard;ALBEDO=vec3(1.0,0.2314,0.1333);ALPHA=a;}
