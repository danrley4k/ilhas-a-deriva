// o céu com as nuvens de volume da Ultra: usado pela cúpula (ceu_3) e pelo mapa pequeno que o mar reflete (ceuR). Precisa de comum.gdshaderinc e de uN
uniform sampler2D uA:repeat_disable,filter_linear;uniform sampler2D uB:repeat_disable,filter_linear;uniform vec4 uD;uniform vec2 uVt;uniform float uW=1.0;
// onde fica no mapa a nuvem que está na direção d. v: quanto o vento andou desde que o mapa foi feito
vec2 mapaN(vec3 d,vec2 v){vec2 q=d.xz/(d.y+0.035)+v/1300.0;float k2=dot(q,q),k=sqrt(k2),y=max((sqrt(1.0+k2*0.998775)-0.035*k2)/(1.0+k2),0.0);return 0.5+0.485*0.63661977*atan(k*(y+0.035),y)*q/max(k,0.00001);}
float hg(float m,float g){float g2=g*g,x=1.0+g2-2.0*g*m;return (1.0-g2)/(x*sqrt(x));}
// c: o céu atrás; s: o quanto se olha para o sol ou a lua; mi: 1 com o miúdo das bordas
vec3 comNuvens(vec3 c,vec3 d,float s,float mi,out float tapa){tapa=0.0;
	if(d.y<=0.0)return c;vec4 n=mix(texture(uA,mapaN(d,uD.xy)),texture(uB,mapaN(d,uD.zw)),uW);n.a=min(n.a*1.014,1.0);tapa=n.a;if(n.a<0.004)return c;
	float a=n.a,sb=1.0;if(mi>0.5){vec2 q=(d.xz*1300.0/(d.y+0.035)+uVt)/1700.0;float e=(texture(uN,q*1.0).a-0.5)*0.8+(texture(uN,q*3.0+0.37).a-0.5)*0.7,g=texture(uN,q.yx*8.0+0.11).a-0.5,pt=smoothstep(0.35,0.85,d.y)*0.75;e+=g*0.75*smoothstep(0.12,0.5,d.y);a=clamp(a+e*3.4*a*(1.0-a)*pt,0.0,1.0);sb=1.0+e*0.22*pt;n*=a/n.a;}
	float dia=smoothstep(0.05,0.7,g_luz.x);vec3 lz=mix(SOLU,vec3(dot(SOLU,vec3(0.3,0.5,0.2))),0.35*dia);
	// de noite o miolo fica escuro, e quem desenha a nuvem é a beirada acesa pela lua
	float fr=0.55*hg(s,0.76)+0.45*hg(s,-0.15);lz*=mix(vec3(0.62,0.74,0.92),vec3(1.0),dia);vec3 k=lz*(n.r*sb*min(fr,2.6)*1.05+n.g*(0.62+0.38*hg(s,0.3))*mix(0.27,0.56,dia))+mix(TOP,HOR,0.62)*n.b*sb*mix(0.36,0.62,dia);
	// perto do sol a nuvem passa do branco: em cima de 0.7 ela sobe devagar, para o desenho de dentro não sumir
	{vec3 x=max(k-0.70*a,vec3(0.0));k=min(k,vec3(0.70*a))+0.36*a*(vec3(1.0)-exp(-x/(0.42*a+0.001)));}
	// contorno de prata: a luz que passa reto pela beirada fina
	k+=lz*n.r*max(min(fr,9.0)-1.3,0.0)*mix(0.42,0.16,dia);
	// tempo fechado: cinzentas, e na tempestade escuras
	if(g_mol.w>0.01){float l_=dot(k,vec3(0.3,0.55,0.15))/max(a,0.001);k=mix(k,l_*a*mix(vec3(0.42,0.47,0.55),vec3(0.66,0.70,0.76),n.b),g_mol.w*0.85);k*=1.0-0.52*g_tmp.x;}
	a*=smoothstep(0.0,0.025,d.y);k*=smoothstep(0.0,0.025,d.y);return c*(1.0-a)+mix(c*a,k,1.0-exp(-d.y*d.y*10.0-d.y*8.5));}
// a cor do céu limpo, com o fogo do nascente e do poente
vec3 ceuLimpo(vec3 d,float s,float y){vec3 c=mix(HOR,TOP,pow(smoothstep(0.0,0.5,y),0.62))+SOLU*pow(max(s,0.0),7.0)*0.1;
	// noite funda: o alto escurece, e em volta da lua o céu clareia
	{float no=smoothstep(0.35,0.10,g_luz.x);if(no>0.0)c=mix(c,c*mix(vec3(0.80,0.86,0.95),vec3(0.34,0.44,0.62),smoothstep(0.02,0.55,y))+SOLU*vec3(0.55,0.75,1.0)*(0.05*exp(-acos(clamp(s,-1.0,1.0))*3.2)),no);}
	if(g_luz.y>0.01){float q=dot(normalize(d.xz+0.0001),g_poe.xy)*0.5+0.5,h=exp(-y*6.0);q*=q;c=mix(c,mix(vec3(0.50,0.36,0.58),mix(vec3(1.0,0.36,0.12),vec3(1.0,0.66,0.22),exp(-y*16.0)*q),q),g_luz.y*h*(0.16+0.62*q*q));float a=pow(max(s,0.0),14.0);c+=vec3(1.0,0.50,0.16)*g_luz.y*g_poe.w*a*(0.16+0.30*a*a);}
	return c;}
