shader_type canvas_item;
render_mode unshaded,blend_disabled;
// ondas miúdas da Ultra: um pedaço de mar que emenda nas bordas e no tempo (64 momentos, lado a lado em 8 x 8), feito uma vez, atrás da tela de carregar. Cada onda anda na velocidade certa do tamanho dela. ondas.gd
// sai: rg inclinação, b altura, a a luz do sol que a água junta no fundo
uniform highp vec4 uO[56];uniform float uS=1.0;uniform float uD=0.030;
const highp float TAU_=6.28318530718;
highp vec3 onda(highp vec2 p,float t){highp vec3 r=vec3(0.0);for(int i=0;i<56;i++){highp vec4 o=uO[i];float k=length(o.xy);highp float f=TAU_*(dot(o.xy,p)-o.z*t+o.w);float a=pow(k,-1.15);r+=vec3(o.xy/k*cos(f)*a*k,sin(f)*a);}return r*uS;}
// as cristas são mais finas que os vales: o ponto é puxado para elas
highp vec3 crista(highp vec2 p,float t){highp vec2 q=p;for(int i=0;i<2;i++){highp vec2 d=vec2(0.0);for(int j=0;j<56;j++){highp vec4 o=uO[j];float k=length(o.xy);highp float f=TAU_*(dot(o.xy,q)-o.z*t+o.w);d+=o.xy/k*cos(f)*pow(k,-1.15);}q=p+d*uS*0.030;}return onda(q,t);}
// só as ondas maiores juntam luz no fundo
highp vec2 ondaG(highp vec2 p,float t){highp vec2 r=vec2(0.0);for(int i=0;i<34;i++){highp vec4 o=uO[i];float k=length(o.xy);r+=o.xy*cos(TAU_*(dot(o.xy,p)-o.z*t+o.w))*pow(k,-1.15);}return r*uS;}
void fragment(){highp vec2 u=UV*8.0,c=floor(u),p=fract(u);float t=(c.y*8.0+c.x)/64.0;highp vec3 h=crista(p,t);
	// o fundo: de onde veio a luz que cai aqui, e quanto ela se juntou no caminho
	float ca=0.0;const float DE=0.004;for(int s=0;s<3;s++){highp vec2 x=p+vec2(cos(float(s)*2.094),sin(float(s)*2.094))*uD*0.55;for(int i=0;i<8;i++)x=mix(x,p+uD*ondaG(x,t),0.6);
		highp vec2 a=ondaG(x,t),b=ondaG(x+vec2(DE,0.0),t),d=ondaG(x+vec2(0.0,DE),t);highp vec2 gx=(b-a)/DE,gy=(d-a)/DE;float det=(1.0-uD*gx.x)*(1.0-uD*gy.y)-uD*uD*gx.y*gy.x;ca+=min(1.0/max(abs(det),0.09),9.0);}
	COLOR=vec4(clamp(vec2(0.5)+h.xy*0.16,0.0,1.0),clamp(0.5+h.z*0.30,0.0,1.0),clamp(ca/3.0/6.0,0.0,1.0));}
