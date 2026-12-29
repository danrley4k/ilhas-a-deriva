const float PI2_=1.5708;
float fasQ(vec2 p){return sin(p.x*0.047+1.7*sin(p.y*0.033))+sin(p.y*0.053-p.x*0.019);}
vec4 quebra(float ph,float t,out float fo){float c=t*0.135+ph*0.24,s=fract(c),k=c-s;fo=0.66+0.34*sin(k*2.4+ph*1.3);float fa=0.66+0.34*sin((k-1.0)*2.4+ph*1.3),u=clamp((s-0.42)/0.15,0.0,1.0),b=clamp((s-0.57)/0.43,0.0,1.0);
	float r=sin(u*1.5708);return vec4(-0.07+0.40*fo*r*(1.0-b*b*(3.0-2.0*b)),2.3*pow(1.0-min(s/0.42,1.0),0.85),-0.07+0.40*max(fo*r,fa*(1.0-s*0.9)),b);}
