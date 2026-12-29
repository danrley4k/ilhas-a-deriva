# o mar: tira o GLSL do jogo e adapta para o Godot, conta por conta
import re
s=open('/home/claude/ilhas-a-deriva/public/jogo.js').read()
W=1550.0;CM=3.6;NM=64;MH=CM*NM/2
f=lambda v:(lambda s:s if re.search(r'[.e]',s) else s+'.')(repr(round(float(v),6)) if not isinstance(v,int) else str(v))
OND=[[.30,.100,.046,1.04],[.19,-.052,.129,1.17],[.11,.205,.163,1.60],[.06,.36,-.33,2.19]];VAG=[.80,.049,.049,.825];TEM=[[.32,.45,.1333,.0679,1.211],[.17,.20,.0834,.2172,1.511],[.05,.08,.2912,.2276,1.904]]
v=lambda k:'vec4('+','.join(f(o[k]) for o in OND)+')';w=lambda k:'vec3('+','.join(f(o[k]) for o in TEM)+')'
a=s.index("return`uniform vec4 uMa;")+7;b=s.index("`})();",a);M=s[a:b]
def ex(e):
    e=e.strip()
    m=re.fullmatch(r'([vw])\((\d)\)',e)
    if m:return (v if m[1]=='v' else w)(int(m[2]))
    m=re.fullmatch(r'f\((.*)\)',e);q=m[1]
    return '('+q.replace('MH*','uMH*')+')' if 'MH' in q else f(eval(q,{'VAG':VAG}))
M=re.sub(r'\$\{([^}]*)\}',lambda m:ex(m[1]),M)
def num(t):
    # o Godot não aceita .5 nem 5.: vira 0.5 e 5.0
    t=re.sub(r'(?<![\w.])\.(\d)',r'0.\1',t);t=re.sub(r'(\d)\.(?![\d\w])',r'\1.0',t);return t
def ger(t):
    t=t.replace('texture2D(uH,','textureLod(uH,').replace('uT','TIME');return t
M=M.replace('uniform vec4 uMa;\nuniform vec4 uIA[4],uIB[4],uIC[4];\n','')
ALT='float alt(vec2 p){return textureLod(uH,p/1550.*.5+.5,0.).r;}\n'
a=s.index("varying vec3 vQb;varying float vCr;\nvoid main(){vec4 w=modelMatrix");b=s.index("#if QAG==2\n vR=uRM",a);V=s[a:b]
V=re.sub(r'\$\{\(([^)]*)\)\.toFixed\(1\)\}',lambda m:'('+m[1].replace('MH','uMH')+')',V)
a=s.index("void main(){if(uCaT.x>0.)",b);b=s.index("#include <colorspace_fragment>",a);F=s[a:b]
# tira o que é da Leve e da Alta
def corta(t,qual):
    out=[];st=[]
    for l in t.split('\n'):
        m=re.match(r'\s*#if QAG(==|>)(\d)',l)
        if m:st.append((qual==int(m[2])) if m[1]=='==' else qual>int(m[2]));continue
        if re.match(r'\s*#else',l):st[-1]=not st[-1];continue
        if re.match(r'\s*#endif',l):st.pop();continue
        if all(st):out.append(l)
    return '\n'.join(out)
F0,V0=F,V
i=s.index('vec3 ceuEm(vec3 r)');CE=s[i:s.index('#endif',i)]
CE=re.sub(r"if\(uPo>\.01\)\{.*?\(\.16\+\.62\*q\*q\)\);\}",'',CE,flags=re.S);CE=re.sub(r"\n if\(uLuz>\.3&&h>\.02\)","\n if(h>.02)",CE)
for a,b in(('texture2D','texture'),('uHor','HOR'),('uTop','TOP'),('uSolC','SOLU'),('uAst','SOL'),('uLuz','1.'),('uT','g_t')):CE=re.sub(r'(?<!\w)'+a+r'(?!\w)',b,CE)
ALTA="uniform mat4 uRM;uniform sampler2D uO:repeat_enable,filter_linear_mipmap_anisotropic;uniform sampler2D uR:repeat_disable,filter_linear;uniform float uRl=0.0;varying vec4 vR;\n"+num(CE)+"vec4 lR(vec2 u){return texture(uR,vec2(u.x,1.0-u.y));}\n"
for Q in(0,1,2):
    F=corta(F0,Q);V=corta(V0,Q)
    F=F.replace("void main(){if(uCaT.x>0.){","void main(){if(false){");F=re.sub(r"void main\(\)\{if\(false\)\{.*?discard;\}if\(uSec>\.5&&noSeco\(\)\)discard;","void main(){",F,flags=re.S)
    F=re.sub(r"vec4 an_=vec4\(0\.\);if\(uT<uRiC.*?\}float q=vQ","float q=vQ",F,flags=re.S)
    F=re.sub(r"if\(uCv\.x>\.02&&dist<24\.\)\{.*?ch=a\.z\*\.16;\}","",F,flags=re.S)
    F=F.replace('(QAG==2?.55:1.)','.55' if Q==2 else '1.')
    i=F.index(' if(uNb>.01){');j=F.index(' c=mix(c,uHor,nv)');F=F[:i]+F[j:]
    k=F.index(' // de noite a água mexida');k2=F.index(' // neblina de manhã');F=F[:k]+F[k2:]
    F=re.sub(r"\n[^\n]*facho\(.*?\n","\n",F)

    F=F.replace('texture2D(uR,','lR(').replace('if(r.a>.004)','if(uRl>.5&&r.a>.004)');F=re.sub(r'if\(uChu>\.02&&dist<30\.\)\{.*?\*\.42;\}','',F,flags=re.S).replace('uChu','0.')
    F=F.replace('gl_FragColor=vec4(c,a);','ALBEDO=paraS(c);ALPHA=a;')
    C={'uTmp':'0.','uLuz':'1.','uSolC':'SOLU','uSol':'SOL','uHor':'HOR','uTop':'TOP','uAst':'SOL','uPo':'0.','uF.x':'FOGD.x','uF.y':'FOGD.y','cameraPosition':'CAMERA_POSITION_WORLD','texture2D':'texture','uRj':'g_rj'}
    MM=M;
    for t in('MM','V','F'):
        q=globals()[t]
        for k in sorted(C,key=len,reverse=True):
            if t=='MM' and k=='uT':continue
            q=re.sub(r'(?<![\w.])'+re.escape(k)+r'(?!\w)',C[k],q)
        globals()[t]=q.replace(' c+=an_.z*vec3(.10,.17,.17)*(.25+.75*1.);','')
    V=V.replace('void main(){vec4 w=modelMatrix*vec4(position,1.);','void vertex(){vec4 w=MODEL_MATRIX*vec4(VERTEX,1.);').replace('gl_Position=projectionMatrix*viewMatrix*w;','VERTEX.y=w.y-MODEL_MATRIX[3].y;')
    F=F.replace('void main(){','void fragment(){')
    V=V.replace('void vertex(){','void vertex(){float cr_=0.;').replace('ws,g,vCr);vCr*=k;','ws,g,cr_);vCr=cr_*k;')
    t='''shader_type spatial;
    render_mode unshaded,blend_mix,depth_draw_always,cull_disabled,shadows_disabled,fog_disabled,ambient_light_disabled;
    #include "comum.gdshaderinc"
    #include "mar_comum.gdshaderinc"
    global uniform vec4 g_rj;
    uniform sampler2D uH:repeat_disable,filter_linear;uniform sampler2D uN:repeat_enable,filter_linear_mipmap;
    uniform vec2 uC;uniform vec4 uMa;uniform vec4 uIA[4];uniform vec4 uIB[4];uniform vec4 uIC[4];
    uniform float uMH=115.2;varying vec3 vW;varying vec3 vO;varying float vQ;
'''+(ALTA if Q==2 else '')+num(ger(ALT+MM))+"float rajF(vec2 p){float q=dot(p,g_rj.xy)-g_rj.z;return g_rj.w*smoothstep(7.0,0.0,q)*smoothstep(-48.0,-5.0,q);}\n"+num(ger(V))+(' vR=uRM*vec4(w.x,0.0,w.z,1.0);\n' if Q==2 else '')+'}\n'+num(F.replace('uT','TIME'))+'}\n'
    t=re.sub(r'(?<!\w)E(?!\w)','EX',t);t=re.sub(r'\bTIME\b','g_t',t);t='\n'.join(l for l in t.split('\n') if 'an_.z*vec3' not in l)
    open('/home/claude/godot/proj/sh/mar_%d.gdshader'%Q,'w').write(t)
