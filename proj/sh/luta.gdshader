shader_type spatial;
render_mode unshaded,cull_disabled,depth_draw_never,blend_mix,shadows_disabled,fog_disabled,ambient_light_disabled,skip_vertex_transform;
#include "comum.gdshaderinc"
// o risco do golpe, a estocada e o anel de impacto (mRis, em jogo.js). INSTANCE_CUSTOM: tipo (0 corte, 1 estocada, 2 anel), tempo, tamanho, cor
varying vec2 vL;varying vec4 vR;
void vertex(){vL=VERTEX.xy;vR=INSTANCE_CUSTOM;vec4 q;float x=VERTEX.x,y=VERTEX.y;
 if(vR.x<0.5){float a=mix(-1.45,1.15,x),r=mix(0.5,1.62,y);q=VIEW_MATRIX*MODEL_MATRIX*vec4(sin(a)*r,(y-0.5)*0.12,cos(a)*r,1.0);}
 else if(vR.x<1.5){q=VIEW_MATRIX*MODEL_MATRIX*vec4((y-0.5)*0.2*(1.05-x),0.0,0.45+x*2.05,1.0);q.y+=(y-0.5)*0.1*(1.05-x);}
 else{float a=x*6.2832,r=vR.z*(0.2+0.8*sqrt(vR.y));q=VIEW_MATRIX*vec4(MODEL_MATRIX[3].xyz,1.0);q.xy+=vec2(cos(a),sin(a))*r*mix(0.62,1.0,y);q.z+=0.4;}
 VERTEX=q.xyz;}
void fragment(){float a,p=vR.y;vec3 c=vec3(1.0);
 if(vR.x<0.5){float d=p*1.5-vL.x;a=smoothstep(0.0,0.05,d)*smoothstep(0.62,0.05,d)*vL.y*vL.y*smoothstep(1.0,0.86,vL.y)*1.5*(1.0-smoothstep(0.7,1.0,p))*vR.z;}
 else if(vR.x<1.5){float d=p*1.45-vL.x;a=smoothstep(0.0,0.08,d)*smoothstep(0.7,0.05,d)*(1.0-abs(vL.y*2.0-1.0))*(1.0-smoothstep(0.65,1.0,p))*vR.z;}
 else a=(1.0-p)*(1.0-p)*vL.y*smoothstep(1.0,0.8,vL.y)*1.4;
 if(vR.w>2.5)c=vR.w<3.5?mix(vec3(1.0,0.16,0.01),vec3(1.0,0.78,0.25),vL.y*vL.y):vR.w<4.5?vec3(0.22,0.68,1.0):vR.w<5.5?vec3(0.55,0.68,1.0):vR.w<6.5?vec3(0.22,1.0,0.55):vec3(0.50,0.20,0.95);else if(vR.w>1.5)c=vec3(0.72,0.93,1.0);else if(vR.w>0.5)c=vec3(1.0,0.42,0.26);else c=vec3(1.0,0.97,0.86);
 ALBEDO=paraS(c*mix(0.72,1.0,g_luz.x));ALPHA=min(a,0.85);}
