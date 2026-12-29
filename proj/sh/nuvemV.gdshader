shader_type canvas_item;
render_mode unshaded,blend_disabled;
// nuvens de volume da Ultra, vistas do chão: o céu inteiro em um mapa redondo (o centro é o alto, a borda é o horizonte), feito um quadradinho por vez. nuvens.gd
// sai: r luz direta do sol, g luz que se espalhou por dentro, b luz do céu, a quanto tapa
uniform highp sampler3D uF:repeat_enable,filter_linear;uniform highp sampler3D uM:repeat_enable,filter_linear;uniform sampler2D uTp:repeat_enable,filter_linear;
uniform vec3 uL;uniform highp vec4 uV;uniform float uCob=0.32;uniform highp vec2 uTm;uniform float uMi=0.0;uniform float uSt=14.0;uniform float uNm=180.0;
varying highp vec2 vP;
const highp float RT=420000.0;const highp float B0=850.0;const highp float T0=2650.0;const float SG=0.042;const float BO=42.0;
void vertex(){vP=(MODEL_MATRIX*vec4(VERTEX,0.0,1.0)).xy/uTm;}
highp float dist(highp float dy,highp float h){return sqrt(RT*RT*dy*dy+2.0*RT*h+h*h)-RT*dy;}
// a que distância da casca da nuvem está um ponto, em metros (positivo dentro; -999: longe de qualquer nuvem). q em metros, z a altura em cima da base. ca: 0 no vinco entre os gomos, 1 no alto deles. O desenho se repete a cada 17 km (4250 = 17000/4)
float forma(highp vec2 q,float z,float cb,out float ca){ca=1.0;
	// w.r: distância até a beirada, vista de cima; w.g: altura da torre dali (nuvens_tempo.py)
	vec2 w=texture(uTp,(q+uV.zw)/17000.0).rg;float s=(w.r-0.5)*1200.0+(cb-0.36)*900.0;if(s<-230.0)return -999.0;
	float T=max(w.g*1800.0,120.0),Ri=T*0.60+50.0,x=max(1.0-s/Ri,0.0),y=max(z,0.0)/T;if(z>T+230.0)return -400.0;
	// a torre é meio ovo: a distância até a casca dele
	float r=sqrt(x*x+y*y)+0.001,F=(1.0-r)*r/sqrt(x*x/(Ri*Ri)+y*y/(T*T)+0.000000001);if(F<-230.0)return F;
	ca=texture(uF,vec3(q/4250.0,z/1062.5)).r;F+=(ca-0.62)*mix(90.0,320.0,smoothstep(0.0,0.30,y)*min(T/900.0,1.0));
	// a base: quase plana, mas ondulada, e emenda com o lado em curva, sem quina
	float b=(z-20.0-150.0*(1.0-ca))*1.1,k=max(190.0-abs(F-b),0.0)/190.0;return min(F,b)-k*k*47.5;}
// quanto de nuvem há entre o ponto e o sol
float luzT(highp vec3 p,float cb){float s=0.0,a=6.0,l=22.0,c;for(int i=0;i<6;i++){highp vec3 q=p+uL*(a+l*0.5);a+=l;float z=q.y-B0;if(z>1950.0)break;s+=clamp(forma(q.xz,z,cb,c)/BO,0.0,1.0)*l;l*=1.75;}return s;}
void fragment(){
	highp vec2 p=(vP-0.5)*2.0/0.97;highp float r=length(p);COLOR=vec4(0.0);if(r<1.03){
	// o mapa: a distância do centro é o ângulo até o alto do céu
	highp float an=min(r,1.0)*1.5707963,dy=max(cos(an),0.004);highp vec3 d=vec3(p.x/max(r,0.0001)*sin(an),cos(an),p.y/max(r,0.0001)*sin(an));
	highp float t0=dist(dy,B0),t1=dist(dy,T0),L=t1-t0,st=L/clamp(L/uSt,1800.0/uSt,uNm),t=t0+st*0.5,pu=st*0.5;float Tr=1.0,ol=0.0;int nl=0;bool fora=true;float md=smoothstep(260.0,70.0,st),mf=smoothstep(32.0,15.0,st),D=75.0*md,ca;vec3 A=vec3(0.0);
	for(int i=0;i<380;i++){if(t>t1||Tr<0.04)break;highp vec3 q=d*t;highp float al=dy*t+t*t*(1.0-dy*dy)/(2.0*RT);q.xz+=uV.xy;q.y=al-B0;float cb=uCob-0.05*smoothstep(5000.0,20000.0,t),F=forma(q.xz,q.y,cb,ca);
		// no ar limpo o passo é quase a distância até a nuvem mais perto. Ao achar nuvem, procura a casca dela no meio do caminho e começa dali: sem isso a nuvem fica com degraus
		if(F<-D){fora=true;pu=F<-500.0?max(st*3.0,210.0):max(min(-F*0.45,220.0),st*1.2);t+=pu;continue;}
		if(fora){fora=false;highp float a=max(t-pu,t0),b=t;float c_;for(int k=0;k<5;k++){highp float m=(a+b)*0.5;highp vec3 u=d*m;u.y=dy*m+m*m*(1.0-dy*dy)/(2.0*RT)-B0;if(forma(u.xz+uV.xy,u.y,cb,c_)>-D)b=m;else a=m;}t=b;continue;}
		float f=0.0;{highp vec3 u=vec3(q.x,al+uMi,q.z)/772.727;float m=0.58,bx=1.0-smoothstep(60.0,520.0,q.y);u.xz+=(ca-0.5)*0.16;if(md>0.0)m=texture(uM,u).r;if(mf>0.0)m=mix(m,texture(uM,u*4.0+0.21).r,0.30*mf);f=clamp((F+(m-0.58)*mix(130.0,300.0,bx)*md)/mix(BO,150.0,bx),0.0,1.0);ca=ca*0.55+m*0.45;}
		if(f>0.004){if((i&1)==0||nl==0){highp vec3 u=vec3(q.x,al,q.z);ol=luzT(u,cb)*SG;}else ol+=f*SG*st*0.75;nl+=1;float o=ol,Ts=exp(-f*SG*st),I=Tr*(1.0-Ts),vi=smoothstep(0.25,0.75,ca);
			A+=I*vec3(exp(-o)*(1.0-0.35*exp(-f*5.0)),mix(0.74,1.14,vi)/(1.0+0.12*o),mix(0.55,1.0,smoothstep(0.0,700.0,q.y))*mix(0.58,1.12,vi));Tr*=Ts;}
		t+=f>0.004?st*0.8:max(st,-F*0.5);}
	COLOR=vec4(A,1.0-Tr);}}
