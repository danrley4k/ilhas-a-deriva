shader_type spatial;
    render_mode unshaded,blend_mix,depth_draw_always,cull_disabled,shadows_disabled,fog_disabled,ambient_light_disabled;
    #include "comum.gdshaderinc"
    #include "mar_comum.gdshaderinc"
    global uniform vec4 g_rj;
    uniform sampler2D uH:repeat_disable,filter_linear;uniform sampler2D uN:repeat_enable,filter_linear_mipmap;
    uniform vec2 uC;uniform vec4 uMa;uniform vec4 uIA[4];uniform vec4 uIB[4];uniform vec4 uIC[4];
    uniform float uMH=115.2;varying vec3 vW;varying vec3 vO;varying float vQ;
uniform mat4 uRM;uniform sampler2D uR:repeat_disable,filter_linear;uniform float uRl=0.0;varying vec4 vR;
// Ultra: o céu com as nuvens de verdade, de um mapa pequeno que nuvens.gd refaz de tempos em tempos (ceuR.gdshader)
uniform sampler2D uCeu:repeat_disable,filter_linear;uniform highp sampler3D uS:repeat_enable,filter_linear_mipmap;
// quanto a nuvem tapa o sol em um ponto do mundo. g_nu: xy de onde o raio do sol sai, na altura das nuvens, a partir da câmera; z a força
global uniform vec4 g_nu;
float sombraN(vec2 p){vec2 q=p+g_nu.xy;float y=1300.0/length(vec3(q.x,1300.0,q.y));vec2 d=q/1300.0*y;return texture(uCeu,0.5+0.485*d/(1.0+y)).a*g_nu.z;}
vec3 ceuEm(vec3 r){r.y=max(r.y,0.0);vec3 c=texture(uCeu,0.5+0.485*r.xz/(1.0+r.y)).rgb;return c*c*1.6667;}
vec4 lR(vec2 u){return texture(uR,vec2(u.x,1.0-u.y));}
float alt(vec2 p){return textureLod(uH,p/1550.0*0.5+0.5,0.0).r;}
float marX(vec2 p){return uMa.x*mix(1.0,smoothstep(45.0,110.0,distance(p,uMa.yz)),uMa.w);}
float marF(float D){return 1.0-smoothstep((uMH*1.4),(uMH*1.9),D);}
float marK(vec2 p,float d){return clamp(d/4.0,0.12,1.0)*mix(0.35,1.0,smoothstep(-0.2,1.6,d))*marF(distance(p,uC));}
float praiaS(vec2 p,float d,out float s,out vec2 o){float F=0.0,s2=999.0;s=999.0;o=vec2(0.0);for(int i=0;i<4;i++){vec4 I=uIA[i];vec2 v=p-I.xy;float D=length(v)+0.01;if(D>I.z+215.0)continue;vec2 u=v/D,w=vec2(u.x*u.x-u.y*u.y,2.0*u.x*u.y);float q=D-I.z-dot(uIB[i],vec4(u,w))-dot(uIC[i].xy,vec2(w.x*u.x-w.y*u.y,w.x*u.y+w.y*u.x));if(q<s){s2=s;s=q;o=u;F=I.w;}else s2=min(s2,q);}
 F*=smoothstep(170.0,95.0,s)*smoothstep(0.0,26.0,s2-s);float k=smoothstep(11.9,8.5,d);if(k>0.0)s=mix(min(s,45.0),d/0.3,k);return max(F,k);}
float marO(vec2 p,float ab,float ws,out vec2 g,out float cr){float D=distance(p,uC),f1=1.0-smoothstep((uMH*0.6),(uMH*0.92),D),G=1.0+ab*(0.5+0.55*sin(p.x*0.017+p.y*0.013-g_t*0.13)),b0=dot(p,vec2(0.049,0.049))-g_t*0.825,b=b0-0.28*sin(b0),s=sin(b),c=cos(b),EX=exp(1.5*s-1.5),B=0.8*ab*G,y=B*(EX-0.367)*2.105;
 g=vec2(0.049,0.049)*(B*3.158*c*EX*(1.0-0.28*cos(b0)));cr=smoothstep(0.72,1.03,s+0.35*c)*smoothstep(1.3,2.8,B);vec2 q=p-g*3.0;
 {vec4 a=q.x*vec4(0.1,-0.052,0.205,0.36)+q.y*vec4(0.046,0.129,0.163,-0.33)-g_t*vec4(1.04,1.17,1.6,2.19),e=exp(1.2*sin(a)-1.2),A=vec4(0.3,0.19,0.11,0.06)*vec4(G,1.0+0.5*ab,f1,f1)*(1.0-0.8*ws),C=A*2.64*cos(a)*e;y+=dot(A,(e-0.42)*2.2);g+=vec2(dot(C,vec4(0.1,-0.052,0.205,0.36)),dot(C,vec4(0.046,0.129,0.163,-0.33)));}
 if(ab>0.01){vec3 a=q.x*vec3(0.1333,0.0834,0.2912)+q.y*vec3(0.0679,0.2172,0.2276)-g_t*vec3(1.211,1.511,1.904),s=sin(a),c=cos(a),e=exp(1.5*s-1.5),A=(vec3(0.32,0.17,0.05)*ab+vec3(0.45,0.2,0.08)*clamp((ab-1.4)/0.6,0.0,1.0))*(0.55+0.75*EX)*vec3(1.0-smoothstep((uMH*0.9),(uMH*1.5),D),f1,f1),C=A*3.158*c*e;y+=dot(A,(e-0.367)*2.105);g+=vec2(dot(C,vec3(0.1333,0.0834,0.2912)),dot(C,vec3(0.0679,0.2172,0.2276)));
  vec3 z=smoothstep(0.74,1.03,s+0.35*c)*smoothstep(0.34,0.95,A);cr=max(cr,max(z.x,z.y*0.8));}
 return y;}
float orla(float ph,float d,float s,float ws,float X,float D,out float ds,out float cr){ds=cr=0.0;if(ws<0.003||d<-1.5)return 0.0;
 float tp=clamp((X-1.4)/0.6,0.0,1.0),lo=1.0+max(s-8.0,0.0)*0.05,sc=d<2.3?0.42*(1.0-pow(max(d,0.0)/2.3,1.176)):(2.3-min(s,8.0)*0.3)/4.65-1.29*log(lo),q=g_t*0.135+ph*0.24-sc,k=floor(q+0.5),e=q-k,fu=smoothstep(10.0,27.0,s),fo=smoothstep(25.0,85.0,s),w=e<0.0?mix(mix(60.0,26.0,fu),17.0,fo):mix(mix(20.0,10.0,fu),9.5,fo),P=exp(-e*e*w),F=mix(0.66+0.34*sin(k*2.4+ph*1.3),(0.80+0.20*sin(k*2.4+ph*1.3))*(0.78+0.34*sin(ph*2.3+k*1.7)),fo),R=(3.8*X+11.0*tp)*mix(0.6,1.0,smoothstep(20.0,70.0,s)),L=min(0.2+0.126*max(s,0.0),1.75*lo),f;
 float A=1.3*R*L/(R+L)*F*smoothstep(-0.1,1.0,d)*sqrt(ws)*mix(1.0-smoothstep((uMH*0.75),(uMH*1.1),D),marF(D),smoothstep(30.0,60.0,s)),y=A*(P-mix(0.22,0.48,smoothstep(8.0,50.0,s)));
 cr=exp(-e*e*w*(e<0.0?2.4:1.0))*F*max(smoothstep(0.55,1.15,R/L),0.7*tp*fo)*smoothstep(0.2,1.1,d)*ws;ds=-2.0*A*P*e*w*0.0645/lo;
 {float a=6.2832*(g_t*0.24+s*0.037+ph*0.31),c=sin(a),EX=exp(1.5*c-1.5),T=(0.22*X+0.38*tp)*smoothstep(4.0,10.0,d)*ws*(1.0-smoothstep((uMH*0.6),(uMH*0.92),D));y+=T*(EX-0.367)*2.105;ds+=T*3.158*cos(a)*EX*0.2325;cr=max(cr,smoothstep(0.80,1.0,c)*smoothstep(0.45,1.1,T)*0.8);}
 return y+quebra(ph,g_t,f).x*smoothstep(1.6,0.1,d);}
float marY(vec2 p){vec2 g,o;float d=-alt(p),s,h,c,ws=praiaS(p,d,s,o),X=marX(p);return marO(p,X*smoothstep(5.0,11.5,d)*sqrt(max(0.0,1.0-ws)),ws,g,c)*marK(p,d)+orla(fasQ(p-o*max(s,0.0)),d,s,ws,X,distance(p,uC),h,c);}
float rajF(vec2 p){float q=dot(p,g_rj.xy)-g_rj.z;return g_rj.w*smoothstep(7.0,0.0,q)*smoothstep(-48.0,-5.0,q);}
varying vec3 vQb;varying float vCr;
void vertex(){float cr_=0.0;vec4 w=MODEL_MATRIX*vec4(VERTEX,1.0);vec2 p=w.xz,g,O_;float d=-alt(p),S_,ws=praiaS(p,d,S_,O_),X_=marX(p),ab=X_*smoothstep(5.0,11.5,d)*sqrt(max(0.0,1.0-ws)),k=marK(p,d),o=marO(p,ab,ws,g,cr_);vCr=cr_*k;
 vQ=clamp(0.5+0.24*sin(p.x*0.31+sin(p.y*0.17)*2.0+g_t*0.21)+0.22*sin(p.y*0.27-p.x*0.12+g_t*0.17)+0.12*sin((p.x+p.y)*0.71-g_t*0.3),0.0,1.0);vQ=mix(vQ,0.5,smoothstep((uMH*0.5),(uMH*0.92),distance(p,uC)));g*=k*mix(1.7,1.15,min(ab,1.0));w.y=o*k;vQb=vec3(0.0);if(ws>=0.003&&d>-5.0){float ph=fasQ(p-O_*max(S_,0.0)),dh,cr;vec2 n_=O_;if(d<11.9){vec2 gd=-vec2(alt(p+vec2(2.2,0.0)),alt(p+vec2(0.0,2.2)))-d;n_=mix(n_,gd/max(length(gd),0.05),smoothstep(11.9,8.5,d));}w.y+=orla(ph,d,S_,ws,X_,distance(p,uC),dh,cr);vCr=max(vCr,cr);g+=n_*dh*mix(1.8,1.2,smoothstep(20.0,60.0,S_));vQb=vec3(ph,n_);}vO=vec3(-g.x,1.0,-g.y);vW=w.xyz;VERTEX.y=w.y-MODEL_MATRIX[3].y;
 vR=uRM*vec4(w.x,0.0,w.z,1.0);
}
// convés seco: até 3 barcos com onda alta (barcos.gd). uSeA: x, z, seno e cosseno do rumo; uSeB: meia largura, meio comprimento, altura do convés, 1 se tem proa; uSeC: inclinação. uCas e uCaT: o porão em que a pessoa está
uniform float uSec=0.0;uniform vec4 uSeA[3];uniform vec4 uSeB[3];uniform vec2 uSeC[3];uniform vec4 uCas;uniform vec2 uCaT=vec2(0.0);
bool noSeco(vec3 w){for(int i=0;i<3;i++){if(float(i)>=uSec)break;vec4 A=uSeA[i],B=uSeB[i];vec2 q=w.xz-A.xy,r=vec2(q.x*A.w-q.y*A.z,q.x*A.z+q.y*A.w);float h=r.y/B.y,l=B.x*1.02;if(B.w>0.5&&h>0.28)l*=sqrt(max(0.0,1.0-(h-0.28)*(h-0.28)*1.93));if(abs(h)<1.02&&abs(r.x)<l&&w.y>B.z+r.x*uSeC[i].y+r.y*uSeC[i].x-0.10)return true;}return false;}
void fragment(){if(uCaT.x>0.0){vec2 q=vW.xz-uCas.xy,r=vec2(q.x*uCas.w-q.y*uCas.z,q.x*uCas.z+q.y*uCas.w);float h=r.y/uCaT.y;if(h>-0.86&&h<0.74&&abs(r.x)<uCaT.x*(h>0.28?sqrt(1.0-(h-0.28)*(h-0.28)*1.93):1.0))discard;}if(uSec>0.5&&noSeco(vW))discard;float dist=distance(CAMERA_POSITION_WORLD,vW);vec3 v=(CAMERA_POSITION_WORLD-vW)/dist,n=vO;vec2 p=vW.xz;float d0=-alt(p),d=vW.y+d0,vy=vW.y/(1.0+(2.4+1.6*0.0)*smoothstep(3.0,11.5,d0));if(d<-0.55)discard;float q=vQ,pt=1.0-smoothstep(10.0,75.0,dist),nv=smoothstep(FOGD.x,FOGD.y,dist);
 // dp: quanto de água a vista atravessa. De lado a água fica mais cheia, e o fundo não aparece cortado
 float dp=d*clamp(0.62/max(v.y,0.04),1.0,6.0),qf=0.0,qh=0.0,qn=1.0,bd=1.0;
 // a crista cresce ao chegar no raso, vira espuma e, depois que sobe na areia, deixa a renda se desfazendo
 if(d0<3.6&&d0>-0.6){float fo;vec4 qb=quebra(vQb.x,g_t,fo),nb=texture(uN,p*0.13+0.2);bd=smoothstep(-0.01,0.17,d*(1.0+0.5*nb.g)+(nb.a-0.5)*0.16+(nb.r-0.5)*0.05);float x=d0-qb.y+(nb.a-0.5)*0.22,vi=step(0.015,qb.y),br=smoothstep(1.55,0.65,qb.y),A=fo*smoothstep(2.3,1.7,qb.y)*vi;qh=exp(-x*x*(x<0.0?26.0:7.0))*A;
  n.xz+=vQb.yz*x*qh*(x<0.0?5.2:1.5)*(0.35+0.65*pt)*0.55;qf=max(A*br*max(smoothstep(-0.13,-0.02,x)*smoothstep(mix(0.22,0.55,br),0.04,x)*1.25,smoothstep(0.0,0.15,x)*smoothstep(1.7,0.2,x)*0.62),(1.0-vi)*(1.0-qb.w)*(1.0-0.55*qb.w)*smoothstep(1.35,0.1,d)*0.95);qn=1.0-0.55*smoothstep(0.25,1.0,qb.w)-0.35*vi*(1.0-br);}
 vec4 h=texture(uN,(p*8.5+vec2(-g_t*0.9,g_t*0.7))/64.0),e=texture(uN,(p*2.4+vec2(sin(g_t*0.5),cos(g_t*0.4))*1.5-g_t*0.22)/64.0);
 // rajada: a água arrepia e escurece onde ela passa
 float rj=g_rj.w>0.01?rajF(p+(e.rg-0.5)*9.0):0.0;vec2 ar=vec2(0.0);if(rj>0.01)ar=(texture(uN,(p*19.0-g_rj.xy*g_t*11.0)/64.0).rg-0.5)*rj*pt;
 // espuma rendada: a trama só aparece onde a água está rasa, na crista alta e na onda que corre para a praia
 float o=sin(g_t*0.9+q*6.0),lz=h.b*0.62+e.b*0.5+(h.r-0.5)*0.3,cor=fract(d*0.42+g_t*0.13+q*0.45),on=smoothstep(0.0,0.07,cor)*smoothstep(0.62,0.07,cor)*smoothstep(3.4,0.7,d),fc=vCr>0.01?vCr*(0.22+0.78*smoothstep(0.40,0.60,e.a*0.75+h.a*0.25))*smoothstep(0.78-0.46*vCr,1.06-0.42*vCr,e.b*0.42+h.b*0.42+e.g*0.34):0.0;
 // riscos de espuma que o vento estica, na tempestade
 if(0.0>0.01){vec4 w=texture(uN,vec2(dot(p,vec2(0.707))*0.021-g_t*0.03,dot(p,vec2(-0.707,0.707))*0.16));fc=max(fc,0.0*(0.10+0.16*smoothstep(-0.4,1.0,vy))*smoothstep(0.56,0.80,w.r*0.62+w.g*0.40)*(0.4+0.9*e.b)*smoothstep(4.0,9.0,d)*smoothstep(110.0,20.0,dist));}
 float m=max(max(smoothstep(0.50,0.0,d+(e.g-0.5)*0.4+o*0.12)*1.12*qn,qf),max(on*0.20,smoothstep(1.9,0.2,d+o*0.2)*0.36)),cr=smoothstep(0.34,0.72,vy+(e.r-0.5)*0.3)*smoothstep(4.0,8.0,d)*smoothstep(0.45,0.8,e.g);
 float f=clamp(smoothstep(1.02-m,1.42-m,lz+0.12)+smoothstep(0.95,1.2,m)*0.85+cr*(0.10+0.5*h.r*h.g+0.35*h.b*h.r)*(1.0-0.6*0.0)+fc,0.0,1.0)*(1.0-0.25*pt*(1.0-h.g));
 // de perto a espuma é uma renda fina, que se abre e se fecha
 if(f>0.01&&pt>0.0){float rd=texture(uS,vec3(p/2.9,g_t*0.10)).a*0.6+texture(uS,vec3(p.yx/1.6+0.2,g_t*0.15)).a*0.55;f=clamp(f*mix(1.0,0.42+rd*2.2,pt*0.8)+smoothstep(0.35,0.9,m)*rd*0.9*pt,0.0,1.0);}
 float sss=pow(max(-dot(normalize(v.xz+0.0001),normalize(SOL.xz+0.0001)),0.0),2.0)*smoothstep(-0.15,0.75,vy+(e.r-0.5)*0.35)*(1.0-0.6*SOL.y);
 // ondas miúdas de verdade (ondas.gd), em três tamanhos: 24 m, 5,6 m e 1,3 m. O tempo de cada um anda com a raiz do tamanho, como no mar
 float lj=1.0-smoothstep(40.0,300.0,dist),pe=1.0-smoothstep(5.0,38.0,dist);vec4 o1=texture(uS,vec3(p/24.0,g_t*0.125));vec2 g=(o1.rg-0.5)*mix(0.45,0.85,lj);if(lj>0.01){vec2 g2=texture(uS,vec3(vec2(p.x*0.82+p.y*0.57,p.y*0.82-p.x*0.57)/5.6,g_t*0.25875)).rg-0.5;g+=vec2(g2.x*0.82-g2.y*0.57,g2.x*0.57+g2.y*0.82)*0.95*lj;}
 if(pe>0.01){vec2 g3=texture(uS,vec3(vec2(p.x*0.91-p.y*0.42,p.y*0.91+p.x*0.42)/1.3,g_t*0.5375)).rg-0.5;g+=vec2(g3.x*0.91+g3.y*0.42,g3.y*0.91-g3.x*0.42)*0.90*pe;}
 g+=ar*0.55;g*=0.35+0.65*smoothstep(0.0,2.2,d);float som=1.0-sombraN(p);
 // a face da onda que olha para longe fica escondida atrás da crista: a inclinação para lá é segurada, aos poucos, pelo tanto que a vista vem de cima
 vec2 il=vec2(n.x-g.x,n.z-g.y);{float vl=max(length(v.xz),0.001);vec2 vh=v.xz/vl;float li=v.y/vl*0.75+0.015,t=-dot(il,vh);if(t>0.0)il+=vh*(t-li*t/(t+li));}
 n=normalize(vec3(il.x,1.0,il.y));float nd=dot(n,v);nd=0.5*(nd+sqrt(nd*nd+0.012));float fr=0.02+0.98*pow(1.0-min(nd,1.0),4.2)/1.35;fr=min(fr/(1.0+0.5*smoothstep(20.0,300.0,dist)),0.86);
 // reflexo: o céu pela conta e as ilhas, a jangada e as pessoas pela imagem espelhada
 vec3 rf=reflect(-v,n);rf.y=sqrt(rf.y*rf.y+0.014);vec3 re=ceuEm(normalize(rf));vec2 uv=vR.xy/vR.w,k=vec2(dot(n.xz,vec2(v.z,-v.x)),dot(n.xz,v.xz))*vec2(0.10,0.26)*mix(1.0,0.3,smoothstep(12.0,100.0,dist));k.y+=abs(k.y)*0.25;
 vec4 r=lR(uv+k)*0.5+lR(uv+k*1.7)*0.3+lR(uv+k*0.4)*0.2;if(uRl>0.5&&r.a>0.004){vec2 bo=smoothstep(vec2(0.0),vec2(0.02),uv)*smoothstep(vec2(1.0),vec2(0.98),uv);re=mix(re,pow(r.rgb/r.a,vec3(2.2)),min(r.a,1.0)*bo.x*bo.y);}
 // corpo da água: some aos poucos na beira, turquesa no raso e azul profundo longe
 float ab=1.0-exp(-max(dp,0.0)*0.62);vec3 c=mix(vec3(0.10,0.70,0.62),vec3(0.006,0.36,0.47),smoothstep(0.2,3.6,d+q*0.6));c=mix(c,vec3(0.002,0.085,0.235),smoothstep(2.6,10.0,d+q*2.2));c*=(0.88+0.24*q)*(1.0-0.17*rj);
 c*=(0.46+0.62*max(dot(n,SOL),0.0))*(0.52+0.48*som)*mix(0.16,1.0,g_luz.x);c+=vec3(0.015,0.34,0.27)*sss*g_luz.x*(0.5+1.1*o1.b)*mix(1.0,0.45,smoothstep(3.0,9.0,d))+vec3(0.0,0.17,0.14)*qh*g_luz.x;
 vec3 hf=normalize(g_ast+v);float nh=max(dot(n,hf),0.0),ru=mix(0.10,0.26,smoothstep(8.0,260.0,dist)),r2=ru*ru,dn=nh*nh*(r2-1.0)+1.0,sp=r2/(3.14*dn*dn)*(0.05+0.95*pow(1.0-max(dot(v,hf),0.0),5.0));sp=min(sp*1.1,5.0)*(1.0-0.45*0.0);
 vec3 lu=SOLU*sp*mix(2.5,1.0,g_luz.x)*(1.0+0.5*g_luz.y)*som*som;float a=mix(ab,1.0,fr);
 c=(c*ab*(1.0-fr)+re*fr)/max(a,0.02);c=mix(c,mix(vec3(0.19,0.26,0.38),vec3(0.95,0.99,1.0),g_luz.x)*(0.8+0.2*n.y),f);a=max(a,f*0.96);c+=lu*(1.0-f*0.7);a=min(1.0,a+dot(lu,vec3(0.33)));

 c+=vec3(0.015,0.13,0.12)*vCr*(1.0-f)*g_luz.x;
 // a mancha da luz do farol: acende a cor da água e faz as ondas miúdas brilharem
 // neblina de manhã, deitada na água: rala de cima, fechada ao longe
 if(g_luz.z>0.01){float w=texture(uN,p*0.0105+g_t*vec2(0.0014,-0.0010)).a;
  w=w*0.62+texture(uN,p*0.031-g_t*vec2(0.0021,0.0008)).a*0.38;
  float m=(1.0-exp(-g_luz.z*(0.030+0.200*smoothstep(0.34,0.70,w))/max(v.y,0.03)*smoothstep(2.0,24.0,dist)))*0.88;float ks=max(-dot(v,g_ast),0.0);c=mix(c,mix(HOR,vec3(1.0),0.20*g_luz.x)+SOLU*0.16*ks*ks*ks*ks*ks,m);a=max(a,m);}
 c=mix(c,HOR,nv);a=max(a*bd,nv);ALBEDO=paraS(c);ALPHA=a;
 }
