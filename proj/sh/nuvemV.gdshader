shader_type canvas_item;
render_mode unshaded,blend_disabled;
// nuvens de volume da Ultra, vistas do chão: o céu inteiro em um mapa redondo (o centro é o alto, a borda é o horizonte), feito um quadradinho por vez. nuvens.gd
// sai: r luz direta do sol, g luz que se espalhou por dentro, b luz do céu, a quanto tapa
uniform highp sampler3D uF:repeat_enable,filter_linear;uniform highp sampler3D uM:repeat_enable,filter_linear;uniform sampler2D uTp:repeat_enable,filter_linear;
uniform vec3 uL;uniform highp vec4 uV;uniform float uCob=0.32;uniform highp vec2 uTm;uniform float uMi=0.0;uniform float uSt=14.0;uniform float uNm=220.0;
varying highp vec2 vP;
const highp float RT=420000.0;const highp float B0=850.0;const highp float T0=2650.0;const float SG=0.034;
void vertex(){vP=(MODEL_MATRIX*vec4(VERTEX,0.0,1.0)).xy/uTm;}
highp float dist(highp float dy,highp float h){return sqrt(RT*RT*dy*dy+2.0*RT*h+h*h)-RT*dy;}
// quanto de nuvem há em um ponto (-1: longe de qualquer nuvem). q em metros, h de 0 (base) a 1 (topo). O desenho se repete a cada 17 km (4250 = 17000/4)
float forma(highp vec2 q,float h){
	vec2 w=texture(uTp,(q+uV.zw)/17000.0).rg;float cb=clamp((w.r-0.5)*1.25+uCob,0.0,1.0)*0.86;if(cb<0.05)return -1.0;
	float tp=0.19+0.81*smoothstep(0.04,0.92,w.g)*smoothstep(0.15,0.60,cb),pf=smoothstep(0.0,0.07,h)*smoothstep(tp,tp*0.35,h);if(pf<0.01)return 0.0;
	return clamp((texture(uF,vec3(q/4250.0,h*(T0-B0)/1062.5)).r*pf-1.0+cb)/cb*1.04-0.04,0.0,1.0);}
// quanto de nuvem há entre o ponto e o sol
float luzT(highp vec3 p){float s=0.0,a=0.0,l=45.0;for(int i=0;i<5;i++){highp vec3 q=p+uL*(a+l*0.5);a+=l;float h=(q.y-B0)/(T0-B0);if(h>1.0)break;s+=max(forma(q.xz,h),0.0)*l;l*=1.75;}return s;}
void fragment(){
	highp vec2 p=(vP-0.5)*2.0/0.97;highp float r=length(p);COLOR=vec4(0.0);if(r<1.03){
	// o mapa: a distância do centro é o ângulo até o alto do céu
	highp float an=min(r,1.0)*1.5707963,dy=max(cos(an),0.004);highp vec3 d=vec3(p.x/max(r,0.0001)*sin(an),cos(an),p.y/max(r,0.0001)*sin(an));
	highp float t0=dist(dy,B0),t1=dist(dy,T0),L=t1-t0,st=L/clamp(L/uSt,1800.0/uSt,uNm),t=t0+st*0.5,pu=st*0.5;float Tr=1.0,vz=9.0,o=0.0,no=0.0,md=smoothstep(200.0,60.0,st),lg=0.10*smoothstep(60.0,160.0,st),mi=smoothstep(60.0,26.0,st),mf=smoothstep(30.0,15.0,st);vec3 A=vec3(0.0);
	for(int i=0;i<380;i++){if(t>t1||Tr<0.015)break;highp vec3 q=d*t;highp float al=dy*t+t*t*(1.0-dy*dy)/(2.0*RT);q.y=al;q.xz+=uV.xy;float h=(al-B0)/(T0-B0),fo=forma(q.xz,h),f=max(0.0,fo-lg)/(1.0-lg);
		// no ar limpo anda de três em três (perto de uma nuvem, de um e meio em um e meio, para não pular as pontas). Ao achar nuvem, procura a beirada dela no meio do caminho e começa dali: sem isso a nuvem fica com degraus
		if(vz>6.0){if(f>0.0){highp float a=max(t-pu,t0),b=t;for(int k=0;k<5;k++){highp float m=(a+b)*0.5;highp vec3 u=d*m;u.y=dy*m+m*m*(1.0-dy*dy)/(2.0*RT);if(forma(u.xz+uV.xy,(u.y-B0)/(T0-B0))>lg)b=m;else a=m;}t=b+st*0.35;vz=0.0;no=0.0;}else{pu=st*(fo<0.0?3.0:1.5);t+=pu;}continue;}
		if(f>0.0){vz=0.0;highp vec3 u=vec3(q.x,q.y+uMi,q.z)/772.727;float m=texture(uM,u).r;if(mi>0.01){m=mix(m,texture(uM,u*4.0+0.21).r,0.42*mi);if(mf>0.01)m=mix(m,texture(uM,u*15.0+0.43).r,0.26*mf);}m*=mix(0.45,0.60,smoothstep(0.0,0.20,h))*md*(1.0-f*f);f=(f-m)/(1.0-m);
			if(f>0.0){o=luzT(q)*SG;float Ts=exp(-f*SG*st),I=Tr*(1.0-Ts);
				A+=I*vec3(exp(-o)*(1.0-0.55*exp(-f*9.0)),0.62*exp(-0.30*o)+0.38*exp(-0.07*o),mix(0.55,1.0,smoothstep(0.0,0.7,h))*mix(1.0,0.78,f));Tr*=Ts;}}
		else vz+=1.0;
		t+=st;}
	COLOR=vec4(A,1.0-Tr);}}
