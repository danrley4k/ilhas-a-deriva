shader_type spatial;
render_mode unshaded,cull_disabled,depth_draw_never,blend_premul_alpha,shadows_disabled,fog_disabled,ambient_light_disabled,skip_vertex_transform;
#include "comum.gdshaderinc"
// os efeitos vivos (mEfe, em jogo.js): chama, água, gelo, raio, fantasma, fumaça e veneno nas armas especiais e nos bichos atingidos, a coluna de luz e a poça no chão.
// Feito por ferramentas/efeito_sh.py a partir do jogo do navegador. A matriz da instância leva: aA, aB e aD nas colunas e os três "w" na origem
uniform sampler2D uN:repeat_enable,filter_linear_mipmap;uniform float uQs=1.0;global uniform float g_ace;
varying vec3 vP;varying vec4 vF;varying vec2 vE;
void vertex(){vec2 pz=VERTEX.xy;vec3 oA=MODEL_MATRIX[0].xyz,oB=MODEL_MATRIX[1].xyz,oD=MODEL_MATRIX[2].xyz,t_=MODEL_MATRIX[3].xyz;vF=vec4(0.0);vE=vec2(t_.x,t_.z);vec4 q;
  if(t_.x>19.5){vP=vec3(pz.x,pz.y*2.0-1.0,0.0);q=VIEW_MATRIX*vec4(oA+vec3(vP.x,dot(oB.xy,vP.xy),vP.y)*t_.y,1.0);q.xyz*=1.0-min(0.25,0.32/max(-q.z,0.01));}
  else if(t_.x>9.5){vP=vec3(pz.x,pz.y*2.0-1.0,0.0);q=VIEW_MATRIX*vec4(mix(oA,oB,0.55),1.0);q.xyz*=1.0-min(0.5,0.35/max(-q.z,0.01));q.xy+=vP.xy*t_.y;}
  else{vec3 a=(VIEW_MATRIX*vec4(oA,1.0)).xyz,b=(VIEW_MATRIX*vec4(oB,1.0)).xyz,V=normalize(a+b),D=b-a;D-=V*dot(D,V);float L=length(D);D=L>0.01?D/L:vec3(0.0,1.0,0.0);vec3 R=cross(D,V),U_=(VIEW_MATRIX*vec4(oD,0.0)).xyz;float m=t_.y;
   vP=vec3(mix(-m,L+m,pz.y),pz.x*m,L);vF=vec4(dot(U_,D),dot(U_,R),m,length(b-a));q=vec4(mix(a,b,pz.y)+D*(pz.y*2.0-1.0)*m+R*pz.x*m,1.0);q.xyz*=1.0-min(0.3,0.05/max(-q.z,0.01));}
  VERTEX=q.xyz;}
 float hs(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
 vec3 tom(float k){return k<0.5?vec3(1.0,0.36,0.05):k<1.5?vec3(0.10,0.55,1.0):k<2.5?vec3(0.45,0.85,1.0):k<3.5?vec3(0.42,0.55,1.0):k<4.5?vec3(0.10,1.0,0.50):k<5.5?vec3(0.48,0.14,1.0):k<6.5?vec3(0.45,1.0,0.08):k<7.05?vec3(1.0,0.74,0.38):k<7.15?vec3(0.16,0.50,1.0):k<7.25?vec3(0.55,0.18,1.0):vec3(1.0,0.55,0.06);}
 // ruído que se transforma no lugar: o tempo anda no outro eixo da textura, então nada desliza inteiro
 float mor(float x,float v){return texture(uN,vec2(x,g_t*v)).a;}
 // corrente viva: duas camadas com velocidades diferentes, torcidas por um redemoinho lento, e esticadas para onde a chama vai (r: atravessado, u: ao longo)
 float cor_(float r,float u,float ve,float s){vec2 w=vec2(texture(uN,vec2(r*0.62+s,u*0.40-g_t*ve*0.42)).a,texture(uN,vec2(r*0.55+s+0.37,u*0.45-g_t*ve*0.58)).a)-0.5;vec2 q=vec2(r,u*0.62)+w*vec2(0.24,0.16);float n=texture(uN,q+vec2(s+g_t*0.021,-g_t*ve*0.62)).a;if(uQs>0.5)n=n*0.60+texture(uN,q*1.9+vec2(0.3-g_t*0.047,0.7-g_t*ve*1.05)).a*0.40;return n;}
 // pingo, faísca ou floco: cada coluna da lâmina solta o seu, com ritmo, tamanho e desvio próprios. x: ao longo da lâmina, d: longe dela; ac: 1 constante, 2 acelera
 float gota(float x,float d,float W,float de,float ri,float ac,float ta,float se,out float vi){float X=x*de,i=floor(X),e=hs(vec2(i,se)),b=g_t*ri*(0.7+0.6*e)+e*9.0,t=fract(b),e2=hs(vec2(i+floor(b)*3.7,se+5.0));vi=t;float Y=pow(t,ac)*W*0.92,dx=(fract(X)-0.5-(e2-0.5)*0.45-sin(t*5.0+e2*9.0)*0.10)/de,dy=d-Y,r=ta*(0.6+0.7*e2);return step(0.42,e2)*step(0.0,x)*step(x,vP.z)*smoothstep(r,r*0.35,length(vec2(dx,dy*(ac>1.5?0.62:0.85))))*smoothstep(0.0,0.10,t)*smoothstep(1.0,0.72,t);}
 void fragment(){float k=vE.x;vec3 c;float a,o=0.0;
  if(k>9.5){float r=1.0-length(vP.xy);if(r<=0.0)discard;float t=0.90+0.07*sin(g_t*9.0+vE.y)+0.05*sin(g_t*17.0+vE.y*3.0);bool ch=k>19.5;c=tom(ch?k-20.0:k-10.0)*(ch?r*r*0.26:r*r*r*0.26)*t*g_ace;ALBEDO=paraS(c);ALPHA=0.0;}else{
  // distância até a lâmina (d) e quanto o ponto está do lado para onde a chama vai (h)
  vec2 p=vP.xy,up=vF.xy,v=p-vec2(clamp(p.x,0.0,vP.z),0.0);float d=length(v),h=d>0.0005?dot(v/d,up):0.0,W=vF.z,sd=vE.y;
  if(k>6.5){// coluna de luz: sobe, balança e apaga. sd: quanto já passou, de 0 a 1
   float x=abs(p.y)/W,y=clamp(p.x/vP.z,0.0,1.0),ab=smoothstep(0.0,0.14,sd),ap=ab*smoothstep(1.0,0.40,sd),n=texture(uN,vec2(p.y*1.1,p.x*0.22-g_t*0.55)).a,lg=mix(0.45,1.0,ab)*(1.0-0.35*sd);x/=lg;
   a=ap*(exp(-x*x*6.0)*0.20+exp(-x*x*70.0)*0.50)*(0.45+1.1*n*n*1.6)*pow(1.0-y,1.5)*smoothstep(-0.02,0.02,p.x)*smoothstep(1.0,0.7,x*lg);c=mix(tom(k),vec3(1.0,0.95,0.82),clamp(exp(-x*x*90.0)*0.75,0.0,1.0));o=0.75;
   if(uQs>0.5){vec2 g=vec2(p.y*13.0,p.x*6.0-g_t*7.0),i=floor(g);float e=hs(i);if(e>0.74){vec2 w=(fract(g)-0.5)*vec2(1.0,0.42);float z=smoothstep(0.13,0.02,length(w))*smoothstep(1.0,0.5,x)*ap;c=mix(c,vec3(1.0,0.95,0.8),z);a=max(a,z);}}}
  else if(k<0.5||k>1.5&&k<2.5||k>3.5){
   float ve=k<0.5?1.15:k<3.0?-0.13:k<4.5?0.46:k<5.5?0.30:-0.17,es=(k<0.5?1.55:k<3.0?1.2:1.3)*min(1.0,0.36/W),vi;vec2 pr=vec2(-up.y,up.x);float n=cor_(dot(p,pr)*es,dot(p,up)*es,ve,sd),li=mor(p.x*0.75/max(W*3.0,0.4)+sd,k<0.5?0.16:0.06);
   if(k>1.5&&k<2.5||k>5.5)h=-h;
   // o corpo: cada trecho da lâmina cresce e encolhe por conta própria (li), e a ponta das línguas sai da corrente (n)
   float pe=smoothstep(-0.03,0.17,p.x)*mix(1.0,0.70,smoothstep(vP.z*0.65,vP.z+0.02,p.x)),lad=smoothstep(-0.45,1.0,h),th=W*mix(0.12,0.84,lad)*(0.16+1.05*n*n*1.55+0.55*li*li)*mix(0.45,1.0,pe),f=1.0-d/max(th,0.001),lim=smoothstep(0.004,0.050,d);
   if(k<0.5){a=smoothstep(0.0,0.42,f);c=mix(vec3(0.62,0.022,0.002),vec3(1.0,0.20,0.008),smoothstep(0.02,0.34,f));c=mix(c,vec3(1.0,0.38,0.030),smoothstep(0.30,0.66,f));c=mix(c,vec3(1.0,0.76,0.26),smoothstep(0.70,0.98,f));c*=1.12;a*=mix(0.50,1.0,lim);o=0.60;
    if(uQs>1.5){a*=0.78+0.44*n;c*=0.86+0.32*li;}
    if(uQs>0.5&&h>0.0){float z=gota(p.x,d,W,15.0,0.95,1.0,0.0085,1.0+floor(sd),vi);if(uQs>1.5)z=max(z,gota(p.x+0.031,d,W,11.0,0.75,1.0,0.0070,7.0,vi));c=mix(c,vec3(1.6,0.9,0.3),z);a=max(a,z);}}
   else if(k<3.0){a=smoothstep(0.0,0.95,f)*0.60*mix(0.18,1.0,lim);c=vec3(0.50,0.80,1.0);o=1.0;
    // brilhos presos na lâmina, que acendem e apagam no lugar, e flocos que caem devagar
    vec2 g=p*15.0*min(1.0,0.36/W)+sd*3.0,i=floor(g);float e=hs(i),b=g_t*(0.35+0.5*e)+e*7.0,tw=fract(b),e2=hs(i+floor(b));vec2 w=fract(g)-0.5-0.26*vec2(e2-0.5,hs(i-floor(b))-0.5);float q=sin(3.1416*min(1.0,tw*1.6)),z=e2>0.60?(max(0.0,1.0-(abs(w.x)+abs(w.y))*4.5)+max(0.0,1.0-min(abs(w.x),abs(w.y))*18.0)*max(0.0,1.0-length(w)*2.8))*q*q:0.0;z*=smoothstep(W*0.75,W*0.2,d);if(uQs>0.5&&h>0.0)z=max(z,gota(p.x,d,W,12.0,0.42,1.0,0.0085,3.0,vi)*0.9);c=mix(c,vec3(1.0),z);a=max(a,z);}
   else if(k>5.5){a=smoothstep(0.0,0.85,f)*0.54*mix(0.22,1.0,lim);c=mix(vec3(0.02,0.20,0.004),vec3(0.26,0.80,0.03),smoothstep(0.1,0.9,f));o=0.92;
    // bolhas: nascem na lâmina, crescem, sobem um pouco e estouram. A grade fica parada e cada bolha troca de lugar quando renasce
    vec2 g=p*mat2(vec2(0.8,0.6),vec2(-0.6,0.8))*12.0*min(1.0,0.36/W)+sd*5.0,i=floor(g);float e=hs(i),b=g_t*(0.32+0.40*e)+e*9.0,ti=fract(b),e2=hs(i+floor(b)*1.3);vec2 w=fract(g)-0.5-vec2(e2-0.5,hs(i+7.3+floor(b))-0.5)*0.56-up*(ti-0.5)*0.16;float r=0.05+0.15*sqrt(ti)*(0.6+0.6*e),l=length(w),z=e2>0.60?smoothstep(W,W*0.35,d)*smoothstep(1.0,0.93,ti)*smoothstep(0.0,0.12,ti):0.0;
    float ar=smoothstep(0.050,0.0,abs(l-r)),mi=smoothstep(r,r-0.05,l),br=smoothstep(0.055,0.015,length(w-r*vec2(-0.35,0.40)));c=mix(c,vec3(0.34,0.95,0.05),max(ar,mi*0.6)*z);c=mix(c,vec3(0.90,1.0,0.55),max(br*mi,ar*0.35)*z);a=max(a,max(max(ar*0.95,mi*0.42),br*mi)*z);
    if(h>0.0){float go=gota(p.x,d,W,13.0,0.62,2.0,0.0150,2.0,vi);if(uQs>0.5)go=max(go,gota(p.x+0.037,d,W,9.0,0.50,2.0,0.0120,9.0,vi));c=mix(c,mix(vec3(0.75,1.0,0.30),vec3(0.30,0.90,0.05),vi),go);a=max(a,go*0.95);}}
   else if(k<4.5){a=smoothstep(0.0,0.85,f)*0.62*mix(0.40,1.0,lim);c=mix(vec3(0.01,0.42,0.20),vec3(0.35,1.0,0.62),smoothstep(0.1,0.9,f)*(0.6+0.8*li));o=0.25;}
   else{a=smoothstep(0.0,0.9,f)*0.80*mix(0.55,1.0,lim);c=mix(vec3(0.30,0.07,0.62),vec3(0.030,0.010,0.055),smoothstep(0.02,0.55,f));o=1.0;}}
  else if(k<1.5){// água: três fios que correm em volta da haste. O caminho muda devagar e a água corre por ele: engrossa na frente, afina atrás e acaba em gotas
   float e=smoothstep(-0.08,0.12,p.x)*smoothstep(vP.z+0.12,vP.z-0.12,p.x),vi;a=0.0;c=vec3(0.35,0.80,1.0);int N=uQs<0.5?2:3;
   for(int i=0;i<3;i++){if(i>=N)break;float I=float(i),b=g_t*0.62+I*(uQs<0.5?0.5:0.3333)+sd,x=p.x/max(vP.z,0.01),cab=fract(b)*2.05-0.05,at=cab-x,co=smoothstep(-0.02,0.06,at)*smoothstep(1.02,0.25,at),fa=I*2.09+floor(b)*1.7,m1=mor(p.x*0.9+I*0.31+sd,0.11)-0.5,f=p.x*13.0+fa+m1*3.4+g_t*0.5,A=W*(0.40+0.16*sin(p.x*5.0+fa)+m1*0.5)*e,y=p.y-A*sin(f),z=cos(f),w=(0.007+0.022*co*(0.55+0.9*mor(p.x*2.1+I*0.2-g_t*0.3,0.21)))*(0.80+0.35*z);
    float l=smoothstep(w,w*0.30,abs(y))*co*e*(0.62+0.38*z),br=smoothstep(w*0.55,0.0,abs(y+w*0.28));c=mix(c,mix(vec3(0.08,0.42,0.88),vec3(0.86,0.98,1.0),br*0.9+0.1),l);a=max(a,l*0.93);}
   a=max(a,0.06*e*smoothstep(W*0.7,0.0,abs(p.y))*(0.5+mor(p.x*0.8+sd,0.12)));if(h*sign(W)<0.2){float z=gota(p.x,d,W*1.05,10.0,0.70,2.0,0.0130,4.0,vi);if(uQs>0.5)z=max(z,gota(p.x+0.05,d,W*1.05,7.0,0.55,2.0,0.0110,8.0,vi));c=mix(c,vec3(0.72,0.94,1.0),z);a=max(a,z*0.9);}o=0.45;}
  else{// raio: dois riscos quebrados. Cada descarga estala forte e se apaga, em vez de trocar de repente
   a=0.0;c=vec3(0.55,0.70,1.0);for(int i=0;i<(uQs<0.5?1:2);i++){float b=g_t*(7.0+float(i)*2.6),t=floor(b)+float(i)*17.0+sd,ap=fract(b),x=p.x*11.0*min(1.0,sqrt(0.36/W)),j=floor(x),f=x-j,y0=hs(vec2(j,t))-0.5,y1=hs(vec2(j+1.0,t))-0.5,e=smoothstep(-0.10,0.02,p.x)*smoothstep(vP.z+0.10,vP.z-0.02,p.x),y=(mix(y0,y1,f)+(mor(p.x*3.0+t*0.13,0.9)-0.5)*0.55*ap)*W*1.15*min(1.0,sqrt(0.36/W))*e,l=abs(p.y-y),on=step(0.25,hs(vec2(t,3.0)))*exp(-ap*2.1)*(1.0-0.35*step(0.12,ap)*step(ap,0.20));a=max(a,max(smoothstep(0.012,0.003,l),exp(-l*42.0)*0.58)*e*on);}
   c=mix(vec3(0.30,0.42,1.0),vec3(1.0),smoothstep(0.40,0.95,a));float hz=max(0.0,1.0-d/W);a=max(a,0.10*hz*hz*hz*hz*(0.7+0.6*mor(sd,0.8)));o=0.30;}
  a*=smoothstep(W,W*0.72,max(abs(p.y),max(-p.x,p.x-vP.z)));if(a<0.0015)discard;ALBEDO=paraS(c*(o>0.9?pow(a,2.2):a));ALPHA=a*o;}
 }
