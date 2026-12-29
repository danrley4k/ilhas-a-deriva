shader_type spatial;
// brilho das lâmpadas, poças de luz no chão, reflexo na água, facho do farol e a chama da tocha. CUSTOM0: xy canto, z tamanho, w o tipo (as contas de mClaro, em jogo.js)
render_mode unshaded,cull_disabled,depth_draw_never,blend_add,shadows_disabled,fog_disabled,ambient_light_disabled,skip_vertex_transform;
#include "comum.gdshaderinc"
global uniform float g_ace;varying vec4 vL;varying float vD;
void vertex(){vec4 aC=CUSTOM0;vL=aC;vec3 pp=VERTEX;vec4 q=VIEW_MATRIX*(MODEL_MATRIX*vec4(pp,1.0));
	if(aC.w>3.5){float y=aC.y*0.5+0.5;q.xy+=vec2(aC.x*0.34+sin(g_t*2.3+pp.x)*0.05*y*y,y)*aC.z;q.z+=0.06;}
	else if(aC.w<0.5){float s=aC.z*(1.0+max(-q.z-14.0,0.0)*0.022);q.xyz*=1.0-min(0.85,(0.2+aC.z*0.3)/max(-q.z,0.01));q.xy+=aC.xy*s;}
	else if(aC.w>1.5){vec3 w=(MODEL_MATRIX*vec4(pp,1.0)).xyz;
		if(aC.w<2.5){vec2 d=normalize(CAMERA_POSITION_WORLD.xz-w.xz+0.001);float y=aC.y*0.5+0.5;w.xz+=d*y*8.0+vec2(-d.y,d.x)*aC.x*aC.z*(1.0+y);}
		else{float L=mod(aC.z,1000.0),a=g_t*0.55+MODEL_MATRIX[3].x*0.13+floor(aC.z/1000.0)*3.14159;vec3 d=vec3(sin(a),-w.y/L,cos(a));w+=d*(0.5+aC.y*L*1.02);w+=normalize(cross(d,CAMERA_POSITION_WORLD-w))*aC.x*(0.45+aC.y*L*0.085);}
		q=VIEW_MATRIX*vec4(w,1.0);}
	else q.xyz*=0.997;      // a poça fica rente ao chão: um pouco mais perto da câmera, para não piscar
	vD=-q.z;VERTEX=q.xyz;}
void fragment(){float a=0.0;vec3 c=vec3(1.0,0.62,0.27);
	if(vL.w>3.5){float y=vL.y*0.5+0.5,x=vL.x+(sin(y*8.0-g_t*10.0)*0.26+sin(y*17.0-g_t*17.0+1.0)*0.12)*y,W=0.92*pow(y+0.015,0.32)*(1.0-pow(y,1.5))+0.001,d=1.0-abs(x)/W;a=smoothstep(0.0,0.45,d)*smoothstep(0.0,0.10,y);c=mix(vec3(0.95,0.26,0.03),vec3(1.0,0.80,0.36),smoothstep(0.2,0.9,d)*(1.0-y*0.75));ALBEDO=c*a*mix(0.52,0.88,g_ace)*(1.0-0.6*smoothstep(FOGD.x,FOGD.y,vD));}
	else{
		if(vL.w<1.5){a=max(1.0-length(vL.xy),0.0);a=vL.w<0.5?a*a*(0.3+0.8*a*a):a*a*0.4*vL.z;}
		else if(vL.w<2.5){float y=vL.y*0.5+0.5;a=(1.0-vL.x*vL.x)*(1.0-y)*(0.5+0.5*sin(y*38.0-g_t*2.6+sin(g_t*1.7+y*13.0)*2.0))*0.5;}
		else{float b=1.0-vL.x*vL.x,y=1.0-vL.y;a=b*b*(0.075+0.09*y+0.40*y*y*y*y)*smoothstep(0.0,0.10,y);c=vec3(1.0,0.93,0.74);}
		if(vL.w<1.5)a*=0.94+0.06*sin(g_t*9.0+vD);
		if(vL.w>2.5)a*=smoothstep(2.0,16.0,vD);else if(vL.w<0.5&&vL.z>3.0)a*=0.12+0.88*smoothstep(4.0,22.0,vD);
		ALBEDO=c*a*g_ace*(1.0-0.6*smoothstep(FOGD.x,FOGD.y,vD));}
}
