import re
s=open('/home/claude/ilhas-a-deriva/public/jogo.js',encoding='utf-8').read()
i=s.index('mEfe=(()=>{const g=new T.InstancedBufferGeometry');i=s.index('vertexShader:`',i)+len('vertexShader:`')
j=s.index('`',i);vs=s[i:j]
i=s.index('fragmentShader:`',j)+len('fragmentShader:`');j=s.index('`',i);fs=s[i:j]
def num(t):
    t=re.sub(r'(?<![\w.])\.(\d)',r'0.\1',t)
    return re.sub(r'(?<![\w.])(\d+)\.(?![\d\w])',r'\1.0',t)
def um(t,a,b):
    assert t.count(a)>=1,a
    return t.replace(a,b)
# vértice
v=vs[vs.index('void main(){')+len('void main(){'):].rstrip()
assert v.endswith('gl_Position=projectionMatrix*q;}');v=v[:-len('gl_Position=projectionMatrix*q;}')]+'VERTEX=q.xyz;}'
v=um(v,'position.','VERTEX.');v=um(v,'viewMatrix','VIEW_MATRIX')
v=v.replace('aA.xyz','oA').replace('aB.xyz','oB').replace('aD.xyz','oD')
v=v.replace('aA.w','t_.x').replace('aB.w','t_.y').replace('aD.w','t_.z')
v=v.replace('aB.xy','oB.xy')
v='void vertex(){vec3 oA=MODEL_MATRIX[0].xyz,oB=MODEL_MATRIX[1].xyz,oD=MODEL_MATRIX[2].xyz,t_=MODEL_MATRIX[3].xyz;'+v
# VERTEX é lido e escrito no mesmo lugar: guarda o canto antes
v=v.replace('VERTEX.x','pz.x').replace('VERTEX.y','pz.y').replace('void vertex(){','void vertex(){vec2 pz=VERTEX.xy;',1)
# fragmento
f=fs[fs.index(' float hs(vec2 q)'):]
f=um(f,'texture2D(','texture(')
f=um(f,'mat2(.8,.6,-.6,.8)','mat2(vec2(.8,.6),vec2(-.6,.8))')
f=um(f,' void main(){float k=vE.x;',' void fragment(){float k=vE.x;')
f=um(f,"gl_FragColor=vec4(c,0.);\n   #include <colorspace_fragment>\n   return;}","ALBEDO=paraS(c);ALPHA=0.0;}else{")
f=um(f,"gl_FragColor=vec4(c*(o>.9?pow(a,2.2):a),a*o);\n  #include <colorspace_fragment>","ALBEDO=paraS(c*(o>.9?pow(a,2.2):a));ALPHA=a*o;}")
f=um(f,'uAce','g_ace')
f=f.replace('uT','g_t') ; assert 'g_t' in f
f=f.rstrip()
if not f.endswith('}'): raise SystemExit('fim')
head='''shader_type spatial;
render_mode unshaded,cull_disabled,depth_draw_never,blend_premul_alpha,shadows_disabled,fog_disabled,ambient_light_disabled,skip_vertex_transform;
#include "comum.gdshaderinc"
// os efeitos vivos (mEfe, em jogo.js): chama, água, gelo, raio, fantasma, fumaça e veneno nas armas especiais e nos bichos atingidos, a coluna de luz e a poça no chão.
// Feito por ferramentas/efeito_sh.py a partir do jogo do navegador. A matriz da instância leva: aA, aB e aD nas colunas e os três "w" na origem
uniform sampler2D uN:repeat_enable,filter_linear_mipmap;uniform float uQs=1.0;global uniform float g_ace;
varying vec3 vP;varying vec4 vF;varying vec2 vE;
'''
out=head+num(v)+'\n'+num(f)+'\n'
open('/home/claude/godot/proj/sh/efeito.gdshader','w',encoding='utf-8').write(out)
