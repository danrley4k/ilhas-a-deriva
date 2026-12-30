shader_type spatial;
render_mode unshaded,cull_disabled,depth_draw_never,blend_mix,shadows_disabled,fog_disabled,ambient_light_disabled;
// o círculo vermelho no chão onde um golpe vai pegar: a beirada fixa e o meio que enche. INSTANCE_CUSTOM: quanto falta (0 a 1), pisca
varying vec2 vL;varying vec3 vK;
void vertex(){vL=VERTEX.xz;vK=INSTANCE_CUSTOM.xyz;}
void fragment(){float r=length(vL),w=fwidth(r),a=max(0.75*smoothstep(0.9-w,0.9+w,r)*smoothstep(1.0+w,1.0-w,r),(0.30+0.14*vK.y)*smoothstep(0.9*vK.x+w,0.9*vK.x-w,r));vec3 c=vec3(1.0,0.2314,0.1333);
 // z acima de zero: o anel da pessoa escolhida (1 vermelho, 2 amigo, 3 grupo)
 if(vK.z>0.5){a=0.9*smoothstep(0.76-w,0.76+w,r)*smoothstep(1.0+w,1.0-w,r);c=vK.z<1.5?vec3(1.0,0.353,0.235):vK.z<2.5?vec3(1.0,0.882,0.302):vec3(0.384,0.69,1.0);}
 if(a<0.01)discard;ALBEDO=c;ALPHA=a;}
