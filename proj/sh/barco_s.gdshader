shader_type spatial;
render_mode unshaded,cull_disabled;
global uniform float g_t;
// vela, corda e bandeira. UV.x: o osso (inteiro) e quanto o vento mexe (fração), como em ventoS (jogo.js). Com OSSOS, a peça gira junto (a jangada de quem joga: vela, pano, remo, leme e tampa do baú)
uniform float uVp=0.8;
uniform mat4 uJb[8];
mat4 osJ(int b,float w){if(b==1)return uJb[1]*(1.0-w)+mat4(w);return uJb[b];}
vec3 batJ(vec3 p,int b,float w){float t=g_t*4.6;if(b==2){float k=w*1.53*uVp,a=p.x*2.1+p.y*1.5-t,c=p.x*4.3-p.y*2.2-t*1.7;return vec3(cos(a)*0.084+cos(c)*0.0774,cos(a)*0.06-cos(c)*0.0396,sin(a)*0.04+sin(c)*0.018)*k;}if(b==7){float a=p.x*8.0-t*1.7;return vec3(cos(a)*0.8*w,0.0,sin(a)*0.10*w);}return vec3(0.0);}

// a sombra da jangada de quem joga: as mesmas peças que giram
void vertex(){int b=int(UV.x+0.001);float w=fract(UV.x+0.001);VERTEX.z+=batJ(VERTEX,b,w).z;VERTEX=(osJ(b,w)*vec4(VERTEX,1.0)).xyz;}
void fragment(){ALBEDO=vec3(0.0);}
