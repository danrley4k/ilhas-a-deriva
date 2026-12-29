# sh_agua.py: o que fica em cima da água (espuma do casco, lençol, mancha) e as partículas, tirado do jogo do navegador (public/jogo.js) para o Godot. A onda (marY) sai do próprio material do mar, para baterem
import re
J=open('/home/claude/ilhas-a-deriva/public/jogo.js').read();D='/home/claude/godot/proj/sh/'
m=open(D+'mar_1.gdshader').read();i=m.index('float alt(vec2 p)');j=m.index('varying vec3 vQb')
open(D+'mar_onda.gdshaderinc','w').write('// a altura da água em qualquer ponto: as contas do mar (mar_1.gdshader). Feito por ferramentas/orig/sh_agua.py\n#include "mar_comum.gdshaderinc"\nuniform sampler2D uH:repeat_disable,filter_linear;uniform vec2 uC;uniform vec4 uMa;uniform vec4 uIA[4];uniform vec4 uIB[4];uniform vec4 uIC[4];uniform float uMH=115.2;\n'+re.sub(r'float rajF\(vec2 p\)\{.*?\}\n','',m[i:j]))
def nums(s):      # 1. -> 1.0, .5 -> 0.5
    s=re.sub(r'(?<![\w.])(\d+)\.(?!\d)',r'\1.0',s);return re.sub(r'(?<![\w.\d])\.(\d)',r'0.\1',s)
def conv(s):
    s=nums(s);s=s.replace('texture2D','texture').replace('uLuz','g_luz.x').replace('uSolC','g_solu').replace('uSol,','g_ast,').replace('uSol','g_ast');s=re.sub(r'\buT\b','g_t',s);s=re.sub(r'\buBi\b','0.0',s)
    s=re.sub(r'uniform sampler2D uN;','',s);s=re.sub(r'uniform float [^;]*;','',s);s=re.sub(r'uniform vec[23] [^;]*;','',s)
    return s.replace('viewMatrix','VIEW_MATRIX').replace('projectionMatrix','PROJECTION_MATRIX')
def bloco(marca,ini,fim):
    a=J.index(marca);b=J.index(ini,a)+len(ini);return J[b:J.index(fim,b)]
CAB='shader_type spatial;\nrender_mode unshaded,cull_disabled,depth_draw_never,%s,shadows_disabled,fog_disabled,ambient_light_disabled,skip_vertex_transform;\n#include "comum.gdshaderinc"\nuniform sampler2D uN:repeat_enable,filter_linear_mipmap;\n'
def qv(s,n):      # resolve #if QV>0 / QAG>n
    o=[];p=[]
    for l in s.split('\n'):
        t=l.strip()
        if t.startswith('#if'):x=int(t.split('>')[1]);p.append(n>x)
        elif t=='#else':p[-1]=not p[-1]
        elif t=='#endif':p.pop()
        elif t.startswith('#include'):pass
        elif all(p):o.append(l)
    return '\n'.join(o)
for q in(0,1,2):
    # espuma no casco: MODEL_MATRIX leva os dados [x,z,rumo] [meia largura, meio comprimento, formato] [velocidade, força]
    a=J.index('const NCAS=28');v=bloco('const NCAS=28','attribute vec2 aD;','`,\n fragmentShader:`');f=bloco('const NCAS=28',' fragmentShader:`','`}),NCAS)')
    v=conv(v).replace('instanceMatrix*vec4(','MM_*vec4(').replace('position.x','VERTEX.x').replace('position.z','VERTEX.z').replace('gl_Position=PROJECTION_MATRIX*q;','VERTEX=q.xyz;')
    v=v.replace('void main(){','void vertex(){vec4 aC=vec4(MODEL_MATRIX[1].xyz,MODEL_MATRIX[2].x);vec2 aD=vec2(0.0,MODEL_MATRIX[2].y);float yw_=MODEL_MATRIX[0].z,s_=sin(yw_),c_=cos(yw_);mat4 MM_=mat4(vec4(c_,0.0,-s_,0.0),vec4(0.0,1.0,0.0,0.0),vec4(s_,0.0,c_,0.0),vec4(MODEL_MATRIX[0].x,0.0,MODEL_MATRIX[0].y,1.0));').replace('bei(a)','bei(a,aC)').replace('bei(a+0.05)','bei(a+0.05,aC)').replace('vec2 bei(float a)','vec2 bei(float a,vec4 aC)').replace('vec2 b=bei(a),','vec2 b=bei(a,aC),').replace('aC,aC','aC')
    f=qv(conv(f),q);f=f[f.index('void main'):].replace('void main(){','void fragment(){').replace('gl_FragColor=vec4(mix(vec3(0.21,0.28,0.40),vec3(0.94,0.985,0.99),g_luz.x),min(a,0.92));','ALBEDO=paraS(mix(vec3(0.21,0.28,0.40),vec3(0.94,0.985,0.99),g_luz.x));ALPHA=min(a,0.92);')
    open(D+'espuma_%d.gdshader'%q,'w').write(CAB%'blend_mix'+'#include "mar_onda.gdshaderinc"\n'+v+'\n'+f+'\n')
    # lençol: [x,z,rumo] [hora, força, largura] [sorte, vx, vz], coroa na posição
    v=bloco('const NLEN=14','uniform sampler2D uN;','`,\n fragmentShader:`');f=bloco('const NLEN=14',' fragmentShader:`','`}),NLEN)')
    v=conv(v).replace('gl_Position=vec4(2.0,2.0,2.0,1.0);return;','VERTEX=vec3(0.0,0.0,9.0);return;').replace('position.x','VERTEX.x').replace('position.y','VERTEX.y').replace('instanceMatrix[3].xz','MM_[3].xz').replace('instanceMatrix*','MM_*').replace('gl_Position=PROJECTION_MATRIX*q;','VERTEX=q.xyz;')
    v=v.replace('void main(){','varying vec4 vL;varying float vD;\nvoid vertex(){vec4 aL=vec4(MODEL_MATRIX[1].xyz,MODEL_MATRIX[2].x);vec3 aV=vec3(MODEL_MATRIX[2].yz,MODEL_MATRIX[3].x);float yw_=MODEL_MATRIX[0].z,s_=sin(yw_),c_=cos(yw_);mat4 MM_=mat4(vec4(c_,0.0,-s_,0.0),vec4(0.0,1.0,0.0,0.0),vec4(s_,0.0,c_,0.0),vec4(MODEL_MATRIX[0].x,0.0,MODEL_MATRIX[0].y,1.0));')
    f=qv(conv(f),q);f=f[f.index('void main'):].replace('void main(){','void fragment(){');f=re.sub(r'gl_FragColor=vec4\(co,(.*)\);\s*\}',r'ALBEDO=paraS(co);ALPHA=\1;}',f,flags=re.S);f=re.sub(r'if\(0\.0>0\.01\)[^;]*;','',f)
    open(D+'lencol_%d.gdshader'%q,'w').write(CAB%'blend_mix'+'#include "mar_onda.gdshaderinc"\n'+v+'\n'+f+'\n')
    # mancha: [x,z,rumo] [l, c, hora] [força, sorte, duração]
    v=bloco('const NMA_=','attribute vec4 aE;','`,\n fragmentShader:`');f=bloco('const NMA_=',' fragmentShader:`','`}),N)')
    v=conv(v).replace('gl_Position=vec4(2.0,2.0,2.0,1.0);return;','VERTEX=vec3(0.0,0.0,9.0);return;').replace('instanceMatrix*vec4(position*','MM_*vec4(VERTEX*').replace('position.xz','VERTEX.xz').replace('gl_Position=PROJECTION_MATRIX*q;','VERTEX=q.xyz;')
    v=v.replace('void main(){','\nvoid vertex(){vec3 A_=MODEL_MATRIX[0].xyz,B_=MODEL_MATRIX[1].xyz,C_=MODEL_MATRIX[2].xyz;vec4 aE=vec4(B_.z,C_);float s_=sin(A_.z),c_=cos(A_.z);mat4 MM_=mat4(vec4(c_*B_.x,0.0,-s_*B_.x,0.0),vec4(0.0,1.0,0.0,0.0),vec4(s_*B_.y,0.0,c_*B_.y,0.0),vec4(A_.x,0.0,A_.y,1.0));')
    f=qv(conv(f),q);f=f[f.index('void main'):].replace('void main(){','void fragment(){');f=re.sub(r'if\(0\.0>0\.01\)[^;]*;','',f);f=re.sub(r'gl_FragColor=vec4\(co,(.*?)\);\s*\}',r'ALBEDO=paraS(co);ALPHA=\1;}',f,flags=re.S)
    open(D+'manchaE_%d.gdshader'%q,'w').write(CAB%'blend_mix'+'#include "mar_onda.gdshaderinc"\n'+v+'\n'+f+'\n')
    # partículas: [x,y,z] [vx,vy,vz] [vida, sorte, achatado], e na posição [tamanho, tipo, giro]
    v=bloco('const NP=260',' vertexShader:`','`,\n fragmentShader:`');f=bloco('const NP=260',' fragmentShader:`','`}),NP)')
    v=conv(v).replace('instanceMatrix[0]','vec4(MODEL_MATRIX[0].xyz,MODEL_MATRIX[3].x)').replace('instanceMatrix[1]','vec4(MODEL_MATRIX[1].xyz,MODEL_MATRIX[3].y)').replace('instanceMatrix[2]','vec4(MODEL_MATRIX[2].xyz,MODEL_MATRIX[3].z)').replace('instanceColor','COLOR.rgb').replace('position.xy','VERTEX.xy').replace('gl_Position=vec4(2.0,2.0,2.0,1.0);return;','VERTEX=vec3(0.0,0.0,9.0);POSITION=vec4(2.0,2.0,2.0,1.0);return;').replace('gl_Position=PROJECTION_MATRIX*v;','vec4 gp_=PROJECTION_MATRIX*v;').replace('gl_Position.z=z.z/z.w*gl_Position.w;}','gp_.z=z.z/z.w*gp_.w;}VERTEX=v.xyz;POSITION=gp_;').replace('void main()','void vertex()')
    f=qv(conv(f),q);k=f.index('void main');f=f[k:].replace('void main(){','void fragment(){');f=f.replace('gl_FragColor=vec4(c,1.0);','').replace('gl_FragColor=vec4(gl_FragColor.rgb*a,a*(1.0-ad));','ALBEDO=paraS(c)*a;ALPHA=a*(1.0-ad);')
    open(D+'pt_%d.gdshader'%q,'w').write(CAB%'blend_premul_alpha'+v+'\n'+f+'\n')
    for n,p in(('espuma',4),('lencol',8),('manchaE',5),('pt',9)):
        open(D+'../g/%s_%d.tres'%(n,q),'w').write('[gd_resource type="ShaderMaterial" format=3]\n\n[ext_resource type="Shader" path="res://sh/%s_%d.gdshader" id="1"]\n[ext_resource type="Texture2D" path="res://g/uN.res" id="2"]\n\n[resource]\nrender_priority = %d\nshader = ExtResource("1")\nshader_parameter/uN = ExtResource("2")\n'%(n,q,p))
# o Godot não aceita "return" em vertex() nem mais de um varying por linha
def acerta(s):
    s=re.sub(r'varying (\w+) ([\w,]+);',lambda m:''.join('varying %s %s;'%(m[1],n) for n in m[2].split(',')),s)
    a=s.index('void vertex(){');b=s.index('void fragment(){');v=s[a:b].rstrip();n=v.count('return;}')
    if n:v=v.replace('return;}','}else{');v=v+'}'*n
    return s[:a]+v+'\n'+s[b:]
for q in(0,1,2):
    for n in('espuma','lencol','manchaE','pt'):
        p=D+'%s_%d.gdshader'%(n,q);t=acerta(open(p).read());open(p,'w').write(t)
