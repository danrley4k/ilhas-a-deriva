// a espuma (ferramentas/orig/espuma.py): r e b em que ordem ela some, g as bolhas. m: quanto de espuma há ali, de 0 a 1. Sai: x quanto cobre, y o claro e escuro das bolhas
uniform sampler2D uEs:repeat_enable,filter_linear_mipmap;
vec2 espu(vec2 p,float m,float dist){if(m<0.01)return vec2(0.0);vec4 a=texture(uEs,p/7.0),b=texture(uEs,vec2(p.x*0.8-p.y*0.6,p.x*0.6+p.y*0.8)/5.3+0.31);float w=0.5+0.5*sin(g_t*0.55+(a.b+b.r)*2.0),g=texture(uEs,vec2(p.x*0.6+p.y*0.8,p.y*0.6-p.x*0.8)/2.3).g,l=smoothstep(12.0,110.0,dist);
 g=mix(g,0.45,smoothstep(8.0,40.0,dist));float r=clamp((mix(a.r,b.b,w)-0.5)/max(sqrt(w*w+(1.0-w)*(1.0-w)),0.7)*0.98+0.5+(g-0.45)*0.22,0.0,1.1),h=1.0-m;
 return vec2((0.30*smoothstep(h-0.30-0.2*l,h+0.05+0.2*l,r)+0.70*smoothstep(h-0.05-0.35*l,h+0.13+0.35*l,r))*min(1.0,m/0.15),g);}
// a espuma da praia em um ponto de fundura d (negativa: areia em cima do nível do mar). ph e fo: a onda dali (quebra(), mar_comum). ta: há quantos segundos a crista desta onda passou aqui; tb: a da onda anterior. O mar e a areia usam a mesma conta
float espuP(float ph,float fo,float d){float c=g_t*0.135+ph*0.24,s=fract(c),fa=0.66+0.34*sin((c-s-1.0)*2.4+ph*1.3),sb=0.42*(1.0-pow(clamp(d/2.3,0.0,1.0),1.176)),h=max(0.07-d,0.0)/0.40;
 float ta=(s-(d>0.0?sb:0.42+0.0955*asin(min(h/fo,1.0))))/0.135,tb=(s+1.0-(d>0.0?sb:0.42+0.0955*asin(min(h/fa,1.0))))/0.135;
 return max(ta>0.0&&h<fo?fo*max(0.80*exp(-ta*0.62),exp(-ta*ta*mix(4.0,16.0,smoothstep(0.0,0.6,d)))):0.0,h<fa?fa*0.80*exp(-tb*0.62):0.0)*smoothstep(1.7,0.75,d);}
// a beirada da água não é uma linha reta: quanto ela avança ou recua em cada ponto, em metros de altura. nb: uN em (lugar no mundo) * 0.13 + 0.2
float beira(vec4 nb){return -((nb.a-0.5)*0.10+(nb.r-0.5)*0.04);}
