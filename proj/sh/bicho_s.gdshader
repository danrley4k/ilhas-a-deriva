shader_type spatial;
render_mode unshaded,cull_disabled;
// a sombra dos bichos: o corpo simples, dobrado do mesmo jeito (bicho.gdshaderinc)
uniform highp sampler2D ossos:filter_nearest,repeat_disable;instance uniform int linha=0;
void vertex(){
	int a=int(CUSTOM0.x+0.5)*3,b=int(CUSTOM0.y+0.5)*3;vec4 r0=texelFetch(ossos,ivec2(a,linha),0),r1=texelFetch(ossos,ivec2(a+1,linha),0),r2=texelFetch(ossos,ivec2(a+2,linha),0);
	if(CUSTOM0.z>0.0){r0=mix(r0,texelFetch(ossos,ivec2(b,linha),0),CUSTOM0.z);r1=mix(r1,texelFetch(ossos,ivec2(b+1,linha),0),CUSTOM0.z);r2=mix(r2,texelFetch(ossos,ivec2(b+2,linha),0),CUSTOM0.z);}
	vec4 p=vec4(VERTEX,1.0);VERTEX=vec3(dot(r0,p),dot(r1,p),dot(r2,p));}
void fragment(){ALBEDO=vec3(0.0);}
