shader_type spatial;
render_mode unshaded,cull_disabled,depth_draw_never,blend_mix,shadows_disabled,fog_disabled,ambient_light_disabled,skip_vertex_transform;
#include "comum.gdshaderinc"
uniform sampler2D uN:repeat_enable,filter_linear_mipmap;uniform float uA=0.0;uniform float uTi=0.0;
#include "mar_onda.gdshaderinc"
// o vulto do polvo por baixo da água, e a tinta que ele solta quando cai (mVul, em jogo.js)
varying vec2 vL;
void vertex(){vL=VERTEX.xz;vec4 w=MODEL_MATRIX*vec4(VERTEX,1.0);w.y=marY(w.xz)+0.09;VERTEX=(VIEW_MATRIX*w).xyz;}
void fragment(){float d=length(vL),g=atan(vL.y,vL.x)*8.0+sin(d*7.0-g_t*1.6)*1.3+sin(g_t*0.7)*0.6,b=1.0-smoothstep(0.26,0.62,d),r=smoothstep(0.10,0.55,cos(g)*0.5+0.5-d*0.50)*(1.0-smoothstep(0.66,1.0,d));vec4 o=vec4(0.008,0.030,0.055,max(b,r*0.85)*uA);
 if(uTi>0.0){vec2 p=vL+vec2(0.07,-0.05)+0.10*sin(vL.yx*vec2(3.1,3.9)+vec2(1.0,2.6)+uTi*2.0)+0.075*sin(vL.yx*vec2(11.0,9.7)+vec2(0.4,4.0)-g_t*0.25);p+=0.045*sin(p.yx*vec2(19.0,23.0)+g_t*0.35);float D=length(p),R=0.18+0.66*sqrt(uTi),q=smoothstep(1.0,0.25,D/R),w=0.5+0.5*sin(p.x*13.0+4.0*sin(p.y*9.0+g_t*0.3));o=vec4(mix(vec3(0.016,0.006,0.028),vec3(0.060,0.028,0.090),w*q),min(1.0,q*1.4)*uA*(0.82+0.18*w));}
 if(o.a<0.004)discard;ALBEDO=paraS(o.rgb);ALPHA=o.a;}
