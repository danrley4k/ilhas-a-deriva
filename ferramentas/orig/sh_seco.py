# sh_seco.py: põe nos três materiais do mar o convés seco (a onda não é desenhada por cima do convés) e o porão sem água. Rodar uma vez depois de sh_mar_q.py
D='/home/claude/godot/proj/sh/'
for q in(0,1,2):
    p=D+'mar_%d.gdshader'%q;s=open(p).read()
    if 'noSeco' in s:continue
    i=s.index('void fragment(){')
    f='''// convés seco: até 3 barcos com onda alta (barcos.gd). uSeA: x, z, seno e cosseno do rumo; uSeB: meia largura, meio comprimento, altura do convés, 1 se tem proa; uSeC: inclinação. uCas e uCaT: o porão em que a pessoa está
uniform float uSec=0.0;uniform vec4 uSeA[3];uniform vec4 uSeB[3];uniform vec2 uSeC[3];uniform vec4 uCas;uniform vec2 uCaT=vec2(0.0);
bool noSeco(vec3 w){for(int i=0;i<3;i++){if(float(i)>=uSec)break;vec4 A=uSeA[i],B=uSeB[i];vec2 q=w.xz-A.xy,r=vec2(q.x*A.w-q.y*A.z,q.x*A.z+q.y*A.w);float h=r.y/B.y,l=B.x*1.02;if(B.w>0.5&&h>0.28)l*=sqrt(max(0.0,1.0-(h-0.28)*(h-0.28)*1.93));if(abs(h)<1.02&&abs(r.x)<l&&w.y>B.z+r.x*uSeC[i].y+r.y*uSeC[i].x-0.10)return true;}return false;}
'''
    s=s[:i]+f+'void fragment(){if(uCaT.x>0.0){vec2 q=vW.xz-uCas.xy,r=vec2(q.x*uCas.w-q.y*uCas.z,q.x*uCas.z+q.y*uCas.w);float h=r.y/uCaT.y;if(h>-0.86&&h<0.74&&abs(r.x)<uCaT.x*(h>0.28?sqrt(1.0-(h-0.28)*(h-0.28)*1.93):1.0))discard;}if(uSec>0.5&&noSeco(vW))discard;'+s[i+len('void fragment(){'):]
    open(p,'w').write(s)
