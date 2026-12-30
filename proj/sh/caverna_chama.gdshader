shader_type spatial;
render_mode unshaded,blend_add,depth_draw_never,cull_disabled,skip_vertex_transform,fog_disabled,ambient_light_disabled,shadows_disabled;
// a chama das tochas (mCh): quadros que olham para a câmera. CUSTOM0: xy o canto, z o sorteio de cada uma
global uniform float g_t;
uniform vec2 uF=vec2(9.0,40.0);
varying vec2 vU;varying float vS;varying float vD;
void vertex(){vU=CUSTOM0.xy;vS=CUSTOM0.z;vec4 p=MODELVIEW_MATRIX*vec4(VERTEX,1.0);p.x+=CUSTOM0.x*0.34+sin(g_t*7.0+CUSTOM0.z*9.0)*0.05*(CUSTOM0.y+0.2);p.y+=(CUSTOM0.y+0.72)*0.46*(1.0+0.09*sin(g_t*11.0+CUSTOM0.z*5.0));vD=-p.z;VERTEX=p.xyz;NORMAL=vec3(0.0,0.0,1.0);}
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h(i),h(i+vec2(1.0,0.0)),f.x),mix(h(i+vec2(0.0,1.0)),h(i+1.0),f.x),f.y);}
void fragment(){vec2 p=vU;float y=p.y*0.5+0.5,w=(n(vec2(p.x*2.6+vS*7.0,p.y*2.2-g_t*3.4))-0.5)*0.75*y;p.x+=w;float r=mix(0.62,0.05,pow(y,0.75))*smoothstep(0.0,0.16,y),f=(1.0-smoothstep(r*0.25,max(r,r*0.25+0.001),abs(p.x)))*(1.0-smoothstep(0.72,1.0,y));vec3 c=mix(vec3(1.0,0.27,0.03),vec3(1.0,0.86,0.42),f*(1.0-smoothstep(0.1,1.0,y)));float hl=exp(-dot(vU,vU)*2.6)*0.22;ALBEDO=(c*f*1.25+vec3(1.0,0.42,0.10)*hl)*(1.0-smoothstep(uF.x,uF.y,vD));ALPHA=1.0;}
