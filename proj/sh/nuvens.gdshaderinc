// o céu com as nuvens de volume da Ultra: usado pela cúpula (ceu_3) e pelo mapa pequeno que o mar reflete (ceuR). Precisa de comum.gdshaderinc e de uN
uniform sampler2D uA:repeat_disable,filter_linear;uniform sampler2D uB:repeat_disable,filter_linear;uniform vec4 uD;uniform vec2 uVt;uniform float uW=1.0;
// onde fica no mapa a nuvem que está na direção d. v: quanto o vento andou desde que o mapa foi feito
vec2 mapaN(vec3 d,vec2 v){float y=d.y+0.035;vec3 q=vec3(d.xz*1300.0/y+v,1300.0);q=normalize(q.xzy);q.y=max(q.y-0.035,0.0);q=normalize(q);return 0.5+0.485*q.xz/(1.0+q.y);}
float hg(float m,float g){float g2=g*g,x=1.0+g2-2.0*g*m;return (1.0-g2)/(x*sqrt(x));}
// c: o céu atrás; s: o quanto se olha para o sol ou a lua; mi: 1 com o miúdo das bordas
vec3 comNuvens(vec3 c,vec3 d,float s,float mi,out float tapa){tapa=0.0;
	if(d.y<=0.0)return c;vec4 n=mix(texture(uA,mapaN(d,uD.xy)),texture(uB,mapaN(d,uD.zw)),uW);tapa=n.a;if(n.a<0.004)return c;
	float a=n.a,sb=1.0;if(mi>0.5){vec2 q=(d.xz*1300.0/(d.y+0.035)+uVt)/1700.0;float e=(texture(uN,q*1.0).a-0.5)+(texture(uN,q*3.0+0.37).a-0.5)*0.7,pt=smoothstep(0.05,0.35,d.y);a=clamp(a+e*2.6*a*(1.0-a)*pt,0.0,1.0);sb=1.0+e*0.30*pt;n*=a/n.a;}
	float dia=smoothstep(0.05,0.7,g_luz.x);vec3 lz=mix(SOLU,vec3(dot(SOLU,vec3(0.3,0.5,0.2))),0.35*dia);
	vec3 k=lz*(n.r*sb*min(0.55*hg(s,0.72)+0.45*hg(s,-0.15),3.2)*0.95+n.g*(0.7+0.3*hg(s,0.3))*0.66)+mix(TOP,HOR,0.62)*n.b*sb*0.74;
	a*=smoothstep(0.0,0.025,d.y);k*=smoothstep(0.0,0.025,d.y);return c*(1.0-a)+mix(c*a,k,1.0-exp(-d.y*d.y*260.0-d.y*4.0));}
// a cor do céu limpo, com o fogo do nascente e do poente
vec3 ceuLimpo(vec3 d,float s,float y){vec3 c=mix(HOR,TOP,pow(smoothstep(0.0,0.5,y),0.62))+SOLU*pow(max(s,0.0),7.0)*0.1;
	if(g_luz.y>0.01){float q=dot(normalize(d.xz+0.0001),g_poe.xy)*0.5+0.5,h=exp(-y*6.0);q*=q;c=mix(c,mix(vec3(0.50,0.36,0.58),mix(vec3(1.0,0.36,0.12),vec3(1.0,0.66,0.22),exp(-y*16.0)*q),q),g_luz.y*h*(0.16+0.62*q*q));float a=pow(max(s,0.0),14.0);c+=vec3(1.0,0.50,0.16)*g_luz.y*g_poe.w*a*(0.16+0.30*a*a);}
	return c;}
