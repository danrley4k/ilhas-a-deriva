shader_type canvas_item;
render_mode unshaded,blend_disabled;
// Ultra: a água que reage. Um pedaço de mar em volta da pessoa, com a conta da onda de verdade em cada ponto: quem anda na água empurra, e a onda sai, bate, volta e some (agito.gd)
// r: altura, g: altura no passo anterior, b: espuma. São duas imagens que se revezam: cada passo lê a outra
uniform highp sampler2D uA:repeat_disable,filter_nearest;uniform highp sampler2D uH:repeat_disable,filter_linear;uniform sampler2D uN:repeat_enable,filter_linear;
uniform vec2 uDe=vec2(0.0);uniform highp vec4 uP;uniform vec2 uT_=vec2(0.0167,1.0);uniform float uZ=0.0;
// cascos: onde está, onde estava, tamanho e formato, e quanto balança
uniform int uNB=0;uniform highp vec4 uB[5];uniform highp vec4 uBa[5];uniform vec4 uBt[5];uniform vec4 uBv[5];
// gente: x, z, raio, força; e onde estava, com a espuma
uniform int uNG=0;uniform highp vec4 uG[12];uniform highp vec4 uGa[12];
// estacas e batidas: x, z, raio, quanto a água sobe ali por segundo
uniform int uNE=0;uniform highp vec4 uE[40];
// manchas de espuma: x, z, raio, quanto
uniform int uNF=0;uniform highp vec4 uF[8];
const float N=256.0;
// distância até a borda do casco (negativa dentro)
float casco(highp vec2 p,highp vec4 b,vec4 t){highp vec2 q=p-b.xy;vec2 r=vec2(q.x*b.w-q.y*b.z,q.x*b.z+q.y*b.w);float h=r.y/t.y,l=t.x;if(t.z>0.5&&h>0.28)l*=sqrt(max(0.0,1.0-(h-0.28)*(h-0.28)*1.93));return max(abs(r.x)-l,(abs(h)-1.0)*t.y);}
void fragment(){
	vec2 u=UV+uDe/N;float e=1.0/N,dt=uT_.x,dx=uP.z;highp vec2 p=uP.xy+(UV-0.5)*N*dx;
	highp vec4 c=textureLod(uA,u,0.0);
	highp vec4 l=textureLod(uA,u-vec2(e,0.0),0.0),r=textureLod(uA,u+vec2(e,0.0),0.0),b=textureLod(uA,u-vec2(0.0,e),0.0),t=textureLod(uA,u+vec2(0.0,e),0.0);
	highp float di=textureLod(uA,u+vec2(e,e),0.0).r+textureLod(uA,u-vec2(e,e),0.0).r+textureLod(uA,u+vec2(e,-e),0.0).r+textureLod(uA,u+vec2(-e,e),0.0).r;
	if(uZ>0.5||max(abs(u.x-0.5),abs(u.y-0.5))>0.5){c=vec4(0.0);l=c;r=c;b=c;t=c;di=0.0;}
	highp float so=l.r+r.r+b.r+t.r,la=(4.0*so+di-20.0*c.r)/6.0;
	// no raso a onda anda mais devagar e a areia come o resto dela
	float d=-textureLod(uH,p/1550.0*0.5+0.5,0.0).r,k=min(clamp(9.8*d,0.0,8.4)*dt*dt/(dx*dx),0.45);
	highp float h=c.r+(c.r-c.g)*uT_.y*exp(-dt*0.42)+la*k-c.r*dt*0.55;
	float bo=max(abs(UV.x-0.5),abs(UV.y-0.5));h*=1.0-0.12*smoothstep(0.42,0.5,bo)-0.35*smoothstep(0.06,-0.10,d);h=mix(h,so*0.25,0.012);
	float f=mix(c.b,(l.b+r.b+b.b+t.b)*0.25,0.05)*exp(-dt*(0.22+1.0*c.b));vec4 no=textureLod(uN,p*0.055,0.0),nb=textureLod(uN,p.yx*0.17+0.3,0.0);float ru=smoothstep(0.30,0.72,no.a*0.55+nb.b*0.45);
	float w=1.6*dx;
	for(int i=0;i<uNB;i++){highp vec2 q=p-uB[i].xy;float m=uBt[i].y+1.2;if(dot(q,q)>m*m)continue;
		float s=casco(p,uB[i],uBt[i]),a=casco(p,uBa[i],uBt[i]),cn=smoothstep(w,-w,s),ca=smoothstep(w,-w,a),df=cn-ca,an=smoothstep(0.55,0.05,abs(s-0.10));
		highp vec2 R=vec2(q.x*uB[i].w-q.y*uB[i].z,q.x*uB[i].z+q.y*uB[i].w);
		h=mix(h,0.0,cn*0.10);h+=df*uBt[i].w;h+=an*(1.0-cn)*(uBv[i].x+uBv[i].y*R.y/uBt[i].y+uBv[i].z*R.x/uBt[i].x)*dt;
		f+=(max(-df,0.0)*mix(0.22+0.95*ru,1.9*ru,smoothstep(0.55,0.98,abs(R.x)/uBt[i].x))+max(df,0.0)*1.3*(0.5+ru))*uBv[i].w;f+=an*(1.0-cn)*max(abs(uBv[i].x+uBv[i].y*R.y/uBt[i].y+uBv[i].z*R.x/uBt[i].x)-0.16,0.0)*dt*5.0*(0.3+ru);}
	for(int i=0;i<uNG;i++){highp vec2 q=p-uG[i].xy,o=p-uGa[i].xy;float R=max(uG[i].z,dx*0.9);float cn=exp(-dot(q,q)/(R*R)),ca=exp(-dot(o,o)/(R*R)),df=cn-ca;h+=df*uG[i].w;f+=(abs(df)*2.0+cn*dt)*uGa[i].z*(0.3+1.4*ru);}
	for(int i=0;i<uNE;i++){highp vec2 q=p-uE[i].xy;float R=max(uE[i].z,dx*0.9),g=dot(q,q);if(g>R*R*12.0)continue;g=exp(-g/(R*R));h+=g*uE[i].w*dt*smoothstep(0.02,0.45,d);g=exp(-dot(q,q)/(R*R*2.6));f+=g*(max(abs(uE[i].w)-0.22,0.0)*7.0+0.75*ru)*dt;}
	for(int i=0;i<uNF;i++){highp vec2 q=p-uF[i].xy;f=max(f,uF[i].w*(0.45+0.8*ru)*exp(-dot(q,q)/(uF[i].z*uF[i].z)));}
	// a crista alta quebra e espuma
	f+=smoothstep(0.13,0.34,h)*smoothstep(0.03,0.12,abs(r.r-l.r)+abs(t.r-b.r))*(0.4+ru)*dt*2.2;
	h=clamp(h,-0.7,0.7);
	COLOR=vec4(h,c.r,clamp(f,0.0,1.0),1.0);}
